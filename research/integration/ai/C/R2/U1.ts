import { afterNextRender, Component, computed, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Stack } from '../../.ui/generated/angular/layout';
import { SortableListMotion } from '../../.ui/generated/angular/motion';
import { CollectionItem, moveCollection, SortableList } from '../../.ui/generated/angular/sortable-list';

interface Application {
  id: string;
  title: string;
  detail: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Stack, SortableList, SortableListMotion, CollectionItem],
  styles: `
    .preview {
      box-sizing: border-box;
      padding: var(--ui-space-control-y) var(--ui-space-control-x);
      overflow-wrap: anywhere;
      border: var(--ui-border-control) solid var(--ui-color-border);
      border-radius: var(--ui-radius-surface);
      background: var(--ui-color-card-surface);
    }
  `,
  template: `
    <main lang="ja" data-ui-profile="guided">
      <ui-stack>
        <h1 uiTypography="page-title">申請の確認待ち</h1>
        <p role="status">確認する順番　<strong data-state>{{ order() }}</strong></p>
        <p>保存済みの詳細幅　<output data-saved>{{ saved() }}</output> %</p>
        <section [hidden]="detail()" aria-label="確認待ちの一覧">
          <ui-stack>
            <ui-stack direction="horizontal">
              <button uiAction type="button" emphasis="primary" tone="normal" data-move (click)="deferFirst()">
                先頭の申請 {{ order().charAt(0) }} を最後に回す
              </button>
              <button #openButton uiAction type="button" data-detail (click)="showDetail(true)">
                申請 {{ order().charAt(0) }} の詳細を開く
              </button>
            </ui-stack>
            <ui-sortable-list controlId="review-queue" label="確認順と照合項目" uiMotion="standard"
                [items]="queue()" keyField="id" labelField="title" (itemsChange)="queue.set($event)">
              <ng-template uiCollectionItem [uiCollectionItemOf]="queue()" let-entry>
                <strong>{{ entry.title }}</strong>
                <p>{{ entry.detail }}</p>
              </ng-template>
            </ui-sortable-list>
          </ui-stack>
        </section>
        <section [hidden]="!detail()" aria-labelledby="detail-title">
          <ui-stack>
            <h2 id="detail-title" uiTypography="section-title">詳細の表示幅</h2>
            <p role="status">{{ canEdit() ? '幅を変更できます。' :
              '閲覧のみです。変更や保存をするには編集権限を戻してください。' }}</p>
            <ui-form-field label="幅（20〜80%）" controlId="preview-width">
              <input #range uiFieldControl id="preview-width" data-width type="range" min="20" max="80"
                  [value]="width()" [disabled]="!canEdit()" (input)="preview(range.valueAsNumber)">
            </ui-form-field>
            <p>プレビュー　{{ width() }} % {{ width() === saved() ? '（保存済み）' : '（未保存）' }}</p>
            @if (queue()[0]; as first) {
              <article class="preview" [style.width.%]="width()">
                <strong>{{ first.title }}</strong>
                <p>{{ first.detail }}</p>
              </article>
            }
            <ui-stack direction="horizontal">
              <button uiAction type="button" emphasis="primary" tone="normal" data-save
                  [disabled]="!canSave()" (click)="save()">幅を保存</button>
              <button uiAction type="button" data-revoke [disabled]="!canEdit()" (click)="canEdit.set(false)">
                幅の編集権限を取り消す
              </button>
              <button #restoreButton uiAction type="button" data-restore [disabled]="canEdit()" (click)="canEdit.set(true)">
                幅の編集権限を戻す
              </button>
              <button uiAction type="button" data-back (click)="showDetail(false)">一覧に戻る</button>
            </ui-stack>
          </ui-stack>
        </section>
        <ui-form-field label="確認メモ" controlId="queue-note">
          <input id="queue-note" data-note uiFieldControl type="text">
        </ui-form-field>
      </ui-stack>
    </main>
  `,
})
export class AppComponent {
  readonly queue = signal<readonly Application[]>([
    { id: 'A', title: 'A　交通費', detail: '乗車区間と領収書の運賃を照合します。' },
    { id: 'B', title: 'B　出張費', detail: '宿泊日と出張期間を照合します。' },
    { id: 'C', title: 'C　備品購入', detail: '発注書と納品書の数量を照合します。' },
  ]);
  readonly order = computed(() => this.queue().map(item => item.id).join(''));

  readonly detail = signal(false);
  readonly saved = signal(40);
  readonly width = signal(this.saved());
  readonly canEdit = signal(true);
  readonly canSave = computed(() => this.detail() && this.canEdit() && this.width() !== this.saved());
  private readonly restoreButton = viewChild.required<unknown, ElementRef<HTMLButtonElement>>('restoreButton', { read: ElementRef });
  private readonly injector = inject(Injector);
  private readonly openButton = viewChild.required<unknown, ElementRef<HTMLButtonElement>>('openButton', { read: ElementRef });
  private readonly range = viewChild.required<ElementRef<HTMLInputElement>>('range');

  preview(value: number) {
    if (this.detail() && this.canEdit() && Number.isInteger(value) && value >= 20 && value <= 80) {
      this.width.set(value);
    }
  }

  save() {
    if (this.canSave()) this.saved.set(this.width());
  }

  showDetail(open: boolean) {
    this.detail.set(open);
    afterNextRender(() => {
      const target = !this.detail() ? this.openButton() : this.canEdit() ? this.range() : this.restoreButton();
      target.nativeElement.focus();
    }, { injector: this.injector });
  }

  deferFirst() {
    this.queue.update(items => moveCollection(items, 0, items.length - 1));
  }
}
