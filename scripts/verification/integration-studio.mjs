// Supplemental U3 run. Same mixed projects as playback-drawing, in the editing
// application while its server has applied a save but withheld the response.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {mkdir,readFile} from 'node:fs/promises';
import {cpus,loadavg,release} from 'node:os';
import {resolve} from 'node:path';
import {chromium,expect} from '@playwright/test';
import {studioBundle,prepareStudio,context,measure,stats} from './integration-studio-app.mjs';
import {hash,inventory,withApplication,repository,json} from './integration-browser.mjs';

const [output,flag,...extra]=process.argv.slice(2);
assert(output && (!flag || flag==='--smoke') && !extra.length,'Expected a fresh directory [--smoke]');
const smoke=flag==='--smoke';
const settings={smoke,rounds:smoke?0:5,seeks:smoke?2:20,span:smoke?250:1500};
const result={script:hash(await readFile(new URL(import.meta.url))),
  applicationScript:hash(await readFile(new URL('./integration-studio-app.mjs',import.meta.url))),node:process.version,cpu:cpus()[0].model,os:release(),context,settings,runs:[]};

// Independent checks after timing. Inspect the selected drawing and track separately,
// the whole mixed document, SVG endpoints and actual Canvas pixels at known positions.
async function proof({count,renderer,rounds}){
  const app=window.studio, studio=app.workspace();
  const surface=document.querySelector('[data-stage] [data-surface]');
  const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  const check=(ok,message)=>{if(!ok)throw new Error(message);};
  check(studio.revision===rounds && studio.past.length===rounds && !studio.future.length,'Unexpected edit history');
  const checks=[];
  for(const [time,offset] of [[0,0],[1500,24],[4500,-12]]){
    app.player().seek(time);
    await tick(); await tick();
    const page=app.page(), state=app.surface().state(), selection=state.selection;
    check(app.player().frame().timeMs===time && state===app.display() && surface.dataset.renderer===renderer,'Wrong frame');
    check(app.workspace()===studio && !app.pending() && !app.session().dirty(),'Seek changed history or save state');
    check(app.selected()==='x0' && document.querySelector('[data-track]').value==='x0','Track selection changed');
    for(const selected of [studio.drawing.selection,selection]){
      check(selected.primary==='o0' && selected.ids.length===1 && selected.ids[0]==='o0','Drawing selection changed');
    }
    check(page.objects.length===count && page.connections.length===count/10,'Projection omitted objects or connections');
    const columns=count===100?10:40;
    for(let i=0;i<count;i++){
      const moving=count===10000?i<1000:i%10===Math.floor(i/10)%10;
      const x=(i%columns)*118+16+(moving?offset:0), y=Math.floor(i/columns)*124+30;
      const item=page.objects[i];
      check(item.id==='o'+i && item.x===x && item.y===y,'Incorrect projection of o'+i);
      if(i%10===0){
        const edge=page.connections[i/10];
        check(edge.id==='e'+(i+1) && edge.from===item.id && edge.to==='o'+(i+1),'Incorrect connection from '+item.id);
      }
    }
    const x=16+offset,nextX=134+(count===10000?offset:0);
    const record={time,x,nextX,object:selection.primary,track:app.selected()};
    if(renderer==='svg'){
      const shape=surface.querySelector('[data-object="o0"] path');
      const edge=surface.querySelector('[data-edge="e1"] path');
      const box=shape.getBBox();
      check(box.x===x && box.y===30 && box.width===76 && box.height===56,'Wrong SVG node');
      const route=edge.getAttribute('d').split('M')[1].trim().split(/\s*L/);
      check(route[0]===(x+76)+',58' && route.at(-1)===nextX+',58','Wrong SVG connection '+route);
      record.route=route;
    }else{
      const bitmap=surface.querySelector('canvas');
      const ctx=bitmap.getContext('2d');
      const pixel=(x,y)=>Array.from(ctx.getImageData(Math.floor(x*.25),Math.floor(y*.25),1,1).data);
      record.inside=pixel(x+8,46);
      // At x=4 use the right margin, above the connection label and its leader.
      record.outside=pixel(x<8?x+84:x-8,38);
      check(record.inside.join(',')==='219,234,254,255' && record.outside[3]===0,
        'Canvas node missing or misplaced '+JSON.stringify(record));
    }
    checks.push(record);
  }
  return {revision:studio.revision,edits:studio.past.length,checks};
}

// After reload, exercise first, middle and last objects without another save.
async function additions(page,saved){
  const list=page.locator('ui-playback-track-list'), records=[];
  await list.locator('summary').press('Enter');
  for(const index of [0,5000,9999]){
    const target='o'+index;
    await list.locator('[data-target-search]').fill(target);
    await list.locator('[data-target-object]').selectOption(JSON.stringify(['test',target]));
    await list.locator('[data-target]').selectOption(JSON.stringify(['test',target,'y']));
    await list.locator('[data-edit=add-track]').press('Enter');
    // Track selection is published after the application accepts the edit and renders.
    await page.waitForFunction(()=>{
      const app=window.studio;
      return app.workspace().past.length===1 && app.selected()===app.frame().scene.tracks.at(-1)?.id;
    });
    const added=await page.evaluate(()=>{
      const app=window.studio, ws=app.workspace();
      return {track:app.frame().scene.tracks.at(-1),selected:app.selected(),edits:ws.past.length};
    });
    assert.equal(added.edits,1);
    assert.equal(added.selected,added.track.id);
    assert.equal(added.track.pageId,'test');
    assert.equal(added.track.target,target);
    assert.equal(added.track.property,'y');
    assert.deepEqual(added.track.keys,[{timeMs:0,value:Math.floor(index/40)*124+30}]);
    records.push(added);
    await page.locator('header [data-action=undo]').press('Enter');
    assert.equal(hash(await page.evaluate(()=>window.project())),saved);
  }
  return records;
}

