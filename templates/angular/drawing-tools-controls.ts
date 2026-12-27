import { afterNextRender, effect, untracked, inject, Injector, ElementRef, ChangeDetectionStrategy, Component, computed, input, output, type OutputEmitterRef, type Signal } from '@angular/core';
import { caretOf, CompositionGuard, DraftStore, type DraftOwner, type PendingDraft } from './editing-drafts';
import { drawingIndex, drawingLocked, selectDrawing } from './drawing-selection';
import type { DrawingIntent, DrawingObject, DrawingPageDelta, DrawingState } from './drawing-types';
import { formatColor, parseColor } from './choice-model';
import { injectUiMessageText } from './locale';
import type { UiStaticMessageId } from './stable-messages';

type DrawingKey<T> = T extends `uiFoundation.drawing.${infer K}` ? K : never;
export type DrawingLabel = DrawingKey<UiStaticMessageId>;

export function injectDrawingText() {
  const text = injectUiMessageText();
  return (key: DrawingLabel) => text(`uiFoundation.drawing.${key}`);
}

export function decimal(value: number): string {
  return String(Number(value.toFixed(5)));
}

export const panelStyles = `
  :host, .stack { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: var(--ui-space-control-gap); }
  :host { min-inline-size: 0; max-inline-size: 100%; color: var(--ui-color-text); overflow-wrap: anywhere; }
  .pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(calc(var(--ui-size-control) * 2), 100%), 1fr)); gap: var(--ui-space-control-gap); }
  .pair:has(> ui-drawing-choice) { display: flex; flex-wrap: wrap; }
  .pair > ui-drawing-choice { flex: 1 1 max-content; }
  .row { display: flex; flex-wrap: wrap; gap: calc(var(--ui-space-control-gap) / 2); align-items: center; }
  .row > * { max-inline-size: 100%; }
  .row > .grow { flex: 1 1 calc(var(--ui-size-control) * 2); min-inline-size: 0; }
  .ui-action, .ui-field-control {
    min-block-size: var(--ui-size-control);
    font-size: var(--ui-text-small);
    padding: calc(var(--ui-space-control-y) / 2) var(--ui-space-control-gap);
  }
  .ui-action[aria-pressed="true"]:enabled { border-color: var(--ui-color-action); background: var(--ui-color-action); color: var(--ui-color-on-action); }
  p, h2, h3 { margin: 0; }
  h2 { font-size: var(--ui-text-body); font-weight: var(--ui-weight-heading); }
  h3 { font-size: var(--ui-text-small); font-weight: var(--ui-weight-heading); }
  .section { border-block-start: var(--ui-border-control) solid var(--ui-color-border); padding-block-start: var(--ui-space-control-gap); }
  label, .muted { font-size: var(--ui-text-small); color: var(--ui-color-muted); }
  label { display: grid; gap: calc(var(--ui-space-control-gap) / 4); grid-template-columns: minmax(0, 1fr); }
  input, select, textarea { min-inline-size: 0; }
  textarea { resize: vertical; }
`;

export interface DrawingOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

@Component({
  selector: 'ui-drawing-choice', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  styles: panelStyles,
  template: `
    <label>
      {{ label() }}
      <span class="ui-select-control"><select #select class="ui-field-control" [attr.data-field]="field()" [disabled]="disabled()"
              (change)="pick(select)">
        @for (option of options(); track option.value) {
          <option [value]="option.value" [disabled]="option.disabled" [selected]="option.value === value()">
            {{ option.label }}
          </option>
        }
      </select></span>
    </label>
  `,
})
export class DrawingChoice {
  readonly label = input.required<string>();
  readonly field = input.required<string>();
  readonly options = input.required<readonly DrawingOption[]>();
  readonly value = input.required<string>();
  readonly disabled = input(false);
  readonly picked = output<string>();

  protected pick(control:HTMLSelectElement) {
    const choice=control.value;
    // The native select changed before the event. Only the owner can accept that choice.
    control.value=this.value();
    this.picked.emit(choice);
  }
}

interface DrawingTarget {
  readonly page: string;
  readonly ids?: readonly string[];
  readonly layer?: string;
  readonly unit?: 'px'|'mm';
  readonly point?: number;
  readonly pointList?: number;
  readonly label: string;
}

// Indices and counts can be reused on another undo branch. History keeps
// the immutable list (or the shape for its implicit vertices) by reference.
// Only the small token is retained by a detached draft.
const pointLists = new WeakMap<object, number>();
let nextPointList = 0;
export function pointListId(shape: DrawingObject) {
  const list = shape.points ?? shape;
  let id = pointLists.get(list);
  if (id === undefined) pointLists.set(list, id = ++nextPointList);
  return id;
}

