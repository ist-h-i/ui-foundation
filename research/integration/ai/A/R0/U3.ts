import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, currentPage, makeDrawingObject, newDrawingPage,
  type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';

function initialDrawing() {
  const page = newDrawingPage('確認印の配置');
  const stamp = makeDrawingObject('roundRect', page.layers[0]!.id,
    { x: 10, y: 30, width: 80, height: 40 }, { name: '確認印', text: '確認' });
  return createDrawingState({
    version: 1,
    pages: [{ ...page, width: 320, height: 100, margin: 0, objects: [stamp] }],
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Container, Stack, DrawingSurface],
  template: `
    <main lang="ja">
      <ui-container>
        <ui-stack>
          <h1 uiTypography="page-title">確認印の配置</h1>
          <ui-form-field controlId="note" label="配置メモ">
            <input uiFieldControl type="text" id="note" data-note />
          </ui-form-field>
          <p role="status">左端からの位置　<strong data-state>{{ stamp().x }}</strong> px</p>
          <ui-form-field controlId="x" label="横位置（px）" required
            [hint]="'0 から ' + maxX() + ' までの整数を入力してください。'" [error]="error()">
            <input uiFieldControl id="x" type="number" required min="0" [attr.max]="maxX()"
              #position [value]="stamp().x" (change)="setX(position.valueAsNumber)"
              (keydown.enter)="position.blur()" />
          </ui-form-field>
          <ui-stack direction="horizontal">
            <button uiAction type="button" emphasis="primary" tone="normal" data-step
              [disabled]="stamp().x + 10 > maxX()" (click)="setX(stamp().x + 10)">右へ 10 px</button>
            <button uiAction type="button" data-undo [disabled]="!drawing().history.past.length"
              (click)="apply({ type: 'undo' })">元に戻す</button>
            <button uiAction type="button" data-redo [disabled]="!drawing().history.future.length"
              (click)="apply({ type: 'redo' })">やり直す</button>
          </ui-stack>
          <ui-drawing-surface label="確認印の位置を調整" [state]="drawing()" (intent)="apply($event)" />
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly drawing = signal(initialDrawing());
  readonly stamp = computed(() => currentPage(this.drawing()).objects[0]!);
  readonly maxX = computed(() => currentPage(this.drawing()).width - this.stamp().width);
  readonly error = signal<string | null>(null);

  setX(x: number): void {
    if (!Number.isInteger(x) || x < 0 || x > this.maxX()) {
      this.error.set('入力範囲を確認してください。位置は変わっていません。');
      return;
    }
    this.apply({ type: 'update', changes: [{ id: this.stamp().id, changes: { x } }] });
  }

  apply(intent: DrawingIntent): void {
    if (!['move', 'select', 'update', 'viewport', 'undo', 'redo'].includes(intent.type)) {
      this.error.set('確認印の位置だけを変更できます。');
      return;
    }
    const result = applyDrawingIntent(this.drawing(), intent);
    const page = currentPage(result.state);
    const shape = page.objects[0]!;
    if (!result.accepted || shape.x < 0 || shape.x + shape.width > page.width ||
        shape.y < 0 || shape.y + shape.height > page.height) {
      this.error.set('変更できません。確認印が用紙に収まる位置を指定してください。');
      return;
    }
    this.drawing.set(result.state);
    this.error.set(null);
  }
}
