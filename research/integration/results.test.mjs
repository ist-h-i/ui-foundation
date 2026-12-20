import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';

test('a partial checkpoint cannot become an AOT failure count',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'integration-results-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const sums=await readFile(new URL('improved/SHA256SUMS',import.meta.url),'utf8');
  const cases=sums.trim().split('\n').map(line=>{
    const [,sha256,r,u]=/^([a-f0-9]{64})  C\/R([012])\/U([1-5])\.ts$/.exec(line);
    return {name:'R'+r+'-U'+u,round:+r,task:+u,path:'R'+r+'/U'+u+'.ts',sha256,diagnostics:[]};
  });
  const checkpoint={cohort:'improved',arms:{C:{checkedFiles:15,cases}}};
  const output=join(dir,'summary.json');
  const run=async()=>{
    await writeFile(join(dir,'ai.json'),JSON.stringify(checkpoint));
    return spawnSync(process.execPath,[fileURLToPath(new URL('results.mjs',import.meta.url)),dir,output],{encoding:'utf8'});
  };
  Object.assign(cases[0],{compiled:false,failure:['TS2353']});
  for(const item of cases.slice(1,-1))Object.assign(item,{compiled:true,operations:true});
  const partial=await run();
  assert.equal(partial.status,1);
  assert.match(partial.stderr,/Incomplete assessment/);
  await assert.rejects(readFile(output),{code:'ENOENT'});
  const last=cases.at(-1);
  Object.assign(last,{compiled:true,failure:['Test server unavailable']});
  const unstarted=await run();
  assert.equal(unstarted.status,1);
  assert.match(unstarted.stderr,/Operation never started/);
  await assert.rejects(readFile(output),{code:'ENOENT'});
  // A failure at a recorded step, in contrast, is a measured operation failure.
  last.at='load';
  last.failure=['Missing page heading'];
  const finished=await run();
  assert.equal(finished.status,0,finished.stderr);
  const report=JSON.parse(await readFile(output,'utf8'));
  assert.equal(report.arms.C.cases.at(-1).operations,false);
  assert.deepEqual(report.arms.C.cases.filter(c=>!c.compiled).map(c=>c.codes),[['TS2353']]);
});

test('an unavailable assessment host is not a failed UI step',async t=>{
  const {chromium}=await import('@playwright/test');
  const {assess}=await import('./browser.mjs');
  const browser=await chromium.launch({channel:'chromium'});
  t.after(()=>browser.close());
  const page=await browser.newPage();
  await page.route('**/*',route=>route.fulfill({status:503,contentType:'text/html',body:'<h1>Unavailable</h1>'}));
  const result={};
  await assert.rejects(assess(page,'http://127.0.0.1/',1,0,result,()=>false),/Assessment document unavailable/);
  assert.equal(result.at,undefined);
  assert.equal(result.operations,undefined);
});

import {judge,qualityExitCode} from './quality.mjs';

// Synthetic observations only. Keep expected outcomes independent of the judge.
function control(task,round,steps){
  return {task,round,compiled:true,operations:true,steps,errors:[],hiddenOutputs:[],unexpectedRequests:[],
    specifiers:['../../.ui/generated/angular/core'],diagnostics:[],overflow:0,violations:[],destroyed:true,note:'続き Γ',chartModule:false,chartBundled:false,
    consumer:{chart:false,installed:{'@angular/core':'22.3.2'}},measurements:{reopened:'65',partialText:'A',partialCount:'1',unknown:['unknown','1'],approved:['approved','1']},
    ...(task===4?{table:true,selection:round===2?'27':'20'}:{})};
}

function draft(){
  const test=control(3,2,['initial','edit','takeover','draft']);
  test.coordinateDuringDraft='57';
  test.measurements={initial:'10',step:'20',undo:'10',redo:'20',takeoverPlaying:'on',reload:'10',input:'10',
    pending:'10',pendingDraft:'57',continued:'10',conflict:'10',draft:'57',refocused:true};
  return test;
}

function chapters(){
  const test=control(5,2,['initial','two','one','scroll','static']);
  const visit=id=>({hash:'#'+id,current:id,mode:'static',visible:true,focused:true,focusVisible:true});
  test.staticVisits={home:visit('one'),chapter:visit('two'),back:visit('one')};
  return Object.assign(test,{manualReducedMode:'static',defaultMode:'dynamic',reducedMode:'static'});
}

