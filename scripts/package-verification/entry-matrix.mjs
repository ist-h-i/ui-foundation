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
  scheduler: ['temporal-polyfill'],
  agenda: ['temporal-polyfill'],
};
const engines = { spreadsheet: 'fast-formula-parser', 'qr-code': 'qrcode', barcode: 'jsbarcode' };
assert.deepEqual(Object.keys(specialists).sort(), [...entries.specialist].sort());
for (const name of ['sortable-list', 'motion', 'async-region', 'interaction', 'execution', 'drawing', 'drawing-canvas', 'drawing-layout', 'drawing-model', 'drawing-tools']) {
  assert.ok(entries.basic.includes(name), `missing basic entry: ${name}`);
}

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
// or export-name collisions. Dedicated cases cover the named dialog and the
// opt-in motion and execution features. Basic includes panel handles via overlays.
const basic = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { DataTable, TableContainer, type TableColumn } from './.ui/generated/angular/data-table';
import { FileUpload } from './.ui/generated/angular/file-upload';
import { Alert } from './.ui/generated/angular/feedback';
${entries.basic.filter(name => !Object.hasOwn(entries.named, name) && name !== 'motion' && name !== 'execution' && !name.startsWith('drawing')).map((name, i) =>
    `export * as feature${i} from './.ui/generated/angular/${name}';`).join('\n')}
export { ActionControl, Card } from './.ui/generated/angular/core';
export { TextInput } from './.ui/generated/angular/forms';
export { Container } from './.ui/generated/angular/layout';
export { Disclosure } from './.ui/generated/angular/disclosure';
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

// Compile the same typed projection with and without the opt-in directives.
function sorting(withMotion) {
  return `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  SortableList, CollectionItem, moveCollection, type CollectionItemContext, type CollectionMove, type CollectionKey,
} from './.ui/generated/angular/sortable-list';
${withMotion ? `import { Disclosure } from './.ui/generated/angular/disclosure';
import {
  DisclosureMotion, SortableListMotion, type DisclosureMotionMode, type SortableListMotionMode,
} from './.ui/generated/angular/motion';` : ''}
interface Task { id: CollectionKey; name: string }
@Component({
  selector: 'app-root', imports: [SortableList, CollectionItem${withMotion ? ', Disclosure, DisclosureMotion, SortableListMotion' : ''}],
  template: \`
    ${withMotion ? '<ui-disclosure title="Details" [uiMotion]="reveal"><input aria-label="Note"></ui-disclosure>' : ''}
    <ui-sortable-list label="Queue" controlId="queue" [items]="items" keyField="id" labelField="name"
        ${withMotion ? '[uiMotion]="reposition"' : ''} (itemsChange)="update($event)" (moved)="commit($event)">
      <ng-template uiCollectionItem [uiCollectionItemOf]="items" let-task let-key="key">
        <span data-task>{{ label(task, key) }}</span>
      </ng-template>
    </ui-sortable-list>
    <output id="result">{{ changes }}/{{ moves }}/{{ items[0].id }}/{{ last }}</output>
  \`,
})
class App {
  ${withMotion ? `readonly reveal: DisclosureMotionMode = 'spring';
  readonly reposition: SortableListMotionMode = 'inertia';` : ''}
  items = moveCollection<Task>([{ id: 'b', name: 'Publish' }, { id: 'a', name: 'Review' }], 1, 0);
  changes = 0;
  moves = 0;
  last = '-';
  label(task: Task, key: CollectionItemContext<Task>['key']) { return key + ' ' + task.name; }
  update(items: readonly Task[]) { this.items = items; this.changes++; }
  commit(move: CollectionMove<Task>) {
    this.moves++;
    this.last = [move.item.id, move.fromIndex, move.toIndex, move.reason].join('/');
  }
}
void bootstrapApplication(App);
`;
}

