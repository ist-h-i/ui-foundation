import { Component, computed, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { currentPage, DrawingSurface, makeDrawingObject, newDrawingPage } from '../../.ui/generated/angular/drawing';
import { evaluatePlayback, PlaybackController, type PlaybackFrame } from '../../.ui/generated/angular/playback';
import {
  applyPlaybackProjectIntent, createPlaybackWorkspace, projectDrawing, type PlaybackProjectIntent,
} from '../../.ui/generated/angular/playback-drawing';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Stack, Typography, FormField, FieldControl, ActionControl, DrawingSurface],
  template: `
    <main lang="ja">
      <ui-container>
        @let shown = display();
        <h1 uiTypography="page-title">確認欄の位置を調整</h1>
        <ui-form-field controlId="drawing-note" label="レイアウトのメモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <ui-form-field controlId="coordinate" label="確認欄の左端の座標 x" required
          [hint]="'0 から ' + limit + ' までの整数を入力して確定します。'" hintPosition="before"
          [error]="invalid() ? '範囲内の整数に修正してください。' : null">
          <input uiFieldControl #editor type="number" min="0" [max]="limit" step="1"
            [value]="shown.x" (focus)="player.pause()" (change)="setX(editor.valueAsNumber, shown.frame)">
        </ui-form-field>
        <ui-stack direction="horizontal" gap="compact">
          <button uiAction type="button" data-play emphasis="secondary" tone="normal"
            [disabled]="invalid() || player.reduced()" (click)="player.state().playing ? player.pause() : player.play()">
            {{ player.state().playing ? '一時停止' : '動きを再生' }}
          </button>
          <button uiAction type="button" data-step emphasis="primary" tone="normal"
            [disabled]="invalid() || shown.x + 10 > limit" (click)="setX(shown.x + 10, shown.frame)">右に10移動</button>
          <button uiAction type="button" data-undo emphasis="secondary" tone="normal"
            [disabled]="invalid() || !workspace().past.length" (click)="apply({type: 'undo'})">元に戻す</button>
          <button uiAction type="button" data-redo emphasis="secondary" tone="normal"
            [disabled]="invalid() || !workspace().future.length" (click)="apply({type: 'redo'})">やり直す</button>
          <button uiAction type="button" emphasis="secondary" tone="normal" (click)="surface().fit()">全体を表示</button>
        </ui-stack>
        @if (player.reduced()) { <p>動きを減らす設定のため、座標の入力か移動ボタンを使ってください。</p> }
        <p role="status">再生　<span data-playing>{{ player.state().playing ? 'on' : 'off' }}</span></p>
        <p [attr.aria-live]="player.state().playing ? 'off' : 'polite'">現在の x 座標　<strong data-state>{{ shown.x }}</strong></p>
        <ui-drawing-surface label="申請書の確認欄" [state]="shown.drawing" [readonly]="true"
          (intent)="apply({type: 'drawing', action: $event})" />
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  private readonly page = { ...newDrawingPage('申請書'), width: 240, height: 140, margin: 0 };
  private readonly box = makeDrawingObject('rect', this.page.layers[0]!.id,
    { x: 10, y: 40, width: 80, height: 50 }, { name: '確認欄', text: '確認' });
  readonly limit = this.page.width - this.box.width;
  private readonly frameMs = 80;
  readonly workspace = signal(createPlaybackWorkspace({
    version: 1,
    drawing: { version: 1, pages: [{ ...this.page, objects: [this.box] }] },
    playback: {
      version: 1,
      scenes: [{
        id: 'preview', name: '確認欄の移動', durationMs: 120 * this.frameMs,
        tracks: [{
          id: 'horizontal', name: '確認欄の左端', pageId: this.page.id, target: this.box.id,
          kind: 'number', property: 'x',
          keys: Array.from({ length: 121 }, (_, i) => ({
            timeMs: i * this.frameMs, value: this.box.x + i, curve: 'step' as const,
          })),
        }],
      }],
    },
  }));
  readonly player = new PlaybackController(this.workspace().playback);
  private readonly time = computed(() => Math.floor(this.player.state().timeMs / this.frameMs) * this.frameMs);
  readonly display = computed(() => {
    const project = this.workspace();
    const frame = evaluatePlayback(project.playback, this.time());
    const drawing = projectDrawing(project.drawing, frame);
    return { frame, drawing, x: currentPage(drawing).objects[0]!.x };
  });
  readonly invalid = signal(false);
  readonly surface = viewChild.required(DrawingSurface);

  ngAfterViewInit(): void {
    this.surface().fit();
  }

  setX(x: number, frame: PlaybackFrame): void {
    this.player.seek(frame.timeMs);
    this.invalid.set(!Number.isInteger(x) || x < 0 || x > this.limit);
    if (this.invalid()) return;
    this.apply({
      type: 'keyframe', frame,
      action: { type: 'update', changes: [{ id: this.box.id, changes: { x } }] },
    });
  }

  apply(intent: PlaybackProjectIntent): void {
    if (intent.type === 'undo' || intent.type === 'redo') this.player.pause();
    const result = applyPlaybackProjectIntent(this.workspace(), intent);
    if (!result.accepted) {
      if (intent.type === 'keyframe') this.invalid.set(true);
      return;
    }
    this.workspace.set(result.state);
    if (this.player.document() !== result.state.playback) this.player.replace(result.state.playback);
  }

  ngOnDestroy(): void {
    this.player.destroy();
  }
}
