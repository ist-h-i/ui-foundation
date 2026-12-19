import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { SortableListMotion } from '../../.ui/generated/angular/motion';
import { CollectionItem, SortableList, moveCollection } from '../../.ui/generated/angular/sortable-list';

interface RequestRow {
  id: string;
  title: string;
  detail: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Container, Stack,
    CollectionItem, SortableList, SortableListMotion],
  template: `
    <main lang="ja">
      <ui-container>
        <ui-stack>
          <h1 uiTypography="page-title">申請の確認順</h1>
          <ui-form-field controlId="note" label="確認メモ">
            <input uiFieldControl type="text" id="note" data-note />
          </ui-form-field>
          <p role="status">現在の順番　<strong data-state>{{ order() }}</strong></p>
          <div>
            <button uiAction type="button" emphasis="primary" tone="normal" data-move
              (click)="deferFirst()">先頭の申請を最後に回す</button>
          </div>
          <ui-sortable-list controlId="requests" label="確認待ちの申請" keyField="id"
            labelField="title" [items]="rows()" (itemsChange)="rows.set($event)"
            [uiMotion]="'standard'">
            <ng-template uiCollectionItem [uiCollectionItemOf]="rows()" let-row let-i="index">
              <h2 uiTypography="section-title">{{ i + 1 }}. {{ row.title }}</h2>
              <p>{{ row.detail }}</p>
            </ng-template>
          </ui-sortable-list>
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly rows = signal<readonly RequestRow[]>([
    { id: 'A', title: 'A　交通費', detail: '往復の経路と領収書の金額を照合します。' },
    { id: 'B', title: 'B　備品購入', detail: '見積書の数量と申請数を照合します。' },
    { id: 'C', title: 'C　研修参加', detail: '開催日と参加予定者を確認します。' },
  ]);
  readonly order = computed(() => this.rows().map(row => row.id).join(''));

  deferFirst(): void {
    this.rows.update(rows => moveCollection(rows, 0, rows.length - 1));
  }
}
