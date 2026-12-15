import { afterNextRender, inject, Injector, ChangeDetectionStrategy, Component, computed, input, linkedSignal, output, signal } from '@angular/core';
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
            (input)="edit(area.value)" (compositionstart)="startComposition()" (compositionend)="finishComposition(area.value)"
            (blur)="leave()" (keydown)="key($event)"></textarea>
        } @else {
          <input #entry class="ui-field-control" type="text" [value]="shown()" [disabled]="disabled()"
            [attr.data-field]="field()" [attr.data-drawing-zoom]="field() === 'zoom' ? '' : null"
            [attr.inputmode]="kind() === 'number' ? 'decimal' : null" [attr.aria-invalid]="error() ? 'true' : null"
            (input)="edit(entry.value)" (compositionstart)="startComposition()" (compositionend)="finishComposition(entry.value)"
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
  readonly revision = input(0);
  private readonly injector=inject(Injector);
  private readonly draft = linkedSignal<string | null>(() => { this.scope(); return null; });
  private readonly invalid = signal(false);
  private composing = false;
  private deferredBlur = false;
  protected readonly shown = computed(() => {
    const value = this.value();
    return this.draft() ?? (typeof value === 'number' ? decimal(value) : value);
  });
  protected readonly swatchColor = computed(() => {
    const color = parseColor(this.shown()) ?? parseColor(String(this.value()))!;
    return formatColor({...color, alpha: 1}, 'hex');
  });
  protected readonly error = computed(() => this.invalid() && this.draft() !== null ? this.validate(this.shown()) : '');

  protected edit(value: string) {
    this.draft.set(value);
    this.invalid.set(false);
  }

  protected startComposition() {
    this.composing = true;
    this.deferredBlur = false;
  }

  protected finishComposition(value: string) {
    this.composing = false;
    this.edit(value);
    if (this.deferredBlur) this.leave();
  }

  protected leave() {
    this.deferredBlur = this.composing;
    if (!this.composing) this.commit();
  }

  protected key(event: KeyboardEvent) {
    if (this.composing || event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.draft.set(null);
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
    if (draft === null || this.disabled()) return;
    if (this.validate(draft)) {
      this.invalid.set(true);
      return;
    }
    const before=this.value(),revision=this.revision();
    const next=this.kind() === 'number' ? Number(draft)
      : this.kind() === 'color' ? formatColor(parseColor(draft)!, 'hex') : draft;
    if (next === (typeof before==='number'?Number(decimal(before)):before)) {
      this.draft.set(null);
      return;
    }
    // Leave a rejected value editable. Delta controls reset after an accepted document revision.
    afterNextRender(()=>{
      if(this.draft()===draft && (this.value()!==before || this.revision()!==revision))this.draft.set(null);
    },{injector:this.injector});
    if(typeof next==='number')this.measured.emit(next);
    else this.edited.emit(next);
  }
}
