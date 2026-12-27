import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { ActionControl } from './action-control';
import { currentPage, drawingVisible, makeDrawingConnection, makeDrawingObject } from './drawing-model';
import type { DrawingIntent, DrawingKind, DrawingLayer, DrawingState, DrawingTool } from './drawing-types';
import { decimal, DrawingChoice, DrawingDrafts, DrawingPanel, DrawingValue, injectDrawingText, panelStyles } from './drawing-tools-controls';
import { drawingIndex } from './drawing-selection';
import { searchable, selectionFor } from './drawing-tools-selection';

export type { DraftOwner, PendingDraft } from './editing-drafts';
export { DrawingInspector } from './drawing-tools-inspector';

const toolGroups = [
  {label: 'pick', items: ['select', 'pan', 'connect']},
  {label: 'shapes', items: ['rect', 'roundRect', 'ellipse', 'circle', 'triangle', 'polygon']},
  {label: 'lines', items: ['line', 'arrow', 'polyline', 'bezier', 'freehand']},
  {label: 'labels', items: ['text', 'note', 'node']},
] as const;
const editGroups = [
  {label: 'edit', items: ['selectAll', 'clear', 'copy', 'paste', 'duplicate', 'group', 'ungroup', 'connect', 'delete']},
  {label: 'align', items: ['left', 'centerX', 'right', 'top', 'centerY', 'bottom', 'distributeX', 'distributeY']},
  {label: 'arrange', items: ['front', 'forward', 'backward', 'back']},
] as const;
type Command = typeof editGroups[number]['items'][number];

@Component({
  selector: 'ui-drawing-toolbar', standalone: true, imports: [ActionControl, DrawingValue],
  providers: [{provide: DrawingDrafts, useFactory: () => DrawingPanel.fields(inject(DrawingToolbar))}],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [panelStyles, `
    .bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-control-gap); }
    .bar > * { min-inline-size: 0; max-inline-size: 100%; }
    .row { flex-wrap: wrap; }
    .zoom { inline-size: calc(var(--ui-text-small) * 7); }
  `],
  template: `
    @if (drafts.recovered(); as saved) {
      <label>{{saved.label}}<textarea readonly class="ui-field-control" data-recovered-draft [value]="saved.text"></textarea></label>
    }
    <div class="bar" role="group" [attr.aria-label]="t('toolbar')" [attr.aria-busy]="busy()">
      <div class="row">
        <span class="ui-select-control"><select #tool class="ui-field-control" data-drawing-tool [attr.aria-label]="t('tool')"
                [disabled]="blocked()" (change)="pickTool(tool)">
          @for (group of tools; track group.label) {
            <optgroup [label]="t(group.label)">
              @for (kind of group.items; track kind) {
                <option [value]="kind" [selected]="state().tool === kind" [disabled]="!available(kind)">
                  {{ kindName(kind) }}
                </option>
              }
            </optgroup>
          }
        </select></span>
        @if (addKind()) {
          <button uiAction emphasis="primary" data-action="add" [disabled]="!canInsert()"
                  [attr.title]="t('insertHint')" (click)="add()">{{ t('insert') }}</button>
        }
      </div>
      @if (showHistory()) {
        <div class="row">
          <button uiAction data-action="undo" [disabled]="!editable() || !state().history.past.length"
                  (click)="intent.emit({type: 'undo'})">{{ t('undo') }}</button>
          <button uiAction data-action="redo" [disabled]="!editable() || !state().history.future.length"
                  (click)="intent.emit({type: 'redo'})">{{ t('redo') }}</button>
        </div>
      }
      <div class="row">
        <span class="ui-select-control"><select #edit class="ui-field-control" data-drawing-edit [attr.aria-label]="t('command')"
                [disabled]="blocked()" (change)="choose(edit.value)">
          <option value="" [selected]="!command()">{{ t('edit') }}</option>
          @for (group of edits; track group.label) {
            <optgroup [label]="t(group.label)">
              @for (option of group.items; track option) {
                <option [value]="option" [selected]="command() === option" [disabled]="!can(option)">
                  {{ commandLabel(option) }}
                </option>
              }
            </optgroup>
          }
        </select></span>
        <button uiAction data-action="apply" [disabled]="!command() || !can(command())"
                [tone]="command() === 'delete' ? 'danger' : 'normal'" (click)="run()">{{ t('apply') }}</button>
      </div>
      <div class="row">
        <ui-drawing-value class="zoom" field="zoom" [label]="t('zoom')" [value]="zoomPercent()" [scope]="state().pageId"
          [min]="25" [max]="400" [disabled]="blocked()" (measured)="zoom($event)" />
        <button uiAction data-action="fit-page" [disabled]="blocked()"
          (click)="fitRequested.emit('page')">{{ t('fitPage') }}</button>
        <button uiAction data-action="fit-selection" [disabled]="blocked() || !selection.ids().length"
          (click)="fitRequested.emit('selection')">{{ t('fitSelection') }}</button>
      </div>
      <button uiAction data-action="snap" [attr.aria-pressed]="state().snap" [disabled]="!editable()"
        (click)="intent.emit({type: 'snap', enabled: !state().snap})">{{ t('snap') }}</button>
    </div>
  `,
})
export class DrawingToolbar extends DrawingPanel {
  /** Set false when a surrounding project owns undo and redo. */
  readonly showHistory = input(true);
  readonly state = input.required<DrawingState>();
  readonly intent = output<DrawingIntent>();
  readonly fitRequested = output<'page' | 'selection'>();
  readonly readonly = input(false);
  readonly disabled = input(false);
  readonly busy = input(false);

