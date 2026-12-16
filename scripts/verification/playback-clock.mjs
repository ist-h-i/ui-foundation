// node scripts/verification/playback-clock.mjs --url http://127.0.0.1:4305 --output .local/clock.json
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {open,readFile} from 'node:fs/promises';
import {arch,cpus,loadavg,platform,release,totalmem} from 'node:os';
import {parseArgs} from 'node:util';
import {chromium,firefox,webkit} from '@playwright/test';

const supported = {chromium,firefox,webkit};
const {values} = parseArgs({options:{url:{type:'string'},output:{type:'string'},
  engines:{type:'string',default:Object.keys(supported).join(',')},quick:{type:'boolean',default:false}}});
assert(values.output && values.url,'--url and --output are required');
const url = new URL('/catalog/playback?example=clock',values.url);
assert(url.protocol==='http:' && ['127.0.0.1','localhost','[::1]'].includes(url.hostname),'Use a loopback fixture');
const engines = values.engines.split(',');
assert(engines.every(name=>Object.hasOwn(supported,name)) && new Set(engines).size===engines.length);
const hash = data=>createHash('sha256').update(data).digest('hex');
const context = {viewport:{width:1280,height:900},deviceScaleFactor:1,locale:'ja-JP',timezoneId:'Asia/Tokyo',
  reducedMotion:'no-preference',serviceWorkers:'block'};
const limits = {clockMs:34,units:1,x:1};

function stats(values) {
  assert(values.length && values.every(v=>Number.isFinite(v) && v>=0),'Missing or invalid samples');
  const sorted = values.slice().sort((a,b)=>a-b);
  const at = q=>sorted[Math.ceil(q*sorted.length)-1];
  return {n:sorted.length,p50:at(.5),p95:at(.95),max:at(1)};
}

// Browser-side observer. Use the actual keyboard click and the DOM commit time, never a
// controller sample, animation timestamp, accumulated frame count or Playwright round trip.
function installObserver() {
  const main = document.querySelector('playback-clock-fixture main');
  const find = selector=>main.querySelector(selector);
  const scroll = find('[data-scroll]'), clock = find('[data-clock]'), range = find('[data-seek]');
  const amount = find('[data-units]'), dot = find('[data-dot]'), rate = find('[data-speed]');
  function read() {
    const [m,s,ms] = clock.textContent.trim().split(/[:.]/).map(Number);
    return {time:Number(main.dataset.time),clock:m*60000+s*1000+ms,range:range.valueAsNumber,
      x:parseFloat(dot.getAttribute('cx')),units:parseFloat(amount.textContent),speed:Number(rate.value),
      playing:main.dataset.playing==='true'};
  }
  window.clockProbe = {
    read,
    watch(startButton,stopButton,stale) {
      let start;
      const result = {rows:[],staleScroll:false};
      const observer = new MutationObserver(()=>{
        result.rows.push({elapsed:performance.now()-start,...read()});
      });
      const capture = event=>{
        const button = event.target.closest('button');
        if (!event.isTrusted || !button) return;
        if (start===undefined && button===find(startButton)) {
          start = performance.now();
          result.anchor = read();
          observer.observe(main,{attributes:true,attributeFilter:['data-time']});
          if (stale) {
            // A pointer gesture has granted ownership to the scroller. Queue one last native
            // scroll before the play handler takes over; delivery comes after the command.
            scroll.addEventListener('scroll',()=>{result.staleScroll=true;},{once:true});
            scroll.scrollTop = 0;
          }
        } else if (start!==undefined && stopButton && button===find(stopButton)) {
          result.beforeStop = read();
          observer.disconnect();
        }
      };
      main.addEventListener('click',capture,true);
      this.result = result;
      this.finish = ()=>{
        observer.disconnect();
        main.removeEventListener('click',capture,true);
        return {...result,after:read()};
      };
    },
    watchSeek() {
      this.seekMs = null;
      range.addEventListener('input',()=>{
        const start = performance.now();
        const observer = new MutationObserver(()=>{
          this.seekMs = performance.now()-start;
          observer.disconnect();
        });
        observer.observe(main,{attributes:true,attributeFilter:['data-time']});
      },{capture:true,once:true});
    },
  };
}

