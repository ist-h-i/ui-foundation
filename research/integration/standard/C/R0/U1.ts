import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { CollectionItem, moveCollection, SortableList } from '../../.ui/generated/angular/sortable-list';

const requests = [
  { id: 'A', title: 'A　出張旅費', detail: '申請区間と乗車券の行き先を照合します。' },
  { id: 'B', title: 'B　備品購入', detail: '見積書の数量と申請金額を確認します。' },
  { id: 'C', title: 'C　研修参加', detail: '開催日と参加者の予定を確認します。' },
];

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, CollectionItem, Container, Disclosure, FieldControl, FormField,
    SortableList, Stack, Typography],
  template: `
    <main lang="ja">
      <ui-container background="surface" padding="compact">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">申請の審査順</h1>
          <ui-form-field controlId="review-note" label="審査メモ">
            <input uiFieldControl data-note type="text">
          </ui-form-field>
          <ui-stack direction="horizontal" align="center">
            <button uiAction data-move type="button" emphasis="primary" tone="normal"
                    (click)="deferFirst()">先頭の{{ queue()[0].id }}を最後へ</button>
            <p role="status" aria-atomic="true">現在の順番　<strong data-state>{{ order() }}</strong></p>
          </ui-stack>
          <ui-sortable-list controlId="review-queue" label="審査待ちの申請"
              [items]="queue()" keyField="id" labelField="title" (itemsChange)="queue.set($event)">
            <ng-template uiCollectionItem [uiCollectionItemOf]="queue()" let-request>
              <ui-disclosure [title]="request.title" [open]="request.expanded()"
                  (openChange)="request.expanded.set($event)">
                <p>{{ request.detail }}</p>
              </ui-disclosure>
            </ng-template>
          </ui-sortable-list>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    :host { display: block; min-inline-size: 0; }
    h1, p { margin: 0; }
    input, button { box-sizing: border-box; max-inline-size: 100%; }
    button:focus { outline: var(--ui-border-focus) solid var(--ui-color-focus); outline-offset: var(--ui-border-focus-offset); }
  `,
})
export class AppComponent {
  private readonly rows = requests.map(row => ({ ...row, expanded: signal(true) }));
  readonly queue = signal<Readonly<typeof this.rows>>(this.rows);
  readonly order = computed(() => this.queue().map(request => request.id).join(''));

  deferFirst() {
    this.queue.update(items => moveCollection(items, 0, items.length - 1));
  }
}
