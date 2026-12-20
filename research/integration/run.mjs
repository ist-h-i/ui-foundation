// Run with node --import tsx. Never change a submission in order to compile it.
import assert from 'node:assert/strict';
import {cp,mkdir,mkdtemp,readFile,writeFile} from 'node:fs/promises';
import {relative,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {stripVTControlCharacters} from 'node:util';
import {chromium} from '@playwright/test';
import {parseConfig,resolveConfig} from '../../src/config.ts';
import {createSourcePolicy} from '../../src/check/policy.ts';
import {checkSources} from '../../src/check/scanner.ts';
import {compile,inventory,withApplication,repository,hash,json} from '../../scripts/verification/integration-browser.mjs';
import {assess} from './browser.mjs';

const base=fileURLToPath(new URL('.',import.meta.url));
const [previous,output,cohort='ai']=process.argv.slice(2);
assert.ok(['ai','improved'].includes(cohort),'Unknown submission cohort');
const arms=cohort==='ai'?['A','B','C','D']:['C'];
assert.ok(previous&&output,'Expected a checkout of 8aa93d7a and a new output directory.');
const sums=(await readFile(resolve(base,cohort,'SHA256SUMS'),'utf8')).trim().split('\n');
assert.equal(sums.length,arms.length*15);
await mkdir(output);
await mkdir(resolve(base,'.local'),{recursive:true});
const report={node:process.version,cohort,protocol:{},arms:{}};
for(const name of ['README.md','initial.md','change.md','handoff.md','adapter.md'])
  report.protocol[name]=hash(await readFile(resolve(base,'protocol',name)));
report.lock=hash(await readFile(resolve(base,'package-lock.json')));
const browser=await chromium.launch({channel:'chromium'});
report.browser=browser.version();
try{
  for (const arm of arms){
    const root=await mkdtemp(resolve(base,'.local',arm+'-'));
    const current=report.arms[arm]={cases:[]};
    const source=arm==='A'?resolve(previous):repository;
    if(arm!=='B'){
      await cp(resolve(source,'.ui/generated'),resolve(root,'.ui/generated'),{recursive:true});
      current.manifest=hash(await readFile(resolve(root,'.ui/generated/manifest.json')));
      current.skill=hash(await readFile(resolve(source,'.agents/skills/project-ui/SKILL.md')));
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
        const specifiers=[...code.matchAll(/(?:from\s*|import\s*\(\s*)['"]([^'"]+)['"]/g)].map(m=>m[1]);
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
    let pending=[...current.cases],bundle;
    while(pending.length){
      try{
        bundle=await compile(root,pending.map(t=>t.name+'.ts'),Object.fromEntries(pending.map(t=>[t.name,'compiled/'+t.name+'.js'])),
          {jsx:'react-jsx',allowSyntheticDefaultImports:true});
        break;
      }catch(error){
        const diagnostic=stripVTControlCharacters(error.message).replaceAll(root,'<app>').replaceAll(repository,'<repo>');
        await writeFile(resolve(output,arm+'-compile-'+pending.length+'.txt'),diagnostic);
        const broken=pending.filter(t=>diagnostic.includes('src/'+t.path+':')||diagnostic.includes(t.name+'.ts:'));
        if(!broken.length)throw error; // toolchain failure is not a submission failure
        for(const t of broken){
          t.compiled=false;
          t.failure=diagnostic.split('\n').filter(l=>l.includes('src/'+t.path+':')||l.includes(t.name+'.ts:')).slice(0,4);
        }
        pending=pending.filter(t=>!broken.includes(t));
      }
    }
    for(const test of pending){
      test.compiled=true;
      const chunks=inventory(root,bundle,test.name);
      const context=await browser.newContext({viewport:{width:1280,height:800},reducedMotion:'no-preference'});
      const page=await context.newPage();
      try{
        await withApplication(root,bundle,'/',async(url,calls)=>{
          test.requests=calls;
          const visible=()=>chunks.filter(c=>calls.some(req=>req.sha256===c.sha256));
          const chart=()=>visible().some(c=>c.inputs.some(f=>/\/(echarts|zrender)\//.test(f)));
          try{
            await assess(page,url+'?entry='+test.name,test.task,test.round,test,chart);
          }finally{
            test.chartModule=chart();
            test.delivered=visible().map(({initial,bytes,gzip,sha256})=>({initial,bytes,gzip,sha256}));
          }
        },test.round===1&&test.task===4?['angular/specialist.css']:[],arm!=='B');
      }catch(error){
        test.failure=stripVTControlCharacters(error.message).split('\n').filter(Boolean).slice(0,6);
      }finally{await context.close();}
      console.log(arm,test.name,test.at??'passed',test.operations??false);
      await json(resolve(output,'ai.json'),report);
    }
    await json(resolve(output,'ai.json'),report);
    console.log(arm,pending.length,'compiled of 15,',current.checkedFiles,'files scanned');
  }
}finally{await browser.close();}
if(Object.values(report.arms).some(arm=>arm.checkedFiles!==15||arm.cases.some(c=>
  !c.compiled||!c.operations||c.failure||c.overflow||c.violations?.length||c.unexpectedRequests?.length||
  Object.values(c.staticVisits??{}).some(visit=>!visit.visible)||
  c.diagnostics.some(d=>d.severity==='error')||c.chartModule!==(c.task===4&&c.round===1))))process.exitCode=1;