function available(state:DrawingState, target:DrawingTarget) {
  const page = state.document.pages.find(page => page.id === target.page);
  if (!page) return false;
  if (target.layer) return drawingIndex(page).layers.has(target.layer);
  if (!target.ids) return true;
  if (target.ids.some(id => drawingLocked(page,id))) return false;
  if (target.point !== undefined) {
    const shape = drawingIndex(page).objects.get(target.ids[0]);
    if (!shape || pointListId(shape) !== target.pointList) return false;
  }
  // A selection grouped after the draft was typed must not receive the old delta.
  return selectDrawing(page,target.ids).ids.length === target.ids.length;
}

export class DrawingDrafts extends DraftStore<DrawingTarget> {
  constructor(readonly state: () => DrawingState) {
    super(() => state().session, target => {
      const location = target.layer ?? target.ids?.join(', ');
      const point = target.point === undefined ? '' : ' #' + (target.point + 1);
      return [target.page,location,target.label + point].filter(Boolean).join(' · ');
    }, target => available(state(),target));
  }

  capture(field:string,scope:string,label:string): DrawingTarget {
    const {pageId:page,layerId,selection} = this.state();
    if (field === 'zoom') return {page,label};
    if (field === 'layerName') return {page,layer:layerId,label};
    const point = field === 'pointX' || field === 'pointY' ? Number(scope.split(':').at(-1)) : undefined;
    const unit = scope === [page,...selection.ids.slice().sort(),'mm'].join(' ') ? 'mm'
      : scope === [page,...selection.ids.slice().sort(),'px'].join(' ') ? 'px' : undefined;
    const pointList = point === undefined ? undefined : Number(scope.split(':').at(-2));
    return {page,ids:selection.ids,unit,point,pointList,label};
  }
}

/** The value control may have been destroyed by a selection change. Resolve
 * by model identity and ask the application to restore the target first. */
export abstract class DrawingPanel implements DraftOwner {
  abstract readonly state: Signal<DrawingState>;
  abstract readonly intent: OutputEmitterRef<DrawingIntent>;
  abstract readonly disabled: Signal<boolean>;
  abstract readonly busy: Signal<boolean>;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  protected readonly drafts = new DrawingDrafts(() => this.state());
  static fields(panel: DrawingPanel) { return panel.drafts; }
  readonly pendingDrafts = this.drafts.pendingDrafts;
  readonly draftRevision = this.drafts.draftRevision;
  discardDraft(expected: PendingDraft) {
    return !this.disabled() && !this.busy() && this.drafts.discardDraft(expected);
  }
  protected restoreMeasure(_unit?:'px'|'mm',_point?:number) {}
  protected matchesPoint(_point:number) { return false; }
  private selectedTarget(target:DrawingTarget) {
    const state = this.state();
    return state.pageId === target.page && (!target.layer || state.layerId === target.layer) &&
      (!target.ids || target.ids.length === state.selection.ids.length &&
        target.ids.every(id => state.selection.ids.includes(id)));
  }
  revealDraft(expected: PendingDraft) {
    if (this.disabled() || this.busy()) return false;
    const reveal = () => this.drafts.reveal(expected,this.host,
      target => this.restoreMeasure(target.unit,target.point),
      (target,field) => this.selectedTarget(target) && (target.point === undefined || this.matchesPoint(target.point))
        ? this.host.querySelector<HTMLElement>('[data-field="' + field + '"]') : null);
    if (expected.availability === 'detached') return reveal();
    const entry = this.drafts.resolve(expected);
    if (!entry || entry.phase === 'submitting') return false;
    const target = entry.context;
    if (this.state().pageId !== target.page) this.intent.emit({type:'selectPage',id:target.page});
    if (target.layer) this.intent.emit({type:'selectLayer',id:target.layer});
    if (target.ids) this.intent.emit({type:'select',ids:target.ids});
    if (target.point === undefined || this.selectedTarget(target)) return reveal();
    // A new selection resets the inspector's linked vertex index. Wait for
    // the parent to apply it, then restore the index before focusing the field.
    afterNextRender(() => {
      if (!this.disabled() && !this.busy() && this.selectedTarget(target)) reveal();
    }, {injector:this.injector});
    return true;
  }
}

type EditOrigin = Pick<DrawingState, 'revision' | 'contentId' | 'selection' | 'pageId' | 'layerId'>;

