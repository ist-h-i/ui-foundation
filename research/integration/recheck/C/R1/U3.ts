import { Component, computed, DestroyRef, inject, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  currentPage, makeDrawingObject, newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import {
  evaluatePlayback, PlaybackController, PlaybackControls, type PlaybackFrame,
} from '../../.ui/generated/angular/playback';
import {
  applyPlaybackProjectIntent, createPlaybackWorkspace, projectDrawing, type PlaybackProjectIntent,
} from '../../.ui/generated/angular/playback-drawing';

const frameMs = 64;
function initialLayout() {
  const page = newDrawingPage('配置図');
  const box = makeDrawingObject('rect', page.layers[0].id,
    { x: 10, y: 40, width: 60, height: 40 }, { name: '申請欄' });
  const durationMs = 128 * frameMs;
  return createPlaybackWorkspace({
    version: 1,
    drawing: {
      version: 1,
      pages: [{ ...page, width: 300, height: 120, margin: 0, objects: [box] }],
    },
    playback: { version: 1, scenes: [{
      id: 'slide', name: '右へ移動', durationMs,
      tracks: [{
        id: 'x', name: '左端の位置', pageId: page.id, target: box.id, property: 'x', kind: 'number',
        keys: [{ timeMs: 0, value: box.x }, { timeMs: durationMs, value: box.x + 128 }],
      }],
    }] },
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  host: { '(window:resize)': 'refitSelection()' },
  imports: [ActionControl, FieldControl, FormField, Typography, DrawingSurface, Container, Stack, PlaybackControls],
  template: `
    <main lang="ja">
      <ui-container background="surface">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">申請欄の配置</h1>
          <ui-form-field controlId="drawing-note" label="配置メモ">
            <input uiFieldControl data-note type="text">
          </ui-form-field>
          @let view = picture();
          <p>左端の x 座標　<strong data-state>{{ view.box.x }}</strong></p>
          <p>再生　<strong data-playing lang="en">{{ player.state().playing ? 'on' : 'off' }}</strong></p>
          <ui-playback-controls [controller]="player" />
          <ui-stack direction="horizontal" gap="compact">
            <button uiAction type="button" data-step emphasis="primary" tone="normal"
              [disabled]="editing()" (click)="place(view.box.x + 10, view.frame)">右へ 10</button>
            <button uiAction type="button" data-undo emphasis="secondary" tone="normal"
              [disabled]="editing() || !layout().past.length"
              (click)="apply({ type: 'undo' }, view.frame)">元に戻す</button>
            <button uiAction type="button" data-redo emphasis="secondary" tone="normal"
              [disabled]="editing() || !layout().future.length"
              (click)="apply({ type: 'redo' }, view.frame)">やり直す</button>
            <button uiAction type="button" emphasis="secondary" tone="normal"
              (click)="reveal()">表示を調整</button>
          </ui-stack>
          <ui-drawing-surface label="申請欄の位置" [state]="view.state"
            [readonly]="editing() || player.state().playing" (intent)="apply($event, view.frame)" />
          <form (submit)="$event.preventDefault(); applyDraft(view.frame)">
            <ui-form-field controlId="x-value" label="x 座標を指定" [error]="error()">
              <input uiFieldControl #field type="text" inputmode="decimal"
                [value]="draft() ?? view.box.x" (focus)="player.seek(view.frame.timeMs)"
                (input)="edit(field.value)" (compositionstart)="composing.set(true)"
                (compositionend)="composing.set(false)">
            </ui-form-field>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="submit" emphasis="secondary" tone="normal"
                [disabled]="!editing() || composing()">位置を反映</button>
              <button uiAction type="button" emphasis="secondary" tone="normal"
                [disabled]="!editing() || composing()" (click)="edit(null)">入力を破棄</button>
            </ui-stack>
          </form>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, p { margin: 0; }
    ui-drawing-surface { inline-size: 100%; min-inline-size: 0; }
  `,
})
export class AppComponent {
  readonly layout = signal(initialLayout());
  readonly player = new PlaybackController(this.layout().playback);
  // Snap playback to editable frames. The button receives the same frame rendered by the surface.
  private readonly frameTime = computed(() => Math.floor(this.player.state().timeMs / frameMs) * frameMs);
  private readonly frame = computed(() => evaluatePlayback(this.player.document(), this.frameTime()));
  readonly picture = computed(() => {
    const frame = this.frame();
    const state = projectDrawing(this.layout().drawing, frame);
    return { frame, state, box: currentPage(state).objects[0] };
  });
  readonly surface = viewChild.required(DrawingSurface);
  readonly draft = signal<string | null>(null);
  readonly composing = signal(false);
  readonly editing = computed(() => this.draft() !== null || this.composing());
  readonly error = signal<string | null>(null);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.player.destroy());
  }

  ngAfterViewInit() {
    this.surface().fit();
  }

  edit(raw: string | null) {
    this.draft.set(raw);
    this.error.set(null);
  }

  applyDraft(frame: PlaybackFrame) {
    const raw = this.draft()?.trim();
    if (this.composing()) return;
    if (!raw || !Number.isFinite(Number(raw))) {
      this.error.set('x 座標を数値で入力してください。');
      return;
    }
    this.place(Number(raw), frame);
  }

  place(x: number, frame: PlaybackFrame) {
    this.apply({ type: 'update', changes: [{ id: this.picture().box.id, changes: { x } }] }, frame);
  }

  apply(action: DrawingIntent, frame: PlaybackFrame) {
    let intent: PlaybackProjectIntent;
    switch (action.type) {
      case 'viewport': case 'select':
        intent = { type: 'drawing', action };
        break;
      case 'undo': case 'redo':
        intent = { type: action.type };
        break;
      case 'move': case 'update':
        intent = { type: 'keyframe', frame, action };
        break;
      default: return;
    }
    if (intent.type !== 'drawing') this.player.seek(frame.timeMs);
    const next = applyPlaybackProjectIntent(this.layout(), intent);
    if (!next.accepted) {
      this.error.set('変更できません。座標と選択中の図形を確認してください。');
      return;
    }
    this.layout.set(next.state);
    if (intent.type === 'drawing') return;
    this.player.replace(next.state.playback, frame.timeMs);
    this.edit(null);
    this.reveal();
  }

  private readonly offPage = computed(() => {
    const { state, box } = this.picture();
    const page = currentPage(state);
    return box.x < 0 || box.y < 0 || box.x + box.width > page.width || box.y + box.height > page.height;
  });

  reveal() {
    if (!this.offPage()) return this.surface().fit();
    const { box, frame } = this.picture();
    this.apply({ type: 'select', ids: [box.id] }, frame);
    this.surface().fitSelection();
  }

  refitSelection() {
    const { state, box } = this.picture();
    if (this.offPage() && state.selection.primary === box.id) this.surface().fitSelection();
  }
}
