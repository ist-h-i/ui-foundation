import assert from 'node:assert/strict';
import test from 'node:test';
import {operations, plan, summarizeDrawing, compareDrawingPixels, compareDrawingReference, verifyDrawingPaint, verifySamples} from '../../scripts/verification/drawing-comparison.mjs';

test('drawing comparison balances 18 renderer / scene / size cases, with warmup excluded from 200 measured operations', () => {
  const cases = plan({konva:'konva.min.js'});
  assert.equal(cases.length,18);
  assert.equal(new Set(cases.map(t=>[t.scene,t.count,t.renderer].join('/'))).size,18);
  assert.deepEqual(cases.slice(0,3).map(x=>x.renderer),['svg','canvas','konva']);
  assert.notDeepEqual(cases.slice(3,6).map(x=>x.renderer),cases.slice(0,3).map(x=>x.renderer));
  for (const task of cases) {
    assert.equal(task.rounds,5);
    assert.equal(task.warmups,1);
    assert.equal(task.steps,40);
  }
  assert.equal(plan({}).length,12);
  assert.deepEqual(plan({count:'100,10000',scene:'rect',renderer:'canvas','rounds-10000':'2','steps-10000':'16'})
    .map(t=>[t.count,t.steps,t.rounds]),[[100,40,5],[10000,16,2]]);
  const [smoke] = plan({quick:true});
  assert.deepEqual([smoke.warmups,smoke.rounds,smoke.steps],[0,1,8]);
});

test('drawing filters cannot silently add or remove a reference arm, operation or repeated sample', () => {
  for (const args of [{renderer:'konva'},{renderer:'webgl'},{count:'500'},{count:'100,100'},
    {scene:'unknown'},{'rounds-10000':'0'},{'steps-10000':'15'}]) assert.throws(()=>plan(args));
});

function round(phase,scale=1) {
  return {phase, samples:operations.map((operation,i)=>({operation,response:scale*(i+1),frames:[1,2].map(v=>v*scale),timestamps:[scale,scale]})),
    before:{usedSize:20},after:{usedSize:30}};
}
test('nearest rank counts every frame separately, verifies operation order and keeps warmups out', () => {
  const warmup=round('warmup',100), a=round('measure'), b=round('measure',2);
  verifySamples(a.samples,8);
  assert.throws(()=>verifySamples(a.samples,40));
  assert.throws(()=>verifySamples(a.samples.toReversed(),8));
  const metrics=summarizeDrawing([warmup,a,b]);
  assert.deepEqual(metrics.response,{n:16,p50:6,p95:16});
  assert.deepEqual(metrics.frame,{n:32,p50:2,p95:4});
  assert.deepEqual(metrics.rafTimestamp,{n:32,p50:1,p95:2});
  assert.deepEqual(metrics.updatedFrame,{n:16,p50:3,p95:6});
  assert.deepEqual(metrics.byOperation[operations[0]].response,{n:2,p50:1,p95:2});
  assert.deepEqual(metrics.heapAfterBytes,{n:2,p50:30,p95:30});
  a.samples[0].response=NaN;
  assert.throws(()=>verifySamples(a.samples,8));
  assert.throws(()=>summarizeDrawing([a]));
  assert.throws(()=>summarizeDrawing([warmup]));
});

function examplePaint(renderer) {
  return {
    renderer,initial:{document:'begin',ids:['obj-10'],visibleCentres:20},outcome:{document:'end'},
    paint:['timed','initial','moved','batch','undoBatch','undoMove'].map((phase,i)=>{
      const index=[3,0,1,2,1,0][i];
      return {
        phase, document:['begin','moved','batch','end'][index],
        target:{id:'obj-10',x:index?24:20,y:index?12:10,opacity:index>1?.75:1},
        svg:{digest:'g'+index,centres:20,checked:20,missing:0,badTransforms:0,badGeometry:0,badOpacity:0,
          reference:{digest:'svg'+index,pixels:1200,missing:0,extra:0,holes:0,
            probes:{fill:16,line:2,text:2,edge:1},failed:0}},
        ...(renderer==='svg'?{}:{raster:{digest:'p'+index,fullDigest:'p'+index,pixels:1200,rawDifferences:0,edgeDifferences:0,maxDelta:0,changedPixels:0}}),
      };
    }),
  };
}

test('painting proof needs visible SVG targets, geometry, transforms, opacity, movement and both undo states', () => {
  const task=examplePaint('svg');
  assert.deepEqual(verifyDrawingPaint(task),{checkpoints:6,svgObjects:120,repaints:0,rawDifferences:0,edgeDifferences:0,maxDelta:0,changedPixels:0});
  for (const key of ['missing','badTransforms','badGeometry','badOpacity']) {
    const invalid=structuredClone(task);
    invalid.paint[2].svg[key]=1;
    assert.throws(()=>verifyDrawingPaint(invalid),/moved/);
  }
  const stale=structuredClone(task);
  stale.paint[2].svg.digest=stale.paint[1].svg.digest;
  assert.throws(()=>verifyDrawingPaint(stale),/move/);
  task.paint.pop();
  assert.throws(()=>verifyDrawingPaint(task));
});