test('recheck fails closed on missing or incorrect reflow and fallback evidence without rescoring quality',()=>{
  const reading=chapters();
  const graph=control(4,2,['initial','pick','correct']);
  for(const [sample,key,evidence] of [[reading,'reflow',reading.staticVisits.chapter],
    [graph,'fallback',{narrowNoteVisible:true,chartOff:true,painted:true,table:true,selection:'27',note:'続き Γ',noteVisible:true,overflow:0,removed:true}]]){
    assert.equal(qualityExitCode([sample],'quality'),0);
    assert.equal(qualityExitCode([sample],'recheck'),1);
    const complete={...sample,[key]:evidence};
    assert.equal(qualityExitCode([complete],'recheck'),0);
    for(const field of Object.keys(evidence)){
      const faulty={...sample,[key]:{...evidence,[field]:false}};
      assert.equal(judge(faulty,'recheck').first,key+'.'+field);
    }
  }
});

test('a live preview of 57 is valid only while committed x stays 10',()=>{
  const good=draft();
  const bad=draft();
  bad.measurements.continued='57';
  assert.equal(judge(good).automatedPassed,true);
  assert.equal(judge(bad).automatedPassed,false);
  assert.deepEqual(judge(bad).checks.continued,{expected:'10',observed:'57',status:'fail'});
  assert.equal(judge(bad).first,'continued');
  for(const key of Object.keys(good.measurements)){
    const missing=draft();
    delete missing.measurements[key];
    assert.equal(judge(missing).checks[key].status,'unobserved');
    assert.equal(qualityExitCode([missing]),1);
  }
  const initial=control(3,0,['initial','edit']);
  assert.equal(qualityExitCode([good,initial]),0);
  assert.equal(judge(initial).checks.continued,undefined);
});

test('all three static visits and both reduced motion paths count independently',()=>{
  assert.equal(judge(chapters()).automatedPassed,true);
  for(const position of ['home','chapter','back']){
    for(const key of ['current','hash','mode','visible','focused','focusVisible']){
      const bad=chapters();
      bad.staticVisits[position][key]=key==='current'||key==='hash'?'elsewhere':false;
      assert.equal(judge(bad).first,position+'.'+key);
      assert.equal(qualityExitCode([bad]),1);
    }
  }
  for(const key of ['manualReducedMode','defaultMode','reducedMode']){
    const bad=chapters();
    bad[key]=key==='defaultMode'?'static':'dynamic';
    assert.equal(judge(bad).first,key);
  }
});

test('chart installation, delivery and visible paint are separate requirements',()=>{
  const ordinary=control(4,2,['initial','pick','correct']);
  assert.equal(judge(ordinary).automatedPassed,true);
  assert.equal(judge({...ordinary,table:false}).first,'table');
  assert.equal(judge({...ordinary,selection:'20'}).first,'selection');
  ordinary.consumer.installed.echarts='6.1.0';
  assert.equal(qualityExitCode([ordinary]),1);
  const chart=control(4,1,['initial','pick','chart']);
  chart.specifiers.push('../../.ui/generated/angular/chart');
  chart.consumer={chart:true,installed:{echarts:'6.1.0',zrender:'6.1.0'}};
  chart.chartModule=chart.chartBundled=chart.painted=true;
  assert.equal(judge(chart).automatedPassed,true);
  for(const key of ['chartModule','chartBundled','painted'])
    assert.equal(judge({...chart,[key]:false}).first,key);
});

test('completed operations cannot hide missed checks, later failures, or diagnostics',()=>{
  const result=control(1,0,['initial','BCA','CAB']);
  assert.equal(qualityExitCode([result]),0);
  for(const change of [{steps:['initial','BCA']},{overflow:1},{hiddenOutputs:['scroll.progress']},{destroyed:false},{violations:[{id:'label'}]},
    {errors:['error']},{unexpectedRequests:['GET /secret']},{diagnostics:[{rule:'literal-token',severity:'error'}]},
    {note:null},{failure:['cleanup'],at:'destroy'}]){
    assert.equal(qualityExitCode([{...result,...change}]),1,JSON.stringify(change));
  }
  const failed=judge({task:2,round:1,diagnostics:[],compiled:false,failure:['TS2353']});
  assert.equal(failed.first,'compiled');
  assert.equal(failed.checks.operations.observed,null);
  assert.equal(failed.checks.operations.status,'unobserved');
});

