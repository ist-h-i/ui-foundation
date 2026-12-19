import {inject} from '@angular/core';
import {caretOf, DraftStore} from './editing-drafts';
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

/** Track the IME's original field even if the user changes selection before
 * compositionend. A late IME event must not write into the new target. */
export class EditorDrafts<C> extends DraftStore<C> {
  private composing?: {session: object|string; group:string; field:string};
  constructor(private readonly current: () => object|string,
              label: (context:C, field:string) => string, attached:(context:C) => boolean) {
    super(current,label,attached);
  }

  change(group:string, context:C, field:string, event:Event, prior:string, valid:(value:string) => boolean) {
    const input = event.target as HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement;
    const session = this.current();
    if (event.type === 'compositionstart') {
      if (this.composing) this.endComposition();
      this.composing = {session,group,field};
    }
    const composing = this.composing;
    if (event.type === 'compositionend') this.composing = undefined;
    if (composing && (composing.group !== group || composing.session !== session || composing.field !== field)) {
      if (event.type === 'compositionend') {
        this.interruptComposition(composing.session,composing.group,composing.field);
        input.value = this.get(group,field)?.text ?? prior;
      }
      return;
    }
    const text = input.value;
    const phase = this.composing ? 'composing' : valid(text) ? 'editing' : 'invalid';
    if (text === prior && phase === 'editing' && this.get(group,field)?.phase !== 'submitting') {
      if (event.type === 'compositionend') this.endComposition();
      this.discard(group,field);
      return;
    }
    this.write({group,field,context,text,phase,caret:caretOf(input)});
  }
  endComposition() {
    this.composing = undefined;
    for (const entry of this.entries()) {
      if (entry.phase === 'composing') this.write({...entry,phase:'editing'});
    }
  }
}
