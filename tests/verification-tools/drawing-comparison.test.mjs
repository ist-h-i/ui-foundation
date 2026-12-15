import assert from 'node:assert/strict';
import test from 'node:test';
import {operations, plan, summarizeDrawing, verifySamples} from '../../scripts/verification/drawing-comparison.mjs';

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
