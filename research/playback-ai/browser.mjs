import {readFile, writeFile} from 'node:fs/promises';
import {basename, resolve} from 'node:path';
import {createServer} from 'node:http';
import {chromium} from '@playwright/test';
const expected = {
  lesson: [0,100,'Intro','Practice'], oscillator: [-1,1,'Left','Right'],
  workflow: [0,4,'Running','Review'], series: [20,40,'Morning','Evening'],
  product: [20,420,'Source','Destination'],
};
async function snapshot(page) {
  return page.evaluate(async () => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const read = key => {
      const el = document.querySelector('[data-' + key + ']');
      return el?.getClientRects().length ? el.textContent.trim() : null;
    };
    const dot = document.querySelector('[data-object="dot"] path');
    return {value:read('reading'),phase:read('phase'),reference:read('reference'),
      x:dot?.getBBox().x, note:document.querySelector('[data-note]')?.value};
  });
}

async function exercise(page, {task,round}, snap, initial, report) {
  const [start,end,early,late] = expected[task];
  const check = (state,ms) => {
    const v = start + (end - start) * (ms/4000);
    if (state.value !== String(v)) report.findings.push(ms+' reading');
    if (state.phase !== (ms < 2000 ? early : late)) report.findings.push(ms+' phase');
    if (task === 'product' && state.x !== v) report.findings.push(ms+' position');
    if (round === 'second' && state.reference !== String(Math.abs(v-(start+end)/2))) report.findings.push(ms+' difference');
    if (state!==initial && state.note!=='記録') report.findings.push(ms+' note');
  };
  check(initial,0);
  await page.locator('[data-note]').fill('記録');
  for (const ms of [2000,4000,0]) {
    await page.locator('[data-seek]').fill(String(ms));
    check(await snap('seek'+ms),ms);
  }
  if (round === 'second') {
    await page.locator('[data-play]').click();
    await page.locator('[data-jump]').click();
    check(await snap('jump'),1000);
    await page.waitForTimeout(125);
    check(await snap('held'),1000);
  }
}

export async function runBrowser(root, cases, bundle) {
  const css = await readFile(resolve(root, '.ui/generated/tokens.css'), 'utf8') + '\n' +
    await readFile(resolve(root, '.ui/generated/angular/styles.css'), 'utf8');
  const files = new Map(bundle.map(file => ['/' + basename(file.path), file.contents]));
  const urls = new Set(cases.map(entry => '/' + entry.name));
  const server = createServer((req, res) => {
    if (urls.has(req.url)) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end('<!doctype html><html lang="ja"><meta charset="utf-8"><style>' + css +
        '</style><app-root></app-root><script type="module" src="' + req.url + '.js"></script>');
    } else if (files.has(req.url)) {
      res.setHeader('Content-Type', 'text/javascript');
      res.end(files.get(req.url));
    } else {
      res.statusCode = req.url === '/favicon.ico' ? 204 : 404;
      res.end();
    }
  });
  const browser = await chromium.launch({channel: 'chromium', headless: true});
  const results = [];
  try {
    await new Promise((ok, fail) => server.once('error', fail).listen(0, '127.0.0.1', ok));
    const base = 'http://127.0.0.1:' + server.address().port;
    for (const entry of cases) {
      const page = await browser.newPage({viewport: {width: 1440, height: 960}, deviceScaleFactor: 1});
      const {name} = entry;
      const report = {name, errors: [], findings: []};
      page.setDefaultTimeout(8000);
      page.on('pageerror', e => report.errors.push(e.message));
      page.on('console', m => { if (m.type() === 'error') report.errors.push(m.text()); });
      await page.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
      const snap = async key => report[key] = await snapshot(page);
      try {
        await page.goto(base + '/' + name);
        await page.locator('[data-reading]').first().waitFor({state: 'attached'});
        await exercise(page, entry, snap, await snap('init'), report, root);
      } catch (error) {
        report.errors.push(error.message);
      } finally {
        await page.close();
        await writeFile(resolve(root, name + '.json'), JSON.stringify(report, null, 2) + '\n');
      }
      const {errors, findings} = report;
      console.log(name, errors.length ? 'incomplete' : 'exercised', ...errors, ...findings);
      results.push({name, errors, findings});
    }
    return {chromium: browser.version(), results};
  } finally {
    server.close();
    await browser.close();
  }
}
