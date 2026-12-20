// Destroy and re-create each real Angular view in the same JS realm. A navigation
// to a new document would implicitly drop listeners, masking cleanup failures.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {cp,mkdir,mkdtemp,readdir,rm,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {chromium,firefox,webkit,expect} from '@playwright/test';
import {compile,inventory,withApplication,repository,json} from './integration-browser.mjs';

const [output]=process.argv.slice(2);
assert.ok(output,'Expected a fresh directory');
await mkdir(output);
await mkdir(resolve(repository,'.local'),{recursive:true});
const root=await mkdtemp(resolve(repository,'.local/lifecycle-'));
const fixture='tests/fixture-app';
const screens=['business','agents','editor','analysis','site'];
const result={node:process.version,viewport:{width:320,height:850},runs:[]};

async function build(){
  await cp(resolve(repository,'.ui/generated'),resolve(root,'.ui/generated'),{recursive:true});
  const files=(await readdir(resolve(repository,fixture))).filter(f=>f.startsWith('playback-'));
  for(const file of [...files,'drawing-save.ts','integration'])
    await cp(resolve(repository,fixture,file),resolve(root,fixture,file),{recursive:true});
  await writeFile(resolve(root,'main.ts'),`
    import {createApplication} from '@angular/platform-browser';
    import {type ComponentRef,type Type} from '@angular/core';
    import {provideUiLocale} from './.ui/generated/angular/core';
    import {type PlaybackController} from './.ui/generated/angular/playback';
    import {BusinessApp} from './tests/fixture-app/integration/business';
    import {AgentsApp} from './tests/fixture-app/integration/agents';
    import {PlaybackCatalog} from './tests/fixture-app/playback-catalog';
    import {AnalysisApp} from './tests/fixture-app/integration/analysis';
    import {AnimatedStoryApp} from './tests/fixture-app/integration/site-playback';
    const views:Record<string,Type<unknown>>={business:BusinessApp,agents:AgentsApp,editor:PlaybackCatalog,
      analysis:AnalysisApp,site:AnimatedStoryApp};
    createApplication({providers:provideUiLocale({locale:'en-US',direction:'rtl'})}).then(app=>{
      const screen=location.pathname.split('/').at(-1)!;
      const host=document.querySelector('fixture-app')!;
      document.documentElement.lang='en';
      document.documentElement.style.fontSize='200%';
      host.setAttribute('dir','rtl');
      host.setAttribute('data-ui-profile','dense');
      let view:ComponentRef<unknown>, current:PlaybackController|undefined;
      const old:{clock:PlaybackController,atDestroy:string}[]=[];
      Object.assign(window,{
        mount(){
          if(!host.isConnected)document.body.appendChild(host);
          view=app.bootstrap(views[screen],host);
          const instance=view.instance;
          if(instance instanceof PlaybackCatalog)current=instance.player();
          if(instance instanceof AnimatedStoryApp || instance instanceof AnalysisApp)current=instance.clock;
        },
        detach(){
          view.destroy();
          if(current){
            if(current.state().playing)throw Error('Clock still running');
            old.push({clock:current,atDestroy:JSON.stringify(current.state())});
            current=undefined;
          }
        },
        checkClocks(){
          for(const {clock,atDestroy} of old){
            clock.seek(clock.state().timeMs===0?1000:0);
            if(JSON.stringify(clock.state())!==atDestroy)throw Error('Disposed clock accepted an update');
          }
          return {mounted:current?1:0,disposed:old.length};
        },
        release(){app.destroy();}
      });
    });`);
  return compile(root,['main.ts'],{main:'compiled/main.js'});
}

