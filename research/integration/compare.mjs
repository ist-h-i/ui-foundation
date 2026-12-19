// Matched capability probes. These measure application glue separately from
// the independent five-screen submissions. They cannot establish T1-T5 parity.
import assert from 'node:assert/strict';
import {cp,mkdir,mkdtemp,rm,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';
import {build} from 'esbuild';
import {compile,withApplication,hash,json,repository} from '../../scripts/verification/integration-browser.mjs';

const base=fileURLToPath(new URL('.',import.meta.url));
const [previous,output]=process.argv.slice(2);
assert.ok(previous&&output,'Expected a checkout of 8aa93d7a and a new directory');
await mkdir(output);
await mkdir(resolve(base,'.local'),{recursive:true});
const engine=(await build({absWorkingDir:base,entryPoints:['engine.js'],bundle:true,write:false,format:'iife',
  jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}})).outputFiles[0];
const model=`
  import {moveCollection} from './.ui/generated/angular/sortable-list';
  import {PlaybackController} from './.ui/generated/angular/playback';
  const clock=new PlaybackController({version:1,scenes:[{
    id:'move',name:'Move',durationMs:4000,tracks:[
      {id:'dot',name:'Position',target:'marker',property:'x',kind:'number',
       keys:[{timeMs:0,value:20},{timeMs:4000,value:420}]}]}]});
  Object.assign(window,{standard:{moveCollection,at(ms:number){
    clock.seek(ms);return Number(clock.frame().samples[0].value);
  },destroy(){clock.destroy();}}});
`;
const browser=await chromium.launch({channel:'chromium'});
const report={browser:browser.version(),node:process.version,reference:{hash:hash(engine.contents),bytes:engine.contents.length},cases:[]};
try{
  for(const arm of ['A','B','C','D']){
    const root=await mkdtemp(resolve(base,'.local/compare-'));
    try{
      if(arm!=='B')await cp(resolve(arm==='A'?previous:repository,'.ui/generated'),resolve(root,'.ui/generated'),{recursive:true});
      await writeFile(resolve(root,'main.ts'),arm==='B'?'export {};':model);
      const bundle=await compile(root,['main.ts'],{main:'compiled/main.js'});
      const outcome=await withApplication(root,bundle,'/',async url=>{
        const page=await browser.newPage({viewport:{width:1280,height:800}});
        const errors=[];
        page.on('pageerror',e=>errors.push(e.message));
        try{
          await page.goto(url);
          if(arm==='B'||arm==='D')await page.addScriptTag({content:engine.text});
          const observation=await page.evaluate(probe,arm);
          assert.deepEqual(errors,[]);
          return observation;
        }finally{await page.close();}
      },[],arm!=='B');
      const result={arm,assets:bundle.outputFiles.map(f=>hash(f.contents)),...outcome};
      report.cases.push(result);
      console.log(arm,JSON.stringify(outcome).slice(0,260));
      assert.deepEqual(result.order,['B','A','C']);
      assert.deepEqual(result.effects,[1,2,2]);
      assert.equal(result.decisions,1);
      assert.deepEqual(result.stream,[1,2,2,4,3]);
      assert.equal(result.recovered,true);
      assert.equal(result.detached,true);
      if(arm==='D')assert.deepEqual(result.fallback,[220,420]);
      if(result.coordinateError>1||result.timeError>34)process.exitCode=1;
    }finally{await rm(root,{force:true,recursive:true});}
  }
}finally{await json(resolve(output,'comparison.json'),report);await browser.close();}

