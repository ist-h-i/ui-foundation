// Run with node scripts/package-verification/entry-matrix.mjs [candidate.tgz].
// The checkout supplies build tools. Apps use a separate, pruned npm tree and
// the generated output of the packed CLI, never templates from the checkout.
import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { transformAsync } from '@babel/core';
import linkerPlugin from '@angular/compiler-cli/linker/babel';
import { needsLinking } from '@angular/compiler-cli/linker';
import { chromium } from '@playwright/test';
import { prepareCandidate } from './candidate.mjs';
import { run } from './run.mjs';
import { createHash } from 'node:crypto';
import entries from '../../src/angular-entries.json' with { type: 'json' };

const repository = fileURLToPath(new URL('../../', import.meta.url));
const foundation = ['@angular/core', '@angular/common', '@angular/cdk', '@angular/forms', '@angular/platform-browser', 'rxjs'];
const code = ['@codemirror/state', '@codemirror/view', '@codemirror/commands', '@codemirror/autocomplete',
  '@codemirror/lang-javascript', '@codemirror/lang-json', '@codemirror/lang-markdown'];
const specialists = {
  spreadsheet: [],
  'qr-code': [],
  barcode: [],
  map: ['maplibre-gl'],
  chart: ['echarts'],
  gantt: ['echarts'],
  'pdf-viewer': ['pdfjs-dist'],
  'code-editor': code,
  'markdown-editor': [...code, 'marked'],
  'diff-viewer': ['@codemirror/state', '@codemirror/view', '@codemirror/merge'],
  'json-viewer': ['jsonc-parser'],
  'rich-text-editor': ['prosemirror-state', 'prosemirror-model', 'prosemirror-view', 'prosemirror-schema-basic',
    'prosemirror-commands', 'prosemirror-keymap', 'prosemirror-history'],
  diagram: ['@dagrejs/dagre'],
  scheduler: ['temporal-polyfill'],
  agenda: ['temporal-polyfill'],
};
const engines = { spreadsheet: 'fast-formula-parser', 'qr-code': 'qrcode', barcode: 'jsbarcode' };
assert.deepEqual(Object.keys(specialists).sort(), [...entries.specialist].sort());
const cases = { dialog: [], basic: [], ...specialists };

// Reproduce the consumer import before testing the broader catalog. Keep the
// standalone dialog independent of the full index, even in type-only imports.
const dialog = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Dialog, type DialogResult } from './.ui/generated/angular/dialog';
import { ConfirmDialog } from './.ui/generated/angular/dialog-variants';
@Component({
  selector: 'app-root', imports: [Dialog, ConfirmDialog],
  template: '<button (click)="open=true">Review</button>'
    + '<dialog uiDialog label="Details" [(open)]="open" (completed)="result=$event">Draft</dialog>'
    + '<ui-confirm-dialog label="Confirm" message="Save draft?" />',
})
class App { open = false; result?: DialogResult; }
void bootstrapApplication(App);
`;

// Keep all basic entries reachable from the packed app, without a source glob
// or export-name collisions. Named-only entries are exercised by the dialog app.
const basic = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { DataTable, TableContainer, type TableColumn } from './.ui/generated/angular/data-table';
import { FileUpload } from './.ui/generated/angular/file-upload';
import { Alert } from './.ui/generated/angular/feedback';
${entries.basic.filter(name => !Object.hasOwn(entries.named, name)).map((name, i) =>
    `export * as feature${i} from './.ui/generated/angular/${name}';`).join('\n')}
export { ActionControl, Card } from './.ui/generated/angular/core';
export { TextInput } from './.ui/generated/angular/forms';
export { Container } from './.ui/generated/angular/layout';
export { PageFrame } from './.ui/generated/angular/page-frame';
export { Navigation, NavigationItem } from './.ui/generated/angular/navigation';
export { Select, MultiSelect, Listbox } from './.ui/generated/angular/selection';
export { Descriptions, Typography, type DisplayTone, type MeterSegment } from './.ui/generated/angular/display';
@Component({
  selector: 'app-root', imports: [DataTable, TableContainer, FileUpload, Alert],
  template: '<ui-table-container label="Files"><table uiTable caption="Documents"><tbody><tr><td>Report</td></tr></tbody></table></ui-table-container>'
    + '<ui-file-upload controlId="attachment" label="Attach" [value]="null" (valueChange)="file=$event[0].name" />'
    + '<ui-alert [message]="file" />',
})
class App { file = 'Ready'; }
void bootstrapApplication(App);
`;

async function smoke(files, name) {
  const browser = await chromium.launch({ headless: true, channel: 'chromium' });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(8000);
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://entry.test') return route.abort();
      if (url.pathname === '/') return route.fulfill({ contentType: 'text/html',
        body: '<app-root></app-root><script type="module" src="/main.js"></script>' });
      const file = files.find(item => item.path.endsWith('/dist' + url.pathname));
      return file ? route.fulfill({ contentType: 'text/javascript', body: Buffer.from(file.contents) }) : route.abort();
    });
    await page.goto('http://entry.test/');
    if (name === 'dialog') {
      await page.getByRole('button', { name: 'Review' }).click();
      const details = page.getByRole('dialog', { name: 'Details' });
      await details.waitFor();
      await page.keyboard.press('Escape');
      await details.waitFor({ state: 'hidden' });
    } else {
      await page.getByRole('cell', { name: 'Report' }).waitFor().catch(error => { throw new Error(errors.join('\n') || error.message); });
      await page.locator('input[type=file]').setInputFiles({ name: 'entry.txt', mimeType: 'text/plain', buffer: Buffer.from('OK') });
      await page.locator('ui-alert').getByText('entry.txt', { exact: true }).waitFor();
    }
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
}

