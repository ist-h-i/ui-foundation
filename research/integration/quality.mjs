import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readdir,readFile} from 'node:fs/promises';
import {relative,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {isDeepStrictEqual} from 'node:util';
import entries from '../../src/angular-entries.json' with {type:'json'};
import manifest from '../../package.json' with {type:'json'};

const repository=fileURLToPath(new URL('../../',import.meta.url));
const digest=data=>createHash('sha256').update(data).digest('hex');

export function consumerSource(cohort) {
  if(cohort!=='standard')return repository;
  assert.ok(process.env.UI_STANDARD_CONSUMER,'Run init and sync with the candidate CLI before freezing');
  return resolve(process.env.UI_STANDARD_CONSUMER);
}
// Only standard U4 compares exact restored screenshots in this environment.
export const standardChartArgs=['--disable-gpu-rasterization'];

export async function verifyGenerated(root,expected,skill=false){
  const bytes=await readFile(resolve(root,'.ui/generated/manifest.json'));
  assert.equal(digest(bytes),expected,'Generated manifest changed');
  const {files}=JSON.parse(bytes);
  for(const dir of skill?['.ui/generated','.agents/skills/project-ui']:['.ui/generated']){
    const names=new Set(Object.keys(files).filter(name=>name.startsWith(dir+'/')));
    for(const file of await readdir(resolve(root,dir),{recursive:true,withFileTypes:true})){
      if(file.isDirectory())continue;
      const name=relative(root,resolve(file.parentPath,file.name)).replaceAll('\\','/');
      if(name==='.ui/generated/manifest.json')continue;
      assert.ok(file.isFile()&&names.delete(name),'Unexpected generated input '+name);
      assert.equal(digest(await readFile(resolve(root,name))),files[name].sha256,'Generated input changed '+name);
    }
    assert.equal(names.size,0,'Missing generated input '+[...names].join(', '));
  }
}

// ngc reports an omitted engine at the generated import site. A missing
// installed package or a relative import is a broken environment instead.
export function missingSpecialist(diagnostic,installed){
  const missing=diagnostic.matchAll(/\.ui\/generated\/angular\/.*TS2307: Cannot find module '([^']+)'/g);
  for(const [,specifier] of missing){
    const pkg=specifier.split('/').slice(0,specifier.startsWith('@')?2:1).join('/');
    if(!Object.hasOwn(installed,pkg)&&Object.hasOwn(manifest.devDependencies,pkg))return true;
  }
  return false;
}

// The candidate SHA pins the rest of the checkout. Hash the generated
// consumer inputs and evaluator too, so a change after freezing is evident.
export async function qualityInputs(cohort='quality'){
  const files=['protocol/README.md','protocol/initial.md','protocol/change.md','protocol/handoff.md',
    'protocol/quality-handoff.md','package-lock.json','quality.mjs','browser.mjs','run.mjs','results.mjs',
    'quality-consumer.mjs','results.test.mjs','quality-browser.test.mjs','quality-consumer.test.mjs',
    '../../package-lock.json','../../.ui/generated/manifest.json','../../.agents/skills/project-ui/SKILL.md',
    '../../.agents/skills/project-ui/references/component-checks.md','../../docs/ui-library-consumer-guide.ja.md',
    '../../docs/ui-library-consumer-guide.en.md','../../scripts/verification/integration-browser.mjs',
    '../../src/angular-entries.json','../../tests/generation/dynamic-guide-examples.test.ts'];
  if(cohort==='recheck'||cohort==='standard')files.push('protocol/recheck-initial.md','protocol/recheck-change.md',
    '../../docs/verification/dynamic-ui-recheck-spec.ja.md');
  if(cohort==='standard')files.push('protocol/standard-initial.md','protocol/standard-change.md',
    'protocol/standard-handoff.md','standard-browser.mjs','../../docs/verification/dynamic-ui-standard-spec.ja.md');
  const git=(...args)=>execFileSync('git',args,{cwd:repository,encoding:'utf8'}).trim();
  const hashes={candidate:git('rev-parse','HEAD')};
  assert.equal(git('status','--porcelain','--','src','examples/ui.config.example.yaml','package.json',
    'scripts/package-verification/run.mjs'),'','Uncommitted assessor input');
  for(const name of files){
    const data=await readFile(new URL(name,import.meta.url));
    hashes[name]=digest(data);
  }
  await verifyGenerated(repository,hashes['../../.ui/generated/manifest.json'],true);
  if(cohort==='standard'){
    const source=consumerSource(cohort);
    hashes.consumerManifest=digest(await readFile(resolve(source,'.ui/generated/manifest.json')));
    hashes.consumerSkill=digest(await readFile(resolve(source,'.agents/skills/project-ui/SKILL.md')));
    await verifyGenerated(source,hashes.consumerManifest,true);
    // The checkout contains development engines. The packed product must
    // supply only adapters and the same component sources to the author.
    for(const entry of ['qrcode','jsbarcode','fast-formula-parser']){
      const adapter=await readFile(resolve(source,'.ui/generated/angular/engines/'+entry+'.mjs'),'utf8');
      assert.match(adapter,/^export \{ default \} from '@hiroshi\.inoue\/ui-foundation-[\w-]+\/[\w.-]+';\n$/);
    }
    const catalog=JSON.parse(await readFile(resolve(repository,'.ui/generated/manifest.json'),'utf8'));
    for(const [path,{sha256}] of Object.entries(catalog.files)){
      if(path.startsWith('.ui/generated/angular/')&&!path.endsWith('.mjs'))
        assert.equal(digest(await readFile(resolve(source,path))),sha256,path);
    }
  }
  return hashes;
}

