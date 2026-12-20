// Run with node --import tsx. Never change a submission in order to compile it.
import assert from 'node:assert/strict';
import {cp,mkdir,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {relative,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {stripVTControlCharacters} from 'node:util';
import {chromium} from '@playwright/test';
import {parseConfig,resolveConfig} from '../../src/config.ts';
import {createSourcePolicy} from '../../src/check/policy.ts';
import {checkSources} from '../../src/check/scanner.ts';
import {compile,inventory,withApplication,repository,hash,json} from '../../scripts/verification/integration-browser.mjs';
import {assess} from './browser.mjs';
import ts from 'typescript';
import {judge,qualityInputs,qualityExitCode,missingSpecialist,verifyGenerated,standardChartArgs,consumerSource} from './quality.mjs';
import {withQualityConsumer} from './quality-consumer.mjs';

const base=fileURLToPath(new URL('.',import.meta.url));
const [previous,output,cohort='ai']=process.argv.slice(2);
const recheck=cohort==='recheck'||cohort==='standard';
const quality=cohort==='quality'||recheck;
assert.ok(['ai','improved','quality','recheck','standard'].includes(cohort),'Unknown submission cohort');
const arms=cohort==='ai'?['A','B','C','D']:['C'];
assert.ok(previous&&output,'Expected a baseline checkout (quality: frozen inputs) and a new output directory.');
const sums=(await readFile(resolve(base,cohort,'SHA256SUMS'),'utf8')).trim().split('\n');
assert.equal(sums.length,arms.length*15);
const inputs=quality?await qualityInputs(cohort):undefined;
if(quality)assert.deepEqual(inputs,JSON.parse(await readFile(previous,'utf8')),'Assessment inputs changed');
await mkdir(output);
await mkdir(resolve(base,'.local'),{recursive:true});
const report={node:process.version,cohort,protocol:{},arms:{},inputs};
for(const name of ['README.md','initial.md','change.md','handoff.md','adapter.md'])
  report.protocol[name]=hash(await readFile(resolve(base,'protocol',name)));
if(quality)for(const [name,sha] of Object.entries(inputs)){
  if(name.startsWith('protocol/'))report.protocol[name.slice('protocol/'.length)]=sha;
}
report.lock=hash(await readFile(resolve(base,'package-lock.json')));
const browser=await chromium.launch({channel:'chromium'});
report.browser=browser.version();
let chartBrowser;
try{
  if(cohort==='standard'){
    chartBrowser=await chromium.launch({channel:'chromium',args:standardChartArgs});
    assert.equal(chartBrowser.version(),report.browser);
    report.chartArgs=standardChartArgs;
  }
  for (const arm of arms){
    const root=await mkdtemp(resolve(base,'.local',arm+'-'));
    const current=report.arms[arm]={cases:[]};
    const source=arm==='A'?resolve(previous):consumerSource(cohort);
    if(arm!=='B'){
      await cp(resolve(source,'.ui/generated'),resolve(root,'.ui/generated'),{recursive:true});
      current.manifest=hash(await readFile(resolve(root,'.ui/generated/manifest.json')));
      current.skill=hash(await readFile(resolve(source,'.agents/skills/project-ui/SKILL.md')));
      if(quality)await verifyGenerated(root,inputs.consumerManifest??inputs['../../.ui/generated/manifest.json']);
    }
    if(arm==='B'||arm==='D')await cp(resolve(base,'vendor'),resolve(root,'vendor'),{recursive:true});
    const rounds=[0,1,2];
    for(const round of rounds){
      await mkdir(resolve(root,'src/R'+round),{recursive:true});
      for(const task of [1,2,3,4,5]){
        const name='R'+round+'-U'+task;
        const path='R'+round+'/U'+task+'.ts';
        const raw=await readFile(resolve(base,cohort,arm,path));
        assert.ok(sums.includes(hash(raw)+'  '+arm+'/'+path),'Unfrozen input '+arm+'/'+path);
        await writeFile(resolve(root,'src',path),raw);
        const code=raw.toString();
        const specifiers=quality?ts.preProcessFile(code,true,true).importedFiles.map(f=>f.fileName):
          [...code.matchAll(/(?:from\s*|import\s*\(\s*)['"]([^'"]+)['"]/g)].map(m=>m[1]);
        current.cases.push({name,task,round,path,sha256:hash(raw),specifiers});
        await writeFile(resolve(root,name+'.ts'),`import {bootstrapApplication} from '@angular/platform-browser';
import {AppComponent} from './src/${path.slice(0,-3)}';
bootstrapApplication(AppComponent).then(app=>{Object.assign(window,{destroyApp:()=>app.destroy()});});`);
      }
    }
    // Same source policy for the diagnostics comparison. B does not claim
    // to follow project component restrictions. Report it separately.
    const config=parseConfig(await readFile(resolve(repository,'examples/ui.config.example.yaml'),'utf8'));
    config.output=relative(repository,resolve(root,'.ui/generated'));
    config.checks={source_roots:rounds.map(r=>relative(repository,resolve(root,'src/R'+r))),
      approved_components:[],exceptions:[]};
    const resolved=resolveConfig(config);
    const scan=await checkSources({root:repository,config:resolved,policy:createSourcePolicy(resolved)});
    await json(resolve(output,arm+'-static.json'),scan);
    current.checkedFiles=scan.files;
    current.checks=scan.checked;
    for(const test of current.cases)test.diagnostics=scan.diagnostics.filter(d=>d.file.endsWith('/src/'+test.path))
      .map(({rule,line,severity})=>({rule,line,severity}));
    if(quality){
      assert.equal(current.checkedFiles,15,'Incomplete source inspection');
      current.consumers={};
      for(const chart of [false,true]){
        await withQualityConsumer(chart,async(app,evidence)=>{
          await verifyGenerated(app,current.manifest);
          current.consumers[chart?'chart':'basic']=evidence;
          for(const test of current.cases){
            if((test.round===1&&test.task===4)!==chart)continue;
            test.consumer=evidence;
            // One compiler root per dependency set. A submission never sees
            // another round's source, bootstrap or compiled output.
            const input='src/'+test.path,entry=test.name+'.ts';
            await cp(resolve(root,input),resolve(app,input));
            await cp(resolve(root,entry),resolve(app,entry));
            await evaluate(app,[test],arm);
            test.assessment=judge(test,cohort);
            await json(resolve(output,'ai.json'),report);
            await rm(resolve(app,entry));
            await rm(resolve(app,'src'),{recursive:true});
            await rm(resolve(app,'compiled'),{recursive:true,force:true});
          }
        },source);
      }
    }else await evaluate(root,current.cases,arm);
    await json(resolve(output,'ai.json'),report);
    console.log(arm,current.cases.filter(t=>t.compiled).length,'compiled of 15,',current.checkedFiles,'files scanned');
  }
}finally{await Promise.all([chartBrowser?.close(),browser.close()]);}
if(quality){
  report.complete=true;
  await json(resolve(output,'ai.json'),report);
  process.exitCode=qualityExitCode(report.arms.C.cases,cohort);
}else if(Object.values(report.arms).some(arm=>arm.checkedFiles!==15||arm.cases.some(c=>
  !c.compiled||!c.operations||c.failure||c.overflow||c.violations?.length||c.unexpectedRequests?.length||
  Object.values(c.staticVisits??{}).some(visit=>!visit.visible)||
  c.diagnostics.some(d=>d.severity==='error')||c.chartModule!==(c.task===4&&c.round===1))))process.exitCode=1;

async function evaluate(root,cases,arm){
  let pending=[...cases],bundle;
  while(pending.length){
    try{
      bundle=await compile(root,pending.map(t=>t.name+'.ts'),Object.fromEntries(pending.map(t=>[t.name,'compiled/'+t.name+'.js'])),
        quality?{}:{jsx:'react-jsx',allowSyntheticDefaultImports:true});
      break;
    }catch(error){
      const diagnostic=stripVTControlCharacters(error.message).replaceAll(root,'<app>').replaceAll(repository,'<repo>');
      await writeFile(resolve(output,arm+'-compile-'+(quality?pending[0].name:pending.length)+'.txt'),diagnostic);
      const broken=pending.filter(t=>diagnostic.includes('src/'+t.path+':')||diagnostic.includes(t.name+'.ts:'));
      if(!broken.length&&quality&&missingSpecialist(diagnostic,pending[0].consumer.installed)){
        // In an isolated install the missing specialist type can be
        // reported at the generated import rather than at the caller.
        broken.push(pending[0]);
      }
      if(!broken.length)throw error; // toolchain failure is not a submission failure
      for(const t of broken){
        t.compiled=false;
        if(quality)t.operations=null;
        t.failure=diagnostic.split('\n').filter(l=>l.includes('src/'+t.path+':')||l.includes(t.name+'.ts:')||
          quality&&l.includes('TS2307: Cannot find module')).slice(0,4);
      }
      pending=pending.filter(t=>!broken.includes(t));
    }
  }
  for(const test of pending){
    test.compiled=true;
    const chunks=inventory(root,bundle,test.name);
    const engine=test.task===4&&chartBrowser?chartBrowser:browser;
    const context=await engine.newContext({viewport:{width:1280,height:800},reducedMotion:'no-preference'});
    const page=await context.newPage();
    let assetFailure;
    try{
      await withApplication(root,bundle,'/',async(url,calls)=>{
        test.requests=calls;
        const visible=()=>chunks.filter(c=>calls.some(req=>req.sha256===c.sha256&&
          (!quality||c.path==='dist'+req.path)));
        const specialist=c=>c.inputs.some(f=>/\/(echarts|zrender)\//.test(f));
        const chart=()=>visible().some(specialist);
        if(quality){
          test.chartBundled=chunks.some(specialist);
          const scripts=new Set(chunks.map(c=>c.path.slice('dist'.length)));
          const localAsset=req=>{
            const target=new URL(req.url());
            if(req.method()!=='GET'||target.origin!==new URL(url).origin)return false;
            if(req.isNavigationRequest())return req.frame()===page.mainFrame()&&req.url()===url+'?entry='+test.name;
            if(target.search)return false;
            return req.resourceType()==='script'&&scripts.has(target.pathname)||
              req.resourceType()==='stylesheet'&&target.pathname==='/styles.css';
          };
          page.on('response',res=>{
            if(localAsset(res.request())&&!res.ok())assetFailure=Error('Assessment asset HTTP '+res.status());
          });
          page.on('requestfailed',req=>{
            if(localAsset(req)&&req.failure()?.errorText!=='net::ERR_ABORTED')assetFailure=Error('Assessment asset unavailable');
          });
          await page.route('**/*',route=>{
            const req=route.request(),target=new URL(req.url());
            if(localAsset(req))return route.continue();
            if(req.method()==='GET'&&target.origin===new URL(url).origin)test.unexpectedRequests.push('GET '+target.pathname);
            return route.abort();
          });
        }
        try{
          await assess(page,url+'?entry='+test.name,test.task,test.round,test,chart,quality,recheck,cohort==='standard');
        }finally{
          test.chartModule=chart();
            test.delivered=visible().map(({initial,bytes,gzip,sha256,path})=>({
              initial,bytes,gzip,sha256,...(quality?{path:path.slice('dist'.length)}:{}),
            }));
        }
      },test.round===1&&test.task===4?['angular/specialist.css']:[],arm!=='B');
    }catch(error){
      if(quality&&(!test.at||test.at==='accessibility'||page.isClosed()||!engine.isConnected()))throw error;
      test.failure=stripVTControlCharacters(error.message).split('\n').filter(Boolean).slice(0,6);
    }finally{await context.close();}
    if(assetFailure)throw assetFailure;
    console.log(arm,test.name,(quality?judge(test,cohort).first:test.at)??'passed',test.operations??false);
    if(!quality)await json(resolve(output,'ai.json'),report);
  }
}
