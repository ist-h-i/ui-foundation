// node scripts/verification/drawing-results.mjs <full-comparison.json> <new-summary.json>
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {plan, summarizeDrawing, verifyDrawingPaint, verifySamples} from './drawing-comparison.mjs';

const thresholds={response:100,frame:34};

export function meetsDrawingBudget({renderer,count,summary}) {
  if(renderer==='konva' || count===10000)return null;
  return Object.entries(thresholds).every(([key,value])=>summary[key].p95<=value);
}

// A completed subset or a quick run cannot establish coverage of all three renderers.
export function drawingResults(report) {
  assert.equal(report.kind,'comparison');
  assert.equal(report.complete,true);
  assert.equal(report.external?.name,'konva');
  const tasks=plan({konva:true});
  assert.equal(report.runs.length,tasks.length);
  const cases=tasks.map(task=>{
    const same=r=>r.scene===task.scene && r.count===task.count && r.renderer===task.renderer;
    const run=report.runs.find(same);
    assert.ok(run,'Missing '+[task.scene,task.count,task.renderer].join('/'));
    assert.deepEqual(run.errors,[]);
    assert.equal(run.assetHash,report.runs[0].assetHash);
    assert.deepEqual(run.results.map(r=>r.phase),['warmup',...Array(task.rounds).fill('measure')]);
    for(const round of run.results)verifySamples(round.samples,task.steps);
    const reference=report.runs.find(r=>r.scene===task.scene && r.count===task.count);
    assert.deepEqual(run.initial,reference.initial);
    assert.deepEqual(run.outcome,reference.outcome);
    assert.deepEqual(run.paint.map(p=>p.svg.digest),reference.paint.map(p=>p.svg.digest));
    const summary={...summarizeDrawing(run.results),paint:verifyDrawingPaint(run)};
    assert.deepEqual(run.summary,summary);
    return {...task,loadAverage:run.loadAverage,initial:run.initial,outcome:run.outcome,summary,
      withinBudget:meetsDrawingBudget({...task,summary})};
  });
  const {start,end,host,context,operations,scriptSha256,external,units,limitations}=report;
  return {start,end,host,context,operations,scriptSha256,external,units,limitations,
    assetHash:report.runs[0].assetHash,thresholds,passed:cases.every(c=>c.withinBudget!==false),cases};
}

if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  const raw=await readFile(process.argv[2]);
  const result=drawingResults(JSON.parse(raw));
  const digest=createHash('sha256').update(raw).digest('hex');
  await writeFile(process.argv[3],JSON.stringify({sha256:digest,...result},null,2)+'\n',{flag:'wx'});
  console.table(result.cases.map(({count,scene,renderer,withinBudget,summary})=>({
    count,scene,renderer,frame:summary.frame.p95,response:summary.response.p95,withinBudget,
  })));
  if(!result.passed)process.exitCode=1;
}
