// Run against the built /catalog/playback application on a loopback fixture server.
// node scripts/verification/playback-media-comparison.mjs --url http://127.0.0.1:4305 --output /new/run.json
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {open, readFile} from 'node:fs/promises';
import {arch, cpus, loadavg, platform, release} from 'node:os';
import {parseArgs} from 'node:util';
import {chromium, firefox, webkit} from 'playwright';

const {values} = parseArgs({options:{
  url:{type:'string'}, output:{type:'string'}, engines:{type:'string',default:'chromium,firefox,webkit'},
  quick:{type:'boolean',default:false},
}});
const url = new URL('/catalog/playback?example=product', values.url);
assert(url.protocol === 'http:' && ['127.0.0.1','localhost','[::1]'].includes(url.hostname));
const supported = {chromium,firefox,webkit};
const engines = values.engines.split(',');
assert(engines.length && engines.every(name=>Object.hasOwn(supported,name)) && new Set(engines).size===engines.length);
const sha256 = data => createHash('sha256').update(data).digest('hex');
const sources = {audio:'/assets/media/tone.wav',video:'/assets/media/playback-link.webm'};
const limits = {audio:50,video:2000/30};
const nearest = (items, quantile) => items[Math.ceil(items.length*quantile)-1];
const viewport = {width:1440,height:960};
const log = await open(values.output,'wx');
const report = {
  suite:'playback-media', started:new Date().toISOString(), script:sha256(await readFile(new URL(import.meta.url))),
  quick:values.quick, host:{cpu:cpus()[0].model,os:platform(),arch:arch(),release:release(),node:process.version},
  setup:{engines,viewport,deviceScaleFactor:1,locale:'ja-JP',fps:30,normalSpeed:1,limitsMs:limits,
    samples:'Absolute ms between rendered clock and audio.currentTime or decoded frame ID at each independent rAF. Warmup excluded. Nearest rank.',
    scope:'Does not measure audio hardware, display latency or video compositor completion.'},
  assets:{}, runs:[], errors:[], complete:false, passed:false,
};

// This observer does not use the time supplied to the component or its video callback.
function observe({kind,span}) {
  const media = document.querySelector('playback-media-demo ' + kind);
  const clock = document.querySelector('[data-media-clock]');
  const slider = document.querySelector('[data-seek]');
  const stamp = document.querySelector('[data-clock]');
  const canvas = document.createElement('canvas');
  canvas.width=140; canvas.height=1;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  const readVideo = () => {
    ctx.drawImage(media,16,16,140,1,0,0,140,1);
    const row=ctx.getImageData(0,0,140,1).data;
    const bit=i=>row[(6+i*14)*4]>144;
    if (!bit(8) || bit(9)) throw Error('Missing white/dark marker reference');
    let index=0;
    for(let i=0;i<8;++i) if (bit(i)) index |= 1<<i;
    if(index>=240) throw Error('Out-of-range frame ID');
    return index*1000/30;
  };
  return new Promise((resolve,reject)=>{
    const rows=[];
    const timeout=setTimeout(()=>reject(Error('Media did not advance')),12000);
    const tick = () => {
      try {
        if (media.paused || media.seeking || media.playbackRate!==1 || media.readyState<2) {
          throw Error('Unexpected interruption during sync sample');
        }
        const actual = kind==='video' ? readVideo() : media.currentTime*1000;
        const display = Number(clock.getAttribute('data-media-clock'));
        const time = stamp.textContent.trim().split(/[:.]/).map(Number);
        const common = time[0]*60000 + time[1]*1000 + time[2];
        if (!Number.isFinite(actual) || !Number.isFinite(display) || common!==Math.floor(display) ||
            slider.valueAsNumber!==Math.round(display) || Number(clock.textContent)!==Math.round(display)) {
          throw Error('Displayed time and controls disagree');
        }
        rows.push({actual,display,error:Math.abs(actual-display)});
        if (actual-rows[0].actual>=span) {
          clearTimeout(timeout);
          resolve(rows);
        } else requestAnimationFrame(tick);
      } catch(error) { clearTimeout(timeout); reject(error); }
    };
    requestAnimationFrame(tick);
  });
}

