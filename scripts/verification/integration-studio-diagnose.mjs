// P6-QUALITY-VERIFY §3. These controls can intentionally omit a feature. They are
// not part of the official study. Instrument the in-memory diagnostic response
// only, and fail on ambiguous instrumentation or a changed source document.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {mkdir,readFile} from 'node:fs/promises';
import {cpus,loadavg,release} from 'node:os';
import {resolve} from 'node:path';
import {chromium,expect} from '@playwright/test';
import {studioBundle,prepareStudio,context,measure,stats} from './integration-studio-app.mjs';
import {hash,inventory,withApplication,repository,json} from './integration-browser.mjs';

const [output,source=repository,flag,...extra]=process.argv.slice(2);
assert(output&&(!flag || flag==='--controls')&&!extra.length,'Expected a fresh directory [source tree [--controls]]');
const controls=flag==='--controls';
const script=hash(await readFile(new URL(import.meta.url)));
const applicationScript=hash(await readFile(new URL('./integration-studio-app.mjs',import.meta.url)));
const reference=JSON.parse(await readFile(resolve(repository,'docs/verification/integration-2026-12-20.json'))).performance.studio;
const settings={count:10000,renderer:'svg',direction:1,seeks:20,span:1500};
const result={script,applicationScript,controls,settings,context,node:process.version,cpu:cpus()[0].model,os:release(),runs:[]};

function instrument(script){
  function once(pattern,replace){
    assert.equal([...script.matchAll(pattern)].length,1,String(pattern));
    script=script.replace(pattern,replace);
  }
  for(const name of ['targets','available']){
    once(new RegExp('^  '+name+' = computed\\(\\s*\\(\\) => \\{','gm'),'$&window.probe.'+name+'++;');
  }
  if(controls)once(/repeater\((ctx\w*\.available\(\))\);/g,'repeater(window.probe.skip ? ($1,[]) : $1);');
  return script;
}

function distribution({commits,responses}){
  return {response:stats(responses),frame:stats(commits.slice(1).map((v,i)=>v.elapsed-commits[i].elapsed))};
}

// All DOM counts and interaction probes run outside the playback timer.
async function edit(){
  const app=window.studio,list=document.querySelector('ui-playback-track-list');
  const details=list.querySelector('details'),picker=()=>list.querySelector('[data-target]');
  const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  async function until(action,ready){
    const start=performance.now();
    action();
    do{
      await tick();
      if(performance.now()-start>15000)throw new Error('Editor interaction expired');
    }while(!ready());
    return performance.now()-start;
  }
  const show=()=>details.querySelector('summary').click();
  const start=performance.now();
  const openMs=await until(show,()=>details.open&&picker()?.options.length);
  // Give the expanded select a paint opportunity before dispatching a search.
  await tick();
  const settledMs=performance.now()-start;
  const options=list.querySelectorAll('option').length;
  const search=list.querySelector('[data-track-search]');
  const searchMs=await until(()=>{
    search.value='x0';
    search.dispatchEvent(new Event('input',{bubbles:true}));
  },()=>list.querySelector('[data-track]').options.length===1);
  // The original search above filters existing tracks. Measure the new target
  // picker separately, and restore it before comparing the same addition.
  const filter=list.querySelector('[data-target-search]');
  const targetSearch=[];
  if(filter){
    for(const query of ['o9999','o5000','o0','']){
      const id=JSON.stringify(['test',query||'o0']);
      const elapsedMs=await until(()=>{
        filter.value=query;
        filter.dispatchEvent(new Event('input',{bubbles:true}));
      },()=>{
        const targets=list.querySelector('[data-target-object]');
        return targets.value===id && (query?targets.options.length===1:targets.options.length>1);
      });
      targetSearch.push({query,elapsedMs});
    }
  }
  const property=JSON.stringify(['test','o0','y']);
  picker().value=property;
  picker().dispatchEvent(new Event('change',{bubbles:true}));
  await tick();
  if(picker().value!==property)throw new Error('Missing first property');
  const before=app.workspace();
  const addMs=await until(()=>list.querySelector('[data-edit=add-track]').click(),
    ()=>app.workspace().past.length===before.past.length+1&&app.selected()!=='x0');
  const track=app.frame().scene.tracks.at(-1);
  if(track.pageId!=='test'||track.target!=='o0'||track.property!=='y'||track.keys.length!==1||
     track.keys[0].timeMs!==0||track.keys[0].value!==30)throw new Error('Wrong added track');
  app.draw({type:'undo'});
  app.select('x0');
  await tick(); await tick();
  if(!details.open||app.workspace().past.length!==before.past.length)throw new Error('Undo failed');
  return {openMs,settledMs,options,searchMs,targetSearch,addMs};
}