const read = page=>page.evaluate(()=>window.clockProbe.read());
const press = (page,button)=>page.locator(button).press('Enter');
const waitForTime = (page,time)=>page.waitForFunction(time=>{
  const state = window.clockProbe.read();
  return !state.playing && Math.abs(state.time-time)<1e-6;
},time);

async function segment(page,direction,speed,stopButton=null,stale=false) {
  const button = direction===1 ? '[data-play]' : '[data-reverse]';
  await page.evaluate(args=>window.clockProbe.watch(...args),[button,stopButton,stale]);
  await press(page,button);
  if (stopButton) {
    await page.waitForTimeout(245);
    await press(page,stopButton);
    await page.waitForFunction(()=>!window.clockProbe.read().playing);
  } else {
    await waitForTime(page,4000);
  }
  const result = await page.evaluate(()=>window.clockProbe.finish());
  if (stopButton) await page.waitForTimeout(145);
  return {direction,speed,...result,settled:await read(page)};
}

async function exercise(page) {
  await page.locator('[data-speed]').selectOption('1');
  await press(page,'[data-stop]');
  await waitForTime(page,0);
  const forward = await segment(page,1,1);
  const reverse = await segment(page,-1,1,'[data-play]');
  await page.evaluate(()=>window.clockProbe.watchSeek());
  await page.locator('[data-seek]').fill('1310');
  await waitForTime(page,1310);
  const seek = await read(page);
  const seekMs = await page.evaluate(()=>window.clockProbe.seekMs);
  const scroll = page.locator('[data-scroll]');
  await scroll.click();
  const fraction = await scroll.evaluate(el=>{
    const max = el.scrollHeight-el.clientHeight;
    el.scrollTop = Math.round(max*.75);
    return el.scrollTop/max;
  });
  assert(fraction>.7 && fraction<.8);
  await waitForTime(page,4000*fraction);
  const scrolled = await read(page);
  await page.locator('[data-speed]').selectOption('0.5');
  await scroll.click();
  const takeover = await segment(page,1,.5,'[data-middle]',true);
  return {forward,reverse,seek,seekMs,scrolled,fraction,takeover};
}

const aligned = row=>row.time>=0 && row.time<=4000 && row.clock===Math.floor(row.time) &&
  row.range===Math.round(row.time) && Math.abs(row.units-Math.round(row.time/40))<=limits.units &&
  Math.abs(row.x-(20+row.time/10))<=limits.x;
const stopped = (row,t)=>!row.playing && Math.abs(row.time-t)<1e-6 && aligned(row);
const segments = run=>[run.forward,run.reverse,run.takeover];

function verify(run) {
  const {forward,reverse,takeover,seek,scrolled,fraction} = run;
  const motion = segments(run).every(({anchor,rows,direction,speed,beforeStop})=>
    stopped(anchor,anchor.time) && rows.length>=3 && direction*(rows.at(-1).time-anchor.time)>50 &&
    rows.every((row,i)=>aligned(row) && row.speed===speed &&
      row.playing===(!!beforeStop || i<rows.length-1) &&
      direction*(row.time-(i?rows[i-1]:anchor).time)>0) &&
    (!beforeStop || (beforeStop.playing && aligned(beforeStop) && beforeStop.time===rows.at(-1).time)));
  return {
    motion,
    forward:stopped(forward.anchor,0) && stopped(forward.after,4000) && stopped(forward.settled,4000),
    reversePause:stopped(reverse.anchor,4000) && !!reverse.beforeStop &&
      stopped(reverse.after,reverse.beforeStop.time) && stopped(reverse.settled,reverse.after.time),
    seek:stopped(seek,1310),
    scroll:stopped(scrolled,4000*fraction),
    takeover:takeover.staleScroll && !!takeover.beforeStop && stopped(takeover.anchor,scrolled.time) &&
      stopped(takeover.after,2000) && stopped(takeover.settled,2000),
  };
}

