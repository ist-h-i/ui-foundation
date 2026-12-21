import { afterNextRender, Component, computed, DestroyRef, inject, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import { currentPage, makeDrawingObject, newDrawingPage, type DrawingIntent } from '../../.ui/generated/angular/drawing-model';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { evaluatePlayback, evaluateTrack, PlaybackController, type PlaybackFrame } from '../../.ui/generated/angular/playback';
import {
  applyPlaybackProjectIntent, createPlaybackWorkspace, playbackProject, projectDrawing, type PlaybackProjectIntent,
} from '../../.ui/generated/angular/playback-drawing';

const frameMs = 32;

function initialWorkspace() {
  const page = newDrawingPage('申請書');
  const stamp = makeDrawingObject('roundRect', page.layers[0].id,
    { x: 10, y: 60, width: 120, height: 60 }, { name: '受付印', text: '受付' });
  const durationMs = 200 * frameMs;
  return createPlaybackWorkspace({
    version: 1,
    drawing: { version: 1, pages: [{ ...page, width: 360, height: 180, margin: 0, objects: [stamp] }] },
    playback: { version: 1, scenes: [{
      id: 'placement', name: '受付印の移動', durationMs,
      tracks: [{ id: 'position', name: 'X座標', target: stamp.id, pageId: page.id, property: 'x', kind: 'number',
        keys: [{ timeMs: 0, value: stamp.x }, { timeMs: durationMs, value: 210 }] }],
    }] },
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, DrawingSurface, Container, Stack],
  styles: `
    ui-drawing-surface { block-size: var(--ui-size-grid-item); }
    ui-stack { margin-block: var(--ui-space-control-gap); }
    input[type=range] { max-inline-size: 100%; min-block-size: var(--ui-size-control); accent-color: var(--ui-color-action); }
  `,
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">受付印の配置</h1>
        <ui-form-field controlId="drawing-note" label="配置メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        @let shown = frame();
        @let x = stamp().x;
        <p>受付印の左端　X = <output data-state aria-live="off">{{ x }}</output> px</p>
        <p>確定した位置　X = <output data-committed-x>{{ committedX() }}</output> px</p>
        <ui-drawing-surface label="申請書の受付印" [state]="picture()" (intent)="apply($event)"
          (pointerdown)="player.pause()" [readonly]="editing()" />
        <ui-stack direction="horizontal" align="center" gap="compact">
          <button uiAction type="button" data-play [disabled]="editing() || player.reduced()"
            (click)="player.state().playing ? player.pause() : player.play()">
            {{ player.state().playing ? '一時停止' : '再生' }}
          </button>
          <span>再生　<output lang="en" data-playing>{{ player.state().playing ? 'on' : 'off' }}</output></span>
          <label>再生位置（ms）
            <input #time type="range" min="0" [max]="player.duration()" [step]="frameMs" [value]="shown.timeMs"
              [disabled]="editing()" (input)="player.seek(time.valueAsNumber)">
          </label>
        </ui-stack>
        @if (player.reduced()) { <p>動きを減らす設定です。再生位置を手動で選べます。</p> }
        <ui-stack direction="horizontal" gap="compact">
          <button uiAction type="button" data-step emphasis="primary" (click)="setX(x + 10, shown)"
            [disabled]="editing()">右に10 px 移動</button>
          <button uiAction type="button" data-undo (click)="apply({type: 'undo'}, shown)"
            [disabled]="editing() || !workspace().past.length">元に戻す</button>
          <button uiAction type="button" data-redo (click)="apply({type: 'redo'}, shown)"
            [disabled]="editing() || !workspace().future.length">やり直す</button>
        </ui-stack>
        <ui-form-field controlId="x-position" label="X座標（px）" required [error]="error()"
          hint="「座標を適用」か Enter キーで確定します。">
          <input uiFieldControl #position data-draft type="text" inputmode="decimal" [value]="draft() ?? x"
            (focus)="player.pause()" (input)="draft.set(position.value)"
            (compositionstart)="composing.set(true)" (compositionend)="composing.set(false)"
            (keydown)="onPositionKey($event, position.value)">
        </ui-form-field>
        <ui-stack direction="horizontal" gap="compact">
          <button uiAction type="button" data-apply (click)="enterX(position.value)"
            [disabled]="!canApply()">座標を適用</button>
          <button uiAction type="button" (click)="resetDraft()" [disabled]="draft() === null || composing()">入力を取り消す</button>
          <button uiAction type="button" data-load (click)="reload()">確定した図面を再読み込み</button>
          <button uiAction type="button" data-conflict (click)="conflict()">別の版との競合を再現</button>
        </ui-stack>
        @if (warning()) {
          <p role="status">再読み込みを中断しました（<output lang="en" data-warning>{{ warning() }}</output>）。
            {{ warning() === 'conflict' ? '別の版があるため、編集を続ける版を確認してください。'
              : '入力中の座標を適用するか、入力を取り消してください。' }}
          </p>
          <ui-stack direction="horizontal" gap="compact">
            <button uiAction type="button" data-continue (click)="resume(position)">入力欄に戻る</button>
            @if (warning() === 'conflict') {
              <button uiAction type="button" (click)="keepLocal(position)">手元の版を使って編集</button>
            }
          </ui-stack>
        }
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly workspace = signal(initialWorkspace());
  readonly player = new PlaybackController(this.workspace().playback);
  readonly frameMs = frameMs;
  // Use the same whole-millisecond frame for rendering, editing and history.
  readonly frame = computed(() => {
    const timeMs = Math.floor(this.player.state().timeMs / frameMs) * frameMs;
    return evaluatePlayback(this.player.document(), timeMs);
  });
  readonly picture = computed(() => projectDrawing(this.workspace().drawing, this.frame()));
  readonly stamp = computed(() => currentPage(this.picture()).objects[0]);
  // X is authored in the project's position track. A moving preview or raw
  // field must never become the source of this committed value.
  private readonly committedAt = signal(0);
  readonly committedX = computed(() => evaluateTrack(this.workspace().playback.scenes[0].tracks[0], this.committedAt()));
  readonly draft = signal<string | null>(null);
  readonly composing = signal(false);
  readonly warning = signal<'pending' | 'conflict' | null>(null);
  readonly editing = computed(() => this.draft() !== null || this.composing() || this.warning() === 'conflict');
  readonly canApply = computed(() => this.draft() !== null && !this.composing() && this.warning() !== 'conflict');
  readonly error = signal('');
  private readonly surface = viewChild.required(DrawingSurface);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.player.destroy());
    afterNextRender(() => this.surface().fit());
  }

  reload() {
    this.player.pause();
    if (this.warning() === 'conflict') return;
    if (this.editing()) {
      this.warning.set('pending');
      return;
    }
    const next = createPlaybackWorkspace(playbackProject(this.workspace()));
    this.workspace.set(next);
    this.player.replace(next.playback, this.committedAt());
    this.surface().fit();
    this.error.set('');
  }

  conflict() {
    this.player.pause();
    this.warning.set('conflict');
  }

  resume(position: HTMLInputElement) {
    if (this.warning() === 'pending') this.warning.set(null);
    position.focus();
  }

  keepLocal(position: HTMLInputElement) {
    this.warning.set(null);
    position.focus();
  }

  resetDraft() {
    if (this.composing()) return;
    this.draft.set(null);
    if (this.warning() === 'pending') this.warning.set(null);
    this.error.set('');
  }

  onPositionKey(event: KeyboardEvent, value: string) {
    if (event.key === 'Enter' && !event.isComposing) this.enterX(value);
  }

  enterX(value: string) {
    if (!this.canApply()) return;
    if (!value.trim() || !Number.isFinite(Number(value))) {
      this.error.set('X座標に数値を入力してください。');
      return;
    }
    this.setX(Number(value), this.frame());
  }

  setX(x: number, frame: PlaybackFrame) {
    if (this.apply({ type: 'update', changes: [{ id: this.stamp().id, changes: { x } }] }, frame)) {
      this.resetDraft();
      this.surface().fit();
    }
  }

  apply(action: DrawingIntent, frame = this.frame()) {
    if (['delete', 'duplicate', 'paste'].includes(action.type)) {
      this.error.set('この用紙には受付印を1個だけ配置できます。');
      return false;
    }
    let intent: PlaybackProjectIntent;
    if (action.type === 'undo' || action.type === 'redo') intent = { type: action.type };
    else if (['update', 'move', 'rotate', 'scale', 'align'].includes(action.type)) {
      intent = { type: 'keyframe', action, frame };
    } else intent = { type: 'drawing', action };

    if (intent.type !== 'drawing') this.player.seek(frame.timeMs);
    const result = applyPlaybackProjectIntent(this.workspace(), intent);
    if (result.accepted) {
      if (intent.type !== 'drawing') this.committedAt.set(frame.timeMs);
      this.workspace.set(result.state);
      if (this.player.document() !== result.state.playback) this.player.replace(result.state.playback, frame.timeMs);
    }
    if (action.type !== 'viewport') this.error.set(result.accepted ? '' : '変更できませんでした。座標と選択を確認してください。');
    return result.accepted;
  }
}