const region = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AsyncRegion, type AsyncRegionState } from './.ui/generated/angular/async-region';
@Component({
  selector: 'app-root', imports: [AsyncRegion],
  template: '<ui-async-region [state]="state" [retryAvailable]="true" (retry)="retry()">'
    + '<input aria-label="Draft"></ui-async-region><output>{{ state.kind }}/{{ retries }}</output>',
})
class App {
  state: AsyncRegionState = { kind: 'partial', message: 'Missing line items' };
  retries = 0;
  retry() { this.retries++; this.state = { kind: 'refreshing', message: 'Fetching line items' }; }
}
void bootstrapApplication(App);
`;

const interaction = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Splitter, type InteractionCommit } from './.ui/generated/angular/interaction';
@Component({
  selector: 'app-root', imports: [Splitter],
  template: '<ui-splitter splitterId="panes" primaryLabel="Items" secondaryLabel="Details"'
    + ' (ratioCommitted)="commit($event)"><div uiSplitPrimary>Invoices</div>Draft</ui-splitter>'
    + '<output>{{ commits }}/{{ last }}</output>',
})
class App {
  commits = 0;
  last = '-';
  commit(change: InteractionCommit<number>) {
    this.commits++;
    this.last = [change.source, change.initial, change.value].join('/');
  }
}
void bootstrapApplication(App);
`;

const execution = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  ExecutionStatus, beginExecution, receiveExecution, requestExecution, type ExecutionAction, type ExecutionIntent,
} from './.ui/generated/angular/execution';
@Component({
  selector: 'app-root', imports: [ExecutionStatus],
  template: '<ui-execution-status [state]="job" label="Invoice" message="Confirm the invoice status"'
    + ' [allowed]="allowed" (intent)="act($event)" /><output>{{ job.phase }}/{{ job.requestId }}/{{ requests }}</output>',
})
class App {
  readonly allowed: ExecutionAction[] = ['retry', 'inspect'];
  requests = 0;
  job = receiveExecution(beginExecution('invoice', 1),
    { key: 'invoice', requestId: 1, sequence: 1, completed: 1, phase: 'unknown' });
  act(intent: ExecutionIntent) {
    this.requests++;
    this.job = requestExecution(this.job, intent, this.allowed, 2);
  }
}
void bootstrapApplication(App);
`;

async function retryRegion(page) {
  const draft = page.getByRole('textbox', { name: 'Draft' });
  await draft.fill('Keep this');
  await page.getByRole('button', { name: 'Retry' }).click();
  await page.getByText('refreshing/1', { exact: true }).waitFor();
  assert.ok(await draft.isVisible());
  assert.equal(await draft.inputValue(), 'Keep this');
}

async function resize(page) {
  const handle = page.getByRole('separator', { name: 'Items' });
  const preview = async () => {
    await handle.press('Space');
    await page.keyboard.press('ArrowRight');
    await page.locator('[role=separator][aria-valuenow="55"]').waitFor();
    assert.equal(await page.locator('output').textContent(), '0/-');
  };
  await preview();
  await page.keyboard.press('Escape');
  await page.locator('[role=separator][aria-valuenow="50"]').waitFor();
  await preview();
  await page.keyboard.press('Enter');
  await page.getByText('1/keyboard/50/55', { exact: true }).waitFor();
}

async function inspectResult(page) {
  const buttons = page.getByRole('button');
  await page.getByText('unknown/1/0', { exact: true }).waitFor();
  assert.equal(await buttons.count(), 1);
  await page.getByRole('button', { name: /Check result/ }).click();
  await page.getByText('checking/2/1', { exact: true }).waitFor();
  assert.equal(await buttons.count(), 0);
}

async function openDialog(page) {
  await page.getByRole('button', { name: 'Review' }).click();
  const details = page.getByRole('dialog', { name: 'Details' });
  await details.waitFor();
  await page.keyboard.press('Escape');
  await details.waitFor({ state: 'hidden' });
}

async function upload(page) {
  await page.getByRole('cell', { name: 'Report' }).waitFor();
  await page.locator('input[type=file]').setInputFiles({ name: 'entry.txt', mimeType: 'text/plain', buffer: Buffer.from('OK') });
  await page.locator('ui-alert').getByText('entry.txt', { exact: true }).waitFor();
}

async function sort(page, animated = false) {
  // Stretch only the host's return motion. Let the controls below it keep
  // their normal transition time so we can verify the whole document settles.
  if (animated) await page.locator('ui-sortable-list').evaluate(list => {
    const duration = getComputedStyle(list).getPropertyValue('--ui-motion-duration');
    for (const child of list.children) child.style.setProperty('--ui-motion-duration', duration);
    list.style.setProperty('--ui-motion-duration', '30s');
  });
  const handle = page.getByRole('button', { name: 'Move Review to a new position', exact: true });
  const result = page.locator('#result');
  const tasks = page.locator('[data-task]');
  const preview = async () => {
    await handle.press('Enter');
    await page.keyboard.press('ArrowDown');
    await tasks.first().filter({ hasText: 'b Publish' }).waitFor();
    assert.equal(await result.textContent(), '0/0/a/-');
  };
  await preview();
  await page.keyboard.press('Escape');
  await tasks.first().filter({ hasText: 'a Review' }).waitFor();
  const movingRows = () => Array.from(document.querySelectorAll('#queue > li')).filter(row =>
    row.getAnimations().some(effect => effect.effect.getKeyframes().length > 2)).length;
  if (animated) await page.waitForFunction(movingRows);
  assert.equal(await page.evaluate(movingRows), animated ? 2 : 0);
  assert.equal(await result.textContent(), '0/0/a/-');
  await preview();
  await page.keyboard.press('Enter');
  await result.filter({ hasText: '1/1/b/a/0/1/keyboard' }).waitFor();
  await page.waitForFunction(() => document.getAnimations().length === 0);
  assert.equal(await result.textContent(), '1/1/b/a/0/1/keyboard');
  assert.deepEqual(await tasks.allTextContents(), ['b Publish', 'a Review']);
}

async function motion(page) {
  const toggle = page.locator('summary');
  const note = page.getByRole('textbox', { name: 'Note' });
  const long = await page.addStyleTag({ content: 'ui-disclosure { --ui-motion-duration: 30s; }' });
  await toggle.press('Enter');
  await page.waitForFunction(() => document.querySelector('ui-disclosure').getAnimations({ subtree: true })
    .some(animation => animation.effect.getKeyframes().length > 2));
  await long.evaluate(style => style.remove());
  await note.focus();
  await note.fill('Draft');
  await toggle.press('Enter');
  await note.waitFor({ state: 'hidden' });
  await toggle.press('Enter');
  await note.waitFor();
  assert.equal(await note.inputValue(), 'Draft');
  await sort(page, true);
}

function drawing(canvas) {
  return `
