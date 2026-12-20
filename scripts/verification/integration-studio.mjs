// Supplemental U3 run. Same mixed projects as playback-drawing, in the editing
// application while its server has applied a save but withheld the response.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {cp,mkdir,mkdtemp,readdir,readFile,rm,writeFile} from 'node:fs/promises';
import {cpus,loadavg,release} from 'node:os';
import {resolve} from 'node:path';
import {chromium,expect} from '@playwright/test';
import {compile,hash,inventory,withApplication,repository,json} from './integration-browser.mjs';

const [output,flag,...extra]=process.argv.slice(2);
assert(output && (!flag || flag==='--smoke') && !extra.length,'Expected a fresh directory [--smoke]');
const smoke=flag==='--smoke';
const context={viewport:{width:1280,height:900},deviceScaleFactor:1,locale:'ja-JP',
  timezoneId:'Asia/Tokyo',reducedMotion:'no-preference',serviceWorkers:'block'};
const settings={smoke,rounds:smoke?0:5,seeks:smoke?2:20,span:smoke?250:1500};
const result={script:hash(await readFile(new URL(import.meta.url))),node:process.version,cpu:cpus()[0].model,os:release(),context,settings,runs:[]};

function stats(values){
  assert(values.length && values.every(v=>Number.isFinite(v)&&v>=0));
  const sorted=values.slice().sort((a,b)=>a-b);
  const at=q=>sorted[Math.ceil(q*values.length)-1];
  return {n:values.length,p50:at(.5),p95:at(.95),max:at(1)};
}

