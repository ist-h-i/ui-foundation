import { Component, computed, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import {
  applyDrawingIntent, createDrawingState, currentPage, DrawingSurface,
  makeDrawingObject, newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Stack, Typography, FormField, FieldControl, ActionControl, DrawingSurface],
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">確認欄の位置を調整</h1>
        <ui-form-field controlId="drawing-note" label="レイアウトのメモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <ui-form-field controlId="coordinate" label="確認欄の左端の座標 x" required
          [hint]="'0 から ' + limit + ' までの整数を入力して確定します。'" hintPosition="before"
          [error]="invalid() ? '範囲内の整数に修正してください。' : null">
          <input uiFieldControl #editor type="number" min="0" [max]="limit" step="1"
            [value]="x()" (change)="setX(editor.valueAsNumber)">
        </ui-form-field>
        <ui-stack direction="horizontal" gap="compact">
          <button uiAction type="button" data-step emphasis="primary" tone="normal"
            [disabled]="invalid() || x() + 10 > limit" (click)="setX(x() + 10)">右に10移動</button>
          <button uiAction type="button" data-undo emphasis="secondary" tone="normal"
            [disabled]="invalid() || !drawing().history.past.length" (click)="apply({type: 'undo'})">元に戻す</button>
          <button uiAction type="button" data-redo emphasis="secondary" tone="normal"
            [disabled]="invalid() || !drawing().history.future.length" (click)="apply({type: 'redo'})">やり直す</button>
          <button uiAction type="button" emphasis="secondary" tone="normal" (click)="surface().fit()">全体を表示</button>
        </ui-stack>
        <p role="status">現在の x 座標　<strong data-state>{{ x() }}</strong></p>
        <ui-drawing-surface label="申請書の確認欄" [state]="drawing()" [readonly]="true" (intent)="apply($event)" />
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  private readonly page = { ...newDrawingPage('申請書'), width: 240, height: 140, margin: 0 };
  private readonly box = makeDrawingObject('rect', this.page.layers[0]!.id,
    { x: 10, y: 40, width: 80, height: 50 }, { name: '確認欄', text: '確認' });
  readonly limit = this.page.width - this.box.width;
  readonly drawing = signal(createDrawingState({ version: 1, pages: [{ ...this.page, objects: [this.box] }] }));
  readonly x = computed(() => currentPage(this.drawing()).objects[0]!.x);
  readonly invalid = signal(false);
  readonly surface = viewChild.required(DrawingSurface);

  ngAfterViewInit(): void {
    this.surface().fit();
  }

  setX(x: number): void {
    this.invalid.set(!Number.isInteger(x) || x < 0 || x > this.limit);
    if (this.invalid() || x === this.x()) return;
    this.apply({ type: 'update', changes: [{ id: this.box.id, changes: { x } }] });
  }

  apply(intent: DrawingIntent): void {
    const result = applyDrawingIntent(this.drawing(), intent);
    if (result.accepted) this.drawing.set(result.state);
    else if (intent.type === 'update') this.invalid.set(true);
  }
}