  protected readonly t = injectDrawingText();
  protected readonly tools = toolGroups;
  protected readonly edits = editGroups;
  protected readonly zoomPercent = computed(() => Math.round(this.state().viewport.zoom * 1000) / 10);
  protected readonly blocked = computed(() => this.disabled() || this.busy());
  protected readonly editable = computed(() => !this.blocked() && !this.readonly());
  private readonly page = computed(() => currentPage(this.state()));
  protected readonly selection = selectionFor(this.state, this.page);
  protected readonly canInsert = computed(() => {
    const layer = this.page().layers.find(l => l.id === this.state().layerId);
    return this.editable() && !!layer?.visible && !layer.locked;
  });
  protected readonly command = signal<Command | ''>('');
  protected readonly addKind = computed<DrawingKind | null>(() => {
    const tool = this.state().tool;
    return tool === 'select' || tool === 'pan' || tool === 'connect' ? null : tool;
  });

  protected available(tool: DrawingTool) {
    return tool === 'select' || tool === 'pan' || this.canInsert();
  }

  protected kindName(tool: DrawingTool) { return this.t(`kind${tool}`); }

  protected pickTool(select: HTMLSelectElement) {
    const tool = select.value as DrawingTool;
    select.value=this.state().tool;
    if (!this.blocked() && this.available(tool)) this.intent.emit({type: 'tool', tool});
  }

  protected zoom(percent: number) {
    this.intent.emit({type: 'viewport', viewport: {...this.state().viewport, zoom: percent / 100}});
  }

  protected add() {
    const kind = this.addKind();
    if (!kind || !this.canInsert()) return;
    const page = this.page();
    const compact = kind === 'circle' || kind === 'triangle' || kind === 'polygon';
    const width = Math.min(page.width, compact ? 96 : 144);
    const height = kind === 'circle' ? width : Math.min(page.height, compact ? 96 : 72);
    const offset = (page.objects.length % 8) * Math.min(page.grid, 12);
    const x = (page.width - width) / 2 + offset;
    const y = (page.height - height) / 2 + offset;
    const name = this.kindName(kind);
    const text = kind === 'text' || kind === 'node' || kind === 'note' ? name : '';
    this.intent.emit({type: 'add', object: makeDrawingObject(kind, this.state().layerId, {x, y, width, height}, {name, text})});
  }

  protected choose(value: string) { this.command.set(value as Command | ''); }
  protected commandLabel(cmd: Command) {
    return this.t(cmd === 'connect' && this.selection.objects().length === 1 ? 'loop' : cmd);
  }