// Track long-lived browser subscriptions only. Keep native listener identity,
// capture flags and AbortSignal semantics. Local DOM handlers are out of scope.
function observe(){
  const proto=EventTarget.prototype;
  const add=proto.addEventListener,remove=proto.removeEventListener;
  const live=new Set();
  const tracked=(target,type)=>target===window?['beforeunload','hashchange','pagehide','resize','orientationchange'].includes(type):
    target===document?type==='visibilitychange':target===document.fonts?type==='loadingdone':
      target instanceof MediaQueryList && type==='change';
  function removeRecord(target,type,fn,capture){
    for(const entry of live){
      if(entry.target===target&&entry.type===type&&entry.fn===fn&&entry.capture===capture)live.delete(entry);
    }
  }
  proto.addEventListener=function(type,fn,options){
    add.call(this,type,fn,options);
    if(!fn||!tracked(this,type)||options?.once||options?.signal?.aborted)return;
    const capture=options===true||!!options?.capture;
    for(const entry of live){
      if(entry.target===this&&entry.type===type&&entry.fn===fn&&entry.capture===capture)return;
    }
    const entry={target:this,type,fn,capture};
    live.add(entry);
    if(options?.signal)add.call(options.signal,'abort',()=>live.delete(entry),{once:true});
  };
  proto.removeEventListener=function(type,fn,options){
    remove.call(this,type,fn,options);
    removeRecord(this,type,fn,options===true||!!options?.capture);
  };
  window.listeners=()=>[...live].map(item=>item.type).sort();
}

