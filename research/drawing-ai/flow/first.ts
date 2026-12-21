import { afterNextRender, ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, makeDrawingConnection, makeDrawingObject, newDrawingPage,
  type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { DrawingInspector, DrawingObjectList, DrawingToolbar } from '../../.ui/generated/angular/drawing-tools';

function applicationFlow() {
  const page = newDrawingPage('申請フロー');
  const layerId = page.layers[0]!.id;
  const node = (name: string, x: number, y: number) =>
    makeDrawingObject('node', layerId, { x, y, width: 128, height: 64 }, { name, text: name });
  const link = (from: string, to: string, label: string) =>
    ({ ...makeDrawingConnection(from, to, layerId), label });

  const application = node('申請', 120, 20);
  const review = node('審査', 120, 168);
  const approval = node('承認', 16, 316);
  const revision = node('差し戻し', 224, 316);
  return createDrawingState({
    version: 1,
    pages: [{
      ...page, width: 368, height: 400, margin: 16,
      objects: [application, review, approval, revision],
      connections: [
        link(application.id, review.id, '提出'),
        link(review.id, approval.id, '不備なし'),
        link(review.id, revision.id, '要修正'),
      ],
    }],
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DrawingSurface, DrawingToolbar, DrawingInspector, DrawingObjectList],
  styles: [`
    main, .editor { display: grid; gap: var(--ui-space-control-gap); }
    .editor {
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
      align-items: start;
    }
    .editor > * { min-inline-size: 0; }
    h1, p { margin: 0; }
  `],
  template: `
    <main lang="ja">
      <h1>申請フロー</h1>
      <p>図または一覧で接続線を選ぶと、ラベルや接続先を編集できます。</p>
      <ui-drawing-toolbar [state]="state()" (intent)="apply($event)"
        (fitRequested)="$event === 'page' ? surface.fit() : surface.fitSelection()" />
      @if (rejected()) {
        <p role="alert">変更できませんでした。選択した対象と入力内容を確認してください。</p>
      }
      <div class="editor">
        <ui-drawing-surface #surface label="申請から審査を経て承認または差し戻しに進むフロー"
          [state]="state()" (intent)="apply($event)" />
        <ui-drawing-inspector [state]="state()" (intent)="apply($event)" />
        <ui-drawing-object-list [state]="state()" (intent)="apply($event)" />
      </div>
    </main>
  `,
})
export class AppComponent {
  readonly state = signal(applicationFlow());
  readonly rejected = signal(false);
  private readonly drawing = viewChild.required(DrawingSurface);

  constructor() {
    afterNextRender(() => this.drawing().fit());
  }

  apply(intent: DrawingIntent) {
    const next = applyDrawingIntent(this.state(), intent);
    this.rejected.set(!next.accepted);
    if (next.accepted) this.state.set(next.state);
  }
}
