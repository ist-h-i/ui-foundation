// After npm run build:
// node scripts/verification/motion-comparison.mjs --output <new.json> [--motion <lab>/node_modules/motion/dist/motion.js] [--smoke]
// No server, additional install or dependency on the research checkout is required.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {open, readFile, readdir} from 'node:fs/promises';
import {arch, cpus, loadavg, platform, release, totalmem} from 'node:os';
import {extname, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {chromium} from '@playwright/test';

const sha = data => createHash('sha256').update(data).digest('hex');
const origin = 'http://motion.test';
const fixture = '/catalog/motion';
const context = {
  viewport: {width: 1280, height: 900}, deviceScaleFactor: 1, locale: 'ja-JP', timezoneId: 'Asia/Tokyo',
  reducedMotion: 'no-preference', serviceWorkers: 'block',
};
const protocol = {moves: 6, durationMs: 180, windowMs: 220, timeoutMs: 2000};

export function schedule({external, smoke}) {
  const modes = ['none', 'standard', 'inertia'];
  if (external) modes.push('motion');
  // Vary the order within each round to spread start-up and host load across arms.
  return Array.from({length: smoke ? 1 : 6}, (_, round) =>
    modes.map((_, i) => ({
      mode: modes[(i + round) % modes.length], round,
      phase: smoke ? 'smoke' : round ? 'measure' : 'warmup',
    }))).flat();
}

export function describeMoves(moves) {
  function stats(values) {
    assert.ok(values.length && values.every(v => Number.isFinite(v) && v >= 0));
    const sorted = values.sort((a, b) => a - b);
    const nearest = q => sorted[Math.ceil(q * sorted.length) - 1];
    return {n: sorted.length, p50: nearest(.5), p95: nearest(.95)};
  }
  return {
    response: stats(moves.map(move => move.frames[0].elapsed)),
    frame: stats(moves.flatMap(move => move.frames.map(frame => frame.delta))),
  };
}

export function verifyMove(mode, {before, after, order, retained, start, effects, duration, completed, frames}) {
  const expected = [...before.slice(1), before[0]];
  assert.deepEqual(after, expected);
  assert.equal(order, expected.join(','));
  assert.ok(retained && completed, 'replaced rows or unfinished motion');
  for (const [i, key] of before.entries()) {
    const from = start[i], to = start[expected.indexOf(key)];
    const top = frames.map(frame => frame.top[i]);
    assert.ok(Math.abs(to - from) > 1 && top.every(Number.isFinite));
    assert.ok(Math.abs(top.at(-1) - to) <= .5, 'incorrect final position for ' + key);
    const middle = top.some(y => y > Math.min(from, to) + .5 && y < Math.max(from, to) - .5);
    assert.equal(middle, mode !== 'none', 'intermediate position for ' + key);
    assert.equal(duration[i], mode === 'none' ? 0 : protocol.durationMs, 'effect duration for ' + key);
    if (mode === 'none') assert.equal(effects[i], 0);
    if (mode === 'standard') assert.equal(effects[i], 2);
    if (mode === 'inertia') assert.ok(effects[i] > 2);
  }
}

// This entire function runs inside the fixture. No round trips to Node between frames.
async function measure({mode, moves, durationMs, windowMs, timeoutMs}) {
  const list = document.querySelector('#applications');
  const rotate = document.querySelector('#rotate');
  const rows = () => Array.from(list.querySelectorAll(':scope > li[data-item-key]'));
  const keys = items => items.map(el => el.dataset.itemKey);
  const tops = items => items.map(el => el.getBoundingClientRect().top);
  const next = () => new Promise(requestAnimationFrame);
  const ms = n => Math.round(n * 1000) / 1000;
  const off = mode === 'none' || mode === 'motion';
  if (off) document.querySelector('#motion').click();
  if (mode === 'inertia') document.querySelector('#physical').click();
  await document.fonts.ready;
  await next();
  await next();
  const style = getComputedStyle(document.querySelector('ui-sortable-list'));
  const initial = {
    keys: keys(rows()), labels: rows().map(el => el.querySelector('input').getAttribute('aria-label')),
    top: tops(rows()), duration: style.getPropertyValue('--ui-motion-duration').trim(),
    easing: style.getPropertyValue('--ui-motion-easing').trim(),
  };
  if (document.querySelector('#motion').ariaPressed !== String(!off) ||
      document.querySelector('#physical').ariaPressed !== String(mode === 'inertia')) {
    throw new Error('unexpected fixture mode');
  }

  // Motion supplies the tween. The application captures the two layouts, matches
  // nodes and computes FLIP deltas. Capture and reconciliation are inside the timer.
  let pending = 0;
  if (mode === 'motion') {
    rotate.addEventListener('click', () => {
      const items = rows();
      const first = tops(items);
      pending = items.length;
      const observer = new MutationObserver(() => {
        observer.disconnect();
        const last = tops(items);
        items.forEach((el, i) => {
          const playback = window.Motion.animate(el, {
            transform: ['translateY(' + (first[i] - last[i]) + 'px)', 'translateY(0px)'],
          }, {duration: durationMs / 1000, ease: [0, 0, .58, 1]});
          playback.finished.then(() => { pending--; });
        });
      });
      observer.observe(list, {childList: true});
    }, {capture: true});
  }

  const samples = [];
  for (let step = 0; step < moves; step++) {
    const items = rows();
    const before = keys(items), start = tops(items);
    const observed = [], frames = [];
    let previous = await next(), completed = false;
    const t0 = performance.now();
    rotate.click();
    while (true) {
      const now = await next();
      const elapsed = ms(performance.now() - t0);
      frames.push({elapsed, delta: ms(now - previous), top: tops(items)});
      previous = now;
      const animations = items.map(el => el.getAnimations());
      animations.forEach((active, i) => {
        if (active.length) observed[i] ??= active[0].effect;
      });
      if (elapsed >= timeoutMs) break;
      if (elapsed >= windowMs && !pending && animations.every(active => !active.length)) {
        completed = true;
        break;
      }
    }
    // Read back keyframes after the timed loop. Sampling a 49-keyframe curve
    // during playback would add work to the inertia arm alone.
    const effects = items.map((_, i) => observed[i]?.getKeyframes().length ?? 0);
    const duration = items.map((_, i) => observed[i]?.getTiming().duration ?? 0);
    const final = rows();
    samples.push({
      before, start, effects, duration, frames, completed, after: keys(final),
      order: document.querySelector('#order').textContent.trim(), retained: items.every(el => final.includes(el)),
    });
    if (!completed) break;
  }
  return {
    initial, samples, changes: document.querySelector('#changes').textContent,
    notifications: document.querySelector('#moves').textContent,
    requests: document.querySelector('#requests').textContent,
  };
}

async function loadMotion(path) {
  const body = await readFile(path);
  const {name, version} = JSON.parse(await readFile(resolve(path, '../../package.json'), 'utf8'));
  const sha256 = sha(body);
  assert.equal(name, 'motion');
  assert.equal(version, '15.0.2');
  assert.equal(sha256, 'e336d2b1d398ebd0255fe3ec26eb2fceac9bae15bd3dd4b9193801e1bd2145a3');
  return {content: body.toString(), metadata: {name, version, sha256, bytes: body.length}};
}

async function fixtureSnapshot() {
  const dist = new URL('../../dist/fixture-app/', import.meta.url);
  const chunks = (await readdir(new URL('chunks/', dist))).filter(name => /^[\w-]+\.js$/.test(name));
  const files = new Map();
  for (const name of ['index.html', 'styles.css', 'main.js', ...chunks.map(name => 'chunks/' + name)]) {
    const url = name === 'index.html' ? fixture : '/' + name;
    const contentType = {'.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript'}[extname(name)];
    const body = await readFile(new URL(name, dist));
    const metadata = {name, bytes: body.length, sha256: sha(body)};
    files.set(origin + url, {metadata, response: {body, contentType: contentType + '; charset=utf-8'}});
  }
  return files;
}

async function run(browser, files, external, task) {
  const page = await browser.newPage(context);
  const errors = [], loaded = new Set();
  let timer;
  try {
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.route('**/*', route => {
      const request = route.request();
      const file = files.get(request.url());
      if (!file || request.method() !== 'GET') {
        errors.push('unexpected request: ' + request.url());
        return route.abort();
      }
      loaded.add(file.metadata);
      return route.fulfill(file.response);
    });
    page.setDefaultTimeout(10_000);
    await page.goto(origin + fixture);
    await page.locator('#rotate').waitFor();
    if (task.mode === 'motion') await page.addScriptTag({content: external.content});
    const result = await Promise.race([
      page.evaluate(measure, {...protocol, mode: task.mode}),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('probe timed out')), 15_000); }),
    ]);
    Object.assign(task, result);
    assert.deepEqual(result.initial.keys, ['1', '2', '3']);
    assert.equal(result.initial.duration, protocol.durationMs + 'ms');
    assert.equal(result.initial.easing, 'ease-out');
    assert.equal(result.changes, '0');
    assert.equal(result.notifications, '0');
    assert.equal(result.requests, '0');
    let prior = result.initial.keys;
    for (const move of result.samples) {
      assert.deepEqual(move.before, prior);
      assert.deepEqual(move.start, result.initial.top);
      verifyMove(task.mode, move);
      prior = move.after;
    }
    assert.equal(result.samples.length, protocol.moves);
    task.metrics = describeMoves(result.samples);
  } catch (error) {
    errors.push(error.message);
  } finally {
    clearTimeout(timer);
    await page.close();
  }
  task.errors = errors;
  return [...loaded].sort((a, b) => a.name.localeCompare(b.name));
}