function summarize(runs) {
  const measured = runs.filter(run=>run.phase==='measure');
  const traces = measured.flatMap(segments);
  const rows = traces.flatMap(trace=>trace.rows);
  const heap = measured.map(run=>run.heapAfterBytes).filter(v=>v!==null);
  return {
    clockErrorMs:stats(traces.flatMap(({rows,anchor,direction,speed})=>rows.map(row=>
      Math.abs(direction*(row.clock-anchor.clock)-row.elapsed*speed)))),
    frameMs:stats(traces.flatMap(({rows})=>rows.slice(1).map((row,i)=>row.elapsed-rows[i].elapsed))),
    seekMs:stats(measured.map(run=>run.seekMs)),
    unitsError:stats(rows.map(row=>Math.abs(row.units-Math.round(row.time/40)))),
    xError:stats(rows.map(row=>Math.abs(row.x-(20+row.time/10)))),
    heapAfterBytes:heap.length ? stats(heap) : null,
  };
}

async function runEngine(name,entry) {
  const browser = await supported[name].launch(name==='chromium'?{channel:'chromium'}:{});
  try {
    entry.version = browser.version();
    const page = await browser.newPage(context);
    const cdp = name==='chromium' ? await page.context().newCDPSession(page) : null;
    page.setDefaultTimeout(9000);
    page.on('pageerror',e=>entry.errors.push(e.message));
    // Firefox can evict a large main.js before a response listener reads it.
    // Hash the bytes delivered by the intercepted request, before opening the clock probe.
    const assets = [];
    await page.route('**/*', async route=>{
      if (!['script','stylesheet'].includes(route.request().resourceType())) return route.continue();
      const response = await route.fetch();
      try {
        assert.equal(response.status(),200);
        const body = await response.body();
        assets.push(hash(body));
        await route.fulfill({response,body});
      } finally {
        await response.dispose();
      }
    });
    await page.goto(url.href);
    await page.locator('playback-clock-fixture [data-play]').waitFor();
    await page.evaluate(()=>document.fonts.ready.then(()=>true));
    await page.evaluate(installObserver);
    assert(assets.length,'Missing fixture assets');
    entry.assetHash = hash(assets.sort().join(''));
    for (let i=values.quick?1:0;i<=(values.quick?1:5);i++) {
      const run = {phase:i?'measure':'warmup',load:loadavg(),...await exercise(page)};
      run.heapAfterBytes = cdp ? (await cdp.send('Runtime.getHeapUsage')).usedSize : null;
      run.checks = verify(run);
      entry.rounds.push(run);
    }
    entry.correctness = !entry.errors.length && entry.rounds.every(run=>Object.values(run.checks).every(Boolean));
    entry.summary = summarize(entry.rounds);
    entry.withinBudget = values.quick ? null : entry.summary.clockErrorMs.max<=limits.clockMs;
    console.log(name,'checks',entry.correctness,'clock',entry.summary.clockErrorMs,'frame',entry.summary.frameMs,'budget',entry.withinBudget);
  } finally { await browser.close(); }
}

const file = await open(values.output,'wx');
const report = {suite:'playback-clock',start:new Date().toISOString(),quick:values.quick,engines,
  scriptSha256:hash(await readFile(new URL(import.meta.url))),context,limits,
  host:{platform:platform(),release:release(),arch:arch(),cpu:cpus()[0]?.model,logical:cpus().length,
    memoryBytes:totalmem(),node:process.version},
  method:'DOM commits via MutationObserver. Clock error compares visible ms to elapsed time since a trusted click times the chosen rate. Seek measures range input to DOM commit. Nearest rank, excluding warmup. Heap via Chromium CDP without forced GC. No physical input, compositor or display latency.',
  cases:[],complete:false,passed:false};
try {
  for (const name of engines) {
    const entry = {name,rounds:[],errors:[]};
    report.cases.push(entry);
    try { await runEngine(name,entry); }
    catch (error) { entry.errors.push(error.message); console.error(name,error.message); }
  }
  report.complete = report.cases.every(c=>c.summary && c.assetHash===report.cases[0].assetHash);
  report.correctness = report.complete && report.cases.every(c=>c.correctness);
  report.withinBudget = values.quick || !report.complete ? null : report.cases.every(c=>c.withinBudget);
  report.passed = values.quick ? null : report.correctness && report.withinBudget;
  if (!report.correctness || report.withinBudget===false) process.exitCode=1;
} finally {
  report.end = new Date().toISOString();
  await file.writeFile(JSON.stringify(report)+'\n');
  await file.close();
}
