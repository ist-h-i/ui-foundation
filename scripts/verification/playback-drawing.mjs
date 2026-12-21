// node scripts/verification/playback-drawing.mjs --url http://127.0.0.1:4305 --output <new.json> [--quick]
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {open,readFile} from 'node:fs/promises';
import {arch,cpus,loadavg,platform,release,totalmem} from 'node:os';
import {parseArgs} from 'node:util';
import {chromium} from '@playwright/test';
import {compareDrawingPixels,compareDrawingReference} from './drawing-comparison.mjs';

const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const context = {viewport:{width:1280,height:900},deviceScaleFactor:1,locale:'ja-JP',timezoneId:'Asia/Tokyo',
  reducedMotion:'no-preference',serviceWorkers:'block'};
const thresholds = {frame:34,response:100};

function stats(samples) {
  assert(samples.length && samples.every(v => Number.isFinite(v) && v>=0));
  const ordered = samples.slice().sort((a,b)=>a-b);
  const at = q => ordered[Math.ceil(q*ordered.length)-1];
  return {n:ordered.length,p50:at(.5),p95:at(.95),max:at(1)};
}

// Runs in the fixture. Only scalar DOM reads in timed rounds. Geometry and pixel checks follow.
async function attach({count,renderer}) {
  const app = window.__playbackDrawing, controller = app.controller;
  const host = document.querySelector('playback-benchmark ui-drawing-surface');
  const surface = host.querySelector('[data-surface]');
  const tick = () => new Promise(resolve => requestAnimationFrame(()=>resolve(performance.now())));
  const check = (ok,reason) => { if (!ok) throw new Error(reason); };
  const digest = async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
    x=>x.toString(16).padStart(2,'0')).join('');
  const json = value => digest(new TextEncoder().encode(JSON.stringify(value)));
  await document.fonts.ready;
  await tick(); await tick();
  const base = app.source, page = base.document.pages[0], tracks = controller.document().scenes[0].tracks;
  const moving = new Set(tracks.map(t=>t.target)), viewport = base.viewport;
  const size = app.surface().contentSize();
  check(window.devicePixelRatio===1 && size.width===1280 && size.height===900,'Unexpected viewport');
  check(page.objects.length===count && tracks.length===count/10 && moving.size===tracks.length &&
    page.connections.length===count/10 && controller.duration()===6000,'Incorrect drawing fixture');
  const visible = object=>{
    const x=viewport.x+(object.x+object.width/2)*viewport.zoom, y=viewport.y+(object.y+object.height/2)*viewport.zoom;
    return x>=0 && x<size.width && y>=0 && y<size.height;
  };
  const sync = time=>Number(host.dataset.time)===time && app.surface().state()===app.projected();
  const offset = time=>time<=3000 ? 24*(1-Math.abs(time-1500)/1500) : -12*(1-Math.abs(time-4500)/1500);
  function verify(time) {
    check(sync(time),'Display is not at requested time');
    const view=app.projected(), objects=view.document.pages[0].objects;
    check(view.history===base.history && view.contentId===base.contentId && view.revision===base.revision &&
      view.selection===base.selection && objects.length===count,'Projection mutated editing state');
    let active=0,centres=0;
    for (const [i,o] of objects.entries()) {
      const original=page.objects[i], onscreen=visible(o);
      if (onscreen) centres++;
      if (moving.has(original.id)) {
        check(onscreen && o.id===original.id && Math.abs(o.x-original.x-offset(time))<1e-7,'Wrong position for '+o.id);
        active++;
      } else check(o===original,'Unchanged object was replaced');
    }
    check(active===moving.size,'Missing visible motion');
    return centres;
  }
  const initial=await json([base.document,controller.document()]);
  const visibleCentres=verify(0);
  check(surface.dataset.renderer===renderer,'Renderer failed at startup');

  async function run({direction,span,seeks}) {
    const responses=[];
    for (let i=1;i<=seeks;i++) {
      const t=(i*2417)%6000;
      await tick();
      const before=performance.now();
      controller.seek(t);
      let done;
      do {
        done=await tick();
        check(done-before<5000,'Seek expired');
      } while (!sync(t));
      responses.push(done-before);
      verify(t);
      check(surface.dataset.renderer===renderer,'Unexpected fallback');
    }
    const origin=direction===1 ? 0 : 6000;
    controller.seek(origin);
    await tick(); await tick(); verify(origin);
    const commits=[];
    const first = renderer==='svg' ? surface.querySelector('[data-object="o0"]') : null;
    check(renderer!=='svg' || first,'Missing first SVG object');
    await new Promise((resolve,reject)=>{
      const observer=new MutationObserver(()=>{
        const now=performance.now(), time=Number(host.dataset.time), elapsed=now-start;
        const distance=(time-origin)*direction;
        // o0 is a rounded node. Its path begins at x + corner radius; reading d avoids a synchronous layout.
        const x=first ? parseFloat(first.querySelector('path').getAttribute('d').slice(1))-12 : null;
        if (!sync(time) || surface.dataset.renderer!==renderer || distance<=(commits.at(-1)?.distance??0) ||
          (first && !(Math.abs(x-page.objects[0].x-offset(time))<.001))) {
          finish(new Error('Unsynchronised playback or direction mismatch')); return;
        }
        commits.push({elapsed,distance});
        if (distance>=span) finish();
      });
      const timeout=setTimeout(()=>finish(new Error('Continuous playback timed out')),12000);
      const finish=error=>{
        clearTimeout(timeout);
        observer.disconnect();
        controller.pause();
        if (error) reject(error); else resolve();
      };
      observer.observe(host,{attributes:true,attributeFilter:['data-time']});
      const start=performance.now();
      controller.play(direction);
    });
    const paused=controller.frame().timeMs;
    await tick(); verify(paused);
    check(!controller.state().playing && commits.length>=2,'No measurable progress');
    return {direction,commits,responses};
  }

  // Compare a continuous series of Canvas frames to both fresh repaints and SVG rendered separately.
  function bitmap() {
    const image=surface.querySelector('canvas');
    const copy=document.createElement('canvas');
    copy.width=image.width; copy.height=image.height;
    const ctx=copy.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(image,0,0);
    return ctx.getImageData(0,0,copy.width,copy.height);
  }
  async function rasterize(group) {
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('width',size.width);
    svg.setAttribute('height',size.height);
    svg.setAttribute('font-weight',getComputedStyle(group).fontWeight);
    svg.append(group.cloneNode(true));
    const xml=new XMLSerializer().serializeToString(svg);
    const url=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml'}));
    try {
      const image=new Image();
      image.src=url;
      await image.decode();
      const copy=document.createElement('canvas');
      copy.width=size.width; copy.height=size.height;
      const ctx=copy.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(image,0,0);
      return ctx.getImageData(0,0,copy.width,copy.height);
    } finally { URL.revokeObjectURL(url); }
  }
  async function proof() {
    const records=[];
    const position = async t=>{ controller.seek(t); await tick(); await tick(); verify(t); };
    const times=[controller.frame().timeMs,0,750,1500,3000,4500,1500,0];
    for (const t of times) {
      if (records.length) await position(t);
      check(surface.dataset.renderer===renderer,'Fallback during paint checks');
      records.push({time:t,frame:renderer==='canvas'?bitmap():null});
    }
    const checks=[];
    for (const {time,frame} of records) {
      await position(time);
      app.canvas.set(false); await tick(); await tick();
      check(surface.dataset.renderer==='svg','Missing SVG reference');
      const elements=new Map([...surface.querySelectorAll('g[data-object]')].map(el=>[el.dataset.object,el]));
      const probes=[];
      const project=(m,x,y)=>{
        const p=new DOMPoint(x,y).matrixTransform(m);
        return [Math.floor(p.x),Math.floor(p.y)];
      };
      for (const o of app.projected().document.pages[0].objects) {
        if (!visible(o)) continue;
        const group=elements.get(o.id), path=group?.querySelector('path');
        check(path,'No visible SVG for '+o.id);
        const box=path.getBBox(), m=path.getCTM();
        const x=o.x+o.width/2, y=o.y+o.height/2, center=new DOMPoint(x,y).matrixTransform(m);
        check(Math.abs(box.x-o.x)<.01 && Math.abs(box.width-o.width)<.01 &&
          Math.abs(center.x-x*viewport.zoom-viewport.x)<.01 && Math.abs(center.y-y*viewport.zoom-viewport.y)<.01 &&
          Math.abs(m.b-Math.sin(o.rotation*Math.PI/180)*viewport.zoom)<.001,'Stale geometry for '+o.id);
        if (o.text) check(group.querySelector('text')?.textContent===o.text,'Missing label for '+o.id);
        if (!frame) continue;
        if (o.kind==='text') {
          const [left,top]=project(m,o.x,o.y), [right,bottom]=project(m,o.x+o.width,o.y+o.height);
          probes.push({type:'text',id:o.id,box:[left,top,right,bottom]});
        } else if (o.kind==='freehand' || o.kind==='bezier') {
          probes.push({type:'line',id:o.id,points:[.2,.5,.8].map(k=>{
            const p=path.getPointAtLength(k*path.getTotalLength());
            return project(m,p.x,p.y);
          })});
        } else probes.push({type:'fill',id:o.id,points:[project(m,x,o.y+o.height*.25)]});
      }
      const layer=elements.values().next().value.parentElement;
      const edges=layer.querySelectorAll('[data-edge]');
      check(edges.length && [...edges].every(g=>g.querySelector('text')?.textContent && g.querySelector('path')?.getTotalLength()>0),'Missing connections');
      if (frame) for (const edge of edges) {
        const path=edge.querySelector('path'),m=path.getCTM(),points=[];
        for(const fraction of [.25,.5,.75]) {
          const p=path.getPointAtLength(path.getTotalLength()*fraction);
          const [x,y]=project(m,p.x,p.y);
          if(x>=0 && x<frame.width && y>=0 && y<frame.height)points.push([x,y]);
        }
        if(points.length)probes.push({type:'edge',id:edge.dataset.edge,points});
      }
      const checkPoint={time,visibleCentres:verify(time),visibleEdges:edges.length,
        firstPath:layer.querySelector('[data-edge="e1"] path').getAttribute('d'),digest:await json(layer.innerHTML)};
      if (frame) {
        const reference=await rasterize(layer);
        const coverage=window.compareDrawingReference(frame,reference,probes);
        check(coverage.pixels>0 && !coverage.holes && !coverage.failed && !coverage.missing && !coverage.extra,
          'Canvas differs from SVG: '+JSON.stringify(coverage));
        app.canvas.set(true); await tick(); await tick();
        check(surface.dataset.renderer==='canvas','Missing canvas repaint');
        const repaint=window.compareDrawingPixels(frame,bitmap());
        check(repaint.pixels>0 && !repaint.changedPixels,'Canvas repaint mismatch '+JSON.stringify(repaint));
        Object.assign(checkPoint,{coverage,repaint,canvas:await digest(frame.data)});
      }
      checks.push(checkPoint);
    }
    check(initial===await json([base.document,controller.document()]),'Playback changed project');
    return checks;
  }
  window.measurePlaybackDrawing=run;
  window.provePlaybackDrawing=proof;
  return {initial,visibleCentres,active:moving.size,size,viewport};
}

