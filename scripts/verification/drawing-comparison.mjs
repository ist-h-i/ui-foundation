// node scripts/verification/drawing-comparison.mjs --url http://127.0.0.1:4304 --output <new.json>
//   [--konva <konva/konva.min.js>] [--count 100,1000,10000] [--scene rect,mixed] [--renderer svg,canvas,konva]
//   [--rounds-10000 5] [--steps-10000 40] [--quick]
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {open,readFile} from 'node:fs/promises';
import {arch,cpus,loadavg,platform,release,totalmem} from 'node:os';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {chromium} from '@playwright/test';

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const context = {
  viewport:{width:1280,height:900}, deviceScaleFactor:1, locale:'ja-JP', timezoneId:'Asia/Tokyo',
  reducedMotion:'no-preference',serviceWorkers:'block',
};
export const operations = ['select','move','multiMove','scale','rotate','zoom','pan','batch'];

export function plan(options) {
  const choose = (key,all) => {
    const values = options[key]?.split(',') ?? all;
    assert.ok(values.every(value=>all.includes(value)) && new Set(values).size===values.length,'Invalid --'+key);
    return values;
  };
  const renderers = choose('renderer',options.konva ? ['svg','canvas','konva'] : ['svg','canvas']);
  const counts = choose('count',['100','1000','10000']);
  const scenes = choose('scene',['rect','mixed']);
  const rounds = Number(options['rounds-10000'] ?? 5), steps=Number(options['steps-10000'] ?? 40);
  assert.ok(Number.isSafeInteger(rounds) && rounds>0,'--rounds-10000 must be a positive integer');
  assert.ok(Number.isSafeInteger(steps) && steps>0 && steps%operations.length===0,'--steps-10000 must be a positive multiple of 8');
  const tasks = [];
  let shift = 0;
  for (const count of counts.map(Number)) for (const scene of scenes) {
    for (let i=0;i<renderers.length;i++) tasks.push({
      count, scene, renderer:renderers[(i+shift)%renderers.length], warmups:options.quick?0:1,
      rounds:options.quick?1:count===10000?rounds:5, steps:options.quick?8:count===10000?steps:40,
    });
    shift++;
  }
  return tasks;
}

const metric = n => Number.isFinite(n) && n>=0;
export function verifySamples(samples,steps) {
  assert.equal(samples.length,steps);
  for (const [i,s] of samples.entries()) {
    assert.equal(s.operation,operations[i%operations.length]);
    assert.ok(metric(s.response) && s.frames.length && s.frames.every(metric));
    assert.ok(s.timestamps.length===s.frames.length && s.timestamps.every(metric));
  }
}
function stats(values) {
  assert.ok(values.length && values.every(metric));
  const sorted = values.sort((a,b)=>a-b);
  const rank = q=>sorted[Math.ceil(q*values.length)-1];
  return {n:values.length,p50:rank(.5),p95:rank(.95)};
}
export function summarizeDrawing(rounds) {
  const measured = rounds.filter(r=>r.phase==='measure');
  const samples = measured.flatMap(r=>r.samples);
  const describe = list => ({
    response:stats(list.map(s=>s.response)),
    frame:stats(list.flatMap(s=>s.frames)),
    rafTimestamp:stats(list.flatMap(s=>s.timestamps)),
    updatedFrame:stats(list.map(s=>s.frames.reduce((sum,n)=>sum+n,0))),
  });
  return {...describe(samples),
    heapAfterBytes:stats(measured.map(r=>r.after.usedSize)),
    byOperation:Object.fromEntries(operations.map(op=>[op,describe(samples.filter(s=>s.operation===op))]))};
}

async function loadKonva(path) {
  const bytes = await readFile(path);
  const {name,version} = JSON.parse(await readFile(resolve(dirname(path),'package.json'),'utf8'));
  const sha256=sha(bytes);
  assert.equal(name,'konva');
  assert.equal(version,'10.14.0');
  assert.equal(sha256,'e5d23c1d944b30795d309ef557691f7f6d35391946610154193c1ab994f6f49b');
  return {content:bytes.toString(),metadata:{name,version,sha256,bytes:bytes.length}};
}