if(import.meta.main)console.log(JSON.stringify(await qualityInputs(process.argv[2]),null,2));

// Each row is the original browser journey, including the assertions inside
// each step. Additional independent readings never substitute for a step.
function journey(task,round){
  switch(task){
    case 1:return ['initial','BCA','CAB',round&&'resize',round===2&&'revoke'];
    case 2:return ['initial','first',round&&'retry',round===2&&'gap','second',round===2&&'approve'];
    case 3:return ['initial','edit',round&&'takeover',round===2&&'draft'];
    case 4:return ['initial','pick',round===1&&'chart',round===2&&'correct'];
    case 5:return ['initial','two','one',round&&'scroll',round===2&&'static'];
    default:throw Error('Unknown task');
  }
}

export function judge(test,cohort='quality'){
  const {task,round,compiled,measurements,consumer,specifiers}=test;
  const checks={};
  const check=(key,expected,observed)=>{
    const status=observed==null?'unobserved':isDeepStrictEqual(expected,observed)?'pass':'fail';
    checks[key]={expected,observed:observed??null,status};
  };
  const chart=task===4&&round===1;
  check('compiled',true,compiled);
  check('diagnostics',[],test.diagnostics?.filter(d=>d.severity==='error').map(d=>d.rule));
  const prefix='../../.ui/generated/angular/';
  const imported=specifiers?.filter(s=>s.startsWith(prefix)).map(s=>s.slice(prefix.length));
  check('entry',true,imported?.some(s=>entries.basic.includes(s)||entries.specialist.includes(s)));
  check('privateEntry',false,imported?.some(s=>!entries.basic.includes(s)&&!entries.specialist.includes(s)&&
    s!=='icons'&&!s.startsWith('icons/')));
  check('chartEntry',chart,specifiers?.includes(prefix+'chart'));
  check('directEngine',false,specifiers?.some(s=>/^(echarts|zrender)(\/|$)/.test(s)));
  check('consumer',chart,consumer?.chart);
  if(consumer?.installed){
    check('echarts',chart?'6.1.0':'absent',consumer.installed.echarts??'absent');
    check('zrender',chart,!!consumer.installed.zrender);
  }else check('installed',true,null);
  check('chartBundled',chart,test.chartBundled);
  check('hiddenOutputs',[],test.hiddenOutputs);
  const steps=journey(task,round).filter(Boolean);
  for(const [index,name] of steps.entries()){
    const step=test.steps?.[index];
    check('step.'+name,name,step??(test.at===name?'failed':null));
    if(name==='revoke')check('reopened','65',measurements?.reopened);
    if(name==='takeover')check('takeoverPlaying','on',measurements?.takeoverPlaying);
    if(name==='retry'){
      check('partialText','A',measurements?.partialText);
      check('partialCount','1',measurements?.partialCount);
    }
    if(name==='approve'){
      for(const phase of ['unknown','approved'])check(phase,[phase,'1'],measurements?.[phase]);
    }
    if(task===3&&round===2){
      const expected={
        initial:{initial:'10'},edit:{step:'20',undo:'10',redo:'20'},
        draft:{reload:'10',input:'10',pending:'10',pendingDraft:'57',continued:'10',refocused:true,conflict:'10',draft:'57'},
      };
      for(const [key,value] of Object.entries(expected[name]??{}))check(key,value,measurements?.[key]);
    }
    if(name==='chart')check('painted',true,test.painted);
    if(name==='static'){
      for(const [position,id] of [['home','one'],['chapter','two'],['back','one']]){
        const visit=test.staticVisits?.[position];
        const expected={hash:'#'+id,current:id,mode:'static',visible:true,focused:true,focusVisible:true};
        for(const [key,value] of Object.entries(expected))check(position+'.'+key,value,visit?.[key]);
      }
      check('manualReducedMode','static',test.manualReducedMode);
    }
  }
  check('operations',true,compiled?test.operations??(test.at?false:null):null);
  check('chartModule',chart,test.chartModule);
  check('axe',[],test.violations);
  check('overflow',0,test.overflow);
  check('note','続き Γ',test.note);
  if(task===4){
    check('table',true,test.table);
    check('selection',round===2?'27':'20',test.selection);
    if(cohort==='recheck'||cohort==='standard'){
      const expected={narrowNoteVisible:true,chartOff:true,painted:true,table:true,selection:round===2?'27':'20',
        note:'続き Γ',noteVisible:true,overflow:0};
      if(round===1)Object.assign(expected,{restored:true,restoredNote:'続き Γ',restoredNoteVisible:true,
        restoredSelection:'20',restoredTable:true,restoredOverflow:0});
      if(round===2)expected.removed=true;
      for(const [key,value] of Object.entries(expected))
        check('fallback.'+key,value,test.fallback?.[key]);
    }
  }
  if((cohort==='recheck'||cohort==='standard')&&task===5&&round>0){
    const expected={current:'two',hash:'#two',visible:true,focused:true,focusVisible:true};
    if(round===2)expected.mode='static';
    for(const [key,value] of Object.entries(expected))check('reflow.'+key,value,test.reflow?.[key]);
  }
  if(cohort==='standard'){
    const actions=task===1?['move',round&&'save',round===2&&'revoke']:
      task===2?['first','second',round&&'fail',round&&'retry',round===2&&'approve',round===2&&'inspect']:[];
    for(const key of actions.filter(Boolean))check('keyboard.'+key,true,test.keyboard?.[key]);
    if(task===1&&round===2){
      for(const phase of ['enterSaved','enterReturned','enterReopened'])check(phase,'65',measurements?.[phase]);
    }
    if(task===2){
      for(const phase of round?['first','fail','retry','second']:['first','second']){
        check('jobs.'+phase+'.text',phase==='second'?'AB':'A',test.jobs?.[phase]?.text);
        check('jobs.'+phase+'.count',phase==='second'?'2':'1',test.jobs?.[phase]?.count);
        if(phase==='retry')check('jobs.retry.state','1/2',test.jobs?.retry?.state);
      }
    }
    if(task===3&&round===2){
      for(const phase of ['pending','conflict','narrow'])
        for(const key of ['blocked','reason','stopped','protected'])
          check('lock.'+phase+'.'+key,true,test.lock?.[phase]?.[key]);
    }
    if(task===4)check('fallback.fits',true,test.fallback?.fits);
    if(task===5&&round>0){
      check('manual.fromTwo',true,test.manual?.fromTwo);
      for(const phase of ['home','resized']){
        const expected={top:true,current:'one',indicated:true,unchanged:true,focused:true,progress:'0',visible:true};
        for(const [key,value] of Object.entries(expected))check('manual.'+phase+'.'+key,value,test.manual?.[phase]?.[key]);
      }
    }
  }
  check('destroyed',true,test.destroyed);
  if(task===5&&round===2){
    check('defaultMode','dynamic',test.defaultMode);
    check('reducedMode','static',test.reducedMode);
  }
  check('errors',0,test.errors?.length);
  check('unexpectedRequests',0,test.unexpectedRequests?.length);
  check('completed',true,compiled?!test.failure&&!test.at:null);
  const first=Object.keys(checks).find(key=>checks[key].status!=='pass')??null;
  return {checks,first,automatedPassed:first===null};
}

export function qualityExitCode(cases,cohort='quality'){
  return cases.some(test=>!judge(test,cohort).automatedPassed)?1:0;
}
