import { afterNextRender, ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, makeDrawingConnection, makeDrawingObject,
  newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { layoutDrawing } from '../../.ui/generated/angular/drawing-layout';
import { DrawingObjectList, DrawingToolbar } from '../../.ui/generated/angular/drawing-tools';

function createNetwork() {
  const page = newDrawingPage('ネットワーク構成図');
  const layerId = page.layers[0]!.id;
  const device = (name: string, x: number, y: number) =>
    makeDrawingObject('node', layerId, { x, y, width: 136, height: 64 }, { name, text: name });
  const router = device('ルーター', 32, 120);
  const terminals = [device('端末1', 264, 40), device('端末2', 264, 200)];

  return createDrawingState({
    version: 1,
    pages: [{
      ...page,
      width: 432,
      height: 304,
      objects: [router, ...terminals],
      connections: terminals.map(terminal => makeDrawingConnection(router.id, terminal.id, layerId)),
    }],
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DrawingSurface, DrawingObjectList, DrawingToolbar],
  template: `
    <main lang="ja">
      <h1>ネットワーク構成図</h1>
      <p>機器をクリックすると選択できます。ドラッグして配置を変えると、接続線も一緒に動きます。</p>
      <ui-drawing-toolbar [state]="state()" (intent)="apply($event)"
        (fitRequested)="$event === 'page' ? surface.fit() : surface.fitSelection()" />
      <p>
        <button type="button" (click)="arrange()">上から下に自動配置</button>
        直後に「元に戻す」を押すと、配置を取り消せます。
      </p>
      @if (rejected()) {
        <p role="alert">変更できませんでした。対象を選び直して、もう一度操作してください。</p>
      }
      <ui-drawing-surface #surface label="ルーターと端末の接続図"
        [state]="state()" (intent)="apply($event)" />
      <ui-drawing-object-list [state]="state()" (intent)="apply($event)" />
    </main>
  `,
})
export class AppComponent {
  readonly state = signal(createNetwork());
  readonly rejected = signal(false);
  private readonly drawing = viewChild.required(DrawingSurface);

  constructor() {
    afterNextRender(() => this.drawing().fit());
  }

  arrange() {
    const intent = layoutDrawing(this.state(), 'TB');
    if (intent.type === 'update' && intent.changes.length === 0) return;
    this.apply(intent);
  }

  apply(intent: DrawingIntent) {
    const result = applyDrawingIntent(this.state(), intent);
    this.rejected.set(!result.accepted);
    if (result.accepted) this.state.set(result.state);
  }
}
