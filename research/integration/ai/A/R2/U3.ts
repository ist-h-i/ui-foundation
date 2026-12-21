import { Component, computed, signal, type OnDestroy } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  currentPage, makeDrawingObject, newDrawingPage,
  type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { PlaybackController } from '../../.ui/generated/angular/playback';
import { evaluatePlayback } from '../../.ui/generated/angular/playback-model';
import {
  applyPlaybackProjectIntent, createPlaybackWorkspace, projectDrawing, type PlaybackProjectIntent,
} from '../../.ui/generated/angular/playback-drawing';

function initialProject(x = 10) {
  const page = newDrawingPage('確認印の配置');
  const stamp = makeDrawingObject('roundRect', page.layers[0]!.id,
    { x, y: 30, width: 80, height: 40 }, { name: '確認印', text: '確認' });
  const keys = Array.from({ length: 101 }, (_, i) => ({
    timeMs: i * 100, value: stamp.x + i, curve: 'step' as const,
  }));
  return createPlaybackWorkspace({
    version: 1,
    drawing: { version: 1, pages: [{ ...page, width: 320, height: 100, margin: 0, objects: [stamp] }] },
    playback: {
      version: 1,
      scenes: [{
        id: 'preview', name: '確認印の移動', durationMs: keys[keys.length - 1]!.timeMs,
        tracks: [{ id: 'position', name: '横位置', pageId: page.id,
          target: stamp.id, property: 'x', kind: 'number', keys }],
      }],
    },
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Container, Stack, DrawingSurface],
  template: `
    <main lang="ja">
      <ui-container>
        <ui-stack>
          <h1 uiTypography="page-title">確認印の配置</h1>
          <ui-form-field controlId="note" label="配置メモ">
            <input uiFieldControl type="text" id="note" data-note />
          </ui-form-field>
          <p role="status">再生　<span data-playing>{{ player.state().playing ? 'on' : 'off' }}</span></p>
          <p>左端からの位置　<strong data-state>{{ stamp().x }}</strong> px</p>
          <ui-form-field controlId="x" label="横位置（px）" required
            [hint]="'0 から ' + maxX() + ' までの整数を入力してください。'" [error]="error()">
            <input uiFieldControl id="x" data-draft type="number" required min="0" [attr.max]="maxX()"
              #position [value]="draft() ?? stamp().x" (focus)="pause()" (input)="edit(position.value)"
              (keydown.enter)="commitDraft(position.valueAsNumber)" />
          </ui-form-field>
          <ui-stack direction="horizontal">
            <button uiAction type="button" [disabled]="draft() === null"
              (click)="commitDraft(position.valueAsNumber)">入力した位置を適用</button>
            <button uiAction type="button" data-load (click)="load()">保存済みの配置を再読込</button>
            <button uiAction type="button" data-conflict (click)="conflict()">別の編集者の変更を受信</button>
          </ui-stack>
          <div role="status">
            @if (warning()) {
              <p>再読込の状態　<code data-warning>{{ warning() }}</code></p>
              @if (warning() === 'conflict') {
                <p>別の編集者が先頭の位置を {{ savedPosition }} px に変更しました。手元の配置と入力は保持しています。</p>
              } @else {
                <p>編集中の内容があるため、再読込を保留しています。</p>
              }
            }
          </div>
          @if (warning()) {
            <ui-stack direction="horizontal">
              <button uiAction type="button" data-continue (click)="continueEditing(position)">編集を続ける</button>
              <button uiAction type="button" tone="danger" (click)="replaceFromSaved()">
                手元の変更を破棄して再読込
              </button>
            </ui-stack>
          }
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-play (click)="togglePlay()">
              {{ player.state().playing ? '一時停止' : '移動を再生' }}
            </button>
            <button uiAction type="button" emphasis="primary" tone="normal" data-step
              [disabled]="stamp().x + 10 > maxX()" (click)="setX(stamp().x + 10)">右へ 10 px</button>
            <button uiAction type="button" data-undo [disabled]="!project().past.length"
              (click)="apply({ type: 'undo' })">元に戻す</button>
            <button uiAction type="button" data-redo [disabled]="!project().future.length"
              (click)="apply({ type: 'redo' })">やり直す</button>
          </ui-stack>
          <ui-drawing-surface label="確認印の位置を調整" [state]="drawing()" (intent)="apply($event)" />
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent implements OnDestroy {
  savedPosition = 10;
  private savedProject = initialProject(this.savedPosition);
  readonly project = signal(this.savedProject);
  readonly draft = signal<string | null>(null);
  readonly warning = signal<'pending' | 'conflict' | null>(null);
  readonly player = new PlaybackController(this.project().playback);
  readonly frame = computed(() => evaluatePlayback(
    this.project().playback, Math.floor(this.player.state().timeMs),
  ));
  readonly drawing = computed(() => projectDrawing(this.project().drawing, this.frame()));
  readonly stamp = computed(() => currentPage(this.drawing()).objects[0]!);
  readonly maxX = computed(() => currentPage(this.drawing()).width - this.stamp().width);
  readonly error = signal<string | null>(null);

  edit(value: string): void {
    this.pause();
    this.draft.set(value);
    this.error.set(null);
  }

  commitDraft(x: number): void {
    if (this.draft() === null) return;
    this.setX(x);
    if (!this.error()) this.draft.set(null);
  }

  load(): void {
    this.pause();
    if (this.draft() !== null || this.project() !== this.savedProject) {
      if (this.warning() !== 'conflict') this.warning.set('pending');
      return;
    }
    this.replaceFromSaved();
  }

  conflict(): void {
    this.pause();
    this.savedPosition = this.savedPosition === 10 ? 20 : 10;
    this.savedProject = initialProject(this.savedPosition);
    this.warning.set('conflict');
  }

  continueEditing(input: HTMLInputElement): void {
    this.warning.set(null);
    input.focus();
  }

  replaceFromSaved(): void {
    this.project.set(this.savedProject);
    this.player.replace(this.savedProject.playback, 0);
    this.draft.set(null);
    this.warning.set(null);
    this.error.set(null);
  }

  togglePlay(): void {
    if (this.player.state().playing) {
      this.pause();
      return;
    }
    if (this.frame().timeMs >= this.frame().scene.durationMs) this.player.seek(0);
    this.player.play();
  }

  pause(): void {
    if (this.player.state().playing) this.player.seek(this.frame().timeMs);
  }

  setX(x: number): void {
    if (!Number.isInteger(x) || x < 0 || x > this.maxX()) {
      this.error.set('入力範囲を確認してください。位置は変わっていません。');
      return;
    }
    this.apply({ type: 'update', changes: [{ id: this.stamp().id, changes: { x } }] });
  }

  apply(intent: DrawingIntent): void {
    if (!['move', 'select', 'update', 'viewport', 'undo', 'redo'].includes(intent.type)) {
      this.error.set('確認印の位置だけを変更できます。');
      return;
    }
    const frame = this.frame();
    this.player.seek(frame.timeMs);
    let change: PlaybackProjectIntent;
    if (intent.type === 'undo' || intent.type === 'redo') {
      change = { type: intent.type };
    } else if (intent.type === 'select' || intent.type === 'viewport') {
      change = { type: 'drawing', action: intent };
    } else {
      change = { type: 'keyframe', frame, action: intent };
    }
    const result = applyPlaybackProjectIntent(this.project(), change);
    const preview = projectDrawing(result.state.drawing, evaluatePlayback(result.state.playback, frame.timeMs));
    const page = currentPage(preview);
    const shape = page.objects[0]!;
    if (!result.accepted || shape.x < 0 || shape.x + shape.width > page.width ||
        shape.y < 0 || shape.y + shape.height > page.height) {
      this.error.set('変更できません。確認印が用紙に収まる位置を指定してください。');
      return;
    }
    this.project.set(result.state);
    this.player.replace(result.state.playback, frame.timeMs);
    this.error.set(null);
  }

  ngOnDestroy(): void {
    this.player.destroy();
  }
}
