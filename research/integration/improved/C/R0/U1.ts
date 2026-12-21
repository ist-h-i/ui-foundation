import { Component, computed, signal, type WritableSignal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { CollectionItem, moveCollection, SortableList } from '../../.ui/generated/angular/sortable-list';
import { SortableListMotion } from '../../.ui/generated/angular/motion';
import { Disclosure } from '../../.ui/generated/angular/disclosure';

interface Review {
  id: string;
  title: string;
  detail: string;
  expanded: WritableSignal<boolean>;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Typography, FormField, FieldControl, ActionControl,
    SortableList, SortableListMotion, CollectionItem, Disclosure],
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">審査待ちの申請</h1>
        <ui-form-field controlId="review-note" label="審査メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p role="status">審査する順番　<strong data-state>{{ order() }}</strong></p>
        <button uiAction type="button" emphasis="primary" tone="normal" data-move (click)="deferFirst()">
          先頭の申請を最後に回す
        </button>
        <ui-sortable-list controlId="requests" label="申請の審査順" keyField="id" labelField="title"
          [items]="rows()" (itemsChange)="rows.set($event)" [uiMotion]="'standard'">
          <ng-template uiCollectionItem [uiCollectionItemOf]="rows()" let-row>
            <ui-disclosure [title]="row.title" [open]="row.expanded()" (openChange)="row.expanded.set($event)">
              {{ row.detail }}
            </ui-disclosure>
          </ng-template>
        </ui-sortable-list>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly rows = signal<readonly Review[]>([
    { id: 'A', title: 'A　出張費', detail: '申請した区間と乗車券の区間を照合します。', expanded: signal(true) },
    { id: 'B', title: 'B　備品購入', detail: '見積書の数量と単価を確認します。', expanded: signal(true) },
    { id: 'C', title: 'C　研修費', detail: '開催日と参加者を確認します。', expanded: signal(true) },
  ]);
  readonly order = computed(() => this.rows().map(row => row.id).join(''));

  deferFirst(): void {
    this.rows.update(rows => moveCollection(rows, 0, rows.length - 1));
  }
}