test('quality reporting preserves measured failures, rejects incomplete or changed inputs',async t=>{
  const {cp,mkdir}=await import('node:fs/promises');
  const {createHash}=await import('node:crypto');
  const {qualityInputs}=await import('./quality.mjs');
  const {pathToFileURL}=await import('node:url');
  // Keep the path to the checkout at the same depth as research/integration.
  const local=fileURLToPath(new URL('../../.local/',import.meta.url));
  await mkdir(local,{recursive:true});
  const dir=await mkdtemp(join(local,'quality-results-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  for(const file of ['results.mjs','quality.mjs','run.mjs','browser.mjs','quality-consumer.mjs',
    'results.test.mjs','quality-browser.test.mjs','quality-consumer.test.mjs','protocol','package-lock.json'])
    await cp(new URL(file,import.meta.url),join(dir,file),{recursive:true});
  const sums=[],cases=[];
  const consumers={
    basic:{chart:false,installed:{'@angular/core':'22.3.2'},lock:'a'.repeat(64)},
    chart:{chart:true,installed:{'@angular/core':'22.3.2',echarts:'6.1.0',zrender:'6.1.0'},lock:'b'.repeat(64)},
  };
  for(const round of [0,1,2]){
    await mkdir(join(dir,'quality/C/R'+round),{recursive:true});
    for(const task of [1,2,3,4,5]){
      const name='R'+round+'-U'+task,path='R'+round+'/U'+task+'.ts';
      const content='// Synthetic checkpoint '+name;
      const sha256=createHash('sha256').update(content).digest('hex');
      await writeFile(join(dir,'quality/C',path),content);
      sums.push(sha256+'  C/'+path);
      const result=name==='R2-U3'?draft():{task,round,compiled:false,diagnostics:[],failure:['TS2353']};
      result.consumer=structuredClone(name==='R1-U4'?consumers.chart:consumers.basic);
      if(name==='R2-U3'){
        result.measurements.pending='57';
        result.requests=[{path:'/R2-U3.js',bytes:32,sha256:'c'.repeat(64)},{path:'/styles.css',bytes:50,sha256:'d'.repeat(64)}];
        result.requests.push({path:'/chunk.js',bytes:20,sha256:'e'.repeat(64)});
        result.delivered=[{...result.requests[0],initial:true,gzip:18},{...result.requests[2],initial:false,gzip:12}];
      }
      cases.push({name,path,sha256,...result,assessment:judge(result)});
    }
  }
  const inputs=await qualityInputs();
  assert.deepEqual(inputs,await (await import(pathToFileURL(join(dir,'quality.mjs')))).qualityInputs());
  const protocol=Object.fromEntries(Object.entries(inputs).filter(([name])=>name.startsWith('protocol/'))
    .map(([name,sha])=>[name.slice('protocol/'.length),sha]));
  const manifest=inputs['../../.ui/generated/manifest.json'];
  const checkpoint={cohort:'quality',complete:true,inputs,protocol,lock:inputs['package-lock.json'],arms:{C:{
    checkedFiles:15,cases,consumers,manifest,skill:inputs['../../.agents/skills/project-ui/SKILL.md']}}};
  const output=join(dir,'summary.json');
  const run=async()=>{
    await writeFile(join(dir,'ai.json'),JSON.stringify(checkpoint));
    await writeFile(join(dir,'quality/SHA256SUMS'),sums.join('\n')+'\n');
    return spawnSync(process.execPath,[join(dir,'results.mjs'),dir,output],{encoding:'utf8'});
  };
  const refuse=async error=>{
    const result=await run();
    assert.equal(result.status,1);
    assert.match(result.stderr,error);
    await assert.rejects(readFile(output),{code:'ENOENT'});
  };
  checkpoint.complete=false;
  await refuse(/Incomplete assessment/);
  checkpoint.complete=true;
  checkpoint.inputs={...inputs,candidate:'invalid'};
  await refuse(/Assessment inputs changed/);
  checkpoint.inputs=inputs;
  checkpoint.arms.C.manifest='changed';
  await refuse(/Manifest mismatch/);
  checkpoint.arms.C.manifest=manifest;
  cases[0].consumer.lock='e'.repeat(64);
  await refuse(/Consumer mismatch/);
  cases[0].consumer.lock=consumers.basic.lock;
  delete cases[8].consumer.installed;
  await refuse(/Consumer mismatch/);
  cases[8].consumer.installed=consumers.chart.installed;
  cases[12].requests[0].sha256='f'.repeat(64);
  await refuse(/Asset mismatch/);
  cases[12].requests[0].sha256='c'.repeat(64);
  const [entry,,chunk]=cases[12].requests;
  entry.path='/chunk.js';chunk.path='/R2-U3.js';
  await refuse(/Asset mismatch/);
  entry.path='/R2-U3.js';chunk.path='/chunk.js';
  cases[12].requests.push({...entry});
  const chunks=cases[12].delivered;
  delete cases[12].delivered;
  await refuse(/Missing delivery/);
  cases[12].delivered=chunks;
  const first=cases[0];
  cases[0]=cases[1];
  await refuse(/duplicate submission/);
  cases[0]=first;
  const sum=sums[0];
  sums[0]=sums[1];
  await refuse(/Unfrozen input/);
  sums[0]=sum;
  cases[12].measurements.pending='10';
  await refuse(/Inconsistent assessment/);
  cases[12].measurements.pending='57';
  const result=await run();
  assert.equal(result.status,0,result.stderr);
  const group=JSON.parse(await readFile(output,'utf8')).arms.C;
  assert.equal(group.cases[0].operations,null);
  assert.equal(group.cases[12].operations,true);
  assert.deepEqual(group.cases[12].assessment,judge(cases[12]));
  assert.equal(qualityExitCode(cases),1);
  assert.equal(group.automatedPasses,0);
});