  protected can(cmd: Command | '') {
    if (this.blocked() || !cmd) return false;
    const objects = this.selection.objects();
    const count = this.selection.ids().length;
    if (cmd === 'clear') return count > 0;
    if (cmd === 'selectAll') return this.page().objects.length > 0;
    if (cmd === 'copy') return !!objects.length && !this.selection.locked();
    if (!this.editable()) return false;
    if (cmd === 'paste') return this.canInsert() && !!this.state().clipboard;
    if (!count || this.selection.locked()) return false;
    if (cmd === 'delete' || editGroups[2].items.some(mode => mode === cmd)) return true;
    if (objects.length !== count) return false;
    if (cmd === 'connect') return this.canInsert() && count <= 2;
    if (cmd === 'group') return this.selection.units() >= 2 && objects.every(o => o.layerId === objects[0].layerId);
    if (cmd === 'ungroup') return objects.some(o => o.groupId);
    if (cmd === 'distributeX' || cmd === 'distributeY') return this.selection.units() >= 3;
    if (editGroups[1].items.some(mode => mode === cmd)) return this.selection.units() >= 2;
    return true;
  }

  protected run() {
    const cmd = this.command();
    if (!cmd || !this.can(cmd)) return;
    let intent: DrawingIntent;
    const page = this.page();
    switch (cmd) {
      case 'selectAll': {
        const layers = new Set(page.layers.filter(layer => layer.visible && !layer.locked).map(layer => layer.id));
        intent = {type: 'select', ids: page.objects.filter(o => layers.has(o.layerId)).map(o => o.id)};
        break;
      }
      case 'clear': intent = {type: 'select', ids: []}; break;
      case 'connect': {
        const [from, to = from] = this.selection.objects();
        intent = {type: 'connect', connection: makeDrawingConnection(from.id, to.id, this.state().layerId)};
        break;
      }
      case 'front': case 'back': case 'forward': case 'backward': intent = {type: 'order', mode: cmd}; break;
      case 'left': case 'right': case 'top': case 'bottom': case 'centerX': case 'centerY':
      case 'distributeX': case 'distributeY': intent = {type: 'align', mode: cmd}; break;
      default: intent = {type: cmd};
    }
    this.intent.emit(intent);
    this.command.set('');
  }
}

const pageSize = 20;

@Component({
  selector: 'ui-drawing-object-list', standalone: true, imports: [ActionControl],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [panelStyles, `
    ol { display: grid; margin: 0; padding: 0; gap: calc(var(--ui-space-control-gap) / 2); list-style: none; }
    li { min-inline-size: 0; }
    li .ui-action { inline-size: 100%; justify-content: start; text-align: start; }
    strong, small { display: block; }
    small { font-size: var(--ui-text-small); font-weight: var(--ui-weight-body); }
    .pager { justify-content: space-between; }
  `],
  template: `
    <h2>{{ t('objects') }}</h2>
    <label>
      {{ t('search') }}
      <input #search class="ui-field-control" data-field="search" type="search" [disabled]="blocked()"
        [value]="query()" (input)="filter(search.value)" />
    </label>
    <div class="row">
      <button uiAction data-action="multi" [attr.aria-pressed]="multiple()" [disabled]="blocked()"
        (click)="multiple.set(!multiple())">{{ t('addSelection') }}</button>
      <button uiAction data-action="clear" [disabled]="blocked() || !selected().size"
        (click)="intent.emit({type: 'select', ids: []})">{{ t('clear') }}</button>
    </div>
    <p class="muted" role="status">{{ t('selected') }} {{ selected().size }} ·
      @if (rows().length) {
        <bdi>{{ start() + 1 }}–{{ start() + rows().length }} / {{ matches().length }}</bdi>
      } @else { {{ t('noResults') }} }
    </p>
    @if (matches().length > limit) {
      <div class="row pager">
        <button uiAction data-action="previous" [disabled]="blocked() || !start()"
          (click)="offset.set(start() - limit)">{{ t('previous') }}</button>
        <button uiAction data-action="next" [disabled]="blocked() || start() + limit >= matches().length"
          (click)="offset.set(start() + limit)">{{ t('next') }}</button>
      </div>
    }
    <ol [attr.start]="start() + 1">
      @for (row of rows(); track row.id) {
        <li>
          <button uiAction [attr.data-object-id]="row.id" [attr.aria-pressed]="selected().has(row.id)"
            [disabled]="blocked() || !row.selectable" (click)="select(row.id, $event)"
            (keydown.shift.enter)="$event.preventDefault(); select(row.id, null)">
            <strong><bdi>{{ row.name }}</bdi></strong>
            <small><bdi>{{ row.layer }}</bdi> · {{ row.type }}
              @if (row.grouped) { · {{ t('grouped') }} }
              @if (row.locked) { · {{ t('locked') }} }
              @if (!row.visible) { · {{ t('hidden') }} }
              @if (row.connections) { · {{ t('attached') }} {{ row.connections }} }
            </small>
            <small><bdi dir="ltr">{{ row.detail }}</bdi></small>
          </button>
        </li>
      }
    </ol>
  `,
})
export class DrawingObjectList {
  readonly state = input.required<DrawingState>();
  readonly intent = output<DrawingIntent>();
  readonly readonly = input(false);
  readonly disabled = input(false);
  readonly busy = input(false);

