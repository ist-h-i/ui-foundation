// Produce portable evidence from an assessment directory without copying
// the compiler workspace, absolute file names, or transient HTTP identifiers.
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {judge,qualityInputs,standardChartArgs} from './quality.mjs';

const [directory,output]=process.argv.slice(2);
assert.ok(directory && output,'Expected assessment directory and a new output filename.');
const raw=await readFile(resolve(directory,'ai.json'));
const {cohort='ai',node,browser,protocol,lock,arms,inputs,complete,chartArgs}=JSON.parse(raw);
assert.ok(['ai','improved','quality','recheck','standard'].includes(cohort),'Unknown cohort');
const quality=cohort==='quality'||cohort==='recheck'||cohort==='standard';
assert.deepEqual(Object.keys(arms),cohort==='ai'?['A','B','C','D']:['C']);
// Independent labelling of the original 60 submissions. The unit is a
// submission, not the number of occurrences of the same CSS declaration.
// Engine-specific timings and SVG data coordinates are separate categories.
const css={
  A:['R1-U5'],
  B:['R0-U4','R0-U5','R1-U1','R1-U4','R1-U5','R2-U1','R2-U4','R2-U5'],
  C:['R0-U2','R1-U2','R1-U5','R2-U2','R2-U5'],
  D:['R1-U5','R2-U5'],
};
const sha256=data=>createHash('sha256').update(data).digest('hex');

function verifyConsumer(arm,test){
  const chart=test.round===1&&test.task===4;
  const reference=arm.consumers?.[chart?'chart':'basic'];
  assert.ok(reference?.chart===chart&&reference.installed?.['@angular/core']&&/^[a-f0-9]{64}$/.test(reference.lock),
    'Missing consumer '+test.name);
  assert.deepEqual(test.consumer,reference,'Consumer mismatch '+test.name);
  if(!test.compiled)return;
  assert.ok(test.delivered?.length&&test.requests?.some(r=>r.path==='/'+test.name+'.js')&&
    test.requests.some(r=>r.path==='/styles.css'),'Missing delivery '+test.name);
  // A reload may request a path repeatedly, always with the same bytes.
  const fingerprint=item=>{
    assert.ok(item.path.startsWith('/')&&item.path.endsWith('.js'));
    assert.match(item.sha256,/^[a-f0-9]{64}$/);
    assert.ok(Number.isInteger(item.bytes)&&item.bytes>0);
    return item.sha256+':'+item.bytes;
  };
  const scripts=test.requests.filter(r=>r.path!=='/styles.css');
  const delivered=new Map(test.delivered.map(item=>[item.path,fingerprint(item)]));
  assert.equal(delivered.size,test.delivered.length,'Duplicate asset '+test.name);
  for(const item of scripts)assert.equal(delivered.get(item.path),fingerprint(item),'Asset mismatch '+test.name);
  assert.equal(delivered.size,new Set(scripts.map(item=>item.path)).size,'Asset mismatch '+test.name);
}

