import '@angular/compiler';
import { createEnvironmentInjector, runInInjectionContext, signal, type EnvironmentInjector } from '@angular/core';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import * as core from '../../.ui/generated/angular/core';
import * as index from '../../.ui/generated/angular/index';
import { resolveUiMessage } from '../../.ui/generated/angular/stable-messages';
import { injectComponentMessageText } from '../../.ui/generated/angular/component-message-text';
import { playbackMessages } from '../../.ui/generated/angular/playback-messages';
import { playbackEditorMessages } from '../../.ui/generated/angular/playback-editor-messages';

const defaults = { ...playbackMessages, ...playbackEditorMessages };
const requests = Object.keys(defaults).map(id => ({ id })) as core.UiMessageRequest<keyof typeof defaults>[];

test('generated defaults preserve phase 5 and add only the three track target messages', () => {
  const additions = {
    'uiFoundation.playbackEditor.searchTarget': { ja: '対象名・IDで検索', en: 'Find targets by name or ID', parameters: {} },
    'uiFoundation.playbackEditor.targetRange': { ja: '対象の表示範囲', en: 'Target range', parameters: {} },
    'uiFoundation.playbackEditor.object': { ja: '追加先の対象', en: 'Track target', parameters: {} },
  };
  assert.equal(Object.keys(playbackMessages).length, 20);
  assert.equal(Object.keys(playbackEditorMessages).length, 85 + Object.keys(additions).length);
  for (const id of Object.keys(additions) as (keyof typeof additions)[]) {
    assert.deepEqual(playbackEditorMessages[id], additions[id], id);
  }
  const entries = Object.entries(defaults)
    .filter(([id]) => !Object.hasOwn(additions, id))
    .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  // Sorted playback entries from component-messages.ts at 8aa93d7a.
  assert.equal(createHash('sha256').update(JSON.stringify(entries)).digest('hex'),
    'cc2b82608240f6f93559732cae0cbd86599b86c1fc7487388d68fb2b312f500e');
});

for (const [entry, api] of [['core', core], ['index', index]] as const) {
  test(`${entry} resolves every playback ID and tracks changes to the locale and translator`, () => {
    const options = signal<core.UiLocaleOptions>({});
    const injector = createEnvironmentInjector(api.provideUiLocale(options), null as unknown as EnvironmentInjector);
    try {
      const { request, text, pipe, control, editor } = runInInjectionContext(injector, () => ({
        request: api.injectUiMessage(), text: api.injectUiMessageText(), pipe: new api.UiStableMessagePipe(),
        control: injectComponentMessageText(playbackMessages), editor: injectComponentMessageText(playbackEditorMessages),
      }));
      for (const language of ['en', 'ja'] as const) {
        for (const response of [undefined, '', '   ', 'echo', 'translated'] as const) {
          const locale = language === 'ja' ? 'ja-JP' : 'en-US';
          options.set({ locale, translate: ({ id }, current) =>
            response === 'echo' ? id : response === 'translated' ? current + '/' + id : response });
          for (const message of requests) {
            const { id } = message;
            const expected = response === 'translated' ? locale + '/' + id : defaults[id][language];
            assert.equal(request(message), expected, id);
            assert.equal(text(id), expected, id);
            assert.equal(pipe.transform(id), expected, id);
          }
          const play = 'uiFoundation.playback.play';
          const scene = 'uiFoundation.playbackEditor.sceneName';
          assert.equal(control({ id: play }), request({ id: play }));
          assert.equal(editor({ id: scene }), request({ id: scene }));
        }
      }
      options.set({ locale: 'en-US' });
      assert.equal(text('uiFoundation.collection.selectionLimit', { limit: 1 }), 'Select up to 1 item.');
      assert.equal(pipe.transform('uiFoundation.card.expand', { title: 'Draft' }), 'Expand: Draft');
    } finally { injector.destroy(); }
  });
}


function checkMessageTypes() {
  const play = 'uiFoundation.playback.play';
  const key = 'uiFoundation.playbackEditor.key';
  const controls = injectComponentMessageText(playbackMessages);
  const editor = injectComponentMessageText(playbackEditorMessages);
  controls({ id: play });
  editor({ id: key });
  // @ts-expect-error Control lookup does not ship editing defaults.
  controls({ id: key });
  // @ts-expect-error Editor lookup does not ship transport defaults.
  editor({ id: play });
  // @ts-expect-error Ordinary components cannot accidentally depend on the optional catalog.
  resolveUiMessage({ id: play }, 'ja-JP');

  const request = core.injectUiMessage();
  const text = core.injectUiMessageText();
  const pipe = new core.UiStableMessagePipe();
  // @ts-expect-error Misspelled playback ID.
  request({ id: 'uiFoundation.playback.paly' });
  // @ts-expect-error Static messages take no parameters.
  text(key, {});
  // @ts-expect-error The full catalog still requires typed named arguments.
  pipe.transform('uiFoundation.card.expand', { title: 5 });
}
void checkMessageTypes;