async function trial(browser,url,task) {
  const page=await browser.newPage(context);
  try {
    const assets=[],errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{
      if (['script','stylesheet'].includes(r.request().resourceType())) assets.push(r.body().then(hash));
    });
    await page.addInitScript({content:'window.compareDrawingReference='+compareDrawingReference.toString()+
      ';window.compareDrawingPixels='+compareDrawingPixels.toString()+';'});
    const query=new URLSearchParams({example:'benchmark',measure:'1',count:String(task.count),renderer:task.renderer});
    await page.goto(new URL('/catalog/playback?'+query,url).href);
    await page.waitForFunction(()=>!!window.__playbackDrawing);
    const initial=await page.evaluate(attach,task);
    const client=await page.context().newCDPSession(page);
    const runs=[];
    for (let i=task.quick?1:0;i<=(task.quick?1:5);i++) {
      const samples=await page.evaluate(options=>window.measurePlaybackDrawing(options),{
        direction:i%2 ? 1 : -1,span:task.quick?550:1500,seeks:task.quick?4:20,
      });
      runs.push({phase:i?'measure':'warmup',...samples,heapAfterBytes:(await client.send('Runtime.getHeapUsage')).usedSize});
    }
    const paint=await page.evaluate(()=>window.provePlaybackDrawing());
    assert(paint[0].time>0 && paint[0].time<6000,'Missing continuously rendered checkpoint');
    for (const key of task.renderer==='svg'?['digest','firstPath']:['digest','firstPath','canvas']) {
      assert.equal(paint[1][key],paint[7][key]);
      assert.equal(paint[3][key],paint[6][key]);
      assert.notEqual(paint[3][key],paint[1][key]);
    }
    assert(assets.length);
    assert.deepEqual(errors,[]);
    const measured=runs.filter(run=>run.phase==='measure');
    const summary={
      frame:stats(measured.flatMap(r=>r.commits.slice(1).map((c,i)=>c.elapsed-r.commits[i].elapsed))),
      response:stats(measured.flatMap(r=>r.responses)),
      clockError:stats(measured.flatMap(r=>r.commits.map(c=>Math.abs(c.elapsed-c.distance)))),
      heapAfterBytes:stats(measured.map(r=>r.heapAfterBytes)),
    };
    const withinBudget=task.quick || task.count===10000 ? null :
      summary.frame.p95<=thresholds.frame && summary.response.p95<=thresholds.response;
    return {...task,initial,assetHash:hash((await Promise.all(assets)).sort().join('')),paint,runs,summary,withinBudget};
  } finally { await page.close(); }
}

