// Run with node scripts/package-verification/entry-matrix.mjs [candidate.tgz [footprint.json]].
// The checkout supplies build tools. Apps use a separate, pruned npm tree and
// the generated output of the packed CLI, never templates from the checkout.
import assert from 'node:assert/strict';
import { cp, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { transformAsync } from '@babel/core';
import linkerPlugin from '@angular/compiler-cli/linker/babel';
import { needsLinking } from '@angular/compiler-cli/linker';
import { chromium } from '@playwright/test';
import { BinaryBitmap, Code128Reader, HybridBinarizer, QRCodeReader, RGBLuminanceSource } from '@zxing/library';
import { prepareCandidate } from './candidate.mjs';
import { packOptionalEngines } from './optional-engines.mjs';
import { measureEntry } from './entry-footprint.mjs';
import { run } from './run.mjs';
import { createHash } from 'node:crypto';
import messageArguments from '../../docs/ui-message-arguments.json' with { type: 'json' };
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
for (const name of ['popup', 'notification', 'overlay', 'drawer', 'action-feedback', 'notification-center', 'tour',
  'sortable-list', 'motion', 'async-region', 'interaction', 'execution',
  'drawing', 'drawing-canvas', 'drawing-layout', 'drawing-model', 'drawing-tools',
  'playback-model', 'playback', 'playback-editor', 'playback-drawing', 'playback-media']) {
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

// Compile these as separate apps. Neither interaction should need the other's
// implementation, even as a type-only dependency before tree shaking.
const popup = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Tooltip, type PopupResult } from './.ui/generated/angular/popup';
@Component({
  selector: 'app-root', imports: [Tooltip],
  template: '<button #anchor aria-describedby="summary">Publish</button><span id="summary">Draft</span>'
    + '<ui-tooltip controlId="hint" [anchor]="anchor" message="Review first" (closed)="result=$event" />'
    + '<output>{{ result?.reason }}</output>',
})
class App { result?: PopupResult; }
void bootstrapApplication(App);
`;
async function dismissTooltip(page) {
  const anchor = page.getByRole('button', { name: 'Publish' });
  const hint = page.getByRole('tooltip');
  await anchor.waitFor();
  assert.equal(await hint.isVisible(), false);
  await anchor.focus();
  await hint.waitFor();
  assert.equal(await hint.textContent(), 'Review first');
  assert.equal(await hint.getAttribute('id'), 'hint');
  assert.equal(await anchor.getAttribute('aria-describedby'), 'summary hint');
  await page.keyboard.press('Escape');
  await hint.waitFor({ state: 'hidden' });
  await page.getByText('escape', { exact: true }).waitFor();
  assert.ok(await anchor.evaluate(button => button.matches(':focus')));
}

const notification = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Snackbar, type NotificationDismissReason } from './.ui/generated/angular/notification';
@Component({
  selector: 'app-root', imports: [Snackbar],
  template: '<button (click)="open=true">Save</button>'
    + '<ui-snackbar message="Draft saved" [(open)]="open" [autoDismiss]="false" actionLabel="Inspect"'
    + ' (action)="actions=actions+1" (dismissed)="reason=$event" />'
    + '<p>{{ actions }}/{{ reason }}/{{ open }}</p>',
})
class App { open = false; actions = 0; reason?: NotificationDismissReason; }
void bootstrapApplication(App);
`;
async function inspectSnackbar(page) {
  const save = page.getByRole('button', { name: 'Save' });
  const message = page.getByRole('status');
  await save.waitFor();
  assert.equal(await message.isVisible(), false);
  await save.click();
  await message.waitFor();
  assert.equal(await message.textContent(), 'Draft saved');
  assert.equal(await message.getAttribute('aria-atomic'), 'true');
  await page.getByRole('button', { name: 'Inspect' }).press('Enter');
  await message.waitFor({ state: 'hidden' });
  await page.getByText('1/action/false', { exact: true }).waitFor();
  assert.ok(await save.evaluate(button => button.matches(':focus')));
}

const drawer = `
import { Component, signal, viewChild } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Drawer, BottomSheet } from './.ui/generated/angular/drawer';
import { OverlayHost, OverlayRegistry, type OverlayCloseReason } from './.ui/generated/angular/overlay';
@Component({
  selector: 'app-root', imports: [Drawer, BottomSheet, OverlayHost],
  template: '<ui-overlay-host><button (click)="drawer=true">Details</button><button (click)="sheet=true">Tools</button>'
    + '<dialog uiDrawer label="Details" [(open)]="drawer">'
    + '<button (click)="preview(result)">Preview</button><output #result>{{ state() }}</output></dialog>'
    + '<dialog uiBottomSheet label="Tools" [(open)]="sheet">Edit</dialog></ui-overlay-host>',
})
class App {
  drawer = false;
  sheet = false;
  readonly registry = viewChild.required(OverlayHost, { read: OverlayRegistry });
  readonly state = signal<OverlayCloseReason | 'preview' | 'idle'>('idle');
  preview(element: HTMLElement) {
    if (this.state() === 'preview') return;
    this.state.set('preview');
    const remove = this.registry().register({ element, kind: 'operation', dismiss: reason => {
      remove();
      this.state.set(reason);
    } });
  }
}
void bootstrapApplication(App);
`;
async function closePanels(page) {
  for (const name of ['Details', 'Tools']) {
    const opener = page.getByRole('button', { name });
    const panel = page.getByRole('dialog', { name });
    await opener.click();
    await panel.waitFor();
    if (name === 'Details') {
      await panel.getByRole('button', { name: 'Preview' }).click();
      await panel.locator('output').filter({ hasText: 'preview' }).waitFor();
      await page.keyboard.press('Escape');
      await panel.locator('output').filter({ hasText: 'escape' }).waitFor();
    }
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'hidden' });
    await opener.and(page.locator(':focus')).waitFor();
  }
}

