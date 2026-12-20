import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { Typography } from '../../.ui/generated/angular/display';
import { Container } from '../../.ui/generated/angular/layout';
import { SortableListMotion } from '../../.ui/generated/angular/motion';
import { CollectionItem, moveCollection, SortableList } from '../../.ui/generated/angular/sortable-list';

interface Review { id: string; title: string; detail: string }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Disclosure, Typography, Container,
    SortableListMotion, CollectionItem, SortableList],
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">申請の確認順</h1>
        <ui-form-field controlId="queue-note" label="確認メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p>現在の順番　<output data-state>{{ order() }}</output></p>
        <button uiAction type="button" emphasis="primary" data-move (click)="deferFirst()">
          先頭の {{ queue()[0].id }} を最後に回す
        </button>
        <ui-sortable-list controlId="queue" label="確認待ちの申請" keyField="id" labelField="title"
          [items]="queue()" (itemsChange)="queue.set($event)" [uiMotion]="'standard'">
          <ng-template uiCollectionItem [uiCollectionItemOf]="queue()" let-row>
            <ui-disclosure [title]="row.title" [open]="expanded()[row.id] ?? true"
              (openChange)="setOpen(row.id, $event)">{{ row.detail }}</ui-disclosure>
          </ng-template>
        </ui-sortable-list>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly queue = signal<readonly Review[]>([
    { id: 'A', title: 'A　備品購入', detail: '会議室のマイクを2台購入。見積書の数量を確認します。' },
    { id: 'B', title: 'B　出張旅費', detail: '大阪出張の往復運賃。利用日と出張日を照合します。' },
    { id: 'C', title: 'C　研修費', detail: '外部セミナーの受講料。参加者名と請求先を確認します。' },
  ]);
  readonly order = computed(() => this.queue().map(row => row.id).join(''));
  readonly expanded = signal<Partial<Record<string, boolean>>>({});

  setOpen(id: string, open: boolean) {
    this.expanded.update(previous => ({ ...previous, [id]: open }));
  }

  deferFirst() {
    this.queue.update(rows => moveCollection(rows, 0, rows.length - 1));
  }
}
