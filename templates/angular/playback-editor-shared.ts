import {afterEveryRender, inject} from '@angular/core';
import {caretOf, CompositionGuard, DraftStore} from './editing-drafts';
import {injectComponentMessageText} from './component-message-text';
import {messageTextFor} from './stable-messages';
import {playbackEditorMessages} from './playback-editor-messages';

type EditorMessage<T> = T extends `uiFoundation.playbackEditor.${infer Key}` ? Key : never;
export type EditorLabel = EditorMessage<keyof typeof playbackEditorMessages>;
export function injectEditorText() {
  const text = messageTextFor<keyof typeof playbackEditorMessages>(injectComponentMessageText(playbackEditorMessages));
  return (key: EditorLabel) => text(`uiFoundation.playbackEditor.${key}`);
}

export interface PlaybackKeySelection {
  readonly trackId: string;
  readonly times: readonly number[];
}

export const editorStyles = `
  :host { display: grid; align-content: start; grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0; gap: var(--ui-space-control-gap); color: var(--ui-color-text); overflow-wrap: anywhere; }
  .row, .bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-control-gap); }
  .bar { align-items: end; }
  .row > *, .bar > * { min-inline-size: 0; max-inline-size: 100%; }
  .grow { flex: 1 1 var(--ui-size-grid-item); }
  .short { flex: 1 1 calc(var(--ui-text-small) * 5 + 2 * var(--ui-space-control-x) + 2 * var(--ui-border-control)); }
  .short:has(> .ui-select-control) { flex-basis: max-content; }
  .ui-action, .ui-field-control {
    min-block-size: var(--ui-size-control); font-size: var(--ui-text-small);
  }
  .ui-field-control { inline-size: 100%; min-inline-size: 0; }
  .ui-action { padding-inline: var(--ui-space-control-gap); }
  .ui-action[aria-pressed="true"]:enabled { text-decoration: underline; border-color: var(--ui-color-action); background: var(--ui-color-action); color: var(--ui-color-on-action); }
  label { display: grid; gap: var(--ui-space-control-gap); font-size: var(--ui-text-small); }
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

/** Track the IME's original field even if the user changes selection before
 * compositionend. A late IME event must not write into the new target. */
export class EditorDrafts<C> extends DraftStore<C> {
  private readonly guard = new CompositionGuard();
  private composing?: {session: object|string; group:string; field:string; input:Element};
  constructor(private readonly current: () => object|string,
              label: (context:C, field:string) => string, attached:(context:C) => boolean,
              activeGroup:(field:string) => string) {
    super(current,label,attached);
    // A new selection may rebind the same input, or remove it entirely.
    // Neither transition guarantees delivery of compositionend.
    afterEveryRender(() => {
      const owner = this.composing;
      if (owner && (!owner.input.isConnected || owner.input.matches(':disabled') ||
          current() !== owner.session || activeGroup(owner.field) !== owner.group))
        this.endComposition();
    });
  }

  change(group:string, context:C, field:string, event:Event, prior:string, valid:(value:string) => boolean) {
    const input = event.target as HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement;
    const session = this.current();
    if (event.type === 'compositionstart') {
      if (this.composing) this.endComposition();
      this.composing = {session,group,field,input};
    }
    const composing = this.composing;
    const ending = event.type === 'compositionend';
    const same = composing && composing.group === group && composing.session === session &&
      composing.field === field && composing.input === input;
    if (this.guard.discard(event, !!same)) {
      input.value = this.get(group,field)?.text ?? prior;
      return;
    }
    if (composing && (!same || ending)) this.endComposition();
    const text = input.value;
    const phase = this.composing ? 'composing' : valid(text) ? 'editing' : 'invalid';
    if (text === prior && phase === 'editing' && this.get(group,field)?.phase !== 'submitting') {
      this.discard(group,field);
      return;
    }
    this.write({group,field,context,text,phase,caret:caretOf(input)});
  }
  private endComposition() {
    const owner = this.composing;
    this.composing = undefined;
    if (owner) this.interruptComposition(owner.session,owner.group,owner.field);
  }
}