function applied(before: EditOrigin, after: DrawingState, field: string, value: string|number, context: DrawingTarget): boolean {
  if (field === 'pointIndex') return true; // accepted locally, never sent to the parent
  if (field === 'zoom') return before.pageId !== after.pageId || after.viewport.zoom === Number(value)/100;
  const number = Number(value);
  const amount = context.unit === 'mm' ? number * (96/25.4) : number;
  const rotation = (v:number) => ((v % 360) + 360) % 360;
  const property = field === 'layerName' || field === 'pageName' ? 'name'
    : field === 'deltaX' ? 'x' : field === 'deltaY' ? 'y'
    : field === 'angle' ? 'rotation' : field === 'scale' ? 'width' : field;
  function item(delta: DrawingPageDelta, id:string|null) {
    if (field === 'layerName') return delta.layers?.find(slot => slot.value.id === before.layerId)?.value;
    if (!id) return delta.settings;
    return delta.objects?.find(slot => slot.value.id === id)?.value
      ?? delta.connections?.find(slot => slot.value.id === id)?.value;
  }
  const patch = after.history.past.find(p => p.afterId > before.revision && p.beforeId === before.contentId &&
    p.pageId === before.pageId);
  if (!patch) return false;
  const ids = ['deltaX','deltaY','angle','scale'].includes(field) ? before.selection.ids : [before.selection.primary];
  return ids.every(id => {
    const from = item(patch.before,id), to = item(patch.after,id);
    if (!from || !to) return false;
    if (context.point !== undefined) {
      const axis = field === 'pointX' ? 'x' : 'y';
      return 'points' in to && to.points?.[context.point]?.[axis] === number/100;
    }
    const prior = Reflect.get(from,property);
    const requested = field === 'deltaX' || field === 'deltaY' ? prior + amount
      : field === 'angle' ? rotation(prior + number)
      : field === 'scale' ? prior * (number/100)
      : field === 'rotation' ? rotation(number)
      : field === 'opacity' ? number/100
      : typeof value === 'number' ? amount : value;
    return Reflect.get(to,property) === requested;
  });
}

/** A draft belongs to a specific item and unit. Unrelated view or locale changes
 * must not rewrite the native editor, move its caret, or commit an IME candidate. */
@Component({
  selector: 'ui-drawing-value', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [panelStyles, `
    .color { grid-template-columns: var(--ui-size-control) minmax(0, 1fr); align-items: end; gap: calc(var(--ui-space-control-gap) / 2); }
    input.ui-field-control[type="color"] { padding: 0; cursor: pointer; block-size: var(--ui-size-control); }
    .error { color: var(--ui-color-danger); font-size: var(--ui-text-small); }
    label.compact { display: flex; align-items: center; gap: calc(var(--ui-space-control-gap) / 2); }
  `],
  template: `
    <div class="stack" [class.color]="kind() === 'color'">
      @if (kind() === 'color') {
        <input #swatch class="ui-field-control" type="color" [value]="swatchColor()" [disabled]="disabled()"
          [attr.aria-label]="label() + ' · ' + t('pickColor')" (change)="chooseColor(swatch.value)" />
      }
      <label [class.compact]="field() === 'zoom'">
        @if (field() === 'zoom') { <span class="ui-sr-only">{{ label() }}</span> } @else { {{ label() }} }
        @if (kind() === 'text') {
          <textarea #area class="ui-field-control" rows="3" [value]="shown()" [disabled]="disabled()"
            [attr.data-field]="field()" [attr.aria-invalid]="error() ? 'true' : null"
            (input)="edit(area.value,area,$event)" (compositionstart)="startComposition(area)" (compositionend)="finishComposition(area,$event)"
            (blur)="leave()" (keydown)="key($event)"></textarea>
        } @else {
          <input #entry class="ui-field-control" type="text" [value]="shown()" [disabled]="disabled()"
            [attr.data-field]="field()" [attr.data-drawing-zoom]="field() === 'zoom' ? '' : null"
            [attr.inputmode]="kind() === 'number' ? 'decimal' : null" [attr.aria-invalid]="error() ? 'true' : null"
            (input)="edit(entry.value,entry,$event)" (compositionstart)="startComposition(entry)" (compositionend)="finishComposition(entry,$event)"
            (blur)="leave()" (keydown)="key($event)" />
        }
        @if (field() === 'zoom') { <span aria-hidden="true">%</span> }
      </label>
    </div>
    @if (error()) { <span class="error" role="alert">{{ error() }}</span> }
  `,
})
export class DrawingValue {
  readonly field = input.required<string>();
  readonly label = input.required<string>();
  readonly value = input.required<number | string>();
  readonly scope = input('');
  readonly kind = input<'number' | 'name' | 'text' | 'color'>('number');
  readonly disabled = input(false);
  readonly min = input(-1e6);
  readonly max = input(1e6);
  readonly integer = input(false);
  readonly edited = output<string>();
  readonly measured = output<number>();