// Use a normal component and the full public lookup API as separate controls.
// The shell deliberately imports neither a player nor an editor.
const alertOnly = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Alert } from './.ui/generated/angular/feedback';
@Component({ selector: 'app-root', imports: [Alert], template: '<ui-alert message="Ready" closable />' })
class App {}
void bootstrapApplication(App);
`;
async function dismissAlert(page) {
  await page.getByRole('button', { name: 'Close alert' }).click();
  await page.locator('ui-alert').waitFor({ state: 'hidden' });
}

const allMessages = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { injectUiMessage, injectUiMessageText, UiStableMessagePipe } from './.ui/generated/angular/core';
@Component({
  selector: 'app-root', imports: [UiStableMessagePipe],
  template: '<output>{{ request({id: "uiFoundation.playback.play"}) }} / '
    + '{{ text("uiFoundation.playbackEditor.sceneName") }} / '
    + '{{ "uiFoundation.playbackEditor.key" | uiStableMessage }} / '
    + '{{ "uiFoundation.alert.closeLabel" | uiStableMessage }}</output>',
})
class App {
  readonly request = injectUiMessage();
  readonly text = injectUiMessageText();
}
void bootstrapApplication(App);
`;
async function readMessages(page) {
  await page.getByText('Play / Scene name / Keyframe / Close alert', { exact: true }).waitFor();
}

// Keep all basic entries reachable from the packed app, without a source glob
// or export-name collisions. A wildcard re-export of core would opt into
// every public message. Keep that lookup in the dedicated all-messages case.
const basic = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { DataTable, TableContainer, type TableColumn } from './.ui/generated/angular/data-table';
import { FileUpload } from './.ui/generated/angular/file-upload';
import { Alert } from './.ui/generated/angular/feedback';
${entries.basic.filter(name => !Object.hasOwn(entries.named, name) && name !== 'motion' && name !== 'execution'
    && name !== 'core' && !name.startsWith('drawing') && !name.startsWith('playback')).map((name, i) =>
    `export * as feature${i} from './.ui/generated/angular/${name}';`).join('\n')}
export { ActionControl, Card, UiLocaleScope, provideUiLocale } from './.ui/generated/angular/core';
export { TextInput } from './.ui/generated/angular/forms';
export { Container } from './.ui/generated/angular/layout';
export { Disclosure } from './.ui/generated/angular/disclosure';
export { PageFrame } from './.ui/generated/angular/page-frame';
export { Navigation, NavigationItem } from './.ui/generated/angular/navigation';
export { Select, MultiSelect, Listbox } from './.ui/generated/angular/selection';
export { Descriptions, Typography, type DisplayTone, type MeterSegment } from './.ui/generated/angular/display';
export { ActionFeedback, type ActionFeedbackState } from './.ui/generated/angular/action-feedback';
export { NotificationCenter, type NotificationReadChange } from './.ui/generated/angular/notification-center';
export { Tour, type TourStep } from './.ui/generated/angular/tour';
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

