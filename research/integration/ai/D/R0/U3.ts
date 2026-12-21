import { Component, afterNextRender, computed, signal } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import {
  DrawingSurface, applyDrawingIntent, createDrawingState, currentPage, makeDrawingObject, newDrawingPage,
  type DrawingCanvasFactory, type DrawingIntent,
} from '../../.ui/generated/angular/drawing';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';

function startDrawing() {
  const page = newDrawingPage('配置図');
  const block = makeDrawingObject('rect', page.layers[0]!.id,
    { x: 10, y: 30, width: 80, height: 50 }, { name: '受付' });
  return createDrawingState({ version: 1, pages: [{ ...page, objects: [block] }] });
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
      <p role="status">長方形の左端の X 座標 <strong data-state>{{ block().x }}</strong></p>
      <div class="actions">
        <button uiAction type="button" emphasis="primary" data-step [disabled]="!!error()" (click)="moveTo(block().x + 10)">右に10移動</button>
        <button uiAction type="button" data-undo [disabled]="!!error() || !drawing().history.past.length"
                (click)="apply({type: 'undo'})">元に戻す</button>
        <button uiAction type="button" data-redo [disabled]="!!error() || !drawing().history.future.length"
                (click)="apply({type: 'redo'})">やり直す</button>
      </div>
      <ui-form-field controlId="position" label="X 座標" required hint="数値を入力し、Enter または欄を離れて反映します。" [error]="error()">
        <input uiFieldControl id="position" type="number" step="any" required #xInput [value]="block().x"
          (input)="error.set(null)" (change)="moveTo(xInput.valueAsNumber)" (keydown.enter)="moveTo(xInput.valueAsNumber)">
      </ui-form-field>
      <ui-drawing-surface label="受付の位置のプレビュー" [state]="drawing()" [readonly]="true"
        [canvas]="renderer.factory()" (canvasFailed)="renderer.destroy()" />
      <ui-form-field controlId="note" label="配置メモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
    </main>
  `,
  styles: `
    main { display: grid; gap: var(--ui-space-field); max-inline-size: var(--ui-size-content);
      margin-inline: auto; padding: var(--ui-space-page); }
    h1, p { margin: 0; }
    .actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-control-gap); }
    ui-drawing-surface { min-inline-size: 0; block-size: var(--ui-size-grid-item); }
  `,
})
export class AppComponent {
  readonly drawing = signal(startDrawing());
  readonly block = computed(() => currentPage(this.drawing()).objects[0]!);
  readonly error = signal<string | null>(null);
  readonly note = signal('');
  readonly renderer = new RectangleRenderer();

  constructor() {
    afterNextRender(() => { void this.renderer.attach(); });
  }

  moveTo(x: number) {
    if (!Number.isFinite(x)) {
      this.error.set('X 座標に数値を入力してください。');
      return;
    }
    if (x === this.block().x) return;
    this.apply({ type: 'update', changes: [{ id: this.block().id, changes: { x } }] });
  }

  apply(intent: DrawingIntent) {
    const result = applyDrawingIntent(this.drawing(), intent);
    if (!result.accepted) {
      this.error.set('位置を変更できませんでした。座標を確認してください。');
      return;
    }
    this.error.set(null);
    this.drawing.set(result.state);
  }

  ngOnDestroy() { this.renderer.destroy(); }
}
