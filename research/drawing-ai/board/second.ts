import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { drawingCanvas } from '../../.ui/generated/angular/drawing-canvas';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, makeDrawingObject, newDrawingPage,
  type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import {
  DrawingInspector, DrawingObjectList, DrawingToolbar,
} from '../../.ui/generated/angular/drawing-tools';

function openBoard() {
  const page = newDrawingPage('打ち合わせ');
  const layer = page.layers[0].id;
  const objects = [
    makeDrawingObject('note', layer, { x: 24, y: 24, width: 216, height: 88 },
      { name: '付箋 1・議題', text: '次の企画を決める' }),
    makeDrawingObject('note', layer, { x: 24, y: 136, width: 216, height: 88 },
      { name: '付箋 2・準備', text: '必要な資料を集める' }),
  ];
  return createDrawingState({ version: 1, pages: [{ ...page, objects }] });
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DrawingToolbar, DrawingSurface, DrawingObjectList, DrawingInspector],
  styles: [`
    main, .panels { display: grid; gap: var(--ui-space-control-gap); }
    main > *, .panels > * { min-inline-size: 0; }
    .panels { grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr)); }
    h1, p { margin: 0; }
  `],
  template: `
    <main lang="ja">
      <h1>打ち合わせの付箋ボード</h1>
      <p>ツールで「手描き」を選び、ボード上をドラッグして線を描けます。</p>
      <ui-drawing-toolbar [state]="state()" (intent)="apply($event)"
        (fitRequested)="$event === 'page' ? surface.fit() : surface.fitSelection()" />
      <div>
        <button type="button" [disabled]="canvasFailed()" [attr.aria-pressed]="useCanvas()"
          (click)="useCanvas.set(!useCanvas())">Canvas 表示</button>
        <span role="status">
          @if (canvasFailed()) { Canvas を利用できないため、SVG で編集を続けます。 }
          @else { 現在の表示は {{ useCanvas() ? 'Canvas' : 'SVG' }} です。 }
        </span>
      </div>
      @if (rejected()) {
        <p role="alert">変更できませんでした。選択した対象とロックの状態を確認してください。</p>
      }
      <ui-drawing-surface #surface label="打ち合わせの付箋ボード"
        [state]="state()" (intent)="apply($event)"
        [canvas]="useCanvas() ? raster : null" (canvasFailed)="fallback()" />
      <p>付箋の編集は、一覧で付箋にフォーカスして Enter を押し、Tab で属性のテキスト欄に移動します。</p>
      <div class="panels">
        <ui-drawing-object-list [state]="state()" (intent)="apply($event)" />
        <ui-drawing-inspector [state]="state()" (intent)="apply($event)" />
      </div>
    </main>
  `,
})
export class AppComponent {
  readonly state = signal(openBoard());
  readonly rejected = signal(false);

  readonly raster = drawingCanvas;
  readonly useCanvas = signal(false);
  readonly canvasFailed = signal(false);

  fallback() {
    this.useCanvas.set(false);
    this.canvasFailed.set(true);
  }

  apply(intent: DrawingIntent) {
    const result = applyDrawingIntent(this.state(), intent);
    this.rejected.set(!result.accepted);
    if (result.accepted) this.state.set(result.state);
  }
}
