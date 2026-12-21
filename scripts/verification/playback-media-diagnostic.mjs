// Run separately from playback-media-comparison.mjs. These probes affect timing.
// node scripts/verification/playback-media-diagnostic.mjs --url http://127.0.0.1:4305 --output /new/trace.json
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {open,readFile} from 'node:fs/promises';
import {parseArgs} from 'node:util';
import {firefox,webkit} from 'playwright';

const {values}=parseArgs({options:{url:{type:'string'},output:{type:'string'}}});
const url=new URL('/catalog/playback?example=product',values.url);
assert(url.protocol==='http:' && ['127.0.0.1','localhost','[::1]'].includes(url.hostname) && !url.username && !url.password);
const sha256=data=>createHash('sha256').update(data).digest('hex');
const viewport={width:1440,height:960};
const positions=[600,1500,4100,2050,5600,900];
const report={
  suite:'playback-media-diagnostic',started:new Date().toISOString(),node:process.version,
  script:sha256(await readFile(new URL(import.meta.url))),assets:{},viewport,positions,
  units:'Milliseconds from performance.now() per page. Pixel frame numbers start at zero, 30 fps.',
  scope:'Diagnostic only. Generation is the public clock generation. Each callback stores its registration and arrival generations and seek sequence. DOM is mutation delivery, not paint.',
  runs:[],errors:[],
};

// Instrument the mounted fixture only, before it attaches the native player.
function instrument(kind) {
  const demo=document.querySelector('playback-media-demo');
  const clock=demo.querySelector('[data-media-clock]');
  const slider=document.querySelector('[data-seek]');
  const stamp=document.querySelector('[data-clock]');
  const controller=window.ng.getComponent(demo).controller();
  const canvas=document.createElement('canvas');
  canvas.width=140; canvas.height=1;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  function frameNumber(media) {
    if(kind!=='video' || !media || media.readyState<2)return null;
    ctx.drawImage(media,16,16,140,1,0,0,140,1);
    const data=ctx.getImageData(0,0,140,1).data;
    const bit=i=>data[(6+i*14)*4]>144;
    if(!bit(8) || bit(9))return null;
    let id=0;
    for(let i=0;i<8;i++)if(bit(i))id|=1<<i;
    return id<240?id:null;
  }
  const rows=window.mediaTrace=[];
  let seq=0,requestMs=null,active=null,sampleGeneration=null;
  const snapshot=()=>({at:performance.now(),generation:controller.state().generation,seq});
  function log(event,extra={}) {
    const media=demo.querySelector(kind);
    const row={
      ...snapshot(),event,requestMs,currentMs:media?media.currentTime*1000:null,
      readyState:media?.readyState??null,paused:media?.paused??null,seeking:media?.seeking??null,
      acceptedMs:controller.state().timeMs,displayMs:Number(clock.dataset.mediaClock),
      text:clock.textContent,sliderMs:slider.valueAsNumber,stamp:stamp.textContent,
      frame:event==='observe'?frameNumber(media):null,callback:active,...extra,
    };
    rows.push(row);
    return row;
  }
  slider.addEventListener('input',()=>{
    ++seq;
    requestMs=slider.valueAsNumber;
    log('request');
  },true);
  for(const type of ['loadeddata','seeking','seeked','playing','waiting','timeupdate','pause','ended','ratechange']) {
    demo.addEventListener(type,event=>{if(event.target.matches(kind))log(type);},true);
  }
  new MutationObserver(()=>log('dom')).observe(clock,{attributeFilter:['data-media-clock']});
  const attach=controller.attachMedia.bind(controller);
  controller.attachMedia=port=>{
    const connection=attach(port);
    const sample=connection.sample;
    connection.sample=(ms,playing,speed)=>{
      sample(ms,playing,speed);
      sampleGeneration=log('sample',{sampleMs:ms,playing,speed}).generation;
    };
    return connection;
  };
  // Audio and Angular both use rAF. Associate a callback with playback only when
  // it actually supplies a sample. The independent observer uses the native rAF.
  const raf=window.requestAnimationFrame.bind(window);
  const cancelRaf=window.cancelAnimationFrame.bind(window);
  const target=kind==='video'?HTMLVideoElement.prototype:window;
  const request=kind==='video'?'requestVideoFrameCallback':'requestAnimationFrame';
  const cancel=kind==='video'?'cancelVideoFrameCallback':'cancelAnimationFrame';
  const register=target[request],cancelRequest=target[cancel];
  const registrations=new Map();
  target[request]=function(fn) {
    // Angular can schedule its own frame while notifying signals. Reading the
    // controller there is forbidden. Playback schedules after its sample.
    const registered={at:performance.now(),generation:sampleGeneration,seq};
    const registration={registered,id:null,cancelled:null};
    registration.id=register.call(this,(now,frame)=>{
      registrations.delete(registration.id);
      active={...registration,arrival:snapshot(),mediaMs:frame?frame.mediaTime*1000:null};
      if(frame)log('video-frame');
      try {fn(now,frame);} finally {active=null;}
    });
    registrations.set(registration.id,registration);
    return registration.id;
  };
  target[cancel]=function(id) {
    const entry=registrations.get(id);
    if(entry){
      entry.cancelled={at:performance.now(),seq};
      registrations.delete(id);
      if(kind==='video')log('cancel',{callback:entry});
    }
    cancelRequest.call(this,id);
  };
  let observer;
  function observe() {
    log('observe');
    observer=raf(observe);
  }
  observer=raf(observe);
  // Retain the seek trace, then match the formal observer's registration order.
  window.observePlaying=()=> {
    cancelRaf(observer);
    log('observe-start');
    observer=raf(observe);
  };
}

