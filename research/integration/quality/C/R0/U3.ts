import { afterNextRender, Component, computed, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, currentPage, makeDrawingObject, newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { Container, Stack } from '../../.ui/generated/angular/layout';

function initialDrawing() {
  const page = newDrawingPage('申請書');
  const stamp = makeDrawingObject('roundRect', page.layers[0].id,
    { x: 10, y: 60, width: 120, height: 60 }, { name: '受付印', text: '受付' });
  return createDrawingState({
    version: 1, pages: [{ ...page, width: 360, height: 180, margin: 0, objects: [stamp] }],
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, DrawingSurface, Container, Stack],
  styles: `ui-drawing-surface { block-size: var(--ui-size-grid-item); }`,
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">受付印の配置</h1>
        <ui-form-field controlId="drawing-note" label="配置メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p>受付印の左端　X = <output data-state>{{ stamp().x }}</output> px</p>
        <ui-drawing-surface label="申請書の受付印" [state]="state()" (intent)="apply($event)"
          [readonly]="draft() !== null" />
        <ui-stack direction="horizontal" align="center" gap="compact">
          <button uiAction type="button" data-step emphasis="primary" (click)="setX(stamp().x + 10)"
            [disabled]="draft() !== null">右に10 px 移動</button>
          <button uiAction type="button" data-undo (click)="apply({type: 'undo'})"
            [disabled]="draft() !== null || !state().history.past.length">元に戻す</button>
          <button uiAction type="button" data-redo (click)="apply({type: 'redo'})"
            [disabled]="draft() !== null || !state().history.future.length">やり直す</button>
        </ui-stack>
        <ui-form-field controlId="x-position" label="X座標（px）" required>
          <input uiFieldControl #position type="text" inputmode="decimal" [value]="draft() ?? stamp().x"
            (input)="draft.set(position.value)" (keydown)="onPositionKey($event, position.value)">
        </ui-form-field>
        <ui-stack direction="horizontal" gap="compact">
          <button uiAction type="button" (click)="enterX(position.value)" [disabled]="draft() === null">座標を適用</button>
          <button uiAction type="button" (click)="resetDraft()" [disabled]="draft() === null">入力を取り消す</button>
        </ui-stack>
        @if (error()) { <p role="alert">{{ error() }}</p> }
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly state = signal(initialDrawing());
  readonly stamp = computed(() => currentPage(this.state()).objects[0]);
  readonly draft = signal<string | null>(null);
  readonly error = signal('');
  private readonly surface = viewChild.required(DrawingSurface);

  constructor() {
    afterNextRender(() => this.surface().fit());
  }

  resetDraft() {
    this.draft.set(null);
    this.error.set('');
  }

  onPositionKey(event: KeyboardEvent, value: string) {
    if (event.key === 'Enter' && !event.isComposing) this.enterX(value);
  }

  enterX(value: string) {
    if (!value.trim() || !Number.isFinite(Number(value))) {
      this.error.set('X座標に数値を入力してください。');
      return;
    }
    this.setX(Number(value));
  }

  setX(x: number) {
    if (this.apply({ type: 'update', changes: [{ id: this.stamp().id, changes: { x } }] })) {
      this.resetDraft();
      this.surface().fit();
    }
  }

  apply(intent: DrawingIntent) {
    if (['delete', 'duplicate', 'paste'].includes(intent.type)) {
      this.error.set('この用紙には受付印を1個だけ配置できます。');
      return false;
    }
    const result = applyDrawingIntent(this.state(), intent);
    if (result.accepted) this.state.set(result.state);
    if (intent.type !== 'viewport') this.error.set(result.accepted ? '' : '変更できませんでした。座標と選択を確認してください。');
    return result.accepted;
  }
}
