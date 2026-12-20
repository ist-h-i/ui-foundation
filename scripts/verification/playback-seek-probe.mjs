// Native decoder diagnostic. Do not use these timings to grade media playback.
// node scripts/verification/playback-seek-probe.mjs --url http://127.0.0.1:4305 --output /new/probe.json
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {open,readFile} from 'node:fs/promises';
import {parseArgs} from 'node:util';
import {chromium,firefox,webkit} from 'playwright';

const {values}=parseArgs({options:{url:{type:'string'},output:{type:'string'},engine:{type:'string',default:'firefox'}}});
const url=new URL(values.url);
assert(url.protocol==='http:' && ['127.0.0.1','localhost','[::1]'].includes(url.hostname) && !url.username && !url.password);
const engines={chromium,firefox,webkit};
assert(Object.hasOwn(engines,values.engine));
const path='/assets/media/playback-link.webm';
const hash=data=>createHash('sha256').update(data).digest('hex');
const response=await fetch(new URL(path,url),{redirect:'error'});
assert.equal(response.status,200);
const asset=hash(Buffer.from(await response.arrayBuffer()));
assert.equal(asset,hash(await readFile('.'+path)));

async function trial({path,mode,delay}) {
  const video=document.createElement('video');
  video.preload='auto';
  video.muted=true;
  const canvas=document.createElement('canvas');
  canvas.width=140; canvas.height=1;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  function readFrame(){
    ctx.drawImage(video,16,16,140,1,0,0,140,1);
    const row=ctx.getImageData(0,0,140,1).data;
    const bit=i=>row[(6+i*14)*4]>144;
    if(!bit(8)||bit(9))throw Error('Missing calibration cells');
    let id=0;
    for(let i=0;i<8;++i)if(bit(i))id|=1<<i;
    if(id>=240)throw Error('Invalid frame number');
    return id;
  }
  const event=type=>new Promise((resolve,reject)=>{
    const deadline=setTimeout(()=>reject(Error('Timed out waiting for '+type)),12000);
    video.addEventListener(type,()=>{clearTimeout(deadline);resolve();},{once:true});
  });
  const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  const snapshot=()=>({at:performance.now(),currentMs:video.currentTime*1000,
    paused:video.paused,seeking:video.seeking,readyState:video.readyState});
  const rows=[];
  let id;
  function subscribe() {
    id=video.requestVideoFrameCallback((_,frame)=>{
      id=undefined;
      rows.push({event:'callback',...snapshot(),mediaMs:frame.mediaTime*1000});
    });
  }
  try {
    const loaded=event('loadeddata');
    video.src=path;
    document.body.append(video);
    await loaded;
    rows.push({event:'loadeddata',...snapshot()});
    if(delay)await new Promise(resolve=>setTimeout(resolve,delay));
    const moved=event('seeked');
    if(mode==='before')subscribe();
    rows.push({event:'request',...snapshot()});
    video.currentTime=.6;
    await moved;
    if(id!==undefined)video.cancelVideoFrameCallback(id);
    id=undefined;
    if(mode==='after')subscribe();
    rows.push({event:'seeked',...snapshot()});
    for(let i=0;i<2;++i){
      await tick();
      rows.push({event:'observe',...snapshot(),frame:readFrame()});
    }
    return {mode,delay,rows};
  } finally {
    if(id!==undefined)video.cancelVideoFrameCallback(id);
    video.remove();
    video.removeAttribute('src');
    video.load();
  }
}

// Rotate registration order across matched delays. In the 'before' case the
// completed seek cancels any pending registration, just like MediaPlaybackSync.
const modes=['none','before','after'];
const delays=[0,1,2,4,8];
const report={engine:values.engine,node:process.version,asset,script:hash(await readFile(new URL(import.meta.url))),
  started:new Date().toISOString(),modes,delays,rounds:20,targetMs:600,expectedFrame:18,
  scope:'Fresh paused 30 fps video per trial. Milliseconds per page. Capture two consecutive frames from seek completion.',
  trials:[],complete:false};
const output=await open(values.output,'wx');
try {
  const browser=await engines[values.engine].launch(values.engine==='chromium'?{channel:'chromium'}:{});
  try {
    report.version=browser.version();
    const page=await browser.newPage({viewport:{width:1440,height:960},deviceScaleFactor:1,locale:'ja-JP'});
    const probeUrl=new URL('/probe.html',url).href;
    await page.route(probeUrl,route=>route.fulfill({contentType:'text/html',body:'<!doctype html><body></body>'}));
    await page.goto(probeUrl);
    for(let i=0;i<report.rounds;++i)for(const delay of delays)for(let j=0;j<modes.length;++j){
      const mode=modes[(i+j)%modes.length];
      report.trials.push(await page.evaluate(trial,{path,mode,delay}));
    }
    for(const mode of modes){
      const runs=report.trials.filter(run=>run.mode===mode);
      const mismatches=runs.filter(run=>run.rows.some(row=>row.event==='observe' && row.frame!==report.expectedFrame));
      console.log(mode,mismatches.length,'of',runs.length,'trials differed from frame',report.expectedFrame);
    }
    report.complete=true;
  } finally {await browser.close();}
} finally {
  report.ended=new Date().toISOString();
  await output.writeFile(JSON.stringify(report)+'\n');
  await output.close();
}
