// Local interaction to the first frame showing the requested state. HTTP
// durability is checked separately, outside the stopwatch.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {cpus,loadavg,release} from 'node:os';
import {chromium} from '@playwright/test';
import {hash,json} from './integration-browser.mjs';

const [origin,output]=process.argv.slice(2);
assert.ok(output&&/^http:\/\/127\.0\.0\.1:\d+$/.test(origin),'Expected loopback origin and fresh directory');
await mkdir(output);
const browser=await chromium.launch({channel:'chromium'});
const result={node:process.version,chromium:browser.version(),cpu:cpus()[0].model,os:release(),
  viewport:{width:1280,height:800},load:loadavg(),screens:{}};
const summary=values=>{
  const ordered=values.slice().sort((a,b)=>a-b);
  return {count:ordered.length,median:ordered[Math.ceil(ordered.length/2)-1],
    p95:ordered[Math.ceil(ordered.length*.95)-1],max:ordered.at(-1)};
};
const screens=['business','agents','editor','analysis','site'];
async function visit(screen,trial){
  const page=await browser.newPage({viewport:result.viewport,reducedMotion:'no-preference'});
  const actor=randomUUID(),errors=[],requests=[],assets=new Map();
  const url=origin+'/catalog/integration/'+screen+'?actor='+actor;
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',req=>{if(req.method()==='POST')requests.push(req.url());});
  page.on('response',response=>{
    if(['script','stylesheet'].includes(response.request().resourceType()))
      assets.set(new URL(response.url()).pathname,response.body().then(hash,()=>null));
  });
  try{
    await page.goto(url);
    await page.waitForSelector('main h1');
    if(screen==='business'||screen==='agents')await page.waitForSelector('[data-ready=true]');
    if(screen==='editor'){
      await page.locator('ui-scene-list summary').press('Enter');
      await page.waitForSelector('[data-scene-name]');
    }
    if(!trial)await page.screenshot({path:resolve(output,screen+'.png')});
    const timing=await page.evaluate(async screen=>{
      const frame=()=>new Promise(ok=>requestAnimationFrame(ok));
      const get=selector=>document.querySelector(selector);
      const attr=(selector,name)=>get(selector)?.getAttribute('data-'+name);
      const measurements=[];
      for(let i=0;i<20;++i){
        const second=i%2===0;
        let target,done;
        if(screen==='business'){
          const handles=document.querySelectorAll('[data-item-key=A] [data-collection-control]');
          target=handles[second?2:1];
          done=()=>attr('[data-business]','order')===(second?'BAC':'ABC');
        }else if(screen==='agents'){
          const id=second?'evidence':'brief';
          target=get('[data-select='+id+']');
          done=()=>attr('[data-agents]','selected')===id&&target.getAttribute('aria-pressed')==='true';
        }else if(screen==='editor'){
          target=get('[data-scene-name]');
          target.value='確認 '+i;
          target.dispatchEvent(new Event('input',{bubbles:true}));
          await frame();
          done=()=>attr('main','revision')===String(i+1)&&attr('main','drafts')==='0'&&target.value==='確認 '+i;
        }else if(screen==='analysis'){
          target=get('[data-point="'+(second?2000:0)+'"]');
          done=()=>get('[data-reading]').textContent.trim()===(second?'32':'12');
        }else{
          const id=second?'cloud':'sea';
          target=get('[data-chapter='+id+']');
          done=()=>document.activeElement?.id===id&&get('[data-progress]').textContent.trim()===(second?'50':'0');
        }
        if(!target||target.disabled||done())throw Error(screen+' invalid precondition at '+i);
        await frame();
        const start=performance.now();
        if(screen==='editor')target.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
        else target.click();
        do{
          await frame();
          if(performance.now()-start>2000)throw Error(screen+' result missing at '+i);
        }while(!done());
        measurements.push(performance.now()-start);
      }
      return {measurements,heap:performance.memory?.usedJSHeapSize??null};
    },screen);
    let effects=0;
    if(screen==='business'){
      await page.waitForSelector('[data-business][data-queued="0"][data-version="20"]');
      const response=await page.request.get(origin+'/fixture/integration/'+actor+'/business/summary');
      effects=(await response.json()).effects;
    }
    assert.equal(effects,screen==='business'?20:0);
    assert.equal(requests.length,effects);
    assert.deepEqual(errors,[]);
    if(!trial){
      result.screens[screen].assets=Object.fromEntries(await Promise.all([...assets].map(async([path,h])=>[path,await h])));
      assert.ok(Object.values(result.screens[screen].assets).every(Boolean));
    }
    return {...timing,effects};
  }finally{await page.close();}
}
try{
  for(const screen of screens){
    const sample=result.screens[screen]={runs:[]};
    sample.warmup=await visit(screen,0);
    for(let i=1;i<=5;++i)sample.runs.push(await visit(screen,i));
    sample.responseMs=summary(sample.runs.flatMap(r=>r.measurements));
    assert.equal(sample.responseMs.count,100);
    console.log(screen,sample.responseMs);
    if(sample.responseMs.p95>100)process.exitCode=1;
  }
}finally{
  await json(resolve(output,'response.json'),result);
  await browser.close();
}
