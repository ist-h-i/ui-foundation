import { ChangeDetectionStrategy, Component, computed, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, currentPage, makeDrawingObject, newDrawingPage, type DrawingIntent,
} from '../../.ui/generated/angular/drawing-model';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Container, Stack } from '../../.ui/generated/angular/layout';

function initialDrawing() {
  const page = newDrawingPage('配置図');
  const box = makeDrawingObject('rect', page.layers[0].id,
    { x: 10, y: 40, width: 40, height: 40 }, { name: '四角形' });
  return createDrawingState({
    version: 1, pages: [{ ...page, width: 300, height: 120, margin: 0, objects: [box] }],
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, Container, DrawingSurface, FieldControl, FormField, Stack, Typography],
  template: `
    <main lang="ja">
      <ui-container background="surface" padding="compact">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">四角形の配置</h1>
          <ui-form-field controlId="drawing-note" label="配置メモ">
            <input uiFieldControl type="text" data-note>
          </ui-form-field>
          <p #position role="status" tabindex="-1" aria-atomic="true">
            左端の x 座標　<strong data-state>{{ box().x }}</strong>
          </p>
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-step emphasis="primary" tone="normal"
                [disabled]="pending() || !canStep()" [focusOnDisable]="position"
                (click)="step()">右へ10移動</button>
            <button uiAction type="button" data-undo emphasis="secondary" tone="normal"
                [disabled]="pending() || !drawing().history.past.length" [focusOnDisable]="position"
                (click)="change({type: 'undo'})">元に戻す</button>
            <button uiAction type="button" data-redo emphasis="secondary" tone="normal"
                [disabled]="pending() || !drawing().history.future.length" [focusOnDisable]="position"
                (click)="change({type: 'redo'})">やり直す</button>
            <button uiAction type="button" emphasis="tertiary" tone="normal"
                (click)="surface().fit()">全体を表示</button>
          </ui-stack>
          @if (pending()) {
            <p role="status">移動や履歴の操作を続けるには、入力を反映するか取り消してください。</p>
          } @else if (!canStep()) {
            <p>右端までの余白が10未満です。下の入力欄で位置を指定できます。</p>
          }
          @if (rejected()) { <p role="alert">変更できませんでした。位置を確認してください。</p> }
          <ui-drawing-surface [state]="drawing()" [readonly]="true"
              [label]="'四角形のプレビュー、左端の x 座標は' + box().x" (intent)="change($event)" />
          <form novalidate (submit)="$event.preventDefault(); apply()">
            <ui-form-field controlId="coordinate" label="新しい x 座標" [required]="true"
                hintPosition="before" [hint]="'0から' + maxX() + 'までの整数'" [error]="error()">
              <input uiFieldControl type="text" inputmode="numeric" #coordinate
                  [value]="draft() ?? box().x" (input)="draft.set(coordinate.value)">
            </ui-form-field>
            <ui-stack direction="horizontal">
              <button uiAction type="submit" emphasis="primary" tone="normal" [disabled]="!pending() || !!error()"
                  [focusOnDisable]="position">位置を反映</button>
              <button uiAction type="button" emphasis="secondary" tone="normal" [disabled]="!pending()"
                  [focusOnDisable]="coordinate" (click)="draft.set(null)">入力を取り消す</button>
            </ui-stack>
          </form>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    :host { display: block; min-inline-size: 0; }
    h1, p { margin: 0; }
    input, button { box-sizing: border-box; max-inline-size: 100%; }
    ui-drawing-surface {
      block-size: var(--ui-size-collection-viewport); max-block-size: var(--ui-size-visualization-viewport);
    }
    [role=status]:focus {
      outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset);
    }
  `,
})
export class AppComponent {
  readonly surface = viewChild.required(DrawingSurface);
  readonly drawing = signal(initialDrawing());
  readonly box = computed(() => currentPage(this.drawing()).objects[0]);
  readonly maxX = computed(() => currentPage(this.drawing()).width - this.box().width);
  readonly canStep = computed(() => this.box().x + 10 <= this.maxX());
  readonly draft = signal<string | null>(null);
  readonly pending = computed(() => this.draft() !== null && this.draft() !== String(this.box().x));
  readonly rejected = signal(false);
  readonly error = computed(() => {
    const raw = this.draft();
    return raw !== null && (!/^[0-9]+$/.test(raw) || Number(raw) > this.maxX())
      ? '図の範囲内の整数を入力してください。' : null;
  });

  ngAfterViewInit() { this.surface().fit(); }

  step() {
    if (this.canStep() && !this.pending()) this.moveTo(this.box().x + 10);
  }

  apply() {
    if (this.pending() && !this.error()) this.moveTo(Number(this.draft()));
  }

  private moveTo(x: number) {
    this.change({ type: 'update', changes: [{ id: this.box().id, changes: { x } }] });
  }

  change(intent: DrawingIntent) {
    const browsing = intent.type === 'viewport' || intent.type === 'select' || intent.type === 'copy';
    if (!browsing && intent.type !== 'update' && this.pending()) return;
    const result = applyDrawingIntent(this.drawing(), intent);
    if (!browsing) this.rejected.set(!result.accepted);
    if (!result.accepted) return;
    this.drawing.set(result.state);
    if (!browsing) this.draft.set(null);
  }
}
