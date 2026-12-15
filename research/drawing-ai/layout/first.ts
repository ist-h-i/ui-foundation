import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, signal, viewChild,
} from '@angular/core';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, currentPage, makeDrawingObject,
  newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';

function initialLayout() {
  const page = newDrawingPage('ホーム画面');
  const layer = page.layers[0].id;

  function card(groupId: string, title: string, x: number) {
    return [
      {
        ...makeDrawingObject('roundRect', layer, { x, y: 64, width: 224, height: 128 },
          { name: title + 'の背景', text: '' }),
        groupId,
      },
      {
        ...makeDrawingObject('text', layer, { x: x + 16, y: 80, width: 192, height: 40 },
          { name: title + 'のタイトル', text: title }),
        groupId,
      },
    ];
  }

  return createDrawingState({
    version: 1,
    pages: [{
      ...page, width: 576, height: 320,
      groups: [{ id: 'news' }, { id: 'activity' }],
      objects: [
        ...card('news', 'お知らせ', 40),
        ...card('activity', '最近の活動', 312),
      ],
    }],
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DrawingSurface],
  styles: [`
    main { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-control-gap); }
    h1, p { margin: 0; }
    .actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-control-gap); }
    button { font: inherit; min-block-size: var(--ui-size-control); }
    button[aria-pressed="true"] { font-weight: bold; text-decoration: underline; }
  `],
  template: `
    <main lang="ja">
      <h1>カード配置エディター</h1>
      <p>背景かタイトルをドラッグして、カードを移動します。重なったカードは下の名前で選択できます。</p>
      <div class="actions" role="group" aria-label="カードの選択">
        @for (title of titles(); track title.id) {
          <button type="button" [attr.aria-pressed]="state().selection.ids.includes(title.id)"
            (click)="apply({type: 'select', ids: [title.id]})">{{ title.text }}</button>
        }
      </div>
      <div class="actions" role="group" aria-label="配置の操作">
        <button type="button" [disabled]="!state().history.past.length"
          (click)="apply({type: 'undo'})">元に戻す</button>
        <button type="button" [disabled]="!state().history.future.length"
          (click)="apply({type: 'redo'})">やり直す</button>
        <button type="button" (click)="surface.fit()">ページ全体を表示</button>
      </div>
      @if (notice()) { <p role="status">{{ notice() }}</p> }
      <ui-drawing-surface #surface label="ホーム画面のカード配置"
        [state]="state()" (intent)="apply($event)" />
    </main>
  `,
})
export class AppComponent {
  readonly state = signal(initialLayout());
  readonly notice = signal('');
  readonly titles = computed(() => currentPage(this.state()).objects.filter(o => o.kind === 'text'));
  private readonly editor = viewChild.required(DrawingSurface);

  constructor() {
    afterNextRender(() => this.editor().fit());
  }

  apply(intent: DrawingIntent) {
    switch (intent.type) {
      case 'select':
      case 'move':
      case 'viewport':
      case 'undo':
      case 'redo': {
        const next = applyDrawingIntent(this.state(), intent);
        if (next.accepted) this.state.set(next.state);
        this.notice.set(next.accepted ? '' : '操作できません。カードを選び直してください。');
        break;
      }
      default:
        this.notice.set('この画面ではカードの位置だけを変更できます。');
    }
  }
}
