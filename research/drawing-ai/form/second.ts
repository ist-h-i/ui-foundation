import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, currentPage, makeDrawingObject, newDrawingPage,
  type DrawingIntent, type DrawingObject,
} from '../../.ui/generated/angular/drawing-model';

const pxPerMm = 96 / 25.4;

function formPage(number: number) {
  const page = newDrawingPage(`${number}ページ目`);
  const nameId = 'name-' + number;
  const dateId = 'date-' + number;
  const layer = page.layers[0]!.id;
  function field(groupId: string, name: string, top: number, width: number) {
    const row = { y: top * pxPerMm, height: 14 * pxPerMm };
    const label = makeDrawingObject('text', layer,
      { ...row, x: 30 * pxPerMm, width: 20 * pxPerMm }, { name, text: name });
    const box = makeDrawingObject('rect', layer,
      { ...row, x: 52 * pxPerMm, width: width * pxPerMm }, { name: name + '記入枠', text: '' });
    return [{ ...label, groupId }, { ...box, groupId }];
  }
  return {
    ...page,
    width: 210 * pxPerMm, height: 297 * pxPerMm, margin: 20 * pxPerMm,
    groups: [{ id: nameId }, { id: dateId }],
    objects: [...field(nameId, '氏名', 36, 128), ...field(dateId, '日付', 58, 72)],
  };
}

function formState() {
  return createDrawingState({ version: 1, pages: [formPage(1), formPage(2)] });
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DrawingSurface],
  styles: [`
    :host { display: block; min-inline-size: 0; }
    .controls { display: flex; flex-wrap: wrap; gap: var(--ui-space-control-gap); }
    button { min-block-size: var(--ui-size-control); font: inherit; }
    button[aria-pressed="true"] { font-weight: bold; }
    button:focus-visible { outline: var(--ui-border-focus) solid var(--ui-color-focus); }
  `],
  template: `
    <main lang="ja">
      <h1>記入欄の配置</h1>
      <p>A4 縦（210 × 297 mm）・上下左右の余白 20 mm</p>
      <nav class="controls" aria-label="記入用紙のページ">
        @for (page of state().document.pages; track page.id) {
          <button type="button" [attr.aria-pressed]="state().pageId === page.id"
            (click)="apply({type: 'selectPage', id: page.id})">{{ page.name }}</button>
        }
      </nav>
      <p id="help">Tab キーで欄のボタンに移り、矢印キーで見出しと記入枠を 1 mm ずつ動かせます。
        位置は用紙の左上から測ります。</p>
      <div class="controls" role="group" aria-label="記入欄の位置">
        @for (field of fields(); track field.id) {
          <button type="button" aria-describedby="help"
            [attr.aria-pressed]="state().selection.ids.includes(field.id)"
            (click)="select(field)" (keydown)="move($event, field)">
            {{ field.name }}欄　左 {{ mm(field.x) }} mm・上 {{ mm(field.y) }} mm
          </button>
        }
      </div>
      <p role="status">{{ feedback() }}</p>
      <div class="controls">
        <button type="button" [disabled]="!state().history.past.length"
          (click)="apply({type: 'undo'})">元に戻す</button>
        <button type="button" [disabled]="!state().history.future.length"
          (click)="apply({type: 'redo'})">やり直す</button>
        <button type="button" (click)="surface.fit()">用紙全体を表示</button>
        <button type="button" [disabled]="!state().selection.ids.length"
          (click)="surface.fitSelection()">選択欄を拡大</button>
      </div>
      <ui-drawing-surface #surface label="記入用紙の編集" [state]="state()" (intent)="apply($event)" />
    </main>
  `,
})
export class AppComponent {
  readonly state = signal(formState());
  readonly fields = computed(() => currentPage(this.state()).objects.filter(o => o.kind === 'text'));
  readonly feedback = signal('');

  mm(px: number) { return Math.round(px / pxPerMm * 100) / 100; }

  select(field: DrawingObject) {
    this.apply({ type: 'select', ids: [field.id] });
  }

  move(event: KeyboardEvent, field: DrawingObject) {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    const dx = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    const dy = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (!dx && !dy) return;
    event.preventDefault();
    this.select(field);
    const changes = currentPage(this.state()).objects
      .filter(o => o.groupId === field.groupId)
      .map(o => ({ id: o.id, changes: { x: o.x + dx * pxPerMm, y: o.y + dy * pxPerMm } }));
    if (this.apply({ type: 'update', changes })) {
      this.feedback.set(`${field.name}欄を左 ${this.mm(field.x) + dx} mm、上 ${this.mm(field.y) + dy} mm に移動しました。`);
    }
  }

  apply(intent: DrawingIntent): boolean {
    if (!['select', 'selectPage', 'viewport', 'move', 'update', 'undo', 'redo'].includes(intent.type)) {
      this.feedback.set('この帳票では記入欄の位置を変更できます。');
      return false;
    }
    const next = applyDrawingIntent(this.state(), intent);
    if (!next.accepted) {
      this.feedback.set('変更できません。記入欄を選び直してください。');
      return false;
    }
    const page = currentPage(next.state);
    const limit = page.margin - 1e-6;
    if (page.objects.some(o => o.x < limit || o.y < limit ||
        o.x + o.width > page.width - limit || o.y + o.height > page.height - limit)) {
      this.feedback.set('余白を 20 mm 残すため、これ以上移動できません。');
      return false;
    }
    this.state.set(next.state);
    this.feedback.set('');
    return true;
  }
}