  protected readonly t = injectDrawingText();
  private readonly drafts = inject(DrawingDrafts);
  private readonly target = computed(() => ({
    session: this.drafts.state().session,field:this.field(),
    group: JSON.stringify([this.scope(),this.field()]),
  }), {equal:(a,b) => a.session === b.session && a.group === b.group});
  private readonly draft = computed(() => this.drafts.get(this.target().group,this.field()));
  private readonly guard = new CompositionGuard();
  private composing: ReturnType<typeof this.target> | null = null;
  private deferredBlur = false;
  protected readonly shown = computed(() => {
    const value = this.value();
    return this.draft()?.text ?? (typeof value === 'number' ? decimal(value) : value);
  });
  protected readonly swatchColor = computed(() => {
    const color = parseColor(this.shown()) ?? parseColor(String(this.value()))!;
    return formatColor({...color, alpha: 1}, 'hex');
  });
  protected readonly error = computed(() => this.draft()?.phase === 'invalid' ? this.validate(this.shown()) : '');

  protected edit(value: string, input?:HTMLInputElement | HTMLTextAreaElement, event?:Event) {
    const target = this.target(), field = this.field();
    if (input && event && this.guard.discard(event, target === this.composing)) {
      input.value = this.shown();
      return;
    }
    if (this.disabled() || this.composing && this.composing !== target) return;
    this.drafts.write({group:target.group,field,context:this.drafts.capture(field,this.scope(),this.label()),
      text:value,phase:this.composing ? 'composing' : 'editing',caret:input && caretOf(input)});
  }

  private interruptComposition() {
    const target = this.composing;
    if (target) this.drafts.interruptComposition(target.session,target.group,target.field);
    this.composing = null;
    this.deferredBlur = false;
  }
  constructor() {
    effect(() => {
      const target = this.target();
      const disabled = this.disabled();
      if (this.composing && (disabled || this.composing !== target)) untracked(() => this.interruptComposition());
    });
  }
  ngOnDestroy() { this.interruptComposition(); }
  protected startComposition(entry: HTMLInputElement | HTMLTextAreaElement) {
    this.interruptComposition();
    if (this.disabled()) return;
    this.composing = this.target();
    this.deferredBlur = false;
    this.edit(entry.value,entry);
  }

  protected finishComposition(entry: HTMLInputElement | HTMLTextAreaElement, event: Event) {
    const composing = this.composing;
    if (this.guard.discard(event, composing === this.target() && !this.disabled())) {
      this.interruptComposition();
      entry.value = this.shown();
      return;
    }
    this.composing = null;
    this.edit(entry.value,entry);
    if (this.deferredBlur) this.leave();
  }

  protected leave() {
    this.deferredBlur = !!this.composing;
    // Returning to a rejected value and moving on must not silently resubmit it.
    if (!this.composing && this.draft()?.phase === 'editing') this.commit();
  }

  protected key(event: KeyboardEvent) {
    if (this.composing || event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.drafts.discard(this.target().group);
    } else if (event.key === 'Enter' && (this.kind() !== 'text' || event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      this.commit();
    }
  }

  protected chooseColor(value: string) {
    this.edit(value);
    this.commit();
  }

  private validate(value: string): string {
    if (this.kind() === 'name' && !value.trim()) return this.t('badName');
    if (this.kind() === 'color' && !parseColor(value)) return this.t('badColor');
    if (this.kind() === 'number') {
      const number = Number(value);
      if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value.trim()) || !Number.isFinite(number)
          || (this.integer() && !Number.isInteger(number))) return this.t('badNumber');
      if (number < this.min() || number > this.max()) {
        return this.t('range') + ' ' + decimal(this.min()) + ' – ' + decimal(this.max());
      }
    }
    return '';
  }

  private commit() {
    const draft = this.draft();
    if (!draft || draft.phase === 'submitting' || draft.phase === 'composing' || this.disabled()) return;
    const {text} = draft;
    if (this.validate(text)) {
      this.drafts.write({...draft,phase:'invalid'});
      return;
    }
    const before = this.value();
    const next = this.kind() === 'number' ? Number(text)
      : this.kind() === 'color' ? formatColor(parseColor(text)!, 'hex') : text;
    const field = this.field();
    if (next === (typeof before === 'number' ? Number(decimal(before)) : before)
      || field === 'angle' && Number(next) % 360 === 0
      || field === 'rotation' && (Number(next)-Number(before)) % 360 === 0) {
      this.drafts.discard(draft.group);
      return;
    }
    // Claim this exact edit before emitting. Enter and blur can run in the same render turn.
    const drafts = this.drafts;
    const {revision, contentId, selection, pageId, layerId} = drafts.state();
    const origin = {revision,contentId,selection,pageId,layerId};
    if (!drafts.submit(draft.group, () => applied(origin,drafts.state(),field,next,draft.context))) return;
    if (typeof next === 'number') this.measured.emit(next);
    else this.edited.emit(next);
  }
}