// Runs only in the reference page. Reconcile Konva's retained scene using the surface's culled display list.
// The surface still owns picking, selection, handles, keyboard input, history and all application state.
function installKonva() {
  const K = window.Konva;
  K.autoDrawEnabled=false;
  window.__drawingFactory = canvas => {
    const container = document.createElement('div');
    container.style.cssText='position:absolute;inset:0;pointer-events:none;direction:ltr;overflow:hidden';
    container.setAttribute('aria-hidden','true');
    container.dataset.reference='konva';
    canvas.after(container);
    const stage=new K.Stage({container,width:1,height:1,listening:false});
    const layer=new K.Layer({listening:false});
    stage.add(layer);
    const retained=new Map();
    let previous;
    function make(item) {
      const group=new K.Group({listening:false});
      const body=new K.Path({lineJoin:'round',lineCap:'round',perfectDrawEnabled:false});
      group.add(body);
      const entry = {group,body};
      if (item.ink.markers) {
        entry.markers=new K.Path({strokeEnabled:false});
        group.add(entry.markers);
      }
      if (item.ink.lines.length) {
        // Use the editor's exact text metrics and baselines, without a second text layout.
        group.add(new K.Shape({sceneFunc(ctx) {
          const {ink,route}=entry.item;
          if (route) {
            ctx.setAttr('fillStyle',previous.paper);
            const {x,y,width,height}=route.label;
            ctx.fillRect(x,y,width,height);
          }
          ctx.setAttr('font',ink.fontSize+'px '+previous.font);
          ctx.setAttr('textAlign',ink.align);
          ctx.setAttr('fillStyle',previous.text);
          ink.lines.forEach((line,i)=>ctx.fillText(line,ink.textOrigin.x,ink.textOrigin.y+i*ink.fontSize*1.25));
        }}));
      }
      layer.add(group);
      return entry;
    }
    function update(entry,item) {
      const {ink,object}=item;
      const x=object ? object.x+object.width/2 : 0;
      const y=object ? object.y+object.height/2 : 0;
      entry.item=item;
      entry.group.setAttrs({x,y,offsetX:x,offsetY:y,rotation:object?.rotation??0,opacity:ink.opacity});
      entry.body.setAttrs({data:ink.path,stroke:ink.stroke,strokeWidth:ink.strokeWidth,
        strokeEnabled:ink.strokeWidth>0,fillEnabled:ink.fill!=='none',fill:ink.fill==='none'?undefined:ink.fill});
      entry.markers?.setAttrs({data:ink.markers,fill:ink.stroke});
    }
    return {
      paint(frame) {
        const {items,width,height,viewport:v}=frame;
        const last=previous;
        previous=frame;
        if (last && last.width===width && last.height===height && last.viewport===v &&
          last.font===frame.font && last.text===frame.text && last.paper===frame.paper &&
          items.length===last.items.length && items.every((item,i)=>item===last.items[i])) return;
        if (stage.width()!==width || stage.height()!==height) stage.size({width,height});
        layer.setAttrs({x:v.x,y:v.y,scaleX:v.zoom,scaleY:v.zoom});
        const active=new Set(items.map(i=>i.id));
        for (const [id,entry] of retained) if (!active.has(id)) {
          entry.group.destroy();
          retained.delete(id);
        }
        items.forEach((item,index)=>{
          let entry=retained.get(item.id);
          if (!entry) retained.set(item.id,entry=make(item));
          if (entry.item!==item) update(entry,item);
          if (entry.group.zIndex()!==index) entry.group.zIndex(index);
        });
        layer.draw();
        container.dataset.visible=String(retained.size);
      },
      destroy() {
        stage.destroy();
        retained.clear();
        container.remove();
        previous=undefined;
      },
    };
  };
}

