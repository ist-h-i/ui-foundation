import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { CollectionItem, moveCollection, SortableList } from '../../.ui/generated/angular/sortable-list';

function request(id: string, name: string, detail: string) {
  return { id, title: id + '　' + name, detail, expanded: signal(true) };
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Disclosure, Typography, Container, Stack,
    CollectionItem, SortableList],
  template: `
    <main lang="ja">
      <ui-container background="surface">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">申請の確認順</h1>
          <ui-form-field controlId="review-note" label="確認メモ">
            <input uiFieldControl data-note type="text">
          </ui-form-field>
          <ui-stack direction="horizontal" align="center" justify="space-between">
            <p role="status" aria-atomic="true">現在の順番　<strong data-state>{{ order() }}</strong></p>
            <button uiAction type="button" emphasis="primary" tone="normal" data-move
              (click)="rotate()">先頭を末尾へ</button>
          </ui-stack>
          <ui-sortable-list controlId="reviews" label="確認待ちの申請" keyField="id" labelField="title"
            [items]="queue()" (itemsChange)="queue.set($event)">
            <ng-template uiCollectionItem [uiCollectionItemOf]="queue()" let-row>
              <ui-disclosure [title]="row.title" [open]="row.expanded()"
                (openChange)="row.expanded.set($event)">
                <p>{{ row.detail }}</p>
              </ui-disclosure>
            </ng-template>
          </ui-sortable-list>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, p { margin: 0; }
    p { min-inline-size: 0; }
  `,
})
export class AppComponent {
  readonly queue = signal<readonly ReturnType<typeof request>[]>([
    request('A', '交通費', '出張経路と領収書の区間を照合します。'),
    request('B', '備品購入', '見積書の数量と申請額を確認します。'),
    request('C', '研修費', '研修日と参加者の名簿を照合します。'),
  ]);
  readonly order = computed(() => this.queue().map(row => row.id).join(''));

  rotate() {
    this.queue.update(rows => moveCollection(rows, 0, rows.length - 1));
  }
}