const story = `
import type { PlaybackDocument } from './.ui/generated/angular/playback-model';
function example(pageId?: string): PlaybackDocument {
  return { version: 1, scenes: [{ id: 'intro', name: 'Delivery', durationMs: 4000, tracks: [{
    id: 'move', name: 'Position', pageId, target: 'parcel', property: 'x', kind: 'number',
    keys: [{ timeMs: 0, value: 20 }, { timeMs: 4000, value: 420 }],
  }] }] };
}
`;
const player = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { PlaybackController, PlaybackControls } from './.ui/generated/angular/playback';
${story}
`;
const playback = `${player}
@Component({
  selector: 'app-root', imports: [PlaybackControls],
  template: '<ui-playback-controls [controller]="player" />'
    + '<output>{{ player.state().timeMs }}/{{ player.frame().samples[0].value }}</output>',
})
class App {
  readonly player = new PlaybackController(example());
  ngOnDestroy() { this.player.destroy(); }
}
void bootstrapApplication(App);
`;
async function seek(page) {
  await page.locator('[data-seek]').fill('2000');
  await page.getByText('2000/220', { exact: true }).waitFor();
  await page.locator('[data-stop]').click();
  await page.getByText('0/20', { exact: true }).waitFor();
}

// Defer the editor as an Angular consumer would. Neither the shell nor the
// editor needs a controller, transport controls, a drawing or a media player.
const editorShell = `
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { SceneEditor } from './editor';
@Component({
  selector: 'app-root', imports: [SceneEditor],
  template: '@defer (on interaction) { <scene-editor /> } @placeholder { <button>Open editor</button> }',
})
class App {}
void bootstrapApplication(App);
`;
const playbackEditor = `
import { Component, computed, signal } from '@angular/core';
import { evaluatePlayback } from './.ui/generated/angular/playback-model';
import { PlaybackEditor, applyPlaybackEdit, type PlaybackEdit } from './.ui/generated/angular/playback-editor';
${story}
@Component({
  selector: 'scene-editor', imports: [PlaybackEditor],
  template: '<ui-playback-editor [document]="doc()" [timeMs]="time()" (seek)="time.set($event)" (edit)="update($event)" />'
    + '<output>{{ time() }}/{{ value() }}</output>',
})
export class SceneEditor {
  readonly doc = signal(example());
  readonly time = signal(0);
  readonly value = computed(() => evaluatePlayback(this.doc(), this.time()).samples[0].value);
  update(edit: PlaybackEdit) { this.doc.update(doc => applyPlaybackEdit(doc, edit)); }
}
`;
async function editKey(page) {
  await page.getByRole('button', { name: 'Open editor' }).click();
  await page.locator('[data-key="4000"]').press('Enter');
  await page.getByText('4000/420', { exact: true }).waitFor();
  await page.locator('[data-key-value]').fill('520');
  await page.locator('[data-edit="apply-key"]').click();
  await page.getByText('4000/520', { exact: true }).waitFor();
}

function playbackDrawing(canvas) {
  return `${player}