// All timed work stays in the page. A cycle uses a visible target, including when minimum zoom clips most of the page.
async function prepare(task) {
  const app=window.__drawing;
  await document.fonts.ready;
  const tick=()=>new Promise(resolve=>requestAnimationFrame(stamp=>resolve({stamp,time:performance.now()})));
  await tick(); await tick();
  const surface=document.querySelector('ui-drawing-surface [data-surface]');
  const main=document.querySelector('main'), paper=surface.querySelector('[data-paper]');
  const original=app.state(), initial=app.page();
  const box=app.surface().contentSize();
  const renderer = task.renderer==='svg'?'svg':'canvas';
  const konva=surface.querySelector('[data-reference=konva]');
  if (window.devicePixelRatio!==1 || !box.width || !box.height || initial.objects.length!==task.count ||
    initial.connections.length!==(task.scene==='rect'?0:task.count/10) ||
    surface.dataset.renderer!==renderer || !!konva!==(task.renderer==='konva') ||
    (konva && window.Konva?.version!=='10.14.0')) throw new Error('Unexpected fixture or renderer');
  function near(o,v) {
    const x=(o.x+o.width/2)*v.zoom+v.x-box.width/2;
    const y=(o.y+o.height/2)*v.zoom+v.y-box.height/2;
    return {distance:Math.hypot(x,y),visible:Math.abs(x)<box.width/2-12 && Math.abs(y)<box.height/2-12};
  }
  const candidates=initial.objects.map((o,i)=>({...near(o,original.viewport),i})).filter(o=>o.visible)
    .sort((a,b)=>a.distance-b.distance);
  if (candidates.length<3) throw new Error('No visible three-object group');
  const first=candidates.find(c=>c.i%10===0)??candidates[0];
  const targets=[first,...candidates.filter(c=>c!==first).slice(0,2)].map(c=>c.i);
  const ids=targets.map(i=>initial.objects[i].id);
  const digest=async page=>{
    // The page UUID is session-specific. All artwork, IDs, layers, text, connections and ordering are included.
    const bytes=new TextEncoder().encode(JSON.stringify({...page,id:'page'}));
    const hash=await crypto.subtle.digest('SHA-256',bytes);
    return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
  };
  const done = state => app.surface().state()===state && main.dataset.revision===String(state.revision) &&
    main.dataset.selected===state.selection.ids.join(',') && surface.dataset.renderer===renderer &&
    Number(paper.getAttribute('x'))===state.viewport.x && Number(paper.getAttribute('y'))===state.viewport.y &&
    Number(main.dataset.zoom)===state.viewport.zoom;
  async function reset() {
    app.session().state.set(original);
    await tick(); await tick();
    if (!done(original) || app.notice()) throw new Error('Initial editor state not restored');
  }
  const close=(a,b)=>Math.abs(a-b)<1e-6;
  async function measure(steps,operations) {
    const samples=[];
    let previous=await tick();
    for (let i=0;i<steps;i++) {
      const operation=operations[i%operations.length], direction=Math.floor(i/operations.length)%2===0?1:-1;
      const before=app.state(), v=before.viewport, prior=app.page().objects;
      const factor=direction>0?1.05:1/1.05, degrees=direction*8;
      const opacity=direction>0?.75:1;
      const start=performance.now();
      switch(operation) {
        case 'select': app.handle({type:'select',ids:[ids[0]]}); break;
        case 'move': app.handle({type:'move',dx:direction*4,dy:direction*2}); break;
        case 'multiMove':
          app.handle({type:'select',ids});
          app.handle({type:'move',dx:direction*3,dy:direction*2});
          break;
        case 'scale': app.handle({type:'scale',factor}); break;
        case 'rotate': app.handle({type:'rotate',degrees}); break;
        case 'zoom': app.surface().zoomAt(original.viewport.zoom*(direction>0?1.08:1)); break;
        case 'pan': app.handle({type:'viewport',viewport:{...v,x:v.x+direction*8,y:v.y+direction*4}}); break;
        case 'batch': app.handle({type:'update',changes:prior.map(o=>({id:o.id,changes:{opacity}}))}); break;
        default: throw new Error('Unknown operation');
      }
      const state=app.state();
      if (state===before || app.notice()) throw new Error('Rejected '+operation+' '+app.notice());
      const frames=[],timestamps=[];
      do {
        const marker=await tick();
        // Under load the browser may timestamp a frame well before the callback runs.
        frames.push(marker.time-previous.time);
        timestamps.push(marker.stamp-previous.stamp);
        previous=marker;
        if (performance.now()-start>15000) throw new Error('Renderer timeout on '+operation);
      } while (!done(state));
      const response=performance.now()-start;
      const after=app.page().objects;
      const isOne=operation==='select'||operation==='move';
      const changed=['move','multiMove','scale','rotate','batch'].includes(operation);
      if (state.selection.ids.join(',')!==(isOne?ids[0]:ids.join(',')) ||
        state.revision!==before.revision+Number(changed) || after.length!==initial.objects.length)
        throw new Error('Incorrect state on '+operation);
      for (const [j,index] of targets.entries()) {
        const o=prior[index],n=after[index];
        if (!near(n,state.viewport).visible || n.id!==ids[j] ||
          (operation==='move'&&!close(n.x,o.x+(j?0:4*direction))) ||
          (operation==='multiMove'&&!close(n.x,o.x+3*direction)) ||
          (operation==='scale'&&!close(n.width,o.width*factor)) ||
          (operation==='rotate'&&!close(n.rotation,(o.rotation+degrees+360)%360)) ||
          (operation==='zoom'&&state.viewport.zoom===v.zoom) ||
          (operation==='pan'&&state.viewport.x!==v.x+8*direction) ||
          (operation==='batch'&&n.opacity!==opacity)) throw new Error('Missing effect for '+n.id+' on '+operation);
      }
      samples.push({operation,response,frames,timestamps});
    }
    const opacity=Math.ceil(steps/operations.length)%2?.75:1;
    if (!app.page().objects.every(o=>o.opacity===opacity)) throw new Error('Incomplete batch');
    return samples;
  }
  async function outcome() {
    const state=app.state();
    return {document:await digest(app.page()),viewport:state.viewport,selected:state.selection.ids,revision:state.revision};
  }
  // Pixel readback is deliberately after the last timed sample to avoid changing Canvas acceleration mid-run.
  function ink() {
    if (renderer==='svg') return {visible:surface.querySelectorAll('g[data-object],g[data-edge]').length};
    const canvas=konva?konva.querySelector('canvas'):surface.querySelector(':scope > canvas');
    const bytes=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
    let pixels=0;
    for (let i=3;i<bytes.length;i+=4) if (bytes[i]) pixels++;
    return {pixels,visible:konva ? Number(konva.dataset.visible) : undefined};
  }
  window.__drawingProbe={reset,measure,outcome,ink};
  return {document:await digest(initial),viewport:original.viewport,box,ids,visibleCentres:candidates.length};
}

