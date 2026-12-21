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

// Full frames and dirty clips can rasterize the same antialiased boundary differently.
// Report every byte-level difference. Only alpha boundaries may vary by up to 1/8. Never permit an empty or opaque pixel to change coverage class.
export function compareDrawingPixels(frame,fresh) {
  if (frame.width!==fresh.width || frame.height!==fresh.height) throw new Error('Repaint dimensions changed');
  const {width,height}=frame;
  const actual=frame.data, expected=fresh.data;
  if (!width || !height || actual.length!==width*height*4 || expected.length!==actual.length) throw new Error('Incomplete raster');
  let pixels=0,rawDifferences=0,edgeDifferences=0,maxDelta=0,firstMismatch;
  for (let i=0;i<actual.length;i+=4) {
    const a=actual[i+3], b=expected[i+3];
    if (a) pixels++;
    if (a===b && actual[i]===expected[i] && actual[i+1]===expected[i+1] && actual[i+2]===expected[i+2]) continue;
    rawDifferences++;
    let delta=Math.abs(a-b);
    for (let k=i;k<i+3;k++) delta=Math.max(delta,Math.abs(actual[k]*a-expected[k]*b)/255);
    maxDelta=Math.max(maxDelta,delta);
    if (a>0 && b>0 && (a===255)===(b===255) && delta<=255/8) {
      const x=(i/4)%width;
      if ((x && expected[i-4+3]!==b) || (x<width-1 && expected[i+4+3]!==b) ||
          (i>=width*4 && expected[i-width*4+3]!==b) || (i+width*4<expected.length && expected[i+width*4+3]!==b)) {
        edgeDifferences++;
        continue;
      }
    }
    firstMismatch??={x:i/4%width,y:Math.floor(i/4/width),
      actual:Array.from(actual.slice(i,i+4)),expected:Array.from(expected.slice(i,i+4)),
      neighbours:[-width,-1,1,width].map(d=>Array.from(expected.slice(i+d*4,i+d*4+4)))};
  }
  return {pixels,rawDifferences,edgeDifferences,maxDelta,changedPixels:rawDifferences-edgeDifferences,
    ...(firstMismatch?{firstMismatch}:{})};
}

// The SVG is an independent rendering of the drawing layer, excluding the paper and selection overlay.
// Permit one backing pixel of antialias displacement on thin ink, but never a hole in a solid interior.
export function compareDrawingReference(frame,reference,probes) {
  const {width,height}=frame;
  if (reference.width!==width || reference.height!==height) throw new Error('SVG reference dimensions changed');
  const actual=frame.data, expected=reference.data;
  if (!width || !height || actual.length!==width*height*4 || expected.length!==actual.length) throw new Error('Incomplete SVG reference');
  const result={pixels:0,missing:0,extra:0,holes:0,failed:0,probes:{fill:0,line:0,text:0,edge:0}};
  function near(data,x,y,min,all=false) {
    for (let j=Math.max(0,y-1);j<=Math.min(height-1,y+1);j++) {
      for (let i=Math.max(0,x-1);i<=Math.min(width-1,x+1);i++) {
        const covered=data[(j*width+i)*4+3]>=min;
        if (all && !covered) return false;
        if (!all && covered) return true;
      }
    }
    return all;
  }
  for (let i=3;i<expected.length;i+=4) {
    const a=actual[i], b=expected[i];
    if (b) result.pixels++;
    if (b>=64 && a<8) {
      const x=(i>>2)%width, y=Math.floor((i>>2)/width);
      if (b>=128 && near(expected,x,y,128,true)) result.holes++;
      else if (!near(actual,x,y,8)) result.missing++;
    }
    if (a>=64 && b<8 && !near(expected,(i>>2)%width,Math.floor((i>>2)/width),8)) result.extra++;
  }
  function matched(probe) {
    if (probe.type==='text') {
      const [x0,y0,x1,y1]=probe.box;
      let a=0,b=0;
      for (let y=Math.max(y0,0);y<Math.min(y1,height);y++) for (let x=Math.max(x0,0);x<Math.min(x1,width);x++) {
        const i=(y*width+x)*4+3;
        a+=actual[i]; b+=expected[i];
      }
      return b>0 && a>=b/2;
    }
    return probe.points.length && probe.points.every(([x,y])=>{
      if (x<0 || x>=width || y<0 || y>=height) return false;
      if (probe.type!=='fill') return near(expected,x,y,8) && near(actual,x,y,8);
      const i=(y*width+x)*4;
      if (expected[i+3]<128 || actual[i+3]<128) return false;
      for (let k=i;k<=i+3;k++) if (Math.abs(expected[k]-actual[k])>32) return false;
      return true;
    });
  }
  for (const probe of probes) {
    result.probes[probe.type]++;
    if (!matched(probe)) {
      result.failed++;
      result.firstFailure??=probe;
    }
  }
  return result;
}