async function run(browser,url,mode){
  const page=await browser.newPage(context);
  const actor=randomUUID(), base=new URL('/fixture/integration/'+actor+'/playback-product/',url).href;
  const row={mode,count:settings.count,renderer:settings.renderer,errors:[]};
  const pending=mode!=='delivered';
  result.runs.push(row);
  page.on('pageerror',e=>row.errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')row.errors.push(msg.text());});
  async function control(data){assert.equal((await page.request.put(base+'control',{data})).status(),200);}
  async function summary(){
    const response=await page.request.get(base+'summary');
    try{assert.equal(response.status(),200);return await response.json();}
    finally{await response.dispose();}
  }
  try{
    await page.addInitScript(skip=>{window.probe={skip,targets:0,available:0};},mode==='no-options');
    const start=performance.now();
    const {expected,scene}=await prepareStudio(page,url,actor,row);
    row.setupMs=performance.now()-start;
    const original=reference.runs.find(r=>r.count===row.count && r.renderer===row.renderer);
    assert.equal(row.source,original.source);
    assert.deepEqual(row.geometry,result.runs[0].geometry);
    scene.name='Run 0';
    await page.evaluate(name=>window.studio.edit({type:'update-scene',sceneId:'move',name,durationMs:6000}),scene.name);
    row.digest=hash(JSON.stringify(expected));
    assert.equal(hash(await page.evaluate(()=>window.project())),row.digest);
    if(pending)await control({hold:'delivery'});
    try{
      await page.locator('[data-save]').click();
      if(pending)await expect.poll(async()=>(await summary()).waiting).toBe('delivery');
      else await page.waitForFunction(()=>!window.studio.session().pending() && window.studio.phase()==='succeeded');
      row.closed=await page.evaluate(freeze=>{
        const app=window.studio, list=document.querySelector('ui-playback-track-list');
        const candidates=app.targets();
        if(freeze)app.targets=()=>candidates;
        const counts={candidates:candidates.length,open:list.querySelector('details').open,
          options:list.querySelectorAll('[data-target] option').length,elements:document.querySelectorAll('*').length};
        window.probe.targets=window.probe.available=0;
        return counts;
      },mode==='fixed');
      assert.equal(row.closed.open,false);
      assert.equal(row.closed.candidates,100001);
      if(controls)assert.equal(row.closed.options,mode==='no-options'?0:99001);
      const timed=await page.evaluate(measure,{...settings,pending});
      row.probe=await page.evaluate(()=>window.probe);
      if(controls)for(const name of ['targets','available'])assert.equal(row.probe[name]>0,mode!=='fixed',name);
      Object.assign(row,distribution(timed));
      row.timed=timed;
      const state=await summary();
      assert.equal(state.waiting,pending?'delivery':null);
      assert.equal(state.effects,1);
      assert.equal(state.posts,1);
      assert.equal(hash(JSON.stringify(state.document)),row.digest);
    }finally{if(pending)await control({release:true});}
    await page.waitForFunction(()=>!window.studio.session().pending() && window.studio.phase()==='succeeded');
    if(!controls){
      row.edit=await page.evaluate(edit);
      assert.equal(hash(await page.evaluate(()=>window.project())),row.digest);
      const options={...settings,pending:false};
      row.open=distribution(await page.evaluate(measure,options));
      row.edit.closeMs=await page.evaluate(async()=>{
        const list=document.querySelector('ui-playback-track-list'), start=performance.now();
        const closed=new Promise(resolve=>list.querySelector('details').addEventListener('toggle',resolve,{once:true}));
        list.querySelector('summary').click();
        await closed;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        return performance.now()-start;
      });
      row.resumed=distribution(await page.evaluate(measure,options));
      assert.equal((await summary()).posts,1);
      assert.equal(hash(await page.evaluate(()=>window.project())),row.digest);
      console.log('edit',JSON.stringify({edit:row.edit,open:row.open,resumed:row.resumed}));
    }
    await page.evaluate(()=>window.release());
    assert.deepEqual(row.errors,[]);
    console.log(mode,JSON.stringify({setupMs:row.setupMs,...row.closed,...row.probe,response:row.response,frame:row.frame}));
  }finally{await page.close();}
}

await mkdir(output);
try{
  await studioBundle(resolve(source),async(root,bundle)=>{
    result.chunks=inventory(root,bundle).map(({sha256,bytes})=>({sha256,bytes}));
    if(controls)assert.deepEqual(result.chunks,reference.chunks);
    const main=bundle.outputFiles.find(f=>f.path.endsWith('/main.js'));
    main.contents=Buffer.from(instrument(main.text));
    result.served=hash(main.contents);
    await withApplication(root,bundle,'/catalog/integration/editor',async url=>{
      const browser=await chromium.launch({channel:'chromium'});
      result.browser=browser.version();
      result.load=loadavg();
      try{
        for(const mode of controls?['existing','fixed','no-options','delivered']:['edit'])await run(browser,url,mode);
        result.complete=true;
      }finally{await browser.close();}
    });
  });
}finally{
  await json(resolve(output,'diagnostic.json'),result);
}