async function bounded(promise,ms) {
  let timer;
  try {
    return await Promise.race([promise,new Promise((_,reject)=>{
      timer=setTimeout(()=>reject(new Error('Drawing probe timed out')),ms);
    })]);
  } finally {
    clearTimeout(timer);
  }
}

async function memory(cdp) {
  const [heap,dom] = await Promise.all([cdp.send('Runtime.getHeapUsage'),cdp.send('Memory.getDOMCounters')]);
  assert.ok(metric(heap.usedSize) && heap.usedSize>0);
  return {...heap,...dom};
}

async function run(browser,url,task,external,quick) {
  const page=await browser.newPage(context);
  const cdp=await page.context().newCDPSession(page);
  const errors=[],assets=[];
  task.loadAverage=loadavg();
  task.results=[];
  task.errors=errors;
  try {
    page.setDefaultTimeout(30_000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{ if (m.type()==='error') errors.push(m.text()); });
    page.on('response',response=>{
      const {pathname}=new URL(response.url());
      if (/\.(css|js)$/.test(pathname)) assets.push(response.body().then(bytes=>({pathname,bytes:bytes.length,sha256:sha(bytes)}))
        .catch(e=>{errors.push(e.message);return {pathname};}));
    });
    await page.route('**/*',route=>{
      const request=route.request();
      if (new URL(request.url()).origin===url.origin && request.method()==='GET') return route.continue();
      errors.push('Unexpected request origin or method');
      return route.abort();
    });
    if (task.renderer==='konva') await page.addInitScript({content:external.content+'\n;('+installKonva.toString()+')();'});
    const target=new URL('/catalog/drawing',url);
    target.search=new URLSearchParams({measure:1,count:task.count,scene:task.scene,renderer:task.renderer==='svg'?'svg':'canvas'});
    await page.goto(target.href);
    await page.waitForFunction(()=>window.__drawing!==undefined);
    task.initial=await bounded(page.evaluate(prepare,task),30_000);
    for (let n=0;n<task.warmups+task.rounds;n++) {
      const phase=quick?'quick':n<task.warmups?'warmup':'measure';
      await bounded(page.evaluate(()=>window.__drawingProbe.reset()),30_000);
      const before=await memory(cdp);
      const samples=await bounded(page.evaluate(({steps,operations})=>window.__drawingProbe.measure(steps,operations),
        {steps:task.steps,operations}),30_000+task.steps*2_000);
      const after=await memory(cdp);
      verifySamples(samples,task.steps);
      const outcome=await page.evaluate(()=>window.__drawingProbe.outcome());
      if (task.outcome) assert.deepEqual(outcome,task.outcome,'Nonrepeatable outcome');
      task.outcome=outcome;
      task.results.push({phase,before,after,samples});
      if (errors.length) throw new Error('Browser error during '+phase);
    }
    task.ink=await page.evaluate(()=>window.__drawingProbe.ink());
    assert.ok(task.renderer==='svg' || task.ink.pixels>0,'No painted pixels');
    assert.ok(task.renderer==='canvas' || task.ink.visible>=3,'No visible display list');
    const files=(await Promise.all(assets)).sort((a,b)=>a.pathname.localeCompare(b.pathname));
    assert.ok(files.some(f=>f.pathname==='/main.js') && files.some(f=>f.pathname==='/styles.css'));
    task.assetHash=sha(JSON.stringify(files));
    if (!quick) task.summary=summarizeDrawing(task.results);
    return files;
  } catch (error) {
    errors.push(error.message);
    return [];
  } finally {
    await page.close();
  }
}

