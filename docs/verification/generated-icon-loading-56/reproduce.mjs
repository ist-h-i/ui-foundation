import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { closeSync, openSync } from 'node:fs';
import { access, mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { createServer as createHttpServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { gunzipSync } from 'node:zlib';
import { chromium } from 'playwright';
import { assertFrozenCandidate, prepareCandidate } from '../../../scripts/package-verification/candidate.mjs';
import { run as runProcess } from '../../../scripts/package-verification/run.mjs';

const { values: options } = parseArgs({ options: {
  candidate: { type: 'boolean' },
  'all-entries': { type: 'boolean' },
  angular: { type: 'string', default: '22' },
  'angular-node': { type: 'string' },
  workspace: { type: 'string' },
  layout: { type: 'boolean' },
  'form-messages': { type: 'boolean' },
  'action-entry': { type: 'boolean' },
} });
assert.ok(['21', '22', 'both'].includes(options.angular), 'Choose --angular 21, 22 or both.');
assert.ok(options.candidate || options.angular === '22', 'The recorded comparison uses Angular 22.');
assert.ok(options.angular !== 'both' || !options['angular-node'], 'Choose one Angular version when specifying its Node runtime.');
const allEntries = options['all-entries'];
const additionalSuites = [options.layout, options['form-messages'], options['action-entry'], allEntries].filter(Boolean).length;
assert.ok(additionalSuites <= 1, 'Choose one additional probe suite.');
assert.ok(!additionalSuites || options.candidate, 'Additional probe suites require --candidate');
const angularNode = options['angular-node'] ? resolve(options['angular-node']) : process.execPath;
const repository = fileURLToPath(new URL('../../../', import.meta.url));
const patch = fileURLToPath(new URL('./prototype.patch', import.meta.url));
const workspace = options.workspace ? resolve(options.workspace) : await mkdtemp(join(tmpdir(), 'ui-icon-route-'));
await mkdir(workspace, { recursive: true });
const environment = { ...process.env, NG_CLI_ANALYTICS: 'false', NO_COLOR: '1' };
const cli = 'node_modules/@angular/cli/bin/ng.js';
const generator = 'node_modules/@hiroshi.inoue/ui-foundation/dist/cli.js';

const build = {
  builder: '@angular/build:application',
  options: { browser: 'src/main.ts', index: 'src/index.html', tsConfig: 'tsconfig.app.json', outputPath: 'dist' },
  configurations: {
    development: { optimization: false, sourceMap: true },
    production: { optimization: true, sourceMap: false, outputHashing: 'all', extractLicenses: false },
  },
};
const serve = {
  builder: '@angular/build:dev-server',
  configurations: { development: { buildTarget: 'probe:build:development' } },
};
const angular = {
  version: 1,
  cli: { analytics: false, cache: { enabled: false, environment: 'all' } },
  projects: { probe: { root: '', sourceRoot: 'src', projectType: 'application', architect: { build, serve } } },
};
const tsconfig = {
  compilerOptions: {
    target: 'ES2022', module: 'preserve', moduleResolution: 'bundler', strict: true,
    experimentalDecorators: true, skipLibCheck: true, lib: ['ES2022', 'DOM'], types: [],
  },
  angularCompilerOptions: { strictTemplates: true },
  files: ['src/main.ts'],
};

// Keep the measured application source stable. Source maps include its exact text.
const shell = `import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter,RouterLink,RouterOutlet} from '@angular/router';

@Component({selector:'app-home',template:'<p id="home">Home</p>'}) class Home {}
@Component({selector:'app-root',imports:[RouterLink,RouterOutlet],providers:[],template:"<a routerLink=\\"/probe\\">Probe</a><router-outlet />"})
class App {}
bootstrapApplication(App,{providers:[provideRouter([{path:'',component:Home},{path:'probe',loadComponent:()=>import('./probe').then(m=>m.Probe)}])]});
`;
const entry = '../.ui/generated/angular/';
const splitShell = shell.replace("@Component({selector:'app-home',template:'<p id=\"home\">Home</p>'})",
  `import {Icon,selected} from '${entry}icons';import {shape} from '${entry}icons/search';
@Component({selector:'app-home',imports:[Icon],providers:[selected(shape)],template:'<p id="home">Home<ui-icon name="search" /></p>'})`);
const searchPath = 'm21 21-4.34-4.34';
const folderPathPrefix = 'M20 20a2 2 0 0 0 2-2V8a2 2';
const actionMessageIds = ['uiFoundation.actionControl.busy', 'uiFoundation.actionLink.external'];
const actionProbeModule = /\/\/ [^\n]*\.ui\/generated\/angular\/(action-control|card|form-field)\.ts(?:\r?\n|$)/g;
const cases = {
  empty: { imports: '', provider: '' },
  direct: { imports: `import {Icon,provideUiIcons} from '${entry}icon';`, provider: 'provideUiIcons()' },
  core: { imports: `import {Icon,provideUiIcons} from '${entry}core';`, provider: 'provideUiIcons()' },
  selected: {
    imports: `import {Icon,selected} from '${entry}icons';import {shape} from '${entry}icons/search';`,
    provider: 'selected(shape)',
  },
  defaults: {
    imports: `import {Icon} from '${entry}icons';import {provideUiIcons} from '${entry}icons/defaults';`,
    provider: 'provideUiIcons()',
  },
  split: {
    imports: `import {Icon,selected} from '${entry}icons';import {shape} from '${entry}icons/folder';`,
    provider: 'selected(shape)', name: 'folder',
  },
  ...Object.fromEntries(['core', 'forms'].flatMap(publicEntry => [false, true].map(runtime => {
    const localeImport = runtime && publicEntry !== 'core' ? `import {provideUiLocale} from '${entry}core';` : '';
    return [`form-${publicEntry}${runtime ? '-locale' : ''}`, {
      imports: `import {FormField,FieldControl${runtime && publicEntry === 'core' ? ',provideUiLocale' : ''}} from '${entry}${publicEntry}';${localeImport}`,
      components: 'FormField,FieldControl', provider: runtime ? 'provideUiLocale(locale)' : '',
      setup: runtime ? `const locale = signal<import('${entry}core').UiLocaleOptions>({locale:'ja-JP'});
function switchLocale(mode: string) {
  locale.set({ locale:'en-US', translate: request => mode === 'custom' ? 'Translated' : mode === 'blank' ? '  ' : request.id });
}` : '',
      members: runtime ? 'readonly switchLocale = switchLocale;' : '',
      content: '<ui-form-field controlId="first" label="Name" required><input uiFieldControl /></ui-form-field><ui-form-field controlId="second" label="Note"><textarea uiFieldControl></textarea></ui-form-field>'
        + (runtime ? `<button type="button" (pointerdown)="$event.preventDefault()" (click)="switchLocale('custom')">Custom</button><button type="button" (pointerdown)="$event.preventDefault()" (click)="switchLocale('blank')">Blank</button><button type="button" (pointerdown)="$event.preventDefault()" (click)="switchLocale('id')">ID</button>` : ''),
    }];
  }))),
  ...Object.fromEntries([['action-core', 'core'], ['action-control', 'action-control']].map(([label, publicEntry]) => [label, {
    imports: `import {ActionControl,ActionLink,type ActionSize,type ActionTone} from '${entry}${publicEntry}';`
      + `import {selected} from '${entry}icons';import {shape} from '${entry}icons/search';`,
    components: 'ActionControl,ActionLink',
    provider: 'selected(shape)',
    setup: 'const resetCount = signal(0);',
    members: "readonly resetCount = resetCount; readonly size: ActionSize = 'small'; readonly tone: ActionTone = 'normal';",
    content: '<button uiAction icon="search" [size]="size" [tone]="tone" (click)="resetCount.set(resetCount() + 1)">Clear filters</button>'
      + '<button uiAction type="button" busy>Apply filters</button>'
      + '<a uiAction href="/probe#result" target="_self" external>Filter help</a><output>{{resetCount()}}</output>',
  }])),
  layout: {
    imports: `import {Stack,type LayoutSpace} from '${entry}layout';import {Disclosure} from '${entry}disclosure';`,
    components: 'Stack,Disclosure', provider: '',
    content: '<ui-flex direction="horizontal" gap="normal"><button type="button">First quick filter</button><button type="button">Second quick filter</button><button type="button">Third quick filter</button><button type="button">Fourth quick filter</button></ui-flex><ui-disclosure title="Stored input"><textarea aria-label="Draft"></textarea></ui-disclosure>',
  },
  basics: {
    imports: `import {ActionControl,ActionLink,Card} from '${entry}core';import {TextInput} from '${entry}forms';`,
    components: 'ActionControl,ActionLink,Card,TextInput', provider: '',
    content: '<button uiAction>Save</button><a uiAction href="/">Home</a><ui-card cardId="card" title="Card" /><ui-text-input controlId="name" label="Name" />',
  },
};
function probe({ imports, provider, name = 'search', components = imports ? 'Icon' : '', setup = '', members = '', content = imports ? `<ui-icon name="${name}" />` : '' }) {
  const template = '<section id="result">' + content + '</section>';
  return `import {Component${setup ? ',signal' : ''}} from '@angular/core';\n${imports}\n${setup}\n@Component({selector:'app-probe',imports:[${components}],providers:[${provider}],template:${JSON.stringify(template)}})\nexport class Probe {${members}}\n`;
}
function run(cwd, executable, args) {
  execFileSync(executable, args, { cwd, env: environment, stdio: 'inherit' });
}

async function configureStyles(app, styled) {
  const config = structuredClone(angular);
  if (styled) config.projects.probe.architect.build.options.styles = ['.ui/generated/tokens.css', '.ui/generated/angular/styles.css'];
  await writeFile(join(app, 'angular.json'), JSON.stringify(config, null, 2) + '\n');
}

async function setUp(name, major, candidate, suite) {
  const folder = candidate ? 'candidate-angular' + major : name;
  const app = join(workspace, allEntries ? folder + '-' + suite : folder);
  await mkdir(join(app, 'src'), { recursive: true });
  const lock = JSON.parse(gunzipSync(await readFile(new URL(`./angular${suite === 'form' && major === '21' ? '21.2' : major}-lock.json.gz`, import.meta.url))));
  if (name === 'prototype' || candidate) {
    delete lock.packages[''].dependencies['@lucide/angular'];
    delete lock.packages['node_modules/@lucide/angular'];
  }
  if (candidate) {
    delete lock.packages[''].dependencies['@hiroshi.inoue/ui-foundation'];
    delete lock.packages['node_modules/@hiroshi.inoue/ui-foundation'];
  }
  if (suite === 'layout') {
    delete lock.packages[''].dependencies['@angular/cdk'];
    delete lock.packages['node_modules/@angular/cdk'];
  }
  const manifest = { name: lock.name, private: true, dependencies: lock.packages[''].dependencies };
  const compiler = candidate ? {
    ...tsconfig,
    angularCompilerOptions: { strictTemplates: true, strictInjectionParameters: true, strictInputAccessModifiers: true, typeCheckHostBindings: true },
  } : tsconfig;

  await configureStyles(app, suite !== 'icons');
  for (const [file, value] of Object.entries({
    'package.json': manifest, 'package-lock.json': lock, 'tsconfig.app.json': compiler,
  })) await writeFile(join(app, file), JSON.stringify(value, null, 2) + '\n');
  await writeFile(join(app, 'src/index.html'), '<!doctype html><html><head><meta charset="utf-8"><base href="/"></head><body><app-root></app-root></body></html>\n');
  // Mount the public icon example as the app root for the source check. The
  // performance cases below mount the same example behind an Angular route.
  const selectedApp = probe(cases.selected).replace("selector:'app-probe'", "selector:'app-root'")
    + "import {bootstrapApplication} from '@angular/platform-browser';\nbootstrapApplication(Probe);\n";
  await writeFile(join(app, 'src/main.ts'), candidate ? selectedApp : shell);
  run(app, 'npm', ['ci', '--no-fund', '--no-audit']);
  if (candidate) run(app, 'npm', ['install', '--no-save', '--no-audit', '--no-fund', candidate.tarball]);
  if (name === 'prototype' || candidate) {
    for (const dep of ['angular', 'icons']) {
      await assert.rejects(access(join(app, 'node_modules/@lucide', dep)), { code: 'ENOENT' });
    }
  }
  if (name === 'prototype') {
    const installedPackage = join(app, 'node_modules/@hiroshi.inoue/ui-foundation');
    run(installedPackage, 'git', ['apply', '--check', patch]);
    run(installedPackage, 'git', ['apply', patch]);
  }
  run(app, process.execPath, [generator, 'init', '--language', 'ja']);
  run(app, process.execPath, [generator, 'sync']);
  if (suite === 'layout') {
    for (const dependency of ['@angular/cdk', '@lucide/angular', 'qrcode', 'jsbarcode', 'echarts', '@codemirror/state']) {
      await assert.rejects(access(join(app, 'node_modules', dependency)), { code: 'ENOENT' });
    }
  } else if (candidate && suite !== 'form') run(app, process.execPath, [generator, 'check']);
  return app;
}

async function measurePage(browser, url, label) {
  const context = await browser.newContext({ serviceWorkers: 'block', ...(label === 'layout' ? { viewport: { width: 320, height: 640 } } : {}) });
  try {
    const page = await context.newPage();
    let phase = 'initial';
    const phases = new Map();
    const responses = [];
    const errors = [];
    page.on('request', request => phases.set(request, phase));
    page.on('response', response => {
      if (/javascript|ecmascript/i.test(response.headers()['content-type'] ?? '')) responses.push(response);
    });
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.locator('#home').waitFor();
    if (label === 'split') await page.locator(`#home svg path[d="${searchPath}"]`).waitFor({ state: 'attached' });
    phase = 'route';
    await page.getByRole('link', { name: 'Probe' }).click();
    await page.locator('#result').waitFor({ state: 'attached' });
    if (label === 'split') {
      await page.locator(`#result svg path[d^="${folderPathPrefix}"]`).waitFor({ state: 'attached' });
    } else if (label.startsWith('action-')) {
      const clear = page.getByRole('button', { name: 'Clear filters' });
      await clear.locator(`svg path[d="${searchPath}"]`).waitFor({ state: 'attached' });
      await clear.press('Enter');
      await page.waitForFunction(() => document.querySelector('output')?.textContent === '1');
      const pending = page.getByRole('button', { name: 'Apply filters 処理中' });
      assert.ok(await pending.isDisabled());
      assert.equal(await pending.getAttribute('aria-busy'), 'true');
      const help = page.getByRole('link', { name: 'Filter help 外部リンク' });
      assert.equal(await help.getAttribute('href'), '/probe#result');
      await help.press('Enter');
      await page.waitForURL('**/probe#result');
    } else if (label.startsWith('form-')) {
      const requirements = page.locator('#result .ui-form-field-requirement');
      assert.deepEqual(await requirements.allTextContents(), ['必須', '任意']);
      if (label.endsWith('-locale')) {
        const input = page.locator('#first');
        await input.fill('Retain value');
        for (const [button, expected] of [['Custom', ['Translated', 'Translated']], ['Blank', ['Required', 'Optional']], ['ID', ['Required', 'Optional']]]) {
          await page.getByRole('button', { name: button, exact: true }).click();
          await page.waitForFunction(words => [...document.querySelectorAll('#result .ui-form-field-requirement')]
            .every((node, index) => node.textContent === words[index]), expected);
          assert.equal(await input.inputValue(), 'Retain value');
          assert.ok(await input.evaluate(node => node === node.ownerDocument.activeElement));
        }
      }
    } else if (label === 'layout') {
      const stack = page.locator('ui-flex');
      const rows = await stack.getByRole('button').evaluateAll(buttons => buttons.map(button => button.getBoundingClientRect().top));
      assert.equal(rows.length, 4);
      assert.equal(await stack.evaluate(element => getComputedStyle(element).flexDirection), 'row');
      assert.equal(rows[0], rows[1], 'the first two filters must share a row');
      assert.ok(rows.some(row => row > rows[0]), 'filters must wrap onto another row');
      const summary = page.locator('ui-disclosure summary');
      const draft = page.getByRole('textbox', { name: 'Draft' });
      await summary.press('Enter');
      await draft.fill('Retained input');
      await summary.press('Space');
      await draft.waitFor({ state: 'hidden' });
      await summary.press('Enter');
      await draft.waitFor({ state: 'visible' });
      assert.equal(await draft.inputValue(), 'Retained input');
    } else if (label === 'basics') {
      for (const selector of ['button[uiAction]', 'a[uiAction]', 'ui-card', 'ui-text-input input']) {
        await page.locator('#result ' + selector).first().waitFor({ state: 'attached' });
      }
      assert.equal(await page.locator('#result ui-icon').count(), 0);
    } else if (label !== 'empty') {
      await page.locator(`#result svg path[d="${searchPath}"]`).waitFor({ state: 'attached' });
      await page.locator('#result svg circle[r="8"]').waitFor({ state: 'attached' });
    }
    await page.waitForLoadState('networkidle');
    assert.deepEqual(errors, []);
    const result = { initial: { total: 0, max: 0 }, route: { total: 0, max: 0 } };
    const folderSeen = new Set();
    const messageIds = new Set();
    const actionModules = new Set();
    for (const response of responses) {
      assert.ok(response.ok(), 'Failed JS response ' + response.url());
      const body = await response.body();
      const size = body.length;
      const responsePhase = phases.get(response.request());
      if (label === 'split' && body.includes(folderPathPrefix)) folderSeen.add(responsePhase);
      if (label.startsWith('action-')) {
        const code = body.toString();
        for (const id of code.match(/uiFoundation\.[a-z]\w*\.[a-z]\w*/g) ?? []) messageIds.add(id);
        for (const match of code.matchAll(actionProbeModule)) actionModules.add(match[1]);
      }
      const bucket = result[responsePhase];
      bucket.total += size;
      bucket.max = Math.max(bucket.max, size);
    }
    if (label === 'split') assert.deepEqual([...folderSeen], ['route'], 'The lazy icon shape must be sent only after navigation.');
    if (label.startsWith('action-')) {
      result.actionMessageIds = actionMessageIds.filter(id => messageIds.has(id));
      result.unrelatedMessageCount = messageIds.size - result.actionMessageIds.length;
      result.actionProbeModules = [...actionModules].sort();
    }
    return result;
  } finally {
    await context.close();
  }
}

async function measureDevelopment(app, label, browser) {
  const socket = createServer();
  socket.listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const url = 'http://127.0.0.1:' + port;
  const log = join(app, label + '-serve.log');
  const fd = openSync(log, 'w');
  const server = spawn(angularNode, [cli, 'serve', '--configuration', 'development', '--host', '127.0.0.1', '--port', String(port)], {
    cwd: app, env: environment, stdio: ['ignore', fd, fd],
  });
  closeSync(fd);
  const stopped = once(server, 'exit');
  try {
    const deadline = Date.now() + 120000;
    while (Date.now() < deadline && server.exitCode === null) {
      const response = await fetch(url, { signal: AbortSignal.timeout(1000) }).catch(() => undefined);
      if (response) {
        await response.body?.cancel();
        if (response.ok) return await measurePage(browser, url, label);
      }
      if ((await readFile(log, 'utf8')).includes('Application bundle generation failed')) break;
      await delay(350);
    }
    const startupLog = await readFile(log, 'utf8');
    throw new Error('Angular dev server failed to start. See ' + log + '\n' + startupLog.slice(0, 4000));
  } finally {
    if (server.exitCode === null && !server.signalCode) server.kill();
    await stopped;
  }
}

async function inspectProduction(browser, directory, label) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const server = createHttpServer(async (request, response) => {
    const name = new URL(request.url, 'http://127.0.0.1').pathname.slice(1) || 'index.html';
    const type = types[extname(name)];
    if (!type || !/^[\w.-]+$/.test(name)) return response.writeHead(404).end();
    try {
      const content = await readFile(join(directory, name));
      response.writeHead(200, { 'Content-Type': type }).end(content);
    } catch {
      response.writeHead(404).end();
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    return await measurePage(browser, 'http://127.0.0.1:' + server.address().port, label);
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}

async function measureProduction(app, label, major, candidate, browser) {
  const out = 'dist/' + label;
  run(app, angularNode, [cli, 'build', '--configuration', 'production', '--stats-json', '--output-path', out]);
  const statsName = major === '21' ? 'stats.json' : 'browser-stats.json';
  const { inputs, outputs } = JSON.parse(await readFile(join(app, out, statsName), 'utf8'));
  if (candidate) assert.deepEqual(Object.keys(inputs).filter(path => path.includes('/@lucide/')), [], 'Lucide runtime input in candidate');
  function staticFiles(entryPoint) {
    const entry = Object.keys(outputs).find(key => outputs[key].entryPoint === entryPoint);
    assert.ok(entry, entryPoint);
    const files = new Set();
    function visit(key) {
      if (files.has(key)) return;
      files.add(key);
      for (const ref of outputs[key].imports) if (!ref.external && ref.kind !== 'dynamic-import') visit(ref.path);
    }
    visit(entry);
    return files;
  }
  const initial = staticFiles('src/main.ts');
  const route = staticFiles('src/probe.ts');
  for (const key of initial) route.delete(key);
  if (label === 'split') {
    for (const [files, expected, forbidden] of [[initial, searchPath, folderPathPrefix], [route, folderPathPrefix, null]]) {
      const code = (await Promise.all([...files].map(file => readFile(join(app, out, 'browser', file), 'utf8')))).join('\n');
      assert.ok(code.includes(expected), 'Missing shape in its production chunk group: ' + expected);
      if (forbidden) assert.ok(!code.includes(forbidden), 'The lazy icon shape is in an initial production chunk.');
    }
  }
  if (label.startsWith('form-')) {
    const files = new Set([...initial, ...route]);
    const patterns = /(?:^|\/)(?:component-messages|diagnostic-messages|table-scheduler-messages)\.ts$/;
    const retained = [...files].flatMap(key => Object.entries(outputs[key].inputs)
      .filter(([name, info]) => patterns.test(name) && info.bytesInOutput > 0)
      .map(([name, info]) => ({name, bytes: info.bytesInOutput})));
    assert.deepEqual(retained, [], 'whole catalogs retained by a native field route');
    const code = (await Promise.all([...files].map(file => readFile(join(app, out, 'browser', file), 'utf8')))).join('\n');
    for (const name of ['Required', 'Optional']) assert.ok(code.includes('"' + name + '"'), 'Missing field label ' + name);
    const messageIds = new Set(code.match(/uiFoundation\.[a-z][a-zA-Z0-9]*\.[a-z][a-zA-Z0-9]*/g));
    assert.deepEqual([...messageIds].sort(), ['uiFoundation.formField.optional', 'uiFoundation.formField.required']);
  }
  const bytes = files => [...files].reduce((total, key) => total + outputs[key].bytes, 0);
  const production = { initial: bytes(initial), route: bytes(route) };
  if (label === 'layout' || label.startsWith('form-') || label.startsWith('action-')) {
    production.browser = await inspectProduction(browser, join(app, out, 'browser'), label);
  }
  return production;
}

console.log('Measurement workspace', workspace);
function enforceBudgets(records) {
  const {empty, selected, defaults} = records;
  const devTotal = record => record.development.initial.total + record.development.route.total;
  const prodTotal = record => record.production.initial + record.production.route;
  const checks = [
    ['selected development JS', devTotal(selected) - devTotal(empty), 100_000],
    ['selected maximum route JS', selected.development.route.max - empty.development.route.max, 100_000],
    ['default development JS', devTotal(defaults) - devTotal(empty), 200_000],
    ['selected production JS', prodTotal(selected) - prodTotal(empty), 20_000],
  ];
  for (const [metric, delta, limit] of checks) {
    console.log(metric, delta, 'bytes above empty; limit', limit);
    assert.ok(delta <= limit, `${metric} grew by ${delta} B (limit ${limit} B)`);
  }
}
const candidate = options.candidate ? await prepareCandidate({
  repository, root: workspace, execute: (file, args, cwd) => runProcess(file, args, { cwd }),
}) : undefined;
const majors = options.angular === 'both' ? ['21', '22'] : [options.angular];
const suites = {
  icons: ['empty', 'selected', 'defaults', 'split', 'basics'],
  action: ['action-core', 'action-control'],
  form: ['form-core', 'form-forms', 'form-core-locale'],
  layout: ['layout'],
};
function suiteFor(label) {
  return Object.keys(suites).find(key => suites[key].includes(label));
}
const selected = options.layout ? 'layout' : options['form-messages'] ? 'form' : options['action-entry'] ? 'action' : 'icons';
const variants = candidate ? { candidate: allEntries ? Object.values(suites).flat() : suites[selected] }
  : { published: ['empty', 'direct', 'core'], prototype: ['core', 'selected', 'defaults'] };
const browser = await chromium.launch({ channel: 'chromium' });
try {
  for (const major of majors) {
    for (const [name, labels] of Object.entries(variants)) {
      const records = {};
      // Reuse only identical dependency graphs. Layout removes CDK and the
      // Angular 21 form fixture uses its own 21.2 lockfile. Each entry still
      // gets a cold CLI server, browser context and production build.
      const nodeVersion = execFileSync(angularNode, ['--version'], { encoding: 'utf8' }).trim();
      let app, angularVersion, actionApp;
      for (const label of labels) {
        if (!app || label === 'layout' || (major === '21' && label === 'form-core')) {
          const suite = allEntries ? suiteFor(label) : selected;
          app = await setUp(name, major, candidate, suite);
          angularVersion = JSON.parse(await readFile(join(app, 'node_modules/@angular/core/package.json'), 'utf8')).version;
        }
        if (label === 'action-core') {
          actionApp = app;
          if (allEntries) await configureStyles(app, true);
        }
        await writeFile(join(app, 'src/main.ts'), label === 'split' ? splitShell : shell);
        await writeFile(join(app, 'src/probe.ts'), probe(cases[label]));
        if (label === 'layout') {
          const mainFile = join(app, 'src/main.ts');
          // The source checker fixture covers these components. The Router
          // shell is used for the independent AOT and browser checks below.
          await writeFile(mainFile, "import {bootstrapApplication} from '@angular/platform-browser';\nimport {Probe} from './probe';\nbootstrapApplication(Probe);\n");
          const check = () => JSON.parse(execFileSync(process.execPath, [generator, 'check', '--require-source-checks', '--format', 'json'], { cwd: app, env: environment, encoding: 'utf8' }));
          const findings = report => report.source.diagnostics.filter(diagnostic => diagnostic.rule === 'generated-internal-import');
          const probeFile = join(app, 'src/probe.ts');
          const source = probe(cases.layout);
          const staticSource = source.replace("selector:'app-probe'", "selector:'app-root'");
          await writeFile(probeFile, staticSource);
          const report = check();
          assert.ok(report.valid);
          assert.ok(report.source.checked > 0);
          assert.ok(['passed', 'warnings'].includes(report.source.status));
          assert.deepEqual(findings(report), []);
          await writeFile(probeFile, staticSource + `\nimport type {LayoutSpace as InternalLayoutSpace} from '${entry}layout-model';\n`);
          const internal = findings(check());
          assert.equal(internal.length, 1);
          assert.match(internal[0].suggestion, /angular\/layout'/);
          await writeFile(probeFile, source);
          await writeFile(mainFile, shell);
          run(app, angularNode, ['node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js', '-p', 'tsconfig.app.json', '--noEmit']);
        }
        const development = await measureDevelopment(app, label, browser);
        const production = await measureProduction(app, label, major, candidate, browser);
        const record = { variant: name, entry: label, angular: angularVersion, node: nodeVersion, chromium: browser.version(), development, production };
        if (candidate) record.candidateSha256 = candidate.sha256;
        records[label] = record;
        await writeFile(join(app, label + '.json'), JSON.stringify(record, null, 2) + '\n');
        console.log('Measured', JSON.stringify(record));
      }
      if (records['action-control']) {
        const app = actionApp;
        const core = records['action-core'].development;
        const narrow = records['action-control'].development;
        assert.ok(narrow.initial.total + narrow.route.total <= core.initial.total + core.route.total);
        assert.deepEqual(narrow.actionProbeModules, ['action-control'], 'only the action module is needed in development');
        for (const result of [narrow, records['action-control'].production.browser]) {
          assert.deepEqual(result.actionMessageIds, actionMessageIds);
          assert.equal(result.unrelatedMessageCount, 0, 'an action-only route must deliver only its own message IDs');
        }
        // Check the app's action imports separately from the RouterOutlet used
        // to measure the lazy route in the browser.
        await writeFile(join(app, 'src/main.ts'), "import {bootstrapApplication} from '@angular/platform-browser';\nimport {Probe} from './probe';\nbootstrapApplication(Probe);\n");
        await writeFile(join(app, 'src/probe.ts'), probe(cases['action-control']).replace("selector:'app-probe'", "selector:'app-root'"));
        const report = JSON.parse(execFileSync(process.execPath, [generator, 'check', '--require-source-checks', '--format', 'json'],
          { cwd: app, env: environment, encoding: 'utf8' }));
        assert.ok(report.valid && report.source.checked > 0);
        assert.deepEqual(report.source.diagnostics.filter(diagnostic => diagnostic.rule === 'generated-internal-import'), []);
      }
      if (candidate && records.empty) enforceBudgets(records);
    }
  }
  if (candidate) await assertFrozenCandidate(candidate);
} finally {
  await browser.close();
}
