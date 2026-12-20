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
