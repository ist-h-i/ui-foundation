import {readFile, writeFile} from 'node:fs/promises';
import {basename, resolve} from 'node:path';
import {createServer} from 'node:http';
import {chromium} from '@playwright/test';
import {exercise} from './exercise.mjs';

async function snapshot(page) {
  // Wait for the controlled state and the following renderer update.
  await page.evaluate(() => new Promise(done =>
    requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => done())))));
  return page.evaluate(() => {
    const get = selector => document.querySelector(selector);
    const all = selector => Array.from(document.querySelectorAll(selector));
    const box = el => {
      const {x, y, width: w, height: h} = el.getBBox();
      return {x, y, w, h};
    };
    const item = el => ({
      id: el.getAttribute('data-object') || el.getAttribute('data-edge'),
      text: el.textContent, path: el.querySelector('path').getAttribute('d'), ...box(el.querySelector('path')),
    });
    return {
      mode: get('[data-surface]').dataset.renderer, zoom: get('[data-object]')?.parentNode.getCTM().a,
      objs: all('[data-object]').map(item), edges: all('[data-edge]').map(item),
      paper: box(get('[data-paper]')), margin: box(get('[data-margin]')),
      rows: all('[data-object-id]').map(el => ({
        id: el.dataset.objectId, text: el.innerText, selected: el.getAttribute('aria-pressed') === 'true',
      })),
      statuses: all('[role=status],[role=alert]').map(el => el.innerText.trim()).filter(Boolean),
      buttons: all('main button:not([data-action],[data-object-id])').map(el => el.innerText),
    };
  });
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
        await page.locator('[data-object]').first().waitFor({state: 'attached'});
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