test('a non-empty but frozen raster, stale dirty regions and wrong undo frames fail after timing', () => {
  for (const renderer of ['canvas','konva']) {
    const valid=examplePaint(renderer);
    assert.equal(verifyDrawingPaint(valid).repaints,6);
    const frozen=structuredClone(valid);
    for (const step of frozen.paint) step.raster.digest='initial pixels';
    assert.throws(()=>verifyDrawingPaint(frozen),/move/);
    const partial=structuredClone(valid);
    partial.paint[3].raster.rawDifferences=partial.paint[3].raster.changedPixels=1;
    assert.throws(()=>verifyDrawingPaint(partial),/batch/);
    const staleBatch=structuredClone(valid);
    staleBatch.paint[3].raster.digest=valid.paint[2].raster.digest;
    assert.throws(()=>verifyDrawingPaint(staleBatch),/batch/);
    const staleUndo=structuredClone(valid);
    staleUndo.paint[4].raster=valid.paint[3].raster;
    assert.throws(()=>verifyDrawingPaint(staleUndo),/undoBatch/);
    const mismatched=structuredClone(valid);
    mismatched.paint[0].document=valid.initial.document;
    assert.throws(()=>verifyDrawingPaint(mismatched),/timed/);
  }
});

test('pixel comparison detects uncleared, missing and wrong interior pixels; edge coverage variation stays explicit', () => {
  const strip=(...alpha)=>({width:alpha.length,height:1,data:new Uint8ClampedArray(alpha.flatMap(a=>[81,107,138,a]))});
  const fresh=strip(0,150,191,191,191);
  assert.equal(compareDrawingPixels(strip(1,150,191,191,191),fresh).changedPixels,1);
  assert.equal(compareDrawingPixels(strip(0,0,191,191,191),fresh).changedPixels,1);
  assert.equal(compareDrawingPixels(strip(0,150,191,190,191),fresh).changedPixels,1);
  assert.equal(compareDrawingPixels(strip(0,110,191,191,191),fresh).changedPixels,1);
  const stale=strip(0,150,191,191,191);
  stale.data[12]=0;
  assert.equal(compareDrawingPixels(stale,fresh).changedPixels,1);
  assert.deepEqual(compareDrawingPixels(strip(0,145,191,191,191),fresh),{
    pixels:4,rawDifferences:1,edgeDifferences:1,maxDelta:5,changedPixels:0,
  });
  assert.throws(()=>compareDrawingPixels(strip(0),fresh),/dimensions/);
});

test('the independent SVG mask rejects an identical one-pixel painter, a missing shape and a single interior hole', () => {
  const blank=()=>({width:18,height:9,data:new Uint8ClampedArray(18*9*4)});
  const dot=(image,x,y,alpha=255)=>{image.data[4*(y*image.width+x)+3]=alpha;};
  const svg=blank(), one=blank(), left=blank();
  for (let y=1;y<8;y++) for (let x=1;x<8;x++) {
    dot(svg,x,y); dot(left,x,y); dot(svg,x+9,y);
  }
  const probes=[{type:'fill',id:'a',points:[[4,4]]},{type:'fill',id:'b',points:[[13,4]]}];
  dot(one,4,4);
  for (const incomplete of [one,left]) {
    assert.equal(compareDrawingPixels(incomplete,structuredClone(incomplete)).changedPixels,0);
    const ref=compareDrawingReference(incomplete,svg,probes);
    assert.ok(ref.missing>0 && ref.failed>0);
  }
  const hole=structuredClone(svg);
  dot(hole,5,5,0);
  assert.equal(compareDrawingReference(hole,svg,probes).holes,1);
  const excess=structuredClone(svg);
  dot(excess,0,0);
  assert.equal(compareDrawingReference(excess,blank(),probes).extra,99);
  const ok=compareDrawingReference(svg,svg,probes);
  assert.equal(ok.failed+ok.missing+ok.extra+ok.holes,0);
  assert.equal(ok.probes.fill,2);
});

test('line and text probes reject local omissions even when other objects still render', () => {
  const reference={width:12,height:5,data:new Uint8ClampedArray(12*5*4)};
  for (let x=0;x<12;x++) reference.data[(2*12+x)*4+3]=96;
  const probes=[{id:'path',type:'line',points:[[2,2],[4,2]]},{id:'label',type:'text',box:[8,1,12,4]}];
  const empty={...reference,data:new Uint8ClampedArray(reference.data.length)};
  assert.equal(compareDrawingReference(reference,reference,probes).failed,0);
  assert.equal(compareDrawingReference(empty,reference,probes).failed,2);
  const shifted=structuredClone(empty);
  for (let x=0;x<12;x++) shifted.data[(3*12+x)*4+3]=96;
  const close=compareDrawingReference(shifted,reference,probes);
  assert.equal(close.failed+close.missing+close.extra,0);
});

test('a clean self-repaint cannot override missing, incomplete or failing SVG reference evidence', () => {
  for (const renderer of ['canvas','konva']) {
    const task=examplePaint(renderer);
    const summary=verifyDrawingPaint(task);
    assert.equal(summary.reference.objects,120);
    for (const key of ['missing','extra','holes','failed']) {
      const bad=structuredClone(task);
      bad.paint[0].svg.reference[key]=1;
      assert.throws(()=>verifyDrawingPaint(bad),/SVG reference/);
    }
    const incomplete=structuredClone(task);
    incomplete.paint[0].svg.reference.probes.fill--;
    assert.throws(()=>verifyDrawingPaint(incomplete),/SVG reference/);
    delete task.paint[0].svg.reference;
    assert.throws(()=>verifyDrawingPaint(task),/SVG reference/);
  }
});