async function main() {
  const {values: {output, smoke, motion}} = parseArgs({options: {
    output: {type: 'string'}, motion: {type: 'string'}, smoke: {type: 'boolean', default: false},
  }});
  assert.ok(output?.endsWith('.json'), 'Provide --output <new.json>');
  const external = motion === undefined ? null : await loadMotion(motion);
  const files = await fixtureSnapshot();
  const report = {
    scope: 'Synthetic #rotate clicks on three keyed rows, guided LTR. Headless Chromium. No drag, input hardware or paint timing.',
    limitations: 'Layout and animation reads every frame, concurrent host load possible. Motion includes app FLIP and excludes library load. Other engines and real devices untested here.',
    units: 'ms, px. response = click start to first rAF callback. frame = consecutive rAF timestamps. Pooled nearest rank. top follows before keys.',
    externalRequested: Boolean(external), headless: true,
    kind: smoke ? 'smoke' : 'comparison', external: external?.metadata ?? null, context, protocol,
    host: {os: platform(), release: release(), arch: arch(), cpu: cpus()[0]?.model, logical: cpus().length,
      memoryBytes: totalmem(), node: process.version, channel: 'chromium'},
    scriptSha256: sha(await readFile(new URL(import.meta.url))),
    start: new Date().toISOString(), runs: [], complete: false,
  };
  const handle = await open(output, 'wx');
  let browser;
  try {
    browser = await chromium.launch({channel: 'chromium', headless: true});
    report.host.browser = browser.version();
    for (const task of schedule({external, smoke})) {
      task.loadavg = loadavg();
      const assets = await run(browser, files, external, task);
      report.runs.push(task);
      report.assets ??= assets;
      task.bundleSha256 = sha(JSON.stringify(assets));
      if (task.bundleSha256 !== report.runs[0].bundleSha256) task.errors.push('different fixture assets');
      if (JSON.stringify(task.initial) !== JSON.stringify(report.runs[0].initial)) task.errors.push('different initial list');
      console.log(task.phase, task.round, task.mode, task.errors.length ? task.errors : 'ok');
    }
    report.complete = report.runs.every(run => !run.errors.length);
    if (!report.complete) process.exitCode = 1;
    else if (!smoke) {
      const measured = report.runs.filter(row => row.phase === 'measure');
      report.summary = Object.fromEntries([...new Set(measured.map(row => row.mode))].map(mode =>
        [mode, describeMoves(measured.filter(row => row.mode === mode).flatMap(row => row.samples))]));
      console.log(report.summary);
    }
  } finally {
    report.end = new Date().toISOString();
    try { await handle.writeFile(JSON.stringify(report) + '\n'); }
    finally { await handle.close(); await browser?.close(); }
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) await main();
