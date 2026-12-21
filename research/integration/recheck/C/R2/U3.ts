import { Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  currentPage, makeDrawingObject, newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import {
  evaluatePlayback, evaluateTrack, PlaybackController, PlaybackControls, type PlaybackFrame,
} from '../../.ui/generated/angular/playback';
import {
  applyPlaybackProjectIntent, createPlaybackWorkspace, playbackProject, projectDrawing, type PlaybackProjectIntent,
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
          <p>表示中の x 座標　<strong data-state>{{ view.box.x }}</strong></p>
          <p role="status">確定した x 座標　<strong data-committed-x>{{ committedX() }}</strong></p>
          <p>再生　<strong data-playing lang="en">{{ player.state().playing ? 'on' : 'off' }}</strong></p>
          <ui-playback-controls [controller]="player" [attr.inert]="locked() ? '' : null" />
          <ui-stack direction="horizontal" gap="compact">
            <button uiAction type="button" data-step emphasis="primary" tone="normal"
              [disabled]="locked()" (click)="place(view.box.x + 10, view.frame)">右へ 10</button>
            <button uiAction type="button" data-undo emphasis="secondary" tone="normal"
              [disabled]="locked() || !layout().past.length"
              (click)="apply({ type: 'undo' }, view.frame)">元に戻す</button>
            <button uiAction type="button" data-redo emphasis="secondary" tone="normal"
              [disabled]="locked() || !layout().future.length"
              (click)="apply({ type: 'redo' }, view.frame)">やり直す</button>
            <button uiAction type="button" emphasis="secondary" tone="normal"
              (click)="reveal()">表示を調整</button>
          </ui-stack>
          <ui-drawing-surface label="申請欄の位置" [state]="view.state"
            [readonly]="locked() || player.state().playing" (intent)="apply($event, view.frame)" />
          <form (submit)="$event.preventDefault(); applyDraft(view.frame)">
            <ui-form-field controlId="x-value" label="x 座標を指定" [error]="error()"
              hint="「位置を反映」で確定します。入力中は再生と図の操作を停止します。"
              [describedBy]="warning() ? 'warning' : ''">
              <input uiFieldControl #field data-draft type="text" inputmode="decimal"
                [value]="draft() ?? view.box.x" (focus)="player.seek(view.frame.timeMs)"
                (input)="edit(field.value)" (compositionstart)="composing.set(true)"
                (compositionend)="composing.set(false)">
            </ui-form-field>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="submit" emphasis="secondary" tone="normal"
                [disabled]="!editing() || composing() || !!warning()">位置を反映</button>
              <button uiAction type="button" emphasis="secondary" tone="normal"
                [disabled]="!editing() || composing() || !!warning()" (click)="edit(null)">入力を破棄</button>
            </ui-stack>
          </form>
          <ui-stack direction="horizontal" gap="compact">
            <button uiAction type="button" data-load emphasis="secondary" tone="normal"
              (click)="load()">保存版を読み直す</button>
            <button uiAction type="button" data-conflict emphasis="secondary" tone="normal"
              (click)="conflict()">別の配置案を受信</button>
          </ui-stack>
          @if (warning(); as reason) {
            <p role="alert" id="warning">
              <strong data-warning lang="en">{{ reason }}</strong>
              @if (reason === 'conflict') {
                別の案では x 座標が {{ alternative() }} です。現在の図と入力を保持しています。
              } @else {
                未保存の変更があるため、読み直しを保留しました。図と入力を残すには編集を続けてください。
              }
            </p>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="button" data-continue emphasis="primary" tone="normal"
                (click)="resume()">編集を続ける</button>
              @if (reason === 'conflict') {
                <button uiAction type="button" emphasis="secondary" tone="normal"
                  [disabled]="composing()" (click)="keepLocal()">別の案を見送り、今の図で続行</button>
              } @else {
                <button uiAction type="button" emphasis="secondary" tone="danger"
                  [disabled]="composing()" (click)="load(true)">変更と入力を破棄して読み直す</button>
              }
            </ui-stack>
          }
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
  private readonly saved = playbackProject(this.layout());
  readonly player = new PlaybackController(this.layout().playback);
  // The horizontal position belongs to the accepted timeline. Scrubbing and typing never change this cursor.
  private readonly committedTime = signal(0);
  readonly committedX = computed(() => {
    const { drawing, playback } = this.layout();
    const box = currentPage(drawing).objects[0];
    const track = playback.scenes[0].tracks.find(t => t.target === box.id && t.property === 'x');
    return track ? evaluateTrack(track, this.committedTime()) : box.x;
  });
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
  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly pendingReload = signal(false);
  readonly alternative = signal<number | null>(null);
  readonly warning = computed(() => this.alternative() !== null ? 'conflict' : this.pendingReload() ? 'pending' : null);
  readonly locked = computed(() => this.editing() || this.warning() !== null);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.player.destroy());
  }

  ngAfterViewInit() {
    this.surface().fit();
  }

  load(discard = false) {
    this.player.pause();
    if (this.alternative() !== null) return;
    const { contentId, savedId } = this.layout();
    if (this.composing() || (!discard && (this.editing() || contentId !== savedId))) {
      this.pendingReload.set(true);
      return;
    }
    const next = createPlaybackWorkspace(this.saved);
    this.layout.set(next);
    this.committedTime.set(0);
    this.player.replace(next.playback, 0);
    this.edit(null);
    this.surface().fit();
  }

  resume() {
    this.pendingReload.set(false);
    this.field().nativeElement.focus();
  }

  conflict() {
    this.player.pause();
    this.alternative.set(30);
  }

  keepLocal() {
    if (this.composing()) return;
    this.alternative.set(null);
    this.resume();
  }

  edit(raw: string | null) {
    this.pendingReload.set(false);
    this.draft.set(raw);
    this.error.set(null);
  }

  applyDraft(frame: PlaybackFrame) {
    const raw = this.draft()?.trim();
    if (this.composing() || !this.editing() || this.warning()) return;
    if (!raw || !Number.isFinite(Number(raw))) {
      this.error.set('x 座標を数値で入力してください。');
      return;
    }
    this.place(Number(raw), frame, true);
  }

  place(x: number, frame: PlaybackFrame, fromDraft = false) {
    this.apply({ type: 'update', changes: [{ id: this.picture().box.id, changes: { x } }] }, frame, fromDraft);
  }

  apply(action: DrawingIntent, frame: PlaybackFrame, fromDraft = false) {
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
    if (intent.type !== 'drawing') {
      if (this.composing() || this.warning() || (this.editing() && !fromDraft)) return;
      this.player.seek(frame.timeMs);
    }
    const next = applyPlaybackProjectIntent(this.layout(), intent);
    if (!next.accepted) {
      this.error.set('変更できません。座標と選択中の図形を確認してください。');
      return;
    }
    this.layout.set(next.state);
    if (intent.type === 'drawing') return;
    this.committedTime.set(frame.timeMs);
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
