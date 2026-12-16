import {afterNextRender, inject, Injector, signal} from '@angular/core';
import {injectUiMessageText} from './locale';
import type {UiStaticMessageId} from './stable-messages';

type EditorMessage<T> = T extends `uiFoundation.playbackEditor.${infer Key}` ? Key : never;
export type EditorLabel = EditorMessage<UiStaticMessageId>;
export function injectEditorText() {
  const text = injectUiMessageText();
  return (key: EditorLabel) => text(`uiFoundation.playbackEditor.${key}`);
}

export interface PlaybackKeySelection {
  readonly trackId: string;
  readonly times: readonly number[];
}

export const editorStyles = `
  :host { display: grid; align-content: start; grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0; gap: var(--ui-space-control-gap); color: var(--ui-color-text); overflow-wrap: anywhere; }
  .row, .bar { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--ui-space-control-gap) / 2); }
  .bar { align-items: end; }
  .row > *, .bar > * { min-inline-size: 0; max-inline-size: 100%; }
  .grow { flex: 1 1 var(--ui-size-grid-item); }
  .short { flex: 1 1 calc(var(--ui-size-control) * 2); }
  .ui-action, .ui-field-control {
    min-block-size: var(--ui-size-control); font-size: var(--ui-text-small);
    padding: calc(var(--ui-space-control-y) / 2) var(--ui-space-control-gap);
  }
  .ui-field-control { inline-size: 100%; min-inline-size: 0; }
  .ui-action[aria-pressed="true"]:enabled { border-color: var(--ui-color-action); background: var(--ui-color-action); color: var(--ui-color-on-action); }
  label { display: grid; gap: calc(var(--ui-space-control-gap) / 4); font-size: var(--ui-text-small); }
  p, h3 { margin: 0; }
  h3, summary { font-size: var(--ui-text-body); font-weight: var(--ui-weight-heading); }
  summary { cursor: pointer; align-content: center; min-block-size: var(--ui-size-control); }
  details[open] > summary { margin-block-end: var(--ui-space-control-gap); }
  .stack { display: grid; gap: var(--ui-space-control-gap); grid-template-columns: minmax(0,1fr); }
  .note, .error { font-size: var(--ui-text-small); }
  .note { color: var(--ui-color-muted); }
  .error { color: var(--ui-color-danger); }
  [aria-invalid="true"] { border-color: var(--ui-color-danger); }
`;

let issuedId = 0;
export function localId(prefix: string, items: readonly {id: string}[]) {
  const occupied = new Set(items.map(item => item.id));
  let next: string;
  do { next = prefix + ++issuedId; } while (occupied.has(next));
  return next;
}

/** Preserve explicit, unapplied edits when navigating between scenes, keys or projects.
 * A command is acknowledged only by observing the submitted value on the next render. */
export class EditorDrafts<T> {
  private readonly injector = inject(Injector);
  private readonly objects = new WeakMap<object, Map<string, T>>();
  private readonly ids = new Map<string, Map<string, T>>();
  private readonly revision = signal(0);
  constructor(private readonly session: () => string | object, private readonly target: () => string) {}

  private entries() {
    const session = this.session();
    if (typeof session === 'string') {
      if (!this.ids.has(session)) this.ids.set(session, new Map());
      return this.ids.get(session)!;
    }
    if (!this.objects.has(session)) this.objects.set(session, new Map());
    return this.objects.get(session)!;
  }
  get() {
    this.revision();
    return this.entries().get(this.target());
  }
  hasMatching(test: (key: string) => boolean) {
    this.revision();
    for (const key of this.entries().keys()) if (test(key)) return true;
    return false;
  }
  set(value: T) {
    this.entries().set(this.target(), value);
    this.revision.update(n => n + 1);
  }
  discard() {
    this.entries().delete(this.target());
    this.revision.update(n => n + 1);
  }
  acknowledge(test: () => boolean) {
    const entries = this.entries(), target = this.target(), draft = entries.get(target);
    afterNextRender(() => {
      if (entries === this.entries() && draft === entries.get(target) && test()) {
        entries.delete(target);
        this.revision.update(n => n + 1);
      }
    }, {injector: this.injector});
  }
}