import { computed, signal } from '@angular/core';
import { DrawingSurface, makeDrawingObject, newDrawingPage, type DrawingCanvasFactory } from './.ui/generated/angular/drawing';
import { createPlaybackWorkspace, projectDrawing } from './.ui/generated/angular/playback-drawing';
const sheet = newDrawingPage('Delivery');
const parcel = makeDrawingObject('rect', sheet.layers[0].id, { x: 20, y: 40, width: 40, height: 40 }, { id: 'parcel' });
const workspace = createPlaybackWorkspace({
  version: 1, drawing: { version: 1, pages: [{ ...sheet, objects: [parcel] }] }, playback: example(sheet.id),
});
@Component({
  selector: 'app-root', imports: [PlaybackControls, DrawingSurface],
  template: '<ui-playback-controls [controller]="player" />'
    ${canvas ? `+ '<button (click)="load()">Use Canvas</button>'` : ''}
    + '<ui-drawing-surface readonly [state]="frame()" ${canvas ? '[canvas]="canvas()"' : ''} />',
})
class App {
  readonly player = new PlaybackController(workspace.playback);
  readonly frame = computed(() => projectDrawing(workspace.drawing, this.player.frame()));
  ${canvas ? `readonly canvas = signal<DrawingCanvasFactory | null>(null);
  async load() { this.canvas.set((await import('./.ui/generated/angular/drawing-canvas')).drawingCanvas); }` : ''}
  ngOnDestroy() { this.player.destroy(); }
}
void bootstrapApplication(App);
`;
}
async function projectSvg(page) {
  const at = x => page.waitForFunction(x =>
    document.querySelector('[data-renderer="svg"] [data-object="parcel"] path')?.getBBox().x === x, x);
  await at(20);
  await page.locator('[data-seek]').fill('2000');
  await at(220);
}
async function projectCanvas(page) {
  await page.locator('[data-renderer="svg"]').waitFor();
  await page.getByRole('button', { name: 'Use Canvas' }).click();
  const painted = (x, empty) => page.waitForFunction(([x, empty]) => {
    const canvas = document.querySelector('[data-renderer="canvas"] canvas');
    if (!canvas) return false;
    const alpha = at => canvas.getContext('2d').getImageData(at, 60, 1, 1).data[3];
    return alpha(x) === 255 && alpha(empty) === 0;
  }, [x, empty]);
  await painted(40, 240);
  await page.locator('[data-seek]').fill('2000');
  await painted(240, 40);
}

const playbackMedia = `${player}
import { AudioPlayer } from './.ui/generated/angular/media';
import { MediaPlaybackSync, type PlaybackMediaStatus } from './.ui/generated/angular/playback-media';
@Component({
  selector: 'app-root', imports: [PlaybackControls, AudioPlayer, MediaPlaybackSync],
  template: '<ui-playback-controls [controller]="player" />'
    + '<ui-audio-player label="Delivery" src="/tone.wav" preload="auto" controls="native"'
    + ' [uiPlaybackMedia]="player" (mediaSyncChange)="status=$event" />'
    + '<output [attr.data-sync]="status">{{ player.state().timeMs }}</output>',
})
class App {
  readonly player = new PlaybackController(example());
  status: PlaybackMediaStatus = 'detached';
  ngOnDestroy() { this.player.destroy(); }
}
void bootstrapApplication(App);
`;
async function playAudio(page) {
  await page.locator('output[data-sync="ready"], output[data-sync="paused"]').waitFor();
  const toggle = page.locator('[data-play]');
  await toggle.click();
  await page.waitForFunction(() => Number(document.querySelector('output[data-sync="playing"]')?.textContent) > 100);
  await toggle.click();
  await page.waitForFunction(() => {
    const audio = document.querySelector('audio');
    const ms = Number(document.querySelector('output[data-sync="paused"]')?.textContent);
    return audio.paused && ms > 100 && Math.abs(audio.currentTime * 1000 - ms) < 1;
  });
}

const interactive = {
  alert: { source: alertOnly, exercise: dismissAlert },
  'all-messages': { source: allMessages, exercise: readMessages },
  playback: { source: playback, exercise: seek },
  'playback-editor': { source: editorShell, deferred: playbackEditor, exercise: editKey },
  'playback-drawing': { source: playbackDrawing(false), exercise: projectSvg },
  'playback-drawing-canvas': { source: playbackDrawing(true), exercise: projectCanvas },
  'playback-media': { source: playbackMedia, exercise: playAudio },
  'drawing-layout':{source:arrangement,exercise:async function arrange(page){
    await page.getByText('false',{exact:true}).waitFor();
    await page.getByRole('button',{name:'Layout'}).click();
    await page.getByText('true',{exact:true}).waitFor();
  }},
  drawing:{source:drawing(false),exercise:async function drawSvg(page){await draw(page,'svg');}},
  'drawing-canvas':{source:drawing(true),exercise:async function drawCanvas(page){await draw(page,'canvas');}},
  dialog: { source: dialog, exercise: openDialog },
  popup: { source: popup, exercise: dismissTooltip },
  notification: { source: notification, exercise: inspectSnackbar },
  drawer: { source: drawer, exercise: closePanels },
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
    const requested = new Set();
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(8000);
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://entry.test') return route.abort();
      if (url.pathname === '/tone.wav') return route.fulfill({ contentType: 'audio/wav', path: resolve(repository, 'assets/media/tone.wav') });
      if (url.pathname === '/') return route.fulfill({ contentType: 'text/html',
        body: `<!doctype html><style>${tokens}\n${styles}</style><app-root></app-root><script type="module" src="/main.js"></script>` });
      const file = files.find(item => item.path.endsWith('/dist' + url.pathname));
      if (!file) return route.abort();
      requested.add(file.path);
      return route.fulfill({ contentType: 'text/javascript', body: Buffer.from(file.contents) });
    });
    await page.goto('http://entry.test/');
    const before = new Set(requested);
    await exercise(page).catch(error => { throw errors.length ? new Error(errors.join('\n'), { cause: error }) : error; });
    assert.deepEqual(errors, []);
    return { before, after: requested };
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

// Shared chunks imported statically by an entry belong to its initial load.
// A chunk reached only through import() is deferred, even if ngc emitted its types.
function splitOutputs(outputs, entryPoints) {
  const initial = new Set();
  function visit(path) {
    const output = outputs[path];
    assert.ok(output, `missing output: ${path}`);
    if (initial.has(output)) return;
    initial.add(output);
    for (const item of output.imports) {
      if (!item.external && item.kind !== 'dynamic-import') visit(item.path);
    }
  }
  for (const entry of Object.keys(entryPoints)) visit(`dist/${entry}.js`);
  return { initial: [...initial], lazy: Object.values(outputs).filter(output => !initial.has(output)) };
}

// Compare the actual JavaScript to the complete playback ID set. Type-only
// catalog imports can reach ngc without contributing to any delivered chunk.
const catalogIds = Object.keys(messageArguments).filter(id => /^uiFoundation\.playback(Editor)?\./.test(id)).sort();
const trackTargetIds = ['object', 'searchTarget', 'targetRange'].map(key => 'uiFoundation.playbackEditor.' + key);
for (const id of trackTargetIds) assert.ok(catalogIds.includes(id), id);
const phase5Ids = catalogIds.filter(id => !trackTargetIds.includes(id));
assert.equal(createHash('sha256').update(phase5Ids.join('\n')).digest('hex'),
  '186c73aed6064e1d5ac9b90b2bdda9d92150b135f69143b4aff7037cdb48a55f', 'phase 5 playback IDs');
const controlIds = catalogIds.filter(id => id.startsWith('uiFoundation.playback.'));
const editorIds = catalogIds.filter(id => id.startsWith('uiFoundation.playbackEditor.'));

function checkMessages(name, phase, files, expected) {
  const delivered = new Set(files.flatMap(file => file.text.match(/uiFoundation\.playback(?:Editor)?\.[a-zA-Z0-9]+/g) ?? []));
  assert.deepEqual([...delivered].sort(), expected, `${name}: ${phase} playback IDs`);
  const gzip = files.reduce((sum, file) => sum + gzipSync(file.contents).byteLength, 0);
  return `${phase}: ${delivered.size} playback IDs, gzip ${gzip} bytes`;
}

// Exercise the optional archives in the isolated app. The decoder stays in
// the test process and never enters the browser bundle.
function codeExample(entry) {
  const component = entry === 'barcode' ? 'Barcode' : 'QRCode';
  return `import { Component } from '@angular/core';
    import { bootstrapApplication } from '@angular/platform-browser';
    import { ${component} } from './.ui/generated/angular/${entry}';
    @Component({selector:'app-root', imports:[${component}],
      template:'<ui-${entry} value="123456" description="Sample" [size]="320" />'})
    class App {}
    void bootstrapApplication(App);`;
}

async function checkRaster(page, name) {
  await page.waitForFunction(() => document.querySelector('canvas')?.width === 320);
  const { pixels, width, height } = await page.locator('canvas').evaluate(canvas => {
    const { width, height } = canvas;
    const data = canvas.getContext('2d').getImageData(0, 0, width, height).data;
    return { width, height, pixels: Array.from({length:width*height}, (_,i) =>
      data[i*4] << 16 | data[i*4+1] << 8 | data[i*4+2]) };
  });
  const bitmap = new BinaryBitmap(new HybridBinarizer(new RGBLuminanceSource(Int32Array.from(pixels), width, height)));
  const reader = name === 'barcode' ? new Code128Reader() : new QRCodeReader();
  assert.equal(reader.decode(bitmap).getText(), '123456');
}

async function checkWorker(page) {
  await page.evaluate(() => {
    const worker = new Worker('/worker.js', { type: 'module' });
    worker.onmessage = ({data}) => {
      if (data.type === 'sheet-ready') worker.postMessage({requestId:42, sheet:{rows:[[3,4,'=SUM(A1:B1)']]}});
      else {
        document.body.dataset.answer = JSON.stringify(data);
        worker.terminate();
      }
    };
  });
  await page.waitForFunction(() => document.body.dataset.answer);
  const result = JSON.parse(await page.locator('body').getAttribute('data-answer'));
  assert.equal(result.requestId, 42);
  assert.deepEqual(result.results[0][2], { value: 7, error: null });
}

async function install(app, candidate, packages, addons) {
  const execute = (file, args) => run(file, args, { cwd: app });
  const versions = candidate.manifest.devDependencies;
  const dependencies = Object.fromEntries([...foundation, ...packages].map(pkg => [pkg, versions[pkg]]));
  for (const addon of addons) dependencies[addon.name] = 'file:vendor/' + addon.filename;
  await writeFile(resolve(app, 'package.json'), JSON.stringify({ private: true, type: 'module', dependencies }));
  await cp(resolve(repository, 'package-lock.json'), resolve(app, 'package-lock.json'));
  await execute('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--omit=optional']);
  return dependencies;
}

async function compile(app, files) {
  const execute = (file, args) => run(file, args, { cwd: app });
  await writeFile(resolve(app, 'tsconfig.json'), JSON.stringify({
    compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', lib: ['ES2022', 'DOM'],
      strict: true, experimentalDecorators: true, skipLibCheck: true, noEmitOnError: true, rootDir: '.', outDir: 'compiled' },
    angularCompilerOptions: { strictTemplates: true, strictInjectionParameters: true, compilationMode: 'full' },
    files,
  }));
  await rm(resolve(app, 'compiled'), { recursive: true, force: true });
  await execute(process.execPath, [resolve(repository, 'node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js'), '-p', 'tsconfig.json']);
  await cp(resolve(app, '.ui/generated/angular/engines'), resolve(app, 'compiled/.ui/generated/angular/engines'), { recursive: true });
}

// Only the import changes between builds of each app. Give the full catalog
// all its dependencies here, after the isolated consumers proved their limits.
// Compile the six roots together, then bundle each separately so they cannot
// share output chunks. Resolved inputs are distinct from delivered bytes.
async function compareEntries(app, candidate, archives) {
  await install(app, candidate, Object.values(specialists).flat(), Object.values(archives));
  const variants = [];
  for (const [feature, legacy] of [['popup', 'overlays'], ['notification', 'notices']]) {
    for (const entry of [feature, legacy, 'index']) {
      const file = `app${variants.length}.ts`;
      const source = interactive[feature].source.replace('/angular/' + feature, '/angular/' + entry);
      await writeFile(resolve(app, file), source);
      variants.push({ feature, entry, file });
    }
  }
  await compile(app, variants.map(v => v.file));
  const size = chunks => chunks.reduce((sum, chunk) => sum + chunk.bytes, 0);
  for (const { feature, entry, file } of variants) {
    const entryPoints = { main: 'compiled/' + file.replace('.ts', '.js') };
    for (const production of [false, true]) {
      const { metafile } = await build({ absWorkingDir: app, entryPoints, bundle: true, format: 'esm', target: 'es2022',
        splitting: true, treeShaking: true, minify: production, define: { ngDevMode: String(!production) },
        outdir: 'dist', metafile: true, write: false, plugins: [linker] });
      const inputs = Object.keys(metafile.inputs);
      assert.ok(inputs.includes('compiled/.ui/generated/angular/' + entry + '.js'), entry);
      assert.equal(inputs.includes('compiled/.ui/generated/angular/index.js'), entry === 'index');
      const { initial, lazy } = splitOutputs(metafile.outputs, entryPoints);
      console.log(`${feature} via ${entry} (${production ? 'production' : 'development'}): ${inputs.length} inputs, `
        + `${size(initial)} initial JS bytes, ${size(lazy)} lazy JS bytes`);
    }
  }
}

async function verify(app, candidate, name, packages, archives) {
  const addon = archives[name];
  const dependencies = await install(app, candidate, packages, addon ? [addon] : []);
  for (const archive of Object.values(archives)) {
    const directory = resolve(app, 'node_modules', archive.name);
    if (archive !== addon) {
      await assert.rejects(readFile(resolve(directory, 'package.json')), { code: 'ENOENT' });
      continue;
    }
    const file = engines[name] + '.mjs';
    const adapter = resolve(app, '.ui/generated/angular/engines', file);
    assert.equal(await readFile(adapter, 'utf8'), `export { default } from '${addon.name}/${candidate.manifest.version}';\n`);
    const engine = await readFile(resolve(directory, 'engine.mjs'));
    assert.deepEqual(engine, await readFile(resolve(repository, '.ui/generated/angular/engines', file)));
    const cli = await readFile(resolve(app, 'package/dist/cli.js'), 'utf8');
    assert.ok(!cli.includes(engine.toString()) && !cli.includes(JSON.stringify(engine.toString()).slice(1, -1)));
    const notices = await readFile(resolve(directory, 'THIRD-PARTY-NOTICES.txt'), 'utf8');
    assert.ok(notices.includes(engines[name] + '@'));
    if (name === 'spreadsheet') {
      const inventory = await readFile(resolve(repository, 'assets/third-party/THIRD-PARTY-NOTICES.txt'), 'utf8');
      for (const file of ['ROMAN-MIT-PERMISSION.txt', 'ROMAN-ORIGINAL-ATTRIBUTION.txt', 'SSF-APACHE-NOTICE.txt']) {
        const section = inventory.split(/^={72}\n/m).find(text => text.split('\n', 1)[0].includes(file));
        assert.ok(section && notices.includes(section), file);
      }
    }
    // Use the real export map. An incompatible adapter must fail at bundle time.
    const mismatched = (await readFile(adapter, 'utf8')).replace('/' + candidate.manifest.version + "'", "/0.0.0-mismatch'");
    await assert.rejects(build({ absWorkingDir: app, stdin: { contents: mismatched,
      resolveDir: app }, bundle: true, write: false, logLevel: 'silent' }), /Could not resolve.*0\.0\.0-mismatch/);
  }
  for (const pkg of new Set(['@dagrejs/dagre', 'konva', ...Object.values(cases).flat(), ...Object.values(engines)])) {
    if (pkg.startsWith('@codemirror/') && packages.includes('@codemirror/state')) continue;
    if (!packages.includes(pkg)) await assert.rejects(readFile(resolve(app, 'node_modules', pkg, 'package.json')), { code: 'ENOENT' });
  }

  const worker = name === 'spreadsheet';
  const scenario = interactive[name];
  if (scenario?.deferred) await writeFile(resolve(app, 'editor.ts'), scenario.deferred);
  const entrySource = addon && !worker ? codeExample(name) : `export * from './.ui/generated/angular/${name}';\n`;
  await writeFile(resolve(app, 'main.ts'), scenario?.source ?? entrySource);
  await compile(app, ['main.ts', ...(worker ? ['.ui/generated/angular/sheet-formula.worker.ts'] : [])]);
  const entryPoints = { main: 'compiled/main.js' };
  if (worker) entryPoints.worker = 'compiled/.ui/generated/angular/sheet-formula.worker.js';
  const bundle = await build({ absWorkingDir: app, entryPoints, bundle: true, splitting: true, metafile: true,
    write: false, outdir: 'dist', format: 'esm', target: 'es2022', define: { ngDevMode: 'false' }, plugins: [linker] });
  const inputs = Object.keys(bundle.metafile.inputs);
  assert.ok(inputs.every(path => !path.startsWith('../') && !path.startsWith('/')), 'input outside the isolated app');
  assert.deepEqual(inputs.filter(path => path.includes('/angular/engines/')),
    engines[name] ? [`compiled/.ui/generated/angular/engines/${engines[name]}.mjs`] : [], name);
  assert.deepEqual(inputs.filter(path => path.includes('node_modules/@hiroshi.inoue/')),
    addon ? [`node_modules/${addon.name}/engine.mjs`] : [], name);
  if (addon) await smoke(app, bundle.outputFiles, worker ? checkWorker : page => checkRaster(page, name));
  if (packages.length) assert.ok(inputs.some(path => path.includes(`node_modules/${packages[0]}/`)), `missing engine for ${name}`);
  // Type-only references can pull in ngc inputs without contributing any bytes.
  const compiled = (await readdir(resolve(app, 'compiled/.ui/generated/angular'))).map(file => '/angular/' + file);
  const outputs = Object.values(bundle.metafile.outputs);
  const { initial, lazy } = splitOutputs(bundle.metafile.outputs, entryPoints);
  const bytes = (pattern, chunks = outputs) => chunks.flatMap(output => Object.entries(output.inputs))
    .filter(([path]) => pattern.test(path))
    .reduce((total, [, info]) => total + info.bytesInOutput, 0);
  function checkDelivery(pattern, used, deferred = false) {
    assert.equal(compiled.some(file => pattern.test(file)), used, `${name}: ngc ${pattern}`);
    assert.equal(bytes(pattern, initial) > 0, used && !deferred, `${name}: initial ${pattern}`);
    assert.equal(bytes(pattern, lazy) > 0, used && deferred, `${name}: lazy ${pattern}`);
  }
  const usesPlayback = name.startsWith('playback');
  const editor = name === 'playback-editor';
  const projection = name === 'playback-drawing' || name === 'playback-drawing-canvas';
  const media = name === 'playback-media';
  const lazyCanvas = name === 'playback-drawing-canvas';
  const files = chunks => Object.entries(bundle.metafile.outputs)
    .filter(([, output]) => chunks.includes(output))
    .map(([path]) => {
      const file = bundle.outputFiles.find(item => item.path.endsWith('/' + path));
      assert.ok(file, `missing output bytes: ${path}`);
      return file;
    });
  const initialIds = name === 'all-messages' ? catalogIds : usesPlayback && !editor ? controlIds : [];
  const initialMessages = checkMessages(name, 'initial', files(initial), initialIds);
  const lazyMessages = checkMessages(name, 'lazy', files(lazy), editor ? editorIds : []);
  for (const [chunks, ids] of [[initial, initialIds], [lazy, editor ? editorIds : []]]) {
    assert.equal(bytes(/\/angular\/playback-messages\.js$/, chunks) > 0, ids.includes(controlIds[0]), name);
    assert.equal(bytes(/\/angular\/playback-editor-messages\.js$/, chunks) > 0, ids.includes(editorIds[0]), name);
  }
  if (['popup', 'notification', 'drawer'].includes(name)) {
    checkDelivery(/\/angular\/floating-panel\.js$/, name === 'popup');
    checkDelivery(/\/angular\/notifications\.js$/, name === 'notification');
    checkDelivery(/\/angular\/overlay\.js$/, name !== 'notification');
    checkDelivery(/\/angular\/(?:drawer|dialog)\.js$/, name === 'drawer');
    checkDelivery(/\/angular\/(?:overlays|notices|tour|notification-center|action-feedback)\.js$/, false);
  }
  const playbackPattern = /\/angular\/playback(?!-(?:editor-)?messages\.js$)(?:-[^/]+)?\.js$/;
  checkDelivery(playbackPattern, usesPlayback, editor);
  checkDelivery(/\/angular\/playback-model\.js$/, usesPlayback, editor);
  checkDelivery(/\/angular\/playback(?:-controls)?\.js$/, usesPlayback && !editor);
  // The project reducer references playback-editor-model without importing editor UI.
  checkDelivery(/\/angular\/playback-editor(?:-(?!(?:model|messages)\.)[^/]+)?\.js$/, editor, editor);
  checkDelivery(/\/angular\/playback-(?:drawing(?:-model)?|project)\.js$/, projection);
  checkDelivery(/\/angular\/playback-media\.js$/, media);
  checkDelivery(/\/angular\/motion-model\.js$/, name === 'motion' || usesPlayback, editor);
  checkDelivery(/\/angular\/motion(?:-(?!model\.)[^/]+)?\.js$/, name === 'motion');
  checkDelivery(/\/angular\/drawing-canvas\.js$/, name === 'drawing-canvas' || lazyCanvas, lazyCanvas);
  if (scenario) {
    checkDelivery(/\/angular\/media-player\.js$/, media || name === 'basic');
    checkDelivery(/\/angular\/drawing-tools(?:-[^/]+)?\.js$/, name === 'drawing' || name === 'drawing-canvas');
  }
  const motionBytes = bytes(/\/angular\/motion(?:-[^/]+)?\.js$/);
  const regionBytes = bytes(/\/angular\/async-region\.js$/);
  const executionBytes = bytes(/\/angular\/execution(?:-[^/]+)?\.js$/);
  const interactionBytes = bytes(/\/angular\/interaction-model\.js$/);
  const usesRegion = name === 'async-region' || name === 'basic';
  const usesSurface = projection || name === 'drawing' || name === 'drawing-canvas';
  const usesDrawing = usesSurface || name === 'drawing-layout';
  const drawingBytes = bytes(/\/angular\/drawing(?:-[^/]+)?\.js$/);
  const canvasBytes = bytes(/\/angular\/drawing-canvas\.js$/);
  assert.equal(drawingBytes > 0, usesDrawing, 'unexpected drawing delivery for ' + name);
  assert.equal(bytes(/\/angular\/drawing-layout\.js$/) > 0, name === 'drawing-layout', 'unexpected layout delivery for ' + name);
  const usesInteraction = usesSurface || editor || ['dialog', 'drawer', 'basic', 'interaction'].includes(name);
  assert.equal(regionBytes > 0, usesRegion, `unexpected async region delivery for ${name}`);
  assert.equal(executionBytes > 0, name === 'execution', `unexpected execution delivery for ${name}`);
  assert.equal(interactionBytes > 0, usesInteraction, `unexpected interaction model delivery for ${name}`);
  if (scenario) {
    const excluded = ['index', ...entries.specialist];
    if (!usesDrawing) excluded.push('drawing-model');
    if (!usesSurface) excluded.push('drawing', 'drawing-surface');
    if (name !== 'drawing-layout') excluded.push('drawing-layout');
    if (!usesRegion) excluded.push('async-region');
    if (name !== 'execution') excluded.push('execution', 'execution-model');
    if (!usesInteraction || usesPlayback) excluded.push('interaction');
    // The existing media barrel also exports ImageCropper. Its interaction
    // model is type-checked, but must not ship with the audio player.
    if (!usesInteraction && !media) excluded.push('interaction-model');
    for (const module of excluded) {
      await assert.rejects(readFile(resolve(app, 'compiled/.ui/generated/angular', module + '.js')), { code: 'ENOENT' });
    }
    const { before, after } = await smoke(app, bundle.outputFiles, scenario.exercise);
    if (['alert', 'all-messages', 'playback', 'playback-editor'].includes(name)) {
      assert.deepEqual(before, new Set(files(initial).map(file => file.path)), name + ': initial requests');
      assert.deepEqual(after, new Set(bundle.outputFiles.map(file => file.path)), name + ': unused lazy chunk');
    }
  }
  console.log(`${name}: ngc + bundle (${inputs.length} inputs)${scenario ? ' + Chromium ' + scenario.exercise.name : addon ? ' + Chromium engine' : ''}`);
  console.log(`  ${initialMessages}, ${lazyMessages}`);
  const size = chunks => chunks.reduce((total, file) => total + file.bytes, 0);
  console.log(`  Initial: ${size(initial)} bytes, lazy: ${size(lazy)} bytes,`
    + ` playback: ${bytes(playbackPattern, initial)} initial + ${bytes(playbackPattern, lazy)} lazy bytes`);
  console.log(`  All chunks: ${outputs.reduce((total, file) => total + file.bytes, 0)} bytes, motion modules: ${motionBytes} bytes,`
    + ` async region: ${regionBytes} bytes, execution modules: ${executionBytes} bytes, interaction model: ${interactionBytes} bytes, drawing: ${drawingBytes} bytes, canvas: ${canvasBytes} bytes`);
  if (footprint) {
    const gzip = chunks => files(chunks).reduce((sum, file) => sum + gzipSync(file.contents).byteLength, 0);
    return { ...await measureEntry(app, dependencies, initial, lazy), exercised: !!scenario || !!addon,
      initialGzip: gzip(initial), lazyGzip: gzip(lazy) };
  }
}

const footprint = process.argv[3];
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
  const archives = await packOptionalEngines(repository, resolve(app, 'vendor'), execute);
  assert.ok(!candidate.paths.some(path => path.startsWith('dist/optional/') || path.endsWith('.tgz')));
  for (const [name, engine] of Object.entries(engines)) {
    const archive = archives[name];
    console.log('Optional package', archive.filename, archive.sha256, archive.size);
    await assert.rejects(build({ absWorkingDir: app, entryPoints: ['.ui/generated/angular/engines/' + engine + '.mjs'],
      bundle: true, write: false, logLevel: 'silent' }), /Could not resolve/);
  }
  const entries = {};
  for (const [name, packages] of Object.entries(cases)) entries[name] = await verify(app, candidate, name, packages, archives);
  await compareEntries(app, candidate, archives);
  if (footprint) await writeFile(footprint, JSON.stringify({ candidate: candidate.sha256, archives, entries }, null, 2) + '\n', { flag: 'wx' });
} finally {
  await rm(app, { recursive: true, force: true });
}
