import { Component, computed, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, currentPage, makeDrawingObject, newDrawingPage,
  type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { Container, Stack } from '../../.ui/generated/angular/layout';

function initialDrawing() {
  const page = newDrawingPage('配置図');
  const box = makeDrawingObject('rect', page.layers[0].id,
    { x: 10, y: 40, width: 60, height: 40 }, { name: '申請欄' });
  return createDrawingState({
    version: 1,
    pages: [{ ...page, width: 300, height: 120, margin: 0, objects: [box] }],
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  host: { "(window:resize)": "refitSelection()" },
  imports: [ActionControl, FieldControl, FormField, Typography, DrawingSurface, Container, Stack],
  template: `
    <main lang="ja">
      <ui-container background="surface">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">申請欄の配置</h1>
          <ui-form-field controlId="drawing-note" label="配置メモ">
            <input uiFieldControl data-note type="text">
          </ui-form-field>
          <p role="status" aria-atomic="true">左端の x 座標　<strong data-state>{{ box().x }}</strong></p>
          <ui-stack direction="horizontal" gap="compact">
            <button uiAction type="button" data-step emphasis="primary" tone="normal"
              [disabled]="editing()" (click)="place(box().x + 10)">右へ 10</button>
            <button uiAction type="button" data-undo emphasis="secondary" tone="normal"
              [disabled]="editing() || !state().history.past.length"
              (click)="apply({ type: 'undo' })">元に戻す</button>
            <button uiAction type="button" data-redo emphasis="secondary" tone="normal"
              [disabled]="editing() || !state().history.future.length"
              (click)="apply({ type: 'redo' })">やり直す</button>
            <button uiAction type="button" emphasis="secondary" tone="normal"
              (click)="reveal()">表示を調整</button>
          </ui-stack>
          <ui-drawing-surface label="申請欄の位置" [state]="state()"
            [readonly]="editing()" (intent)="apply($event)" />
          <form (submit)="$event.preventDefault(); applyDraft()">
            <ui-form-field controlId="x-value" label="x 座標を指定" [error]="error()">
              <input uiFieldControl #field type="text" inputmode="decimal"
                [value]="draft() ?? box().x" (input)="edit(field.value)"
                (compositionstart)="composing.set(true)" (compositionend)="composing.set(false)">
            </ui-form-field>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="submit" emphasis="secondary" tone="normal"
                [disabled]="!editing() || composing()">位置を反映</button>
              <button uiAction type="button" emphasis="secondary" tone="normal"
                [disabled]="!editing() || composing()" (click)="edit(null)">入力を破棄</button>
            </ui-stack>
          </form>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, p { margin: 0; }
    ui-drawing-surface { inline-size: 100%; min-inline-size: 0; }
  `,
})
export class AppComponent {
  readonly state = signal(initialDrawing());
  readonly box = computed(() => currentPage(this.state()).objects[0]);
  readonly surface = viewChild.required(DrawingSurface);
  readonly draft = signal<string | null>(null);
  readonly composing = signal(false);
  readonly editing = computed(() => this.draft() !== null || this.composing());
  readonly error = signal<string | null>(null);

  ngAfterViewInit() {
    this.surface().fit();
  }

  edit(raw: string | null) {
    this.draft.set(raw);
    this.error.set(null);
  }

  applyDraft() {
    const raw = this.draft()?.trim();
    if (this.composing()) return;
    if (!raw || !Number.isFinite(Number(raw))) {
      this.error.set('x 座標を数値で入力してください。');
      return;
    }
    this.place(Number(raw));
  }

  place(x: number) {
    this.apply({ type: 'update', changes: [{ id: this.box().id, changes: { x } }] });
  }

  apply(intent: DrawingIntent) {
    // This layout always contains one field. Keep the surface's move target guards.
    if (!['select', 'viewport', 'move', 'update', 'undo', 'redo'].includes(intent.type)) return;
    const next = applyDrawingIntent(this.state(), intent);
    if (!next.accepted) {
      this.error.set('変更できません。座標と選択中の図形を確認してください。');
      return;
    }
    this.state.set(next.state);
    if (intent.type === 'select' || intent.type === 'viewport') return;
    this.edit(null);
    this.reveal();
  }

  private readonly offPage = computed(() => {
    const page = currentPage(this.state());
    const box = this.box();
    return box.x < 0 || box.y < 0 || box.x + box.width > page.width || box.y + box.height > page.height;
  });

  reveal() {
    if (!this.offPage()) return this.surface().fit();
    // A full-page fit can leave a distant object outside the minimum zoom.
    this.apply({ type: 'select', ids: [this.box().id] });
    this.surface().fitSelection();
  }

  refitSelection() {
    if (this.offPage() && this.state().selection.primary === this.box().id) this.surface().fitSelection();
  }
}
