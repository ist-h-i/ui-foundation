import { afterRenderEffect, ChangeDetectionStrategy, Component, computed, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  currentPage, makeDrawingObject, newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Container, Stack } from '../../.ui/generated/angular/layout';

import { PlaybackController, PlaybackControls, type PlaybackDocument } from '../../.ui/generated/angular/playback';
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
          <ui-playback-controls [controller]="player"
              [disabledReason]="pending() ? '座標を反映するか、入力を取り消すと再生や移動ができます。' : null" />
          <p #position role="status" tabindex="-1" aria-atomic="true"
              [attr.aria-live]="player.state().playing ? 'off' : 'polite'">
            左端の x 座標　<strong data-state>{{ box().x }}</strong>
            再生　<span data-playing lang="en">{{ player.state().playing ? 'on' : 'off' }}</span>
          </p>
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-step emphasis="primary" tone="normal"
                [disabled]="pending() || !canStep()" [focusOnDisable]="position"
                (click)="step()">右へ10移動</button>
            <button uiAction type="button" data-undo emphasis="secondary" tone="normal"
                [disabled]="pending() || !project().past.length" [focusOnDisable]="position"
                (click)="history('undo')">元に戻す</button>
            <button uiAction type="button" data-redo emphasis="secondary" tone="normal"
                [disabled]="pending() || !project().future.length" [focusOnDisable]="position"
                (click)="history('redo')">やり直す</button>
            <button uiAction type="button" emphasis="tertiary" tone="normal"
                (click)="surface().fit()">全体を表示</button>
          </ui-stack>
          @if (!pending() && !canStep()) {
            <p>右端までの余白が10未満です。下の入力欄で位置を指定できます。</p>
          }
          @if (rejected()) { <p role="alert">変更できませんでした。位置を確認してください。</p> }
          <ui-drawing-surface [state]="drawing()" [readonly]="true"
              [label]="'四角形のプレビュー、左端の x 座標は' + box().x" (intent)="browse($event)" />
          <form novalidate (submit)="$event.preventDefault(); apply()">
            <ui-form-field controlId="coordinate" label="新しい x 座標" [required]="true"
                hintPosition="before" [hint]="'0から' + maxX() + 'までの整数'" [error]="error()">
              <input uiFieldControl type="text" inputmode="numeric" #coordinate
                  [value]="draft() ?? box().x" (focus)="player.pause()" (input)="edit(coordinate.value)">
            </ui-form-field>
            <ui-stack direction="horizontal">
              <button uiAction type="submit" emphasis="primary" tone="normal" [disabled]="!pending() || !!error()"
                  [focusOnDisable]="position">位置を反映</button>
              <button uiAction type="button" emphasis="secondary" tone="normal" [disabled]="!pending()"
                  [focusOnDisable]="coordinate" (click)="draft.set(null)">入力を取り消す</button>
            </ui-stack>
          </form>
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
  readonly pending = computed(() => this.draft() !== null && this.draft() !== String(this.box().x));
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

  edit(value: string) {
    this.player.pause();
    this.draft.set(value === String(this.box().x) ? null : value);
  }

  step() {
    if (this.pending() || !this.canStep()) return;
    // The display holds integer keys. Snap down so rounding cannot advance to the next key.
    this.player.seek(Math.floor(this.displayedTime));
    if (this.canStep()) this.moveTo(this.box().x + 10);
  }

  apply() {
    if (!this.pending() || this.error()) return;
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
    if (this.pending()) return;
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
    if (before.playback !== next.playback) this.player.replace(next.playback, location);
    this.draft.set(null);
  }
}