import {Component,signal} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {DrawingSurface,createDrawingState,applyDrawingIntent,currentPage,type DrawingIntent} from './.ui/generated/angular/drawing';
import {DrawingToolbar,DrawingObjectList,DrawingInspector,DrawingLayers} from './.ui/generated/angular/drawing-tools';
${canvas ? "import {drawingCanvas} from './.ui/generated/angular/drawing-canvas';" : ''}
@Component({
  selector:'app-root',imports:[DrawingSurface,DrawingToolbar,DrawingObjectList,DrawingInspector,DrawingLayers],
  template:'<ui-drawing-toolbar [state]="state()" (intent)="edit($event)"/>'
    +'<ui-drawing-surface [state]="state()" (intent)="edit($event)" ${canvas ? '[canvas]="canvas"' : ''} />'
    +'<ui-drawing-inspector [state]="state()" (intent)="edit($event)"/>'
    +'<ui-drawing-layers [state]="state()" (intent)="edit($event)"/>'
    +'<ui-drawing-object-list [state]="state()" (intent)="edit($event)"/>'
    +'<output>{{size()}}</output>',
})
class App {
  state=signal(createDrawingState());
  ${canvas?'canvas=drawingCanvas;':''}
  size(){return currentPage(this.state()).objects.length;}
  edit(intent:DrawingIntent){
    const result=applyDrawingIntent(this.state(),intent);
    if(!result.accepted)throw Error(result.reason);
    this.state.set(result.state);
  }
}
void bootstrapApplication(App);
`;
}
async function draw(page,mode) {
  await page.locator('[data-renderer="'+mode+'"]').waitFor();
  await page.locator('[data-drawing-tool]').selectOption('rect');
  await page.locator('[data-action="add"]').click();
  await page.locator('[data-field="name"]').waitFor();
  assert.equal(await page.locator('output').last().textContent(),'1');
  await page.locator('[data-action="undo"]').click();
  await page.locator('[data-field=pageName]').waitFor();
  assert.equal(await page.locator('output').last().textContent(),'0');
}
const arrangement = `
import {Component,signal} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {createDrawingState,applyDrawingIntent,currentPage,makeDrawingObject,makeDrawingConnection,newDrawingPage} from './.ui/generated/angular/drawing-model';
import {layoutDrawing} from './.ui/generated/angular/drawing-layout';
const sheet=newDrawingPage('Path'), layer=sheet.layers[0].id;
const objects=['a','b'].map(id=>makeDrawingObject('node',layer,{x:0,y:0,width:120,height:60},{id}));
const connections=[makeDrawingConnection('a','b',layer)];
@Component({selector:'app-root',template:'<button (click)="arrange()">Layout</button><output>{{separated()}}</output>'})
class App {
  state=signal(createDrawingState({version:1,pages:[{...sheet,objects,connections}]}));
  separated(){
    const [a,b]=currentPage(this.state()).objects;
    return b.x >= a.x + a.width;
  }
  arrange(){
    const result=applyDrawingIntent(this.state(),layoutDrawing(this.state(),'LR'));
    if(!result.accepted)throw Error(result.reason);
    this.state.set(result.state);
  }
}
void bootstrapApplication(App);
`;
const interactive = {
  'drawing-layout':{source:arrangement,exercise:async function arrange(page){
    await page.getByText('false',{exact:true}).waitFor();
    await page.getByRole('button',{name:'Layout'}).click();
    await page.getByText('true',{exact:true}).waitFor();
  }},
  drawing:{source:drawing(false),exercise:async function drawSvg(page){await draw(page,'svg');}},
  'drawing-canvas':{source:drawing(true),exercise:async function drawCanvas(page){await draw(page,'canvas');}},
  dialog: { source: dialog, exercise: openDialog },
  basic: { source: basic, exercise: upload },
  'sortable-list': { source: sorting(false), exercise: sort },
  motion: { source: sorting(true), exercise: motion },
  'async-region': { source: region, exercise: retryRegion },
  interaction: { source: interaction, exercise: resize },
  execution: { source: execution, exercise: inspectResult },
};
const cases = { ...Object.fromEntries(Object.keys(interactive).map(name => [name, []])), ...specialists };

async function smoke(app, files, exercise) {
  const tokens = await readFile(resolve(app, '.ui/generated/tokens.css'), 'utf8');
  const styles = await readFile(resolve(app, '.ui/generated/angular/styles.css'), 'utf8');
  const browser = await chromium.launch({ headless: true, channel: 'chromium' });
  try {
    const page = await browser.newPage({ reducedMotion: 'no-preference' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(8000);
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://entry.test') return route.abort();
      if (url.pathname === '/') return route.fulfill({ contentType: 'text/html',
        body: `<!doctype html><style>${tokens}\n${styles}</style><app-root></app-root><script type="module" src="/main.js"></script>` });
      const file = files.find(item => item.path.endsWith('/dist' + url.pathname));
      return file ? route.fulfill({ contentType: 'text/javascript', body: Buffer.from(file.contents) }) : route.abort();
    });
    await page.goto('http://entry.test/');
    await exercise(page).catch(error => { throw errors.length ? new Error(errors.join('\n'), { cause: error }) : error; });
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
  for (const pkg of new Set(['@dagrejs/dagre', 'konva', ...Object.values(cases).flat(), ...Object.values(engines)])) {
    if (pkg.startsWith('@codemirror/') && packages.includes('@codemirror/state')) continue;
    if (!packages.includes(pkg)) await assert.rejects(readFile(resolve(app, 'node_modules', pkg, 'package.json')), { code: 'ENOENT' });
  }

  const worker = name === 'spreadsheet';
  const scenario = interactive[name];
  await writeFile(resolve(app, 'main.ts'), scenario?.source ?? `export * from './.ui/generated/angular/${name}';\n`);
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
  // Check all chunks, including lazy ones. A type-only import contributes no bytes.
  const outputs = Object.values(bundle.metafile.outputs);
  const modules = outputs.flatMap(output => Object.entries(output.inputs));
  const bytes = pattern => modules.filter(([path]) => pattern.test(path))
    .reduce((total, [, info]) => total + info.bytesInOutput, 0);
  const motionBytes = bytes(/\/angular\/motion(?:-[^/]+)?\.js$/);
  const regionBytes = bytes(/\/angular\/async-region\.js$/);
  const executionBytes = bytes(/\/angular\/execution(?:-[^/]+)?\.js$/);
  const interactionBytes = bytes(/\/angular\/interaction-model\.js$/);
  const usesRegion = name === 'async-region' || name === 'basic';
  const usesSurface = name==='drawing'||name==='drawing-canvas';
  const usesDrawing = usesSurface||name==='drawing-layout';
  const drawingBytes=bytes(/\/angular\/drawing(?:-[^/]+)?\.js$/);
  const canvasBytes=bytes(/\/angular\/drawing-canvas\.js$/);
  assert.equal(drawingBytes>0,usesDrawing,'unexpected drawing delivery for '+name);
  assert.equal(canvasBytes>0,name==='drawing-canvas','unexpected Canvas delivery for '+name);
  assert.equal(bytes(/\/angular\/drawing-layout\.js$/)>0,name==='drawing-layout','unexpected layout delivery for '+name);
  const usesInteraction = usesSurface||['dialog', 'basic', 'interaction'].includes(name);
  assert.equal(motionBytes > 0, name === 'motion', `unexpected motion delivery for ${name}`);
  assert.equal(regionBytes > 0, usesRegion, `unexpected async region delivery for ${name}`);
  assert.equal(executionBytes > 0, name === 'execution', `unexpected execution delivery for ${name}`);
  assert.equal(interactionBytes > 0, usesInteraction, `unexpected interaction model delivery for ${name}`);
  if (scenario) {
    const excluded = ['index', ...entries.specialist];
    if (name !== 'motion') excluded.push('motion', 'motion-model', 'motion-runtime');
    if(!usesDrawing)excluded.push('drawing-model');
    if(!usesSurface)excluded.push('drawing','drawing-tools','drawing-surface');
    if(name!=='drawing-canvas')excluded.push('drawing-canvas');
    if(name!=='drawing-layout')excluded.push('drawing-layout');
    if (!usesRegion) excluded.push('async-region');
    if (name !== 'execution') excluded.push('execution', 'execution-model');
    if (!usesInteraction) excluded.push('interaction', 'interaction-model');
    for (const module of excluded) {
      await assert.rejects(readFile(resolve(app, 'compiled/.ui/generated/angular', module + '.js')), { code: 'ENOENT' });
    }
    await smoke(app, bundle.outputFiles, scenario.exercise);
  }
  console.log(`${name}: ngc + bundle (${inputs.length} inputs)${scenario ? ' + Chromium ' + scenario.exercise.name : ''}`);
  console.log(`  All chunks: ${outputs.reduce((total, file) => total + file.bytes, 0)} bytes, motion modules: ${motionBytes} bytes,`
    + ` async region: ${regionBytes} bytes, execution modules: ${executionBytes} bytes, interaction model: ${interactionBytes} bytes, drawing: ${drawingBytes} bytes, canvas: ${canvasBytes} bytes`);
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