async function run(browser,url,count,renderer){
  const page=await browser.newPage(context);
  const actor=randomUUID(), base=new URL('/fixture/integration/'+actor+'/playback-product/',url).href;
  const errors=[], posts=[], rounds=[];
  const row={count,renderer,rounds,errors};
  result.runs.push(row);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
  page.on('request',request=>{if(request.method()==='POST')posts.push(request.url());});
  async function control(data){assert.equal((await page.request.put(base+'control',{data})).status(),200);}
  async function summary(){
    const response=await page.request.get(base+'summary');
    try{assert.equal(response.status(),200);return await response.json();}
    finally{await response.dispose();}
  }
  try{
    const {expected,scene}=await prepareStudio(page,url,actor,row);
    for(let round=0;round<=settings.rounds;round++){
      const direction=round%2===0?-1:1;
      scene.name='Run '+round;
      await page.evaluate(name=>window.studio.edit({type:'update-scene',sceneId:'move',name,durationMs:6000}),scene.name);
      const digest=hash(JSON.stringify(expected));
      assert.equal(hash(await page.evaluate(()=>window.project())),digest);
      await control({hold:'delivery'});
      let timed;
      try{
        await page.locator('[data-save]').click();
        await expect.poll(async()=>(await summary()).waiting).toBe('delivery');
        timed=await page.evaluate(measure,{...settings,direction,renderer});
        const state=await summary();
        assert.equal(state.waiting,'delivery');
        assert.equal(state.effects,round+1);
        assert.equal(state.posts,round+1);
        assert.equal(hash(JSON.stringify(state.document)),digest);
      }finally{await control({release:true});}
      await page.waitForFunction(()=>!window.studio.session().pending() && !window.studio.session().dirty() &&
        window.studio.phase()==='succeeded',null,{timeout:15000});
      assert.equal(posts.length,round+1);
      assert.equal(hash(await page.evaluate(()=>window.project())),digest);
      const samples={direction,digest,posts:posts.length,
        response:stats(timed.responses),
        frame:stats(timed.commits.slice(1).map((v,i)=>v.elapsed-timed.commits[i].elapsed)),
        clock:stats(timed.commits.map(v=>Math.abs(v.elapsed-v.distance)))};
      if(!round)row.warmup=samples;
      else rounds.push({...samples,...timed});
    }
    row.proof=await page.evaluate(proof,{count,renderer,rounds:settings.rounds+1});
    assert.equal(hash(await page.evaluate(()=>window.project())),hash(JSON.stringify(expected)));
    await page.evaluate(()=>{
      window.before=window.studio.workspace().drawing.session;
      window.studio.request('reload');
    });
    await page.waitForFunction(()=>!window.studio.reading() && window.before!==window.studio.workspace().drawing.session);
    row.reloaded=hash(await page.evaluate(()=>window.project()));
    assert.equal(row.reloaded,hash(JSON.stringify(expected)));
    if(count===10000)row.additions=await additions(page,row.reloaded);
    const final=await summary();
    assert.equal(final.posts,settings.rounds+1);
    assert.equal(final.effects,settings.rounds+1);
    assert.equal(hash(JSON.stringify(final.document)),row.reloaded);
    await page.evaluate(()=>window.release());
    await expect(page.locator('fixture-app main')).toHaveCount(0);
    assert.equal(posts.length,settings.rounds+1);
    assert.deepEqual(errors,[]);
    if(!smoke){
      row.measured={
        response:stats(rounds.flatMap(r=>r.responses)),
        frame:stats(rounds.flatMap(r=>r.commits.slice(1).map((v,i)=>v.elapsed-r.commits[i].elapsed))),
        clock:stats(rounds.flatMap(r=>r.commits.map(v=>Math.abs(v.elapsed-v.distance)))),
      };
      row.withinBudget=count===10000?null:row.measured.frame.p95<=34 && row.measured.response.p95<=100;
    }
    console.log(count,renderer,JSON.stringify(row.geometry),JSON.stringify(row.measured??'smoke'));
  }finally{await page.close();}
}

await mkdir(output);
try{
  await studioBundle(repository,async(root,bundle)=>{
    result.chunks=inventory(root,bundle).map(({sha256,bytes})=>({sha256,bytes}));
    await withApplication(root,bundle,'/catalog/integration/editor',async url=>{
      const browser=await chromium.launch({channel:'chromium'});
      result.browser=browser.version();
      result.load=loadavg();
      try{
        for(const count of [100,1000,10000]){
          for(const renderer of ['svg','canvas'])await run(browser,url,count,renderer);
          const [a,b]=result.runs.slice(-2);
          assert.equal(a.source,b.source);
          assert.deepEqual(a.geometry,b.geometry);
          assert.equal(a.reloaded,b.reloaded);
        }
        result.complete=true;
        if(!smoke && result.runs.some(row=>row.withinBudget===false))process.exitCode=1;
      }finally{await browser.close();}
    });
  });
}finally{
  await json(resolve(output,'studio.json'),result);
}
