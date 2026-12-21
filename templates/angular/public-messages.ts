import { Pipe, type PipeTransform } from '@angular/core';
import { injectComponentMessageText } from './component-message-text';
import { injectUiMessage as injectStandardMessage } from './locale';
import { playbackMessages } from './playback-messages';
import { playbackEditorMessages } from './playback-editor-messages';
import { messageTextFor, type UiMessageArguments, type UiMessageId, type UiMessageRequest, type UiMessageText } from './stable-messages';

// Only an explicit public lookup needs every default. Keep the combined
// catalog removable when an app imports unrelated names from core.
const optional = /* @__PURE__ */ (() => ({ ...playbackMessages, ...playbackEditorMessages }))();

function optionalRequest(request: UiMessageRequest): request is UiMessageRequest<keyof typeof optional> {
  return Object.hasOwn(optional, request.id);
}

export function injectUiMessage(): (request: UiMessageRequest) => string {
  const standard = injectStandardMessage();
  const component = injectComponentMessageText(optional);
  return request => optionalRequest(request) ? component(request) : standard(request);
}

export function injectUiMessageText(): UiMessageText<UiMessageId> {
  return messageTextFor<UiMessageId>(injectUiMessage());
}

@Pipe({ name: 'uiStableMessage', standalone: true, pure: false })
export class UiStableMessagePipe implements PipeTransform {
  private readonly text = injectUiMessageText();
  transform(...args: UiMessageArguments<UiMessageId>): string {
    return this.text(...args);
  }
}