const {values}=parseArgs({options:{url:{type:'string'},output:{type:'string'},quick:{type:'boolean'}}});
assert(values.output && values.url,'--url and --output are required');
const url=new URL(values.url);
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname),'Use a loopback fixture');
const file=await open(values.output,'wx');
const report={kind:values.quick?'smoke':'comparison',start:new Date().toISOString(),scriptSha256:hash(await readFile(new URL(import.meta.url))),
  host:{platform:platform(),release:release(),arch:arch(),cpu:cpus()[0]?.model,logical:cpus().length,
    memoryBytes:totalmem(),node:process.version},context,thresholds,
  units:'ms. frame: DOM time commits after Angular rendering. response: seek to first rAF observing matching state and surface. clockError: wall elapsed versus displayed distance at commit. No compositor or physical input delay. Heap sampled via CDP without forced GC.',
  complete:false,cases:[]};
let browser;
try {
  browser=await chromium.launch({channel:'chromium',headless:true});
  report.host.browser=browser.version();
  for (const count of [100,1000,10000]) {
    const pair=[];
    for (const renderer of count===1000?['canvas','svg']:['svg','canvas']) {
      const entry=await trial(browser,url,{count,renderer,quick:!!values.quick,load:loadavg()});
      assert.equal(entry.assetHash,report.cases[0]?.assetHash??entry.assetHash);
      report.cases.push(entry);
      pair.push(entry);
      const {frame,response}=entry.summary;
      console.log(count,renderer,'frame',frame.p95,'response',response.p95,'budget',entry.withinBudget);
    }
    assert.deepEqual(pair[0].initial,pair[1].initial);
    // The last live timestamp differs between runs. Compare the seven fixed seeks.
    const fixed=entry=>entry.paint.slice(1).map(p=>[p.time,p.digest]);
    assert.deepEqual(fixed(pair[0]),fixed(pair[1]));
  }
  report.complete=true;
  report.passed=values.quick?null:report.cases.every(entry=>entry.withinBudget!==false);
  if (report.passed===false) process.exitCode=1;
} finally {
  report.end=new Date().toISOString();
  await browser?.close();
  await file.writeFile(JSON.stringify(report)+'\n');
  await file.close();
}
