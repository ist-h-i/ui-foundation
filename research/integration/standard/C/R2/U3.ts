import { afterRenderEffect, ChangeDetectionStrategy, Component, computed, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  currentPage, makeDrawingObject, newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Container, Stack } from '../../.ui/generated/angular/layout';

import { evaluateTrack, PlaybackController, PlaybackControls, type PlaybackDocument } from '../../.ui/generated/angular/playback';
import {
  applyPlaybackProjectIntent, createPlaybackWorkspace, projectDrawing, type PlaybackProjectIntent,
} from '../../.ui/generated/angular/playback-drawing';

function initialProject() {
  const page = newDrawingPage('配置図');
  const box = makeDrawingObject('rect', page.layers[0].id,
    { x: 10, y: 40, width: 40, height: 40 }, { name: '四角形' });
  const keys = Array.from({ length: 121 }, (_, i) => ({
    timeMs: i * 100, value: box.x + i * 2, curve: 'step' as const,
  }));
  return createPlaybackWorkspace({
    version: 1,
    drawing: { version: 1, pages: [{ ...page, width: 300, height: 120, margin: 0, objects: [box] }] },
    playback: { version: 1, scenes: [{
      id: 'motion', name: '水平移動', durationMs: keys[keys.length - 1].timeMs,
      tracks: [{ id: 'x', pageId: page.id, target: box.id, name: '横位置', property: 'x', kind: 'number', keys }],
    }] },
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, Container, DrawingSurface, FieldControl, FormField, PlaybackControls, Stack, Typography],
  template: `
    <main lang="ja">
      <ui-container background="surface" padding="compact">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">四角形の配置</h1>
          <ui-form-field controlId="drawing-note" label="配置メモ">
            <input uiFieldControl type="text" data-note>
          </ui-form-field>
          <ui-playback-controls [controller]="player" [disabledReason]="disabledReason()" />
          <p #position role="status" tabindex="-1" aria-atomic="true"
              [attr.aria-live]="player.state().playing ? 'off' : 'polite'">
            表示中の x 座標　<strong data-state>{{ box().x }}</strong>
            確定した x 座標　<strong data-committed-x>{{ committedX() }}</strong>
            再生　<span data-playing lang="en">{{ player.state().playing ? 'on' : 'off' }}</span>
          </p>
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-step emphasis="primary" tone="normal"
                [disabled]="blocked() || !canStep()" [focusOnDisable]="position"
                (click)="step()">右へ10移動</button>
            <button uiAction type="button" data-undo emphasis="secondary" tone="normal"
                [disabled]="blocked() || !project().past.length" [focusOnDisable]="position"
                (click)="history('undo')">元に戻す</button>
            <button uiAction type="button" data-redo emphasis="secondary" tone="normal"
                [disabled]="blocked() || !project().future.length" [focusOnDisable]="position"
                (click)="history('redo')">やり直す</button>
            <button uiAction type="button" emphasis="tertiary" tone="normal"
                (click)="surface().fit()">全体を表示</button>
          </ui-stack>
          @if (!blocked() && !canStep()) {
            <p>右端までの余白が10未満です。下の入力欄で位置を指定できます。</p>
          }
          @if (rejected()) { <p role="alert">変更できませんでした。位置を確認してください。</p> }
          <ui-drawing-surface [state]="drawing()" [readonly]="true"
              [label]="'四角形のプレビュー、左端の x 座標は' + box().x" (intent)="browse($event)" />
          <form novalidate (submit)="$event.preventDefault(); apply()">
            <ui-form-field controlId="coordinate" label="新しい x 座標" [required]="true"
                hintPosition="before" [hint]="'0から' + maxX() + 'までの整数'" [error]="error()">
              <input uiFieldControl type="text" inputmode="numeric" #coordinate data-draft
                  [value]="draft() ?? box().x" (focus)="player.pause()" (input)="edit(coordinate.value)"
                  (compositionstart)="player.pause(); composing.set(true)"
                  (compositionend)="edit(coordinate.value); composing.set(false)">
            </ui-form-field>
            <ui-stack direction="horizontal">
              <button uiAction type="submit" emphasis="primary" tone="normal"
                  [disabled]="!canFinish() || !!error()" [focusOnDisable]="position">位置を反映</button>
              <button uiAction type="button" emphasis="secondary" tone="normal" [disabled]="!canFinish()"
                  [focusOnDisable]="coordinate" (click)="discard()">入力を取り消す</button>
            </ui-stack>
          </form>
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-load emphasis="secondary" tone="normal"
                (click)="reload()">確定した位置を再読み込み</button>
            <button uiAction type="button" data-conflict emphasis="tertiary" tone="normal"
                (click)="simulateConflict()">版の競合を再現</button>
          </ui-stack>
          <p role="status" aria-atomic="true">
            @if (warning()) {
              <strong data-warning lang="en">{{ warning() }}</strong>
              @if (warning() === 'pending') { 入力を残したまま再読み込みを保留しています。 }
              @else { 版が更新されました。最新版の x 座標は {{ committedX() }} です。入力は保持しています。 }
            } @else if (reloaded()) { 確定した位置を読み込みました。 }
          </p>
          @if (warning()) {
            <ui-stack direction="horizontal">
              <button uiAction type="button" data-continue emphasis="secondary" tone="normal"
                  (click)="resume(coordinate)">編集を続ける</button>
              @if (warning() === 'conflict') {
                <button uiAction type="button" data-resolve emphasis="primary" tone="normal"
                    [disabled]="composing()" (click)="resolve(coordinate)">最新版を確認して競合を解消</button>
              }
            </ui-stack>
          }
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    :host { display: block; min-inline-size: 0; }
    h1, p { margin: 0; }
    input, button { box-sizing: border-box; max-inline-size: 100%; }
    ui-drawing-surface {
      block-size: var(--ui-size-collection-viewport); max-block-size: var(--ui-size-visualization-viewport);
    }
    [role=status]:focus {
      outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset);
    }
  `,
})
export class AppComponent {
  readonly surface = viewChild.required(DrawingSurface);
  readonly project = signal(initialProject());
  readonly player = new PlaybackController(this.project().playback);
  readonly drawing = computed(() => projectDrawing(this.project().drawing, this.player.frame()));
  private displayedTime = 0;
  private readonly editedAt = new WeakMap<PlaybackDocument, number>();
  readonly box = computed(() => currentPage(this.drawing()).objects[0]);
  readonly maxX = computed(() => currentPage(this.drawing()).width - this.box().width);
  readonly canStep = computed(() => this.box().x + 10 <= this.maxX());
  readonly draft = signal<string | null>(null);
  // Each accepted edit is a key in the document. Playback may show a different frame.
  private readonly record = signal({ version: 1, playback: this.project().playback, timeMs: 0 });
  private readonly editingVersion = signal(this.record().version);
  readonly committedX = computed(() => evaluateTrack(this.project().playback.scenes[0].tracks[0], this.record().timeMs));
  readonly composing = signal(false);
  readonly pending = computed(() => this.draft() !== null || this.composing());
  private readonly reloadPending = signal(false);
  readonly reloaded = signal(false);
  readonly warning = computed(() => this.record().version !== this.editingVersion() ? 'conflict'
    : this.reloadPending() ? 'pending' : null);
  readonly canFinish = computed(() => this.draft() !== null && !this.composing() && !this.warning());
  readonly blocked = computed(() => this.pending() || !!this.warning());
  readonly disabledReason = computed(() => {
    if (this.warning() === 'conflict') return '版の競合で再生を停止しました。最新版を確認して競合を解消し、入力を反映するか取り消してください。';
    if (this.warning() === 'pending') return '再読み込みの保留中は再生できません。「編集を続ける」を選び、入力を反映するか取り消してください。';
    return this.pending() ? '座標を入力中のため再生を停止しました。入力を反映するか取り消すと再生や移動ができます。' : null;
  });
  readonly rejected = signal(false);
  readonly error = computed(() => {
    const raw = this.draft();
    return raw !== null && (!/^[0-9]+$/.test(raw) || Number(raw) > this.maxX())
      ? '図の範囲内の整数を入力してください。' : null;
  });