async function main() {
  const {values} = parseArgs({options:{
    url:{type:'string',default:'http://127.0.0.1:4304'}, output:{type:'string'}, konva:{type:'string'},
    count:{type:'string'}, scene:{type:'string'}, renderer:{type:'string'}, quick:{type:'boolean',default:false},
    'rounds-10000':{type:'string'},'steps-10000':{type:'string'},
  }});
  const tasks=plan(values);
  const origin=new URL(values.url);
  assert.ok(origin.protocol==='http:' && ['127.0.0.1','localhost','[::1]'].includes(origin.hostname) &&
    !origin.username && !origin.password,'Use a local fixture URL');
  assert.ok(values.output?.endsWith('.json'),'Provide --output <new.json>');
  const external=values.konva?await loadKonva(values.konva):null;
  const report={
    scope:'Synthetic catalog intents. A cycle selects one visible object, moves it, selects and moves three, scales and rotates three, zooms, pans and changes opacity on all objects.',
    protocol:'One page per case. Original state restored between rounds. Measurements include the application and model. Only the reference page receives Konva. Its retained groups, paths and label painter consume the same culled display list.',
    units:'ms, nearest rank. response = dispatch to first rAF observing synchronized model and surface. frame = interval between actual rAF callbacks. rafTimestamp = interval between browser-supplied frame timestamps. updatedFrame = elapsed between synchronized callbacks. Heap is in bytes.',
    limitations:'No hardware input, compositor completion or GPU memory. DevTools heap usage is sampled without forcing GC. On large pages the minimum zoom clips offscreen objects. Host load and browser scheduling can vary.',
    kind:values.quick?'quick':tasks.some(t=>t.steps<40 || t.rounds<5)?'reduced':'comparison',
    context, operations, external:external?.metadata??null,
    host:{cpu:cpus()[0]?.model,logical:cpus().length,os:platform(),release:release(),arch:arch(),memoryBytes:totalmem(),node:process.version,
      channel:'chromium',headless:true},
    scriptSha256:sha(await readFile(new URL(import.meta.url))),
    start:new Date().toISOString(),runs:[],complete:false,
  };
  const output=await open(values.output,'wx');
  let browser;
  try {
    browser=await chromium.launch({channel:'chromium',headless:true});
    report.host.browser=browser.version();
    const pairs=new Map();
    for (const task of tasks) {
      report.runs.push(task);
      const files=await run(browser,origin,task,external,values.quick);
      if (!task.errors.length) {
        report.assets??=files;
        if (task.assetHash!==sha(JSON.stringify(report.assets))) task.errors.push('Different fixture bundle');
        const key=task.scene+'/'+task.count;
        const fingerprint=JSON.stringify([task.initial,task.outcome]);
        if (pairs.has(key) && pairs.get(key)!==fingerprint) task.errors.push('Unmatched input or output across renderers');
        pairs.set(key,fingerprint);
      }
      console.log(task.scene,task.count,task.renderer,task.errors.length?task.errors:'ok',task.summary?.response??'');
    }
    report.complete=report.runs.every(t=>!t.errors.length) && report.runs.length===tasks.length;
    if (!report.complete) process.exitCode=1;
  } finally {
    report.end=new Date().toISOString();
    try { await output.writeFile(JSON.stringify(report)+'\n'); }
    finally { await output.close(); await browser?.close(); }
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) await main();
