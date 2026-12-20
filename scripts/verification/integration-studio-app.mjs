// Shared bootstrap for the full study and the isolated editor diagnostics.
import {cp,mkdtemp,mkdir,readdir,rm,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {expect} from '@playwright/test';
import {compile,repository,hash} from './integration-browser.mjs';

export async function studioBundle(source,callback){
  await mkdir(resolve(repository,'.local'),{recursive:true});
  const root=await mkdtemp(resolve(repository,'.local/studio-'));
  const fixture='tests/fixture-app';
  try{
    await cp(resolve(source,'.ui/generated'),resolve(root,'.ui/generated'),{recursive:true});
    const files=(await readdir(resolve(source,fixture))).filter(f=>f.startsWith('playback-'));
    for(const file of [...files,'drawing-save.ts','integration/url.ts','integration/transport.ts'])
      await cp(resolve(source,fixture,file),resolve(root,fixture,file));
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
    return await callback(root,bundle);
  }finally{
    await rm(root,{force:true,recursive:true});
  }
}

export const context={viewport:{width:1280,height:900},deviceScaleFactor:1,locale:'ja-JP',
  timezoneId:'Asia/Tokyo',reducedMotion:'no-preference',serviceWorkers:'block'};

export function stats(values){
  assert(values.length && values.every(v=>Number.isFinite(v)&&v>=0));
  const sorted=values.slice().sort((a,b)=>a-b);
  const at=q=>sorted[Math.ceil(q*values.length)-1];
  return {n:values.length,p50:at(.5),p95:at(.95),max:at(1)};
}

// In-page. Read scalar values only during timing. Observe the editor's clock,
// the actual range control and the drawing input, not just the player state.
export async function measure({seeks,span,renderer,direction,pending=true}){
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
    check(surface.dataset.renderer===renderer && app.selected()==='x0','Renderer or track selection changed');
    const selected=app.display().selection;
    check(selected.primary==='o0' && selected.ids.length===1 && selected.ids[0]==='o0','Object selection changed');
    check(renderer!=='canvas' || bitmap && bitmap.isConnected && bitmap.width>0 && bitmap.height>0,'Missing canvas');
    check(renderer!=='svg' || first && first.isConnected &&
      Math.abs(parseFloat(first.querySelector('path').getAttribute('d').slice(1))-12-x)<.001,'Wrong SVG position');
    check(app.pending()===pending && app.session().dirty()===pending,'Unexpected save state');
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

export async function prepareStudio(page,url,actor,row){
  const {count,renderer}=row;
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
  return {expected,scene};
}
