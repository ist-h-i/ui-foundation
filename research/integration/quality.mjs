import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {isDeepStrictEqual} from 'node:util';
import entries from '../../src/angular-entries.json' with {type:'json'};

// The candidate SHA pins the rest of the checkout. Hash the generated
// consumer inputs and evaluator too, so a change after freezing is evident.
export async function qualityInputs(){
  const files=['protocol/README.md','protocol/initial.md','protocol/change.md','protocol/handoff.md',
    'protocol/quality-handoff.md','package-lock.json','quality.mjs','browser.mjs','run.mjs','results.mjs',
    'quality-consumer.mjs','results.test.mjs','quality-browser.test.mjs','quality-consumer.test.mjs',
    '../../package-lock.json','../../.ui/generated/manifest.json','../../.agents/skills/project-ui/SKILL.md',
    '../../.agents/skills/project-ui/references/component-checks.md','../../docs/ui-library-consumer-guide.ja.md',
    '../../docs/ui-library-consumer-guide.en.md','../../scripts/verification/integration-browser.mjs',
    '../../src/angular-entries.json','../../tests/generation/dynamic-guide-examples.test.ts'];
  const hashes={};
  for(const name of files){
    const data=await readFile(new URL(name,import.meta.url));
    hashes[name]=createHash('sha256').update(data).digest('hex');
  }
  return hashes;
}

if(import.meta.main)console.log(JSON.stringify(await qualityInputs(),null,2));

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

export function judge(test){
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
  const steps=journey(task,round).filter(Boolean);
  for(const [index,name] of steps.entries()){
    const step=test.steps?.[index];
    check('step.'+name,name,step??(test.at===name?'failed':null));
    if(task===3&&round===2){
      const expected={
        initial:{initial:'10'},edit:{step:'20',undo:'10',redo:'20'},
        draft:{reload:'10',input:'10',pending:'10',continued:'10',refocused:true,conflict:'10',draft:'57'},
      };
      for(const [key,value] of Object.entries(expected[name]??{}))check(key,value,measurements?.[key]);
    }
    if(name==='chart')check('painted',true,test.painted);
    if(name==='static'){
      for(const [position,id] of [['home','one'],['chapter','two'],['back','one']]){
        const visit=test.staticVisits?.[position];
        const expected={hash:'#'+id,current:id,visible:true,focused:true,focusVisible:true};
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

export function qualityExitCode(cases){
  return cases.some(test=>!judge(test).automatedPassed)?1:0;
}