// A changing document alone cannot prove the renderer caught up. Keep pixel reads outside timed rounds.
export function verifyDrawingPaint({renderer,initial,outcome,paint}) {
  assert.deepEqual(paint.map(p=>p.phase),['timed','initial','moved','batch','undoBatch','undoMove']);
  const summary={checkpoints:paint.length,svgObjects:0,repaints:0,rawDifferences:0,edgeDifferences:0,maxDelta:0,changedPixels:0};
  const [timed,first,moved,batch,undoBatch,undoMove]=paint;
  assert.equal(timed.document,outcome.document,'Unexpected timed document');
  assert.equal(first.document,initial.document,'Initial document not restored');
  assert.equal(first.svg.centres,initial.visibleCentres,'Initial visible objects changed');
  for (const {phase,target,svg,raster} of paint) {
    assert.equal(target.id,initial.ids[0],phase+' target');
    assert.ok(svg.digest && svg.centres>=3 && svg.checked===svg.centres,phase+' missing visible objects');
    for (const key of ['missing','badTransforms','badGeometry','badOpacity']) assert.equal(svg[key],0,phase+' SVG '+key);
    summary.svgObjects+=svg.checked;
    if (renderer!=='svg') {
      const ref=svg.reference;
      assert.ok(ref?.digest && ref.pixels>0,phase+' missing SVG reference');
      const {fill,line,text}=ref.probes;
      assert.equal(fill+line+text,svg.checked,phase+' incomplete SVG reference probes');
      const totals=summary.reference??={frames:0,pixels:0,objects:0,fill:0,line:0,text:0,edge:0,missing:0,extra:0,holes:0,failed:0};
      for (const key of ['missing','extra','holes','failed']) {
        assert.equal(ref[key],0,phase+' SVG reference '+key);
        totals[key]+=ref[key];
      }
      totals.frames++;
      totals.pixels+=ref.pixels;
      totals.objects+=svg.checked;
      for (const key of ['fill','line','text','edge']) totals[key]+=ref.probes[key];
      assert.ok(raster?.digest && raster.fullDigest && raster.pixels>0,phase+' blank raster');
      assert.equal(raster.rawDifferences,raster.edgeDifferences+raster.changedPixels,phase+' inconsistent pixel counts');
      assert.equal(raster.changedPixels,0,phase+' incremental pixels differ from a fresh repaint');
      summary.repaints++;
      summary.rawDifferences+=raster.rawDifferences;
      summary.edgeDifferences+=raster.edgeDifferences;
      summary.maxDelta=Math.max(summary.maxDelta,raster.maxDelta);
      summary.changedPixels+=raster.changedPixels;
    }
  }
  assert.deepEqual(moved.target,{...first.target,x:first.target.x+4,y:first.target.y+2},'Incorrect move');
  assert.deepEqual(batch.target,{...moved.target,opacity:.75},'Incorrect batch');
  for (const key of renderer==='svg'?['svg']:['svg','raster']) {
    assert.notEqual(first[key].digest,moved[key].digest,key+' unchanged after move');
    assert.notEqual(moved[key].digest,batch[key].digest,key+' unchanged after batch');
    const field=key==='svg'?'digest':'fullDigest';
    assert.equal(undoBatch[key][field],moved[key][field],key+' undoBatch failed');
    assert.equal(undoMove[key][field],first[key][field],key+' undoMove failed');
  }
  assert.equal(undoBatch.document,moved.document,'undoBatch did not restore the document');
  assert.equal(undoMove.document,first.document,'undoMove did not restore the document');
  return summary;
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
  function raster() {
    const canvas=surface.querySelector(konva?'[data-reference=konva] canvas':':scope > canvas');
    if (!canvas || !canvas.width || !canvas.height || canvas.hidden) throw new Error('Missing raster');
    // Read through a separate canvas so repeated reads cannot change acceleration on the tested one.
    const copy=document.createElement('canvas');
    copy.width=canvas.width;
    copy.height=canvas.height;
    const ctx=copy.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(canvas,0,0);
    return ctx.getImageData(0,0,copy.width,copy.height);
  }
  function ink() {
    if (renderer==='svg') return {visible:surface.querySelectorAll('g[data-object],g[data-edge]').length};
    const bytes=raster().data;
    let pixels=0;
    for (let i=3;i<bytes.length;i+=4) if (bytes[i]) pixels++;
    return {pixels,visible:konva ? Number(konva.dataset.visible) : undefined};
  }
  // Collect uninterrupted incremental edits first. A fresh renderer must not repair the frame being tested.
  async function checkPaint(comparePixels,compareReference) {
    const records=[];
    const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
      b=>b.toString(16).padStart(2,'0')).join('');
    async function svgRaster(layer,frame) {
      const root=document.createElementNS('http://www.w3.org/2000/svg','svg');
      root.setAttribute('width',String(frame.width));
      root.setAttribute('height',String(frame.height));
      root.setAttribute('font-weight',getComputedStyle(layer).fontWeight);
      root.append(layer.cloneNode(true));
      const xml=new XMLSerializer().serializeToString(root);
      const url=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml'}));
      try {
        const image=new Image();
        image.src=url;
        await image.decode();
        const canvas=document.createElement('canvas');
        canvas.width=frame.width;
        canvas.height=frame.height;
        const ctx=canvas.getContext('2d',{willReadFrequently:true});
        ctx.drawImage(image,0,0);
        return ctx.getImageData(0,0,frame.width,frame.height);
      } finally { URL.revokeObjectURL(url); }
    }
    function project(matrix,x,y) {
      const p=new DOMPoint(x,y).matrixTransform(matrix);
      return [Math.floor(p.x),Math.floor(p.y)];
    }
    function strokeSamples(path,frame) {
      const length=path.getTotalLength(),matrix=path.getCTM();
      const points=[];
      for (const t of [.2,.4,.6,.8]) {
        const p=path.getPointAtLength(length*t);
        const [x,y]=project(matrix,p.x,p.y);
        if (x>=0 && y>=0 && x<frame.width && y<frame.height) points.push([x,y]);
      }
      return points;
    }
    function textRegion(text) {
      const {x,y,width,height}=text.getBBox(),m=text.getCTM();
      const corners=[project(m,x,y),project(m,x+width,y),project(m,x,y+height),project(m,x+width,y+height)];
      const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1]);
      return [Math.min(...xs)-1,Math.min(...ys)-1,Math.max(...xs)+2,Math.max(...ys)+2];
    }
    async function svgProof(page,view,frame) {
      const probes=[];
      const groups=Array.from(surface.querySelectorAll('g[data-object]'));
      const byId=new Map(groups.map(g=>[g.dataset.object,g]));
      const result={centres:0,checked:0,missing:groups.length-byId.size,badTransforms:0,badGeometry:0,badOpacity:0};
      for (const o of page.objects) {
        if (!near(o,view).visible) continue;
        result.centres++;
        const path=byId.get(o.id)?.querySelector('path');
        if (!path) { result.missing++; continue; }
        result.checked++;
        const matrix=path.getCTM(), theta=o.rotation*Math.PI/180;
        const cx=o.x+o.width/2, cy=o.y+o.height/2;
        const centre=new DOMPoint(cx,cy).matrixTransform(matrix);
        if (Math.abs(centre.x-(cx*view.zoom+view.x))>.02 || Math.abs(centre.y-(cy*view.zoom+view.y))>.02 ||
          !close(matrix.a,Math.cos(theta)*view.zoom) || !close(matrix.b,Math.sin(theta)*view.zoom) ||
          !close(matrix.c,-matrix.b) || !close(matrix.d,matrix.a)) result.badTransforms++;
        if (['node','rect','roundRect','ellipse','note','text'].includes(o.kind)) {
          const b=path.getBBox();
          if (['x','y','width','height'].some(k=>Math.abs(b[k]-o[k])>.02)) result.badGeometry++;
        }
        if (frame) {
          if (o.kind==='text') probes.push({type:'text',id:o.id,box:textRegion(byId.get(o.id).querySelector('text'))});
          else if (['line','freehand','polyline','bezier','arrow'].includes(o.kind))
            probes.push({type:'line',id:o.id,points:strokeSamples(path,frame)});
          else probes.push({type:'fill',id:o.id,points:[.25,.75].map(t=>project(matrix,cx,o.y+o.height*t))});
        }
        if (Number(path.getAttribute('fill-opacity'))!==o.opacity || Number(path.getAttribute('stroke-opacity'))!==o.opacity)
          result.badOpacity++;
      }
      if (frame) {
        const layer=groups[0].parentElement;
        for (const edge of layer.querySelectorAll('g[data-edge]')) {
          const points=strokeSamples(edge.querySelector('path'),frame);
          if (points.length) probes.push({type:'edge',id:edge.dataset.edge,points});
        }
        const image=await svgRaster(layer,frame);
        result.reference={...compareReference(frame,image,probes),digest:await hash(image.data)};
      }
      const rendered=Array.from(surface.querySelectorAll('g[data-object],g[data-edge]'),g=>g.outerHTML);
      return {...result,digest:await hash(new TextEncoder().encode(JSON.stringify(rendered)))};
    }
    async function capture(phase) {
      await tick(); await tick();
      const state=app.state(),page=app.page();
      if (!done(state) || app.notice()) throw new Error('Unsettled drawing after '+phase);
      const {id,x,y,opacity}=page.objects[targets[0]];
      const proof={phase,document:await digest(page),target:{id,x,y,opacity}};
      if (renderer==='svg') proof.svg=await svgProof(page,state.viewport);
      records.push({proof,state,frame:renderer==='svg'?null:raster()});
    }
    await capture('timed');
    await reset();
    await capture('initial');
    app.handle({type:'select',ids:[ids[0]]});
    app.handle({type:'move',dx:4,dy:2});
    await capture('moved');
    app.handle({type:'update',changes:app.page().objects.map(o=>({id:o.id,changes:{opacity:.75}}))});
    await capture('batch');
    app.handle({type:'undo'});
    await capture('undoBatch');
    app.handle({type:'undo'});
    await capture('undoMove');
    for (const {proof,state,frame} of records) {
      if (!frame) continue;
      // Revisit exactly this state in SVG, then instantiate a new raster painter for the same viewport.
      app.canvasMode.set(false);
      app.session().state.set(state);
      await tick(); await tick();
      if (surface.dataset.renderer!=='svg' || app.surface().state()!==state) throw new Error('Missing SVG reference');
      proof.svg=await svgProof(app.page(),state.viewport,frame);
      app.canvasMode.set(true);
      await tick(); await tick();
      if (!done(state) || app.notice()) throw new Error('Failed to repaint '+proof.phase);
      const fresh=raster();
      proof.raster={...comparePixels(frame,fresh),digest:await hash(frame.data),fullDigest:await hash(fresh.data)};
    }
    return records.map(record=>record.proof);
  }
  window.__drawingProbe={reset,measure,outcome,ink,checkPaint};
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
    // Serialize only the local, unit-tested pixel comparison. Frame buffers remain inside the browser.
    const comparisons=[compareDrawingPixels,compareDrawingReference].map(fn=>fn.toString());
    task.paint=await bounded(page.evaluate('window.__drawingProbe.checkPaint('+comparisons.join(',')+')'),90_000);
    const paint=verifyDrawingPaint(task);
    const files=(await Promise.all(assets)).sort((a,b)=>a.pathname.localeCompare(b.pathname));
    assert.ok(files.some(f=>f.pathname==='/main.js') && files.some(f=>f.pathname==='/styles.css'));
    task.assetHash=sha(JSON.stringify(files));
    task.summary=quick ? {paint} : {...summarizeDrawing(task.results),paint};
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
    paintCheck:'Outside timing, check the last timed state, initial state, move, opacity batch and two undos. Inspect visible SVG IDs, transforms, primitive bounds and opacity. Compare incremental Canvas and Konva pixels with fresh repaints of each state. Record every pixel difference. Require exact solid interiors and ink coverage. Allow at most 1/8 premultiplied RGBA difference next to an alpha boundary, retaining transparent, partial or opaque coverage.',
    svgReference:'Independently rasterize the SVG drawing layer at each raster viewport. Check both alpha masks (64/255 versus 8/255 within 1 px), solid interior holes, two RGBA samples per fill, stroke neighbourhoods and transparent text regions.',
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
        const fingerprint=JSON.stringify([task.initial,task.outcome,task.paint.map(p=>p.svg.digest)]);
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