  protected readonly t = injectDrawingText();
  protected readonly blocked = computed(() => this.disabled() || this.busy());
  protected readonly multiple = signal(false);
  protected readonly query = signal('');
  protected readonly limit = pageSize;
  private readonly page = computed(() => currentPage(this.state()));
  private readonly pageId = computed(() => this.page().id);
  private readonly primary = computed(() => this.state().selection.primary);
  private readonly ids = computed(() => this.state().selection.ids);
  protected readonly selected = computed(() => new Set(this.ids()));
  private readonly connections = computed(() => {
    const counts = new Map<string, number>();
    for (const edge of this.page().connections) {
      counts.set(edge.from, (counts.get(edge.from) ?? 0) + 1);
      if (edge.from !== edge.to) counts.set(edge.to, (counts.get(edge.to) ?? 0) + 1);
    }
    return counts;
  });
  protected readonly matches = computed(() => {
    const pattern = this.query().trim().toLowerCase();
    const items = [...this.page().objects, ...this.page().connections];
    return pattern ? items.filter(item => searchable(item).includes(pattern)) : items;
  });
  protected readonly offset = linkedSignal(() => {
    this.pageId();
    const id = this.primary();
    if (!id) return 0;
    const position = this.matches().findIndex(item => item.id === id);
    return Math.max(0, Math.floor(position / pageSize) * pageSize);
  });
  protected readonly start = computed(() => Math.min(this.offset(),
    Math.max(0, Math.ceil(this.matches().length / pageSize) - 1) * pageSize));

  protected readonly rows = computed(() => {
    const page = this.page();
    const index = drawingIndex(page);
    const name = (id: string) => index.objects.get(id)!.name;
    return this.matches().slice(this.start(), this.start() + pageSize).map(item => {
      const layer = index.layers.get(item.layerId)!;
      const object = 'kind' in item;
      return {
        id: item.id,
        name: object ? item.name : item.label || this.t('connection'),
        type: object ? this.t(`kind${item.kind}`) : this.t('connection'),
        layer: layer.name, visible: drawingVisible(page, item.id), selectable: index.selectable(item.id),
        locked: layer.locked || (object && item.locked), grouped: object && !!item.groupId,
        connections: this.connections().get(item.id),
        detail: object
          ? `X ${decimal(item.x)} · Y ${decimal(item.y)} · ${decimal(item.width)}×${decimal(item.height)}px`
          : `${this.t('from')} ${name(item.from)} → ${this.t('to')} ${name(item.to)}`,
      };
    });
  });

  protected filter(value: string) {
    this.query.set(value);
    this.offset.set(0);
  }

  protected select(id: string, event: MouseEvent | null) {
    if (this.blocked()) return;
    const toggle = this.multiple() || !event || event.shiftKey || event.ctrlKey || event.metaKey;
    this.intent.emit({type: 'select', ids: [id], toggle});
  }
}