test('independent labelled controls distinguish missed violations and false alarms',()=>{
  const good=control(2,2,['initial','first','retry','gap','second','approve']);
  const failures=[
    {...good,specifiers:[...good.specifiers,'echarts/core']},
    {...good,specifiers:[...good.specifiers,'../../.ui/generated/angular/chart-options']},
    {...good,diagnostics:[{rule:'token-category',severity:'error'}]},
    {...good,measurements:{...good.measurements,partialText:''}},
    {...good,measurements:{...good.measurements,approved:['review','0']}},
    {...control(1,2,['initial','BCA','CAB','resize','revoke']),measurements:{reopened:'50'}},
    {...good,steps:good.steps.filter(step=>step!=='retry')},
    {...good,steps:good.steps.filter(step=>step!=='gap')},
    {...good,steps:good.steps.slice(0,-1)},
    {...draft(),measurements:{...draft().measurements,conflict:'57'}},
    {...draft(),measurements:{...draft().measurements,takeoverPlaying:'off'}},
    {...chapters(),reducedMode:'dynamic'},
  ];
  const valid=[good,draft(),chapters(),control(1,2,['initial','BCA','CAB','resize','revoke'])];
  const falsePositives=valid.filter(test=>!judge(test).automatedPassed).length;
  const falseNegatives=failures.filter(test=>judge(test).automatedPassed).length;
  assert.deepEqual({falsePositives,falseNegatives},{falsePositives:0,falseNegatives:0});
});

test('standard: only the new series requires all applicable interaction evidence',()=>{
  const locks={blocked:true,reason:true,stopped:true,protected:true};
  const location={top:true,current:'one',indicated:true,unchanged:true,focused:true,progress:'0',visible:true};
  const chapter={...chapters(),reflow:chapters().staticVisits.chapter};
  const review=control(1,2,['initial','BCA','CAB','resize','revoke']);
  Object.assign(review.measurements,{enterSaved:'65',enterReturned:'65',enterReopened:'65'});
  for(const phase of ['enterSaved','enterReturned','enterReopened']){
    const changed={...review,keyboard:{move:true,save:true,revoke:true},
      measurements:{...review.measurements,[phase]:'50'}};
    assert.equal(judge(changed,'recheck').automatedPassed,true);
    assert.equal(judge(changed,'standard').first,phase);
  }
  const jobs=control(2,2,['initial','first','retry','gap','second','approve']);
  const first={text:'A',count:'1'};
  const graph=control(4,0,['initial','pick']);
  graph.fallback={narrowNoteVisible:true,chartOff:true,painted:true,table:true,selection:'20',
    note:'続き Γ',noteVisible:true,overflow:0};
  for(const [sample,added] of [
    [review,{keyboard:{move:true,save:true,revoke:true}}],
    [jobs,{keyboard:{first:true,second:true,fail:true,retry:true,approve:true,inspect:true},
      jobs:{first,fail:first,retry:{...first,state:'1/2'},second:{text:'AB',count:'2'}}}],
    [draft(),{lock:{pending:locks,conflict:locks,narrow:locks}}],
    [graph,{fallback:{...graph.fallback,fits:true}}],
    [chapter,{manual:{fromTwo:true,home:location,resized:location}}],
  ]){
    assert.equal(judge(sample,'recheck').automatedPassed,true);
    assert.equal(judge(sample,'standard').automatedPassed,false);
    const complete={...sample,...added};
    assert.equal(judge(complete,'standard').first,null);
    for(const [key,group] of Object.entries(added)){
      for(const [field,value] of Object.entries(group)){
        const missing={...complete,[key]:{...group}};
        delete missing[key][field];
        assert.equal(qualityExitCode([missing],'standard'),1,field);
        if(typeof value==='object'){
          for(const child of Object.keys(value)){
            const changed={...complete,[key]:{...group,[field]:{...value,[child]:false}}};
            assert.equal(judge(changed,'standard').first,[key,field,child].join('.'));
          }
        }
      }
    }
  }
});
