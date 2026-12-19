import { Component, computed, signal } from '@angular/core';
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
  template: `
    <main lang="ja" data-ui-profile="guided">
      <ui-stack>
        <h1 uiTypography="page-title">申請の確認待ち</h1>
        <p role="status">確認する順番　<strong data-state>{{ order() }}</strong></p>
        <ui-stack direction="horizontal">
          <button uiAction type="button" emphasis="primary" tone="normal" data-move (click)="deferFirst()">
            先頭の申請 {{ order().charAt(0) }} を最後に回す
          </button>
        </ui-stack>
        <ui-sortable-list controlId="review-queue" label="確認順と照合項目" uiMotion="standard"
            [items]="queue()" keyField="id" labelField="title" (itemsChange)="queue.set($event)">
          <ng-template uiCollectionItem [uiCollectionItemOf]="queue()" let-entry>
            <strong>{{ entry.title }}</strong>
            <p>{{ entry.detail }}</p>
          </ng-template>
        </ui-sortable-list>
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

  deferFirst() {
    this.queue.update(items => moveCollection(items, 0, items.length - 1));
  }
}