// In-page. Read scalar values only during timing. Observe the editor's clock,
// the actual range control and the drawing input, not just the player state.
async function measure({seeks,span,renderer,direction}){
  const app=window.studio, player=app.player(), main=document.querySelector('main');
  const range=main.querySelector('[data-seek]'), surface=main.querySelector('[data-stage] [data-surface]');
  const first=renderer==='svg'?surface.querySelector('[data-object="o0"]'):null;
  const bitmap=surface.querySelector('canvas');
  const check=(ok,message)=>{if(!ok)throw new Error(message);};
  const tick=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve(performance.now())));
  const sync=t=>Number(main.dataset.time)===t && player.frame().timeMs===t &&
    range.valueAsNumber===Math.round(t) && app.surface().state()===app.display();
  function verify(t){
    const x=16+(t<=3000?24*(1-Math.abs(t-1500)/1500):-12*(1-Math.abs(t-4500)/1500));
    const item=app.page().objects[0];
    check(sync(t) && item.id==='o0' && Math.abs(item.x-x)<1e-6,'Position or time out of sync');
    check(surface.dataset.renderer===renderer && app.selected()==='x0','Renderer or selection changed');
    check(renderer!=='canvas' || bitmap && bitmap.isConnected && bitmap.width>0 && bitmap.height>0,'Missing canvas');
    check(renderer!=='svg' || first && first.isConnected &&
      Math.abs(parseFloat(first.querySelector('path').getAttribute('d').slice(1))-12-x)<.001,'Wrong SVG position');
    check(app.pending() && app.session().dirty(),'Lost pending save');
  }
  const responses=[];
  for(let i=1;i<=seeks;i++){
    const t=(i*2417)%6000;
    await tick();
    const start=performance.now();
    range.valueAsNumber=t;
    range.dispatchEvent(new Event('input',{bubbles:true}));
    let end;
    do{
      end=await tick();
      check(end-start<5000,'Seek expired');
    }while(!sync(t));
    responses.push(end-start);
    verify(t);
  }
  const origin=direction===1?0:6000;
  player.seek(origin);
  await tick(); await tick();
  verify(origin);
  const commits=[];
  await new Promise((resolve,reject)=>{
    const observer=new MutationObserver(()=>{
      const elapsed=performance.now()-start;
      const t=Number(main.dataset.time), distance=(t-origin)*direction;
      try{
        verify(t);
        check(distance>(commits.at(-1)?.distance??0),'Wrong playback direction');
        commits.push({elapsed,distance});
        if(distance>=span)finish();
      }catch(error){finish(error);}
    });
    function finish(error){
      clearTimeout(timeout);
      observer.disconnect();
      player.pause();
      if(error)reject(error);else resolve();
    }
    const timeout=setTimeout(()=>finish(new Error('Playback expired')),9000);
    observer.observe(main,{attributes:true,attributeFilter:['data-time']});
    const start=performance.now();
    player.play(direction);
  });
  await tick();
  verify(player.frame().timeMs);
  check(!player.state().playing && commits.length>1,'No observable progress');
  return {responses,commits};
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
    await page.goto(url+'?example=product&actor='+actor+'&count='+count+'&renderer='+renderer);
    await page.waitForFunction(()=>window.studio && !window.studio.session().pending());
    await page.locator('[data-mode=base]').click();
    const initial=await page.evaluate(()=>{
      const app=window.studio;
      app.session().transfer.set(window.initial);
      app.request('import');
      app.select('x0');
      return window.initial;
    });
    row.source=hash(initial);
    const expected=JSON.parse(initial), drawing=expected.drawing.pages[0], scene=expected.playback.scenes[0];
    assert.equal(drawing.objects.length,count);
    assert.equal(drawing.connections.length,count/10);
    assert.equal(scene.tracks.length,count/10);
    for(const selector of ['ui-drawing-object-list','ui-drawing-inspector'])await expect(page.locator(selector)).toBeVisible();
    await page.locator('[data-mode=keys]').click();
    for(const selector of ['ui-playback-editor','ui-playback-controls','[data-stage] [data-surface]'])
      await expect(page.locator(selector)).toBeVisible();
    row.geometry=await page.evaluate(async()=>{
      const app=window.studio;
      await document.fonts.ready;
      const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      await tick(); await tick();
      app.draw({type:'viewport',viewport:{x:0,y:0,zoom:.25}});
      await tick(); await tick();
      const {width,height}=app.surface().contentSize(), viewport=app.display().viewport;
      const moving=new Set(app.frame().scene.tracks.map(track=>track.target));
      const visible=app.page().objects.filter(o=>{
        const x=viewport.x+(o.x+o.width/2)*viewport.zoom, y=viewport.y+(o.y+o.height/2)*viewport.zoom;
        return x>=0 && x<width && y>=0 && y<height;
      });
      return {width,height,viewport,visible:visible.length,moving:moving.size,
        visibleMoving:visible.filter(o=>moving.has(o.id)).length};
    });
    assert.equal(row.geometry.moving,count/10);
    assert(row.geometry.visibleMoving>0);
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
    await page.evaluate(()=>{
      window.before=window.studio.workspace().drawing.session;
      window.studio.request('reload');
    });
    await page.waitForFunction(()=>!window.studio.reading() && window.before!==window.studio.workspace().drawing.session);
    row.reloaded=hash(await page.evaluate(()=>window.project()));
    assert.equal(row.reloaded,hash(JSON.stringify(expected)));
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
await mkdir(resolve(repository,'.local'),{recursive:true});
const root=await mkdtemp(resolve(repository,'.local/studio-'));
const fixture='tests/fixture-app';
try{
  await cp(resolve(repository,'.ui/generated'),resolve(root,'.ui/generated'),{recursive:true});
  const files=(await readdir(resolve(repository,fixture))).filter(f=>f.startsWith('playback-'));
  for(const file of [...files,'drawing-save.ts','integration/url.ts','integration/transport.ts'])
    await cp(resolve(repository,fixture,file),resolve(root,fixture,file));
  await writeFile(resolve(root,'main.ts'),`
    import {createApplication} from '@angular/platform-browser';
    import {createComponent} from '@angular/core';
    import {PlaybackCatalog} from './tests/fixture-app/playback-catalog';
    import {PlaybackBenchmark} from './tests/fixture-app/playback-benchmark';
    import {playbackProject} from './.ui/generated/angular/playback-drawing';
    createApplication().then(app=>{
      const generator=createComponent(PlaybackBenchmark,{environmentInjector:app.injector});
      const initial=JSON.stringify({version:1,drawing:generator.instance.source.document,
        playback:generator.instance.controller.document()});
      generator.destroy();
      const studio=app.bootstrap(PlaybackCatalog).instance;
      Object.assign(window,{studio,initial,project:()=>JSON.stringify(playbackProject(studio.workspace())),
        release:()=>app.destroy()});
    });`);
  const bundle=await compile(root,['main.ts'],{main:'compiled/main.js'});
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
}finally{
  await json(resolve(output,'studio.json'),result);
  await rm(root,{force:true,recursive:true});
}