  constructor() {
    afterRenderEffect(() => { this.displayedTime = this.player.frame().timeMs; });
  }

  ngAfterViewInit() { this.surface().fit(); }
  ngOnDestroy() { this.player.destroy(); }

  reload() {
    this.player.pause();
    if (this.warning() === 'conflict') return;
    if (this.pending()) {
      this.reloadPending.set(true);
      return;
    }
    const { playback, timeMs } = this.record();
    this.reloadPending.set(false);
    this.player.replace(playback, timeMs);
    this.reloaded.set(true);
  }

  simulateConflict() {
    this.player.pause();
    // Re-saving the same content advances the version without replacing the open edit.
    this.record.update(saved => ({ ...saved, version: saved.version + 1 }));
    this.reloadPending.set(false);
    this.reloaded.set(false);
  }

  resume(field: HTMLInputElement) {
    this.reloadPending.set(false);
    field.focus();
  }

  resolve(field: HTMLInputElement) {
    const saved = this.record();
    if (this.composing() || saved.playback !== this.project().playback) return;
    this.editingVersion.set(saved.version);
    field.focus();
  }

  discard() {
    if (this.canFinish()) this.draft.set(null);
  }

  edit(value: string) {
    this.player.pause();
    this.reloaded.set(false);
    this.draft.set(value === String(this.box().x) ? null : value);
  }

  step() {
    if (this.blocked() || !this.canStep()) return;
    // The display holds integer keys. Snap down so rounding cannot advance to the next key.
    this.player.seek(Math.floor(this.displayedTime));
    if (this.canStep()) this.moveTo(this.box().x + 10);
  }

  apply() {
    if (!this.canFinish() || this.error()) return;
    this.player.seek(Math.floor(this.player.frame().timeMs));
    this.moveTo(Number(this.draft()));
  }

  private moveTo(x: number) {
    this.commit({
      type: 'keyframe', frame: this.player.frame(),
      action: { type: 'update', changes: [{ id: this.box().id, changes: { x } }] },
    });
  }

  history(type: 'undo' | 'redo') {
    if (this.blocked()) return;
    this.player.pause();
    this.commit({ type });
  }

  browse(action: DrawingIntent) {
    if (action.type === 'viewport' || action.type === 'select' || action.type === 'copy') {
      this.commit({ type: 'drawing', action });
    }
  }

  private commit(intent: PlaybackProjectIntent) {
    const before = this.project();
    const result = applyPlaybackProjectIntent(before, intent);
    if (intent.type !== 'drawing') this.rejected.set(!result.accepted);
    if (!result.accepted) return;
    const next = result.state;
    this.project.set(next);
    if (intent.type === 'drawing') return;
    if (intent.type === 'keyframe' && before.playback !== next.playback) {
      this.editedAt.set(next.playback, intent.frame.timeMs);
    }
    const location = this.editedAt.get(intent.type === 'undo' ? before.playback : next.playback);
    if (before.playback !== next.playback) {
      const version = this.record().version + 1;
      const timeMs = location ?? this.player.state().timeMs;
      this.record.set({ version, playback: next.playback, timeMs });
      this.editingVersion.set(version);
      this.player.replace(next.playback, timeMs);
    }
    this.reloaded.set(false);
    this.draft.set(null);
  }
}