// Keep Angular linker work shared across cases, but never cache app code.
const linked = new Map();
const linker = { name: 'angular-linker', setup(builder) {
  builder.onLoad({ filter: /\/node_modules\/@angular\/.*\.mjs$/ }, async ({ path }) => {
    if (linked.has(path)) return linked.get(path);
    const source = await readFile(path, 'utf8');
    if (!needsLinking(path, source)) return;
    const output = await transformAsync(source, { filename: path, babelrc: false, configFile: false, plugins: [linkerPlugin] });
    assert.ok(output?.code, path);
    const result = { contents: output.code, loader: 'js' };
    linked.set(path, result);
    return result;
  });
} };

async function verify(app, candidate, name, packages) {
  const execute = (file, args) => run(file, args, { cwd: app });
  const versions = candidate.manifest.devDependencies;
  const dependencies = Object.fromEntries([...foundation, ...packages].map(pkg => [pkg, versions[pkg]]));
  await writeFile(resolve(app, 'package.json'), JSON.stringify({ private: true, type: 'module', dependencies }));
  await cp(resolve(repository, 'package-lock.json'), resolve(app, 'package-lock.json'));
  await execute('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--omit=optional']);
  for (const pkg of new Set([...Object.values(cases).flat(), ...Object.values(engines)])) {
    if (pkg.startsWith('@codemirror/') && packages.includes('@codemirror/state')) continue;
    if (!packages.includes(pkg)) await assert.rejects(readFile(resolve(app, 'node_modules', pkg, 'package.json')), { code: 'ENOENT' });
  }

  const worker = name === 'spreadsheet';
  await writeFile(resolve(app, 'main.ts'), name === 'dialog' ? dialog : name === 'basic' ? basic : `export * from './.ui/generated/angular/${name}';\n`);
  await writeFile(resolve(app, 'tsconfig.json'), JSON.stringify({
    compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', lib: ['ES2022', 'DOM'],
      strict: true, experimentalDecorators: true, skipLibCheck: true, noEmitOnError: true, rootDir: '.', outDir: 'compiled' },
    angularCompilerOptions: { strictTemplates: true, strictInjectionParameters: true, compilationMode: 'full' },
    files: ['main.ts', ...(worker ? ['.ui/generated/angular/sheet-formula.worker.ts'] : [])],
  }));
  await rm(resolve(app, 'compiled'), { recursive: true, force: true });
  await execute(process.execPath, [resolve(repository, 'node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js'), '-p', 'tsconfig.json']);
  await cp(resolve(app, '.ui/generated/angular/engines'), resolve(app, 'compiled/.ui/generated/angular/engines'), { recursive: true });
  const entryPoints = { main: 'compiled/main.js' };
  if (worker) entryPoints.worker = 'compiled/.ui/generated/angular/sheet-formula.worker.js';
  const bundle = await build({ absWorkingDir: app, entryPoints, bundle: true, splitting: true, metafile: true,
    write: false, outdir: 'dist', format: 'esm', target: 'es2022', define: { ngDevMode: 'false' }, plugins: [linker] });
  const inputs = Object.keys(bundle.metafile.inputs);
  assert.ok(inputs.every(path => !path.startsWith('../') && !path.startsWith('/')), 'input outside the isolated app');
  assert.deepEqual(inputs.filter(path => path.includes('/angular/engines/')),
    engines[name] ? [`compiled/.ui/generated/angular/engines/${engines[name]}.mjs`] : [], name);
  if (packages.length) assert.ok(inputs.some(path => path.includes(`node_modules/${packages[0]}/`)), `missing engine for ${name}`);
  const browserCase = name === 'basic' || name === 'dialog';
  if (browserCase) {
    for (const module of ['index', ...entries.specialist]) {
      await assert.rejects(readFile(resolve(app, 'compiled/.ui/generated/angular', module + '.js')), { code: 'ENOENT' });
    }
    await smoke(bundle.outputFiles, name);
  }
  console.log(`${name}: ngc + bundle (${inputs.length} inputs)${browserCase ? ' + Chromium' : ''}`);
}

const app = await mkdtemp(resolve(tmpdir(), 'ui-entries-'));
try {
  const tarball = process.argv[2] && resolve(process.argv[2]);
  const env = tarball ? { UI_FOUNDATION_PACKAGE_TARBALL: tarball,
    UI_FOUNDATION_PACKAGE_SHA256: createHash('sha256').update(await readFile(tarball)).digest('hex') } : process.env;
  const execute = (file, args, cwd) => run(file, args, { cwd });
  const candidate = await prepareCandidate({ repository, root: app, execute, env });
  console.log('Candidate SHA256', candidate.sha256);
  await execute('tar', ['-xzf', candidate.tarball], app);
  for (const command of ['init', 'sync']) await execute(process.execPath, ['package/dist/cli.js', command], app);
  for (const [name, packages] of Object.entries(cases)) await verify(app, candidate, name, packages);
} finally {
  await rm(app, { recursive: true, force: true });
}
