import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Stack } from '../../.ui/generated/angular/layout';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, currentPage, makeDrawingObject, newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';

function initialDrawing() {
  const page = newDrawingPage('申請書');
  const stamp = makeDrawingObject('rect', page.layers[0]!.id,
    { x: 10, y: 40, width: 120, height: 60 }, { name: '受付欄', text: '受付' });
  return createDrawingState({ version: 1, pages: [{ ...page, objects: [stamp] }] });
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Stack, DrawingSurface],
  template: `
    <main lang="ja" data-ui-profile="guided">
      <ui-stack>
        <h1 uiTypography="page-title">申請書の受付欄を配置</h1>
        <p role="status">受付欄の左端　X = <strong data-state>{{ stamp().x }}</strong> px</p>
        <ui-form-field label="X 座標（px）" controlId="stamp-x" required [error]="error()"
            [hint]="'0 から ' + limit() + ' までの整数を入力してください。'">
          <input #position id="stamp-x" uiFieldControl type="number" required min="0" [max]="limit()"
              [value]="stamp().x" (change)="place(position.valueAsNumber)">
        </ui-form-field>
        <ui-stack direction="horizontal">
          <button uiAction type="button" emphasis="primary" tone="normal" data-step
              [disabled]="!!error() || stamp().x + 10 > limit()" (click)="place(stamp().x + 10)">右に10 px移動</button>
          <button uiAction type="button" data-undo [disabled]="!!error() || !drawing().history.past.length"
              (click)="apply({type: 'undo'})">元に戻す</button>
          <button uiAction type="button" data-redo [disabled]="!!error() || !drawing().history.future.length"
              (click)="apply({type: 'redo'})">やり直す</button>
        </ui-stack>
        <ui-form-field label="配置メモ" controlId="drawing-note">
          <input id="drawing-note" data-note uiFieldControl type="text">
        </ui-form-field>
        <ui-drawing-surface label="受付欄の配置プレビュー" [state]="drawing()" [readonly]="true"
            (intent)="view($event)" />
      </ui-stack>
    </main>
  `,
})
export class AppComponent {
  readonly drawing = signal(initialDrawing());
  readonly stamp = computed(() => currentPage(this.drawing()).objects[0]!);
  readonly limit = computed(() => Math.floor(currentPage(this.drawing()).width - this.stamp().width));
  readonly error = signal<string | null>(null);

  place(x: number) {
    if (!Number.isInteger(x) || x < 0 || x > this.limit()) {
      this.error.set('受付欄が用紙内に収まる整数を入力してください。');
      return;
    }
    this.error.set(null);
    if (x !== this.stamp().x) {
      this.apply({ type: 'update', changes: [{ id: this.stamp().id, changes: { x } }] });
    }
  }

  view(intent: DrawingIntent) {
    if (intent.type === 'viewport') this.apply(intent);
  }

  apply(intent: DrawingIntent) {
    const result = applyDrawingIntent(this.drawing(), intent);
    if (result.accepted) this.drawing.set(result.state);
    else this.error.set('位置を変更できません。座標を確認してください。');
  }
}