async function run(browser,kind) {
  const result={engine:browser.browserType().name(),version:browser.version(),kind,errors:[],rows:[]};
  report.runs.push(result);
  const page=await browser.newPage({viewport,deviceScaleFactor:1,locale:'ja-JP',reducedMotion:'no-preference'});
  try {
    page.setDefaultTimeout(12000);
    page.on('pageerror',e=>result.errors.push(e.message));
    page.on('console',m=>{if(['error','warning'].includes(m.type()))result.errors.push(m.text());});
    await page.goto(url.href);
    const demo=page.locator('playback-media-demo');
    await demo.locator('summary').click();
    await page.evaluate(instrument,kind);
    try {
      await demo.locator('[data-source='+kind+']').click();
      await demo.locator('[data-sync=ready],[data-sync=paused]').waitFor();
      for(const start of positions) {
        await page.locator('[data-seek]').fill(String(start));
        await page.waitForFunction(({kind,start})=>{
          const m=document.querySelector('playback-media-demo '+kind);
          return m.paused && !m.seeking && m.readyState>=2 && Math.abs(m.currentTime*1000-start)<=50 &&
            Math.abs(Number(document.querySelector('[data-media-clock]').textContent)-start)<=50;
        },{kind,start});
        await page.locator('[data-play]').click();
        await demo.locator('[data-sync=playing]').waitFor();
        await demo.locator(kind).evaluate(async media=>{
          window.observePlaying();
          const from=media.currentTime;
          const deadline=performance.now()+12000;
          while(media.currentTime-from<1.5){
            if(performance.now()>deadline)throw Error('Media did not advance');
            await new Promise(resolve=>requestAnimationFrame(resolve));
          }
        });
        await page.locator('[data-play]').click();
        await demo.locator('[data-sync=paused]').waitFor();
      }
    } finally {
      result.rows=await page.evaluate(()=>window.mediaTrace);
    }
    assert(result.rows.some(r=>r.event==='sample' && r.callback));
    assert(result.rows.some(r=>r.event==='dom'));
    assert(kind!=='video' || result.rows.some(r=>r.frame!==null));
    assert.deepEqual(result.errors,[]);
    console.log(result.engine,kind,result.rows.length,'diagnostic events');
  } finally {await page.close();}
}

const output=await open(values.output,'wx');
try {
  for(const path of ['/main.js','/assets/media/tone.wav','/assets/media/playback-link.webm']){
    const response=await fetch(new URL(path,url));
    assert.equal(response.status,200);
    report.assets[path]=sha256(Buffer.from(await response.arrayBuffer()));
  }
  // Keep the comparison's audio → video order, using a new context in the same browser.
  for(const engine of [firefox,webkit]){
    const browser=await engine.launch();
    try {
      for(const kind of ['audio','video']){
        try {await run(browser,kind);}
        catch(error){report.errors.push({engine:engine.name(),kind,error:error.message});console.error(error);process.exitCode=1;}
      }
    } finally {await browser.close();}
  }
} finally {
  report.ended=new Date().toISOString();
  await output.writeFile(JSON.stringify(report)+'\n');
  await output.close();
}
