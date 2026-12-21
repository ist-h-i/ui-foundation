import { afterNextRender, inject, Injector, ChangeDetectionStrategy, Component, computed, effect, input, output, signal, untracked, type Signal } from '@angular/core';
import type { DrawingPageDelta, DrawingState } from './drawing-types';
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
      <select #select class="ui-field-control" [attr.data-field]="field()" [disabled]="disabled()"
              (change)="pick(select)">
        @for (option of options(); track option.value) {
          <option [value]="option.value" [disabled]="option.disabled" [selected]="option.value === value()">
            {{ option.label }}
          </option>
        }
      </select>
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

interface Draft {
  text: string;
  phase: 'editing' | 'invalid' | 'pending' | 'rejected';
}

class DraftSet {
  private readonly entries = signal(new Map<string, Draft>());
  readonly deferred: Array<(state: DrawingState) => void> = [];

  get(key: string) {
    return this.entries().get(key);
  }

  set(key: string, draft?: Draft) {
    const next = new Map(this.entries());
    if (draft) next.set(key, draft);
    else next.delete(key);
    this.entries.set(next);
  }
}

// The owner may switch between open documents. Keep their drafts separate
// even when IDs, revision numbers or the latest selection happen to match.
export class DrawingDrafts {
  readonly injector = inject(Injector);
  private readonly documents = new WeakMap<object,DraftSet>();
  readonly session = computed(() => {
    const key=this.state().session;
    let drafts=this.documents.get(key);
    if(!drafts)this.documents.set(key,drafts=new DraftSet());
    return drafts;
  });

  constructor(readonly state: Signal<DrawingState>) {
    // A blur and a document switch can occur in the same render. Resolve that
    // edit only when the owning document is next available, including acceptance
    // of a relative transform which must never be applied a second time.
    effect(() => {
      const session = this.session();
      untracked(() => {
        for (const resolve of session.deferred.splice(0)) resolve(state());
      });
    });
  }
}

type EditOrigin = Pick<DrawingState, 'revision' | 'selection' | 'pageId' | 'layerId' | 'viewport'>;

function changedTarget(before: EditOrigin, after: DrawingState, field: string): boolean {
  // The point selector is local and accepted synchronously. Zoom is a view edit.
  // Neither operation changes the document revision.
  if (field === 'pointIndex') return true;
  if (field === 'zoom') return before.pageId !== after.pageId || before.viewport.zoom !== after.viewport.zoom;
  if (before.revision === after.revision) return false;
  const id = before.selection.primary;
  const item = (delta: DrawingPageDelta) => {
    if (field === 'layerName') return delta.layers?.find(slot => slot.value.id === before.layerId)?.value;
    if (!id) return delta.settings;
    return delta.objects?.find(slot => slot.value.id === id)?.value
      ?? delta.connections?.find(slot => slot.value.id === id)?.value;
  };
  const property = field === 'layerName' || field === 'pageName' ? 'name'
    : field === 'pointX' || field === 'pointY' ? 'points'
    : field === 'deltaX' ? 'x' : field === 'deltaY' ? 'y'
    : field === 'angle' ? 'rotation' : field === 'scale' ? 'width' : field;
  return after.history.past.some(patch => {
    if (patch.afterId <= before.revision || patch.pageId !== before.pageId) return false;
    const from = item(patch.before), to = item(patch.after);
    if (!from || !to) return false;
    return Reflect.get(from, property) !== Reflect.get(to, property);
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
            (input)="edit(area.value)" (compositionstart)="startComposition()" (compositionend)="finishComposition(area)"
            (blur)="leave()" (keydown)="key($event)"></textarea>
        } @else {
          <input #entry class="ui-field-control" type="text" [value]="shown()" [disabled]="disabled()"
            [attr.data-field]="field()" [attr.data-drawing-zoom]="field() === 'zoom' ? '' : null"
            [attr.inputmode]="kind() === 'number' ? 'decimal' : null" [attr.aria-invalid]="error() ? 'true' : null"
            (input)="edit(entry.value)" (compositionstart)="startComposition()" (compositionend)="finishComposition(entry)"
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
    session: this.drafts.session(),
    key: this.scope() + ' ' + this.field(),
  }));
  private readonly draft = computed(() => {
    const {session, key} = this.target();
    return session.get(key);
  });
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

  protected edit(value: string) {
    const target = this.target();
    if (this.composing && this.composing !== target) return;
    target.session.set(target.key, {text: value, phase: 'editing'});
  }

  protected startComposition() {
    this.composing = this.target();
    this.deferredBlur = false;
  }

  protected finishComposition(entry: HTMLInputElement | HTMLTextAreaElement) {
    const composing = this.composing;
    this.composing = null;
    if (!composing) return;
    if (composing !== this.target()) {
      entry.value = this.shown();
      return;
    }
    this.edit(entry.value);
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
      const {session, key} = this.target();
      session.set(key);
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
    if (!draft || draft.phase === 'pending' || this.disabled()) return;
    const {session, key} = this.target();
    const {text} = draft;
    if (this.validate(text)) {
      session.set(key, {text, phase: 'invalid'});
      return;
    }
    const before = this.value();
    const next = this.kind() === 'number' ? Number(text)
      : this.kind() === 'color' ? formatColor(parseColor(text)!, 'hex') : text;
    if (next === (typeof before === 'number' ? Number(decimal(before)) : before)) {
      session.set(key);
      return;
    }
    // Claim this exact edit before emitting. Enter and blur can run in the same render turn.
    const pending: Draft = {text, phase: 'pending'};
    session.set(key, pending);
    const {revision, selection, pageId, layerId, viewport} = this.drafts.state();
    const origin = {revision, selection, pageId, layerId, viewport};
    const field = this.field();
    // A blur can destroy this field or replace its input with a different
    // object's value. Check the original target, never the newly displayed value.
    const resolve = (current: DrawingState) => {
      if (session.get(key) !== pending) return;
      session.set(key, changedTarget(origin, current, field) ? undefined : {text, phase: 'rejected'});
    };
    afterNextRender(() => {
      if (this.drafts.session() === session) resolve(this.drafts.state());
      else session.deferred.push(resolve);
    }, {injector: this.drafts.injector});
    if (typeof next === 'number') this.measured.emit(next);
    else this.edited.emit(next);
  }
}
