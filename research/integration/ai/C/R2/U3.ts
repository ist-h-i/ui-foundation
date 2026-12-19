import { Component, computed, signal, type OnDestroy } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Stack } from '../../.ui/generated/angular/layout';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  currentPage, makeDrawingObject, newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';

import { evaluatePlayback, PlaybackController, type PlaybackFrame } from '../../.ui/generated/angular/playback';
import {
  applyPlaybackProjectIntent, createPlaybackWorkspace, projectDrawing, type PlaybackProjectIntent,
} from '../../.ui/generated/angular/playback-drawing';

const sampleMs = 100;
const durationMs = 10000;

function initialDrawing() {
  const page = newDrawingPage('申請書');
  const stamp = makeDrawingObject('rect', page.layers[0]!.id,
    { x: 10, y: 40, width: 120, height: 60 }, { name: '受付欄', text: '受付' });
  const keys = Array.from({ length: durationMs / sampleMs + 1 }, (_, index) => ({
    timeMs: index * sampleMs, value: stamp.x + index * 2, curve: 'step' as const,
  }));
  return createPlaybackWorkspace({
    version: 1,
    drawing: { version: 1, pages: [{ ...page, objects: [stamp] }] },
    playback: {
      version: 1,
      scenes: [{
        id: 'layout', name: '受付欄の移動', durationMs,
        tracks: [{
          id: 'position', name: '受付欄の左端', pageId: page.id,
          target: stamp.id, property: 'x', kind: 'number', keys,
        }],
      }],
    },
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Stack, DrawingSurface],
  template: `
    <main lang="ja" data-ui-profile="guided">
      <ui-stack>
        <h1 uiTypography="page-title">申請書の受付欄を配置</h1>
        @let current = frame();
        @let x = stamp().x;
        <p>受付欄の左端　X = <strong data-state>{{ x }}</strong> px</p>
        <p role="status">再生　<span data-playing>{{ player.state().playing ? 'on' : 'off' }}</span></p>
        <ui-form-field label="X 座標（px）" controlId="stamp-x" required [error]="error()"
            [hint]="'0 から ' + limit() + ' までの整数を入力してください。'">
          <input #position id="stamp-x" data-draft uiFieldControl type="number" required min="0" [max]="limit()"
              [value]="draft() ?? x" [readOnly]="player.state().playing"
              (compositionstart)="composing.set(true)" (compositionend)="composing.set(false)"
              (input)="draft.set(position.value)" (change)="commitInput(position, current)">
        </ui-form-field>
        <ui-stack direction="horizontal">
          <button uiAction type="button" data-play [disabled]="!!error()" (click)="togglePlayback()">
            {{ player.state().playing ? '一時停止' : '移動を再生' }}
          </button>
          <button uiAction type="button" emphasis="primary" tone="normal" data-step
              [disabled]="!!error() || x + 10 > limit()" (click)="place(x + 10, current)">右に10 px移動</button>
          <button uiAction type="button" data-undo [disabled]="!!error() || !workspace().past.length"
              (click)="apply({type: 'undo'})">元に戻す</button>
          <button uiAction type="button" data-redo [disabled]="!!error() || !workspace().future.length"
              (click)="apply({type: 'redo'})">やり直す</button>
        </ui-stack>
        <ui-stack direction="horizontal">
          <button uiAction type="button" data-load (click)="reload()">元の配置を再読込</button>
          <button uiAction type="button" data-conflict (click)="reload(workspace().revision + 1)">別の版との競合を確認</button>
        </ui-stack>
        @if (warning(); as reason) {
          <section aria-label="入力内容の確認">
            <p role="alert">
              <strong data-warning>{{ reason }}</strong>
              {{ reason === 'pending' ? '編集内容が残っているため、再読込を保留しました。' :
                '別の版が届きました。現在の配置と入力内容を保持しています。' }}
            </p>
            <button uiAction type="button" data-continue (click)="continueEditing(position)">座標の編集を続ける</button>
          </section>
        }
        <ui-form-field label="配置メモ" controlId="drawing-note">
          <input id="drawing-note" data-note uiFieldControl type="text">
        </ui-form-field>
        <ui-drawing-surface label="受付欄の配置プレビュー" [state]="drawing()" [readonly]="true"
            (intent)="view($event)" />
      </ui-stack>
    </main>
  `,
})
export class AppComponent implements OnDestroy {
  private readonly original = initialDrawing();
  readonly workspace = signal(this.original);
  readonly draft = signal<string | null>(null);
  readonly composing = signal(false);
  readonly warning = signal<'pending' | 'conflict' | null>(null);
  readonly player = new PlaybackController(this.workspace().playback);
  readonly frame = computed(() => {
    const time = Math.floor(this.player.state().timeMs / sampleMs) * sampleMs;
    return evaluatePlayback(this.workspace().playback, time);
  });
  readonly drawing = computed(() => projectDrawing(this.workspace().drawing, this.frame()));
  readonly stamp = computed(() => currentPage(this.drawing()).objects[0]!);
  readonly limit = computed(() => Math.floor(currentPage(this.drawing()).width - this.stamp().width));
  readonly error = signal<string | null>(null);

  commitInput(field: HTMLInputElement, displayed: PlaybackFrame) {
    if (this.composing()) return;
    this.place(field.valueAsNumber, displayed);
    if (!this.error()) this.draft.set(null);
  }

  reload(sourceRevision = this.original.revision) {
    this.player.pause();
    if (sourceRevision !== this.original.revision) {
      this.warning.set('conflict');
      return;
    }
    if (this.draft() !== null || this.composing() || this.error() ||
        this.workspace().contentId !== this.original.contentId) {
      this.warning.set('pending');
      return;
    }
    this.warning.set(null);
    this.workspace.set(this.original);
    this.player.replace(this.original.playback, 0);
  }

  continueEditing(field: HTMLInputElement) {
    this.warning.set(null);
    field.focus();
  }

  togglePlayback() {
    if (this.player.state().playing) {
      this.player.pause();
      return;
    }
    if (this.player.state().timeMs >= durationMs) this.player.seek(0);
    this.player.play();
  }

  place(x: number, displayed: PlaybackFrame) {
    this.player.seek(displayed.timeMs);
    if (!Number.isInteger(x) || x < 0 || x > this.limit()) {
      this.error.set('受付欄が用紙内に収まる整数を入力してください。');
      return;
    }
    this.error.set(null);
    if (x !== this.stamp().x) {
      this.apply({
        type: 'keyframe', frame: displayed,
        action: { type: 'update', changes: [{ id: this.stamp().id, changes: { x } }] },
      });
    }
  }

  view(intent: DrawingIntent) {
    if (intent.type === 'viewport') this.apply({ type: 'drawing', action: intent });
  }

  apply(intent: PlaybackProjectIntent) {
    const result = applyPlaybackProjectIntent(this.workspace(), intent);
    if (!result.accepted) {
      this.error.set('位置を変更できません。座標を確認してください。');
      return;
    }
    const time = this.frame().timeMs;
    this.workspace.set(result.state);
    if (intent.type !== 'drawing') this.player.replace(result.state.playback, time);
  }

  ngOnDestroy() {
    this.player.destroy();
  }
}