const report={cohort,node,browser,protocol,lock,source:sha256(raw),arms:{}};
if(cohort==='standard'){
  assert.deepEqual(chartArgs,standardChartArgs,'Chart rendering mode changed');
  report.chartArgs=chartArgs;
}
let sums;
if(quality){
  assert.equal(complete,true,'Incomplete assessment');
  assert.deepEqual(inputs,await qualityInputs(cohort),'Assessment inputs changed');
  assert.equal(arms.C.manifest,inputs.consumerManifest??inputs['../../.ui/generated/manifest.json'],'Manifest mismatch');
  assert.equal(arms.C.skill,inputs.consumerSkill??inputs['../../.agents/skills/project-ui/SKILL.md'],'Skill mismatch');
  assert.equal(lock,inputs['package-lock.json'],'Lock mismatch');
  for(const [name,sha] of Object.entries(inputs)){
    if(name.startsWith('protocol/'))assert.equal(protocol[name.slice('protocol/'.length)],sha,'Protocol mismatch');
  }
  report.inputs=inputs;
  sums=(await readFile(new URL(cohort+'/SHA256SUMS',import.meta.url),'utf8')).trim().split('\n');
  assert.equal(sums.length,15);
}
for(const [id,arm] of Object.entries(arms)){
  const decisions={tp:0,fp:0,fn:0,tn:0};
  assert.equal(arm.cases.length,15);
  assert.equal(arm.checkedFiles,15);
  const expected=new Set([0,1,2].flatMap(round=>[1,2,3,4,5].map(task=>'R'+round+'-U'+task)));
  const group=report.arms[id]={manifest:arm.manifest,skill:arm.skill,checks:arm.checks,rounds:{},cases:[]};
  for(const test of arm.cases){
    const {name,path,round,task,compiled,operations,chartModule,overflow,violations,
      coordinateDuringDraft,staticTargetVisible,staticVisits,defaultMode,reducedMode,steps,at}=test;
    assert.ok(expected.delete(name)&&name==='R'+round+'-U'+task&&path==='R'+round+'/U'+task+'.ts',
      'Unexpected or duplicate submission '+id+'/'+name);
    // The driver checkpoints after each case. A valid intermediate JSON file
    // still has unvisited submissions without an AOT outcome.
    assert.equal(typeof compiled,'boolean','Incomplete assessment '+id+'/'+name);
    assert.ok((compiled&&typeof operations==='boolean')||test.failure?.length,
      'Missing operation result or diagnostic '+id+'/'+name);
    if(compiled&&typeof operations!=='boolean')
      assert.ok(typeof at==='string'&&at.length>0,'Operation never started '+id+'/'+name);
    assert.equal(sha256(await readFile(new URL('./'+cohort+'/'+id+'/'+path,import.meta.url))),test.sha256);
    if(quality){
      assert.ok(sums.includes(test.sha256+'  '+id+'/'+path),'Unfrozen input '+id+'/'+path);
      verifyConsumer(arm,test);
      assert.deepEqual(test.assessment,judge(test,cohort),'Inconsistent assessment '+id+'/'+name);
    }
    const diagnostics=test.diagnostics.map(d=>[d.line,d.rule,d.severity]);
    const detected=diagnostics.some(([,rule])=>rule==='literal-token'||rule==='token-category');
    const label=cohort==='ai'?css[id].includes(name):undefined;
    if(label!==undefined)decisions[label?(detected?'tp':'fn'):(detected?'fp':'tn')]++;
    const stats=group.rounds['R'+round]??={submissions:0,compiled:0,operations:0,errors:0,axeFindings:0,overflow:0};
    stats.submissions++;
    if(compiled)stats.compiled++;
    if(operations)stats.operations++;
    if(test.failure||test.errors?.length||test.unexpectedRequests?.length||diagnostics.some(d=>d[2]==='error'))stats.errors++;
    if(violations?.length)stats.axeFindings++;
    if(overflow>0)stats.overflow++;
    const codes=test.failure?.flatMap(line=>line.match(/(?:TS|NG)\d{3,6}/g)??[]);
    group.cases.push({name,sha256:test.sha256,compiled,codes,operations:compiled?!!operations:null,steps,at,chartModule,
      diagnostics,label,coordinateDuringDraft,staticTargetVisible,staticVisits,defaultMode,reducedMode,overflow,violations,
      errors:test.errors?.length,unexpectedRequests:compiled?(test.unexpectedRequests?.length??0):null,
      ...(quality?{assessment:test.assessment,readings:test.readings,consumer:test.consumer}:{}),
      assets:test.requests?.map(r=>r.sha256),gzip:test.delivered?.reduce((n,c)=>n+c.gzip,0)});
  }
  if(cohort==='ai')group.css=decisions;
  if(quality)group.automatedPasses=group.cases.filter(c=>c.assessment.automatedPassed).length;
}
await writeFile(output,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
