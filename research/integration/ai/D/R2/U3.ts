import { Component, afterNextRender, afterRenderEffect, computed, signal } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import {
  DrawingSurface, currentPage, makeDrawingObject, newDrawingPage, type DrawingCanvasFactory,
} from '../../.ui/generated/angular/drawing';
import { PlaybackController, evaluatePlayback } from '../../.ui/generated/angular/playback';
import {
  applyPlaybackProjectIntent, createPlaybackWorkspace, projectDrawing, type PlaybackProjectIntent,
} from '../../.ui/generated/angular/playback-drawing';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';

const frameMs = 50;
const frameCount = 120;

function startDrawing() {
  const page = newDrawingPage('配置図');
  const block = makeDrawingObject('rect', page.layers[0]!.id,
    { x: 10, y: 30, width: 80, height: 50 }, { name: '受付' });
  const keys = Array.from({ length: frameCount + 1 }, (_, frame) => ({
    timeMs: frame * frameMs, value: block.x + frame, curve: 'step' as const,
  }));
  return createPlaybackWorkspace({
    version: 1,
    drawing: { version: 1, pages: [{ ...page, objects: [block] }] },
    playback: { version: 1, scenes: [{
      id: 'arrival', name: '受付の移動', durationMs: frameMs * frameCount,
      tracks: [{ id: 'position', pageId: page.id, target: block.id, property: 'x', name: 'X 座標', kind: 'number', keys }],
    }] },
  });
}

// The public surface owns the canvas and falls back to SVG if this projection fails.
class RectangleRenderer {
  readonly factory = signal<DrawingCanvasFactory | null>(null);
  private closed = false;

  async attach() {
    try {
      const { default: Konva } = await import('konva');
      if (this.closed) return;
      this.factory.set(canvas => {
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas unavailable');
        let disposed = false;
        return {
          paint(frame) {
            if (disposed || !frame.width || !frame.height) return;
            const { x, y, zoom } = frame.viewport;
            const scene = new Konva.Group({ x, y, scaleX: zoom, scaleY: zoom });
            try {
              for (const { object, ink } of frame.items) {
                if (object?.kind !== 'rect') throw new Error('Unsupported shape');
                scene.add(new Konva.Rect({
                  x: object.x, y: object.y, width: object.width, height: object.height,
                  fill: ink.fill, stroke: ink.stroke, strokeWidth: ink.strokeWidth, opacity: ink.opacity,
                }));
              }
              const image = scene.toCanvas({
                x: 0, y: 0, width: frame.width, height: frame.height, pixelRatio: window.devicePixelRatio,
              });
              canvas.width = image.width;
              canvas.height = image.height;
              context.drawImage(image, 0, 0);
            } finally {
              scene.destroy();
            }
          },
          destroy() { disposed = true; },
        };
      });
    } catch {
      if (!this.closed) this.factory.set(null);
    }
  }