async function run(browser,name,kind) {
  const errors=[];
  const page = await browser.newPage({viewport,deviceScaleFactor:1,locale:'ja-JP',reducedMotion:'no-preference'});
  page.setDefaultTimeout(15000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text());});
  const run = {name,version:browser.version(),kind,loadAverage:loadavg(),rounds:[],errors};
  report.runs.push(run);
  try {
    await page.goto(url.href);
    const demo=page.locator('playback-media-demo');
    await demo.locator('summary').click();
    await demo.locator('[data-source="'+kind+'"]').click();
    await demo.locator('[data-sync=ready],[data-sync=paused]').waitFor();
    const media=demo.locator(kind);
    assert.equal(await media.evaluate(m=>m.duration),8);
    assert.equal(await media.evaluate(m=>new URL(m.currentSrc).pathname),sources[kind]);
    run.frameSource=await media.evaluate(m=>m.tagName==='VIDEO' && typeof m.requestVideoFrameCallback==='function'
      && typeof m.cancelVideoFrameCallback==='function'?'video frames':'currentTime');
    const play=page.locator('[data-play]');
    const positions=values.quick?[600,3000]:[600,1500,4100,2050,5600,900];
    for(const [i,start] of positions.entries()){
      // A finished seek, not assignment to currentTime, is the precondition for playback.
      await page.locator('[data-seek]').fill(String(start));
      await page.waitForFunction(({kind,start})=>{
        const m=document.querySelector('playback-media-demo '+kind);
        return m.paused && !m.seeking && m.readyState>=2 && Math.abs(m.currentTime*1000-start)<=50 &&
          Math.abs(Number(document.querySelector('[data-media-clock]').textContent)-start)<=50;
      },{kind,start});
      const usage=()=>page.evaluate(()=>({
        jsHeapBytes:performance.memory?.usedJSHeapSize??null,domNodes:document.getElementsByTagName('*').length,
        decoded:document.querySelector('video')?.getVideoPlaybackQuality?.().totalVideoFrames??null,
        dropped:document.querySelector('video')?.getVideoPlaybackQuality?.().droppedVideoFrames??null,
      }));
      const before=await usage();
      await play.click();
      await demo.locator('[data-sync=playing]').waitFor();
      const rows=await page.evaluate(observe,{kind,span:values.quick?550:1500});
      await play.click();
      await demo.locator('[data-sync=paused]').waitFor();
      run.rounds.push({phase:i?'measure':'warmup',start,rows,before,after:await usage()});
      assert(new Set(rows.map(r=>r.actual)).size>=(values.quick?6:18),'insufficient distinct source times');
      assert(new Set(rows.map(r=>r.display)).size>=(values.quick?6:18),'display did not advance');
    }
    const sorted=run.rounds.slice(1).flatMap(round=>round.rows.map(row=>row.error)).sort((a,b)=>a-b);
    run.absoluteErrorMs={n:sorted.length,p50:nearest(sorted,.5),p95:nearest(sorted,.95),max:sorted.at(-1)};
    run.withinBudget=values.quick?null:run.absoluteErrorMs.p95<=limits[kind];
    console.log(name,kind,run.absoluteErrorMs);
    assert.deepEqual(errors,[]);
  } finally {await page.close();}
}

try {
  for (const path of Object.values(sources).concat('/main.js')) {
    const res=await fetch(new URL(path,url));
    assert.equal(res.status,200);
    const asset=Buffer.from(await res.arrayBuffer());
    if (path!=='/main.js') assert.equal(sha256(asset),sha256(await readFile('.'+path)));
    report.assets[path]={bytes:asset.length,sha256:sha256(asset)};
  }
  for(const name of engines) {
    const browser=await supported[name].launch(name==='chromium'?{channel:'chromium'}:{});
    try {
      for(const kind of ['audio','video']) {
        try {await run(browser,name,kind);}
        catch(error){report.errors.push({name,kind,error:error.message});console.error(name,kind,error.message);}
      }
    } finally {await browser.close();}
  }
  report.complete=!report.errors.length && report.runs.length===engines.length*2 &&
    report.runs.every(r=>r.rounds.length===(values.quick?2:6));
  report.operationsPassed=report.complete && report.runs.every(r=>!r.errors.length);
  report.passed=values.quick?null:report.operationsPassed && report.runs.every(r=>r.withinBudget);
  if(!report.operationsPassed || report.passed===false) process.exitCode=1;
} finally {
  report.ended=new Date().toISOString();
  await log.writeFile(JSON.stringify(report)+'\n');
  await log.close();
}