async function probe(arm){
  const {standard,engine}=window;
  if(!!standard!==(arm!=='B')||!!engine!==['B','D'].includes(arm))throw Error('arm mismatch');
  const actor=crypto.randomUUID();
  const path=key=>'/fixture/integration/'+actor+'/'+key+'/';
  const put=async(url,body)=>(await fetch(url,{method:'PUT',body:JSON.stringify(body)})).json();
  const get=async url=>(await fetch(url)).json();
  const stream=[];
  // Request allocation, replay detection and reconciliation belong to the app.
  async function send(key,version,action,document,lost=false){
    const url=path(key);
    const {requestId:id}=await put(url+'issue',{purpose:'write'});
    const response=await fetch(url+'command?operation='+id+(lost?'&mode=lost':''),{
      method:'POST',body:JSON.stringify({action,version,document})});
    if(!response.ok)throw Error('Rejected '+key);
    let result;
    if(response.headers.get('content-type')?.includes('ndjson')){
      const packets=(await response.text()).trimEnd().split('\n').map(s=>JSON.parse(s));
      const lines=new Map();
      for(const packet of packets){
        if(packet.outcome)result=packet.outcome;
        else{
          if(key==='brief')stream.push(packet.number);
          lines.set(packet.number,packet.line);
        }
      }
      const ordered=[...lines].sort(([a],[b])=>a-b).map(([,text])=>text);
      if(JSON.stringify(ordered)!==JSON.stringify(result.lines))throw Error('stream mismatch');
    }else result=await response.json();
    if(lost){
      if(result.phase)throw Error('expected an unknown outcome');
      const {requestId}=await put(url+'issue',{purpose:'inspect'});
      result=await get(url+'inspect?operation='+id+'&request='+requestId);
    }
    if(result.operationId!==id||result.key!==key)throw Error('wrong receipt');
    await put(url+'ack',result);
    return result;
  }
  const order=standard?standard.moveCollection(['A','B','C'],0,1):['A','B','C'];
  if(!standard)order.splice(1,0,...order.splice(0,1));
  await send('business',0,'run',{order,ratio:55});
  const [review,failed]=await Promise.all([send('brief',0,'run',{}),send('evidence',0,'run',{})]);
  if(review.phase!=='review'||failed.phase!=='partial')throw Error('wrong initial outcome');
  const retry=await send('evidence',1,'retry',{only:'taxi'});
  const approved=await send('brief',1,'approve',{},true);
  const receipts=await Promise.all(['business','brief','evidence'].map(key=>get(path(key)+'summary')));
  const host=document.querySelector('app-root'),card=document.createElement('div');
  host.after(card);
  let detach,emptyHostMs=null;
  if(engine){
    const start=performance.now();
    for(let i=0;i<20;i++)engine.emptyHost(card);
    emptyHostMs=(performance.now()-start)/20;
    detach=engine.receipt(card,approved);
    if(!card.textContent.includes('brief'))throw Error('missing tool result');
  }else card.textContent=approved.phase;
  const coordinate=[],time=[],fallback=[];
  let view;
  const native=ms=>{const x=standard.at(ms);host.textContent=String(x);return x;};
  const attach=factory=>{
    try{view=factory(host);}catch(error){if(arm!=='D')throw error;view=null;}
  };
  if(arm==='D'){
    attach(()=>{throw Error('simulated startup failure');});
    if(!view)fallback.push(native(2000));
  }
  if(engine)attach(engine.mount);
  for(const ms of [0,500,1999,2000,4000,2300,0,1333,2500,111,4000]){
    const expected=20+ms/10;
    if(standard)coordinate.push(Math.abs(nativeOrSample(ms)-expected));
    if(view){
      const sample=view.show(ms);
      coordinate.push(Math.abs(sample.canvas-expected),Math.abs(sample.scene-expected));
      time.push(Math.abs(sample.progress-ms));
    }
  }
  function nativeOrSample(ms){return view?standard.at(ms):native(ms);}
  view?.destroy();
  if(arm==='D')fallback.push(native(4000));
  standard?.destroy();
  if(detach)detach();else card.replaceChildren();
  return {order,effects:receipts.map(r=>r.effects),decisions:receipts[1].decisions,
    recovered:approved.phase==='succeeded'&&retry.phase==='succeeded'&&receipts[1].inspections===1,
    stream,coordinateError:Math.max(...coordinate),timeError:time.length?Math.max(...time):null,
    detached:!host.querySelector('canvas')&&!card.childNodes.length,fallback,emptyHostMs};
}