  destroy() {
    this.closed = true;
    this.factory.set(null);
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, DrawingSurface, FieldControl, FormField, Typography],
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">受付の配置</h1>
      <p>長方形の左端の X 座標 <strong data-state>{{ block().x }}</strong></p>
      <p role="status">再生 <strong data-playing>{{ player.state().playing ? 'on' : 'off' }}</strong></p>
      <p>再生中に位置を変えると、表示中のコマで止まり、その位置から編集できます。</p>
      <div class="actions">
        <button uiAction type="button" data-play [disabled]="!!error()" (click)="togglePlay()">
          {{ player.state().playing ? '一時停止' : '再生' }}
        </button>
        <button uiAction type="button" emphasis="primary" data-step [disabled]="!!error()" (click)="step()">右に10移動</button>
        <button uiAction type="button" data-undo [disabled]="!!error() || !project().past.length"
                (click)="apply({type: 'undo'})">元に戻す</button>
        <button uiAction type="button" data-redo [disabled]="!!error() || !project().future.length"
                (click)="apply({type: 'redo'})">やり直す</button>
      </div>
      <ui-form-field controlId="position" label="X 座標" required hint="数値を入力し、Enter または欄を離れて反映します。" [error]="error()">
        <input uiFieldControl id="position" type="number" step="any" required #xInput [value]="block().x"
          (focus)="pauseDisplayed()" (input)="error.set(null)" (change)="moveTo(xInput.valueAsNumber)" (keydown.enter)="moveTo(xInput.valueAsNumber)">
      </ui-form-field>
      <ui-drawing-surface label="受付の位置のプレビュー" [state]="drawing()" [readonly]="true"
        [canvas]="renderer.factory()" (canvasFailed)="renderer.destroy()" />
      <section aria-labelledby="proposal">
        <h2 uiTypography="section-title" id="proposal">配置候補を編集</h2>
        <ui-form-field controlId="candidate" label="候補の X 座標" required [error]="draftError()"
          hint="候補を反映すると表示中のコマの位置が変わります。再読み込みは候補だけが対象です。">
          <input uiFieldControl type="text" inputmode="decimal" required data-draft #candidate
            [value]="draftText()" (input)="edit(candidate.value)" (focus)="pauseDisplayed()"
            (compositionstart)="composing.set(true)" (compositionend)="finishComposition(candidate.value)">
        </ui-form-field>
        <div class="actions">
          <button type="button" uiAction (click)="acceptCandidate()"
            [disabled]="composing() || !!error() || warning() === 'conflict'">候補を保存して反映</button>
          <button type="button" uiAction data-load (click)="load()">候補を再読み込み</button>
          <button type="button" uiAction data-conflict (click)="conflict()">別の編集者が候補を更新した場合を確認</button>
        </div>
        <p role="status">下書き <strong data-warning>{{ warning() }}</strong>
          @if (warning() === 'conflict') {
            別の候補（X = {{ source().x }}）が保存されました。入力中の値を残しています。
          } @else if (warning() === 'pending') {
            入力中のため、再読み込みを保留しました。
          } @else if (changed()) { 編集中です。 } @else { 保存済みの候補です。 }
        </p>
        @if (warning()) {
          <div class="actions">
            <button type="button" uiAction data-continue (click)="candidate.focus()">下書きの編集を続ける</button>
            @if (warning() === 'conflict') {
              <button type="button" uiAction [disabled]="composing()" (click)="keepMine()">新しい候補を確認し、下書きを使う</button>
            }
            <button type="button" uiAction tone="danger" [disabled]="composing()" (click)="discard()">下書きを破棄して読み直す</button>
          </div>
        }
      </section>
      <ui-form-field controlId="note" label="配置メモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
    </main>
  `,
  styles: `
    main { display: grid; gap: var(--ui-space-field); max-inline-size: var(--ui-size-content);
      margin-inline: auto; padding: var(--ui-space-page); }
    h1, h2, p { margin: 0; }
    section { display: grid; gap: var(--ui-space-control-gap); min-inline-size: 0; }
    .actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-control-gap); }
    ui-drawing-surface { min-inline-size: 0; block-size: var(--ui-size-grid-item); }
  `,
})
export class AppComponent {
  readonly project = signal(startDrawing());
  readonly player = new PlaybackController(this.project().playback);
  private readonly time = computed(() => Math.floor(this.player.state().timeMs / frameMs) * frameMs);
  private readonly frame = computed(() => evaluatePlayback(this.project().playback, this.time()));
  readonly drawing = computed(() => projectDrawing(this.project().drawing, this.frame()));
  private renderedMs = 0;
  readonly block = computed(() => currentPage(this.drawing()).objects[0]!);
  readonly error = signal<string | null>(null);
  readonly note = signal('');
  readonly renderer = new RectangleRenderer();

  // The proposed coordinate has its own local revision, independent of the playing frame.
  readonly source = signal({ revision: 1, x: this.block().x });
  private readonly baseline = signal(this.source());
  readonly draftText = signal(String(this.baseline().x));
  readonly composing = signal(false);
  readonly changed = computed(() => this.composing() || this.draftText() !== String(this.baseline().x));
  readonly warning = signal<'pending' | 'conflict' | ''>('');
  readonly draftError = signal<string | null>(null);

  constructor() {
    afterNextRender(() => { void this.renderer.attach(); });
    afterRenderEffect(() => { this.renderedMs = this.frame().timeMs; });
  }

  edit(value: string) {
    this.draftText.set(value);
    this.draftError.set(null);
    if (this.warning() === 'pending') this.warning.set('');
  }

  finishComposition(value: string) {
    this.composing.set(false);
    this.edit(value);
  }

  load() {
    const latest = this.source();
    if (latest.revision !== this.baseline().revision) {
      this.warning.set('conflict');
    } else if (this.changed()) {
      this.warning.set('pending');
    } else {
      this.discard();
    }
  }

  conflict() {
    this.source.update(previous => ({ revision: previous.revision + 1, x: previous.x + 10 }));
    this.load();
  }

  keepMine() {
    if (this.composing() || this.warning() !== 'conflict') return;
    this.baseline.set(this.source());
    this.warning.set('');
  }

  discard() {
    if (this.composing()) return;
    this.baseline.set(this.source());
    this.draftText.set(String(this.baseline().x));
    this.draftError.set(null);
    this.warning.set('');
  }

  acceptCandidate() {
    if (this.composing() || this.error()) return;
    if (this.baseline().revision !== this.source().revision) {
      this.warning.set('conflict');
      return;
    }
    const text = this.draftText().trim();
    const x = Number(text);
    if (!text || !Number.isFinite(x)) {
      this.draftError.set('候補の座標に数値を入力してください。');
      return;
    }
    this.pauseDisplayed();
    this.moveTo(x);
    if (this.block().x !== x) {
      this.error.set(null);
      this.draftError.set('この位置には移動できません。候補を修正してください。');
      return;
    }
    if (this.source().x !== x) this.source.update(current => ({ revision: current.revision + 1, x }));
    this.discard();
  }

  pauseDisplayed() {
    if (this.player.state().playing) this.player.seek(this.renderedMs);
  }

  togglePlay() {
    if (this.player.state().playing) {
      this.pauseDisplayed();
    } else {
      if (this.time() >= this.player.duration()) this.player.seek(0);
      this.player.play();
    }
  }

  step() {
    this.pauseDisplayed();
    this.moveTo(this.block().x + 10);
  }

  moveTo(x: number) {
    if (!Number.isFinite(x)) {
      this.error.set('X 座標に数値を入力してください。');
      return;
    }
    if (x === this.block().x) return;
    this.apply({
      type: 'keyframe', frame: this.frame(),
      action: { type: 'update', changes: [{ id: this.block().id, changes: { x } }] },
    });
  }

  apply(intent: PlaybackProjectIntent) {
    this.pauseDisplayed();
    const position = this.time();
    const result = applyPlaybackProjectIntent(this.project(), intent);
    if (!result.accepted) {
      this.error.set('位置を変更できませんでした。座標を確認してください。');
      return;
    }
    this.error.set(null);
    this.project.set(result.state);
    this.player.replace(result.state.playback, position);
  }

  ngOnDestroy() { this.player.destroy(); this.renderer.destroy(); }
}