@Component({
  selector: 'ui-drawing-layers', standalone: true, imports: [ActionControl, DrawingChoice, DrawingValue],
  providers: [{provide: DrawingDrafts, useFactory: () => DrawingPanel.fields(inject(DrawingLayers))}],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [panelStyles, `
    details { min-inline-size: 0; }
    summary { cursor: pointer; min-block-size: var(--ui-size-control); }
    summary::marker { color: var(--ui-color-link); }
    summary:focus-visible {
      outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset);
    }
    summary .muted { display: block; }
    details > .stack { margin-block-start: var(--ui-space-control-gap); }
  `],
  template: `
    @if (drafts.recovered(); as saved) {
      <label>{{saved.label}}<textarea readonly class="ui-field-control" data-recovered-draft [value]="saved.text"></textarea></label>
    }
    <details>
      <summary>
        <strong>{{ t('layers') }}</strong>
        <span class="muted">
          <bdi>{{ layer().name }}</bdi>
          @if (layer().locked) { · {{ t('locked') }} }
          @if (!layer().visible) { · {{ t('hidden') }} }
        </span>
      </summary>
      <div class="stack">
        <ui-drawing-choice field="page" [label]="t('page')" [value]="state().pageId" [options]="pages()"
          [disabled]="blocked()" (picked)="intent.emit({type: 'selectPage', id: $event})" />
        <div class="row">
          <button uiAction data-action="add-page" [disabled]="!editable()" (click)="add('page')">{{ t('addPage') }}</button>
        </div>
        <div class="section stack">
          <ui-drawing-choice field="layer" [label]="t('layer')" [value]="layer().id" [options]="layers()"
            [disabled]="blocked()" (picked)="intent.emit({type: 'selectLayer', id: $event})" />
          <ui-drawing-value field="layerName" [label]="t('layerName')" [scope]="page().id + ' ' + layer().id"
            [value]="layer().name" kind="name" [disabled]="!editable()" (edited)="change({name: $event})" />
          <div class="row">
            <button uiAction data-action="lock-layer" [disabled]="!editable()"
              (click)="change({locked: !layer().locked})">{{ t(layer().locked ? 'unlock' : 'lock') }}</button>
            <button uiAction data-action="visibility" [disabled]="!editable()"
              (click)="change({visible: !layer().visible})">{{ t(layer().visible ? 'hideLayer' : 'showLayer') }}</button>
          </div>
          <div class="row">
            <button uiAction data-action="raise" [disabled]="!editable() || layerIndex() === page().layers.length - 1"
              (click)="intent.emit({type: 'orderLayer', id: layer().id, delta: 1})">{{ t('raise') }}</button>
            <button uiAction data-action="lower" [disabled]="!editable() || !layerIndex()"
              (click)="intent.emit({type: 'orderLayer', id: layer().id, delta: -1})">{{ t('lower') }}</button>
          </div>
          <div class="row">
            <button uiAction data-action="add-layer" [disabled]="!editable()" (click)="add('layer')">{{ t('addLayer') }}</button>
          </div>
        </div>
      </div>
    </details>
  `,
})
export class DrawingLayers extends DrawingPanel {
  readonly state = input.required<DrawingState>();
  readonly intent = output<DrawingIntent>();
  readonly readonly = input(false);
  readonly disabled = input(false);
  readonly busy = input(false);

  protected readonly t = injectDrawingText();
  protected readonly blocked = computed(() => this.disabled() || this.busy());
  protected readonly editable = computed(() => !this.blocked() && !this.readonly());
  protected readonly page = computed(() => currentPage(this.state()));
  protected readonly pages = computed(() =>
    this.state().document.pages.map(p => ({value: p.id, label: p.name})));
  protected readonly layers = computed(() => this.page().layers.map(layer => ({
    value: layer.id, label: [layer.name, layer.locked && this.t('locked'), !layer.visible && this.t('hidden')].filter(Boolean).join(' · '),
  })).reverse());
  protected readonly layerIndex = computed(() => this.page().layers.findIndex(l => l.id === this.state().layerId));
  protected readonly layer = computed(() => this.page().layers[this.layerIndex()]);

  protected change(changes: Partial<Omit<DrawingLayer, 'id'>>) {
    this.intent.emit({type: 'layer', id: this.layer().id, changes});
  }

  protected add(kind: 'page' | 'layer') {
    const count = kind === 'page' ? this.pages().length : this.layers().length;
    this.intent.emit({type: kind === 'page' ? 'addPage' : 'addLayer', name: this.t(kind) + ' ' + (count + 1)});
  }
}