async function exercise(page,screen){
  const el=selector=>page.locator(selector);
  const enter=selector=>el(selector).press('Enter');
  const titles={business:'Request review',agents:'Travel request checks',editor:'Playback studio',
    analysis:'Inflow over time',site:'A drop of water'};
  await expect(el('h1')).toHaveText(titles[screen]);
  assert.equal(await el('h1').evaluate(e=>getComputedStyle(e).direction),'rtl');
  if(screen==='business'){
    await expect(el('[data-business]')).toHaveAttribute('data-ready','true');
    await el('[data-note=B]').fill('Review later');
    await enter('[data-detail=B]');
    await enter('[data-close-detail]');
    await expect(el('[data-detail=B]')).toBeFocused();
    await expect(el('[data-note=B]')).toHaveValue('Review later');
  }else if(screen==='agents'){
    await expect(el('[data-agents]')).toHaveAttribute('data-ready','true');
    await el('[data-comment]').fill('Keep this');
    await enter('[data-select=evidence]');
    await expect(el('[data-comment]')).toHaveValue('');
    await enter('[data-select=brief]');
    await expect(el('[data-comment]')).toHaveValue('Keep this');
  }else if(screen==='editor'){
    await enter('ui-scene-list summary');
    await el('main > details > summary').last().press('Enter');
    await expect(el('[data-reload]')).toBeEnabled();
    await el('[data-scene-name]').fill('Unapplied');
    await enter('[data-reload]');
    await expect(el('[data-proceed]')).toBeDisabled();
    await enter('[data-reveal]');
    await expect(el('[data-scene-name]')).toBeFocused();
    await expect(el('[data-scene-name]')).toHaveValue('Unapplied');
    await el('[data-scene-name]').press('Escape');
    await expect(el('main[data-drafts]')).toHaveAttribute('data-drafts','0');
  }else if(screen==='analysis'){
    await enter('[data-point="2000"]');
    await el('[data-annotation]').fill('Observation');
    await enter('[data-gap]');
    await expect(el('[data-reading]')).toHaveText('32');
    await enter('[data-live]');
    await enter('[data-point="2000"]');
    await expect(el('[data-reading]')).toHaveText('—');
    await expect(el('[data-annotation]')).toHaveValue('Observation');
  }else{
    await expect(el('[data-story-scroll]')).toHaveCount(0);
    await enter('[data-chapter=cloud]');
    await expect(el('#cloud')).toBeFocused();
    await enter('[data-chapter=rain]');
    await page.goBack();
    await expect(el('#cloud')).toBeFocused();
    await expect(page).toHaveURL(/#cloud$/);
  }
}

async function verify(page,screen,url){
  const pending=new Set(),errors=[];
  let posts=0,total=0;
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',request=>{
    if(!new URL(request.url()).pathname.startsWith('/fixture/'))return;
    pending.add(request);
    ++total;
    if(request.method()==='POST')++posts;
  });
  for(const event of ['requestfailed','requestfinished'])page.on(event,request=>pending.delete(request));
  const actor=randomUUID();
  const service=new URL('/fixture/integration/'+actor+'/business/',url);
  await page.goto(url+'?actor='+actor+'&profile=dense&lang=en&dir=rtl');
  await page.waitForFunction(()=>!!window.mount);
  await page.evaluate(observe);
  const sample=async()=>{
    await expect.poll(()=>pending.size).toBe(0);
    const counts=await page.evaluate(()=>({listeners:window.listeners(),...window.checkClocks()}));
    return {...counts,pending:pending.size,requests:total};
  };
  const cycles=[];
  for(let i=0;i<2;i++){
    await page.evaluate(()=>window.mount());
    await exercise(page,screen);
    const mounted=await sample();
    const clocks=['analysis','site','editor'].includes(screen)?1:0;
    assert.equal(mounted.mounted,clocks);
    if(clocks)assert.ok(mounted.listeners.includes('pagehide'));
    if(i)assert.deepEqual(mounted.listeners,cycles[0].mounted.listeners);
    // On the second visit, detach U1 while a real permission check is waiting.
    // Require a failed request, not a successful reply from the fixture timeout.
    const interrupt=screen==='business'&&i===1;
    const waiting=async()=> (await (await page.request.get(service+'summary')).json()).waiting;
    let held;
    if(interrupt){
      assert.ok((await page.request.put(service+'control',{data:{hold:'permissions'}})).ok());
      await page.locator('[data-refresh]').press('Enter');
      await expect.poll(waiting).toBe('permissions');
      assert.equal(pending.size,1);
      [held]=pending;
      assert.equal(held.url(),service+'permissions');
    }
    const atDetach=pending.size;
    await page.evaluate(()=>window.detach());
    const detached=await sample();
    if(interrupt){
      assert.ok(held.failure(),'Expected the pending permission request to be cancelled');
      await expect.poll(waiting).toBeNull();
    }
    // CDK's ViewportRuler is an application singleton first used by the sortable list.
    // Its two handlers may live between views, but must not accumulate or survive the app.
    const shared=screen==='business'?['orientationchange','resize']:[];
    assert.deepEqual(detached.listeners,shared);
    assert.equal(detached.disposed,(i+1)*clocks);
    assert.equal(detached.mounted,0);
    assert.equal(detached.requests,mounted.requests+atDetach);
    cycles.push({mounted,atDetach,cancelled:!!held?.failure(),detached});
  }
  await page.evaluate(()=>window.release());
  const released=await sample();
  assert.deepEqual(released.listeners,[]);
  assert.equal(posts,0);
  assert.deepEqual(errors,[]);
  return {screen,cycles,released,posts};
}

try{
  const bundle=await build();
  result.chunks=inventory(root,bundle).map(({sha256,bytes})=>({sha256,bytes}));
  for(const [engine,launcher] of Object.entries({chromium,firefox,webkit})){
    const browser=await launcher.launch(engine==='chromium'?{channel:'chromium'}:{});
    try{
      for(const screen of screens){
        await withApplication(root,bundle,'/catalog/integration/'+screen,async url=>{
          const page=await browser.newPage({viewport:result.viewport,reducedMotion:'reduce'});
          try{
            const run=await verify(page,screen,url);
            result.runs.push({engine,version:browser.version(),...run});
            console.log(engine,screen,'two mount and destroy cycles');
          }finally{await page.close();}
        });
      }
    }finally{await browser.close();}
  }
}finally{
  await json(resolve(output,'lifecycle.json'),result);
  await rm(root,{recursive:true,force:true});
}
