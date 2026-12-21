import { Component, Injector, afterNextRender, computed, inject, signal } from '@angular/core';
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
  styles: [`
    .comparison { display: flex; align-items: baseline; gap: var(--ui-space-control-gap); overflow-wrap: anywhere; }
    .comparison > * { min-inline-size: 0; }
    .comparison > p { flex: 1; }
    input[type="range"] { inline-size: 100%; }
  `],
  template: `
    <main lang="ja">
      <ui-container>
        <ui-stack>
          <h1 uiTypography="page-title">申請の確認順</h1>
          <ui-form-field controlId="note" label="確認メモ">
            <input uiFieldControl type="text" id="note" data-note />
          </ui-form-field>
          <p role="status">現在の順番　<strong data-state>{{ order() }}</strong></p>
          <p>保存した件名欄の幅　<output data-saved>{{ saved() }}</output> %</p>
          <div #queue [hidden]="details()" tabindex="-1" role="region" aria-label="確認待ち一覧">
            <ui-stack>
              <ui-stack direction="horizontal">
                <button uiAction type="button" emphasis="primary" tone="normal" data-move
                  (click)="deferFirst()">先頭の申請を最後に回す</button>
                <button uiAction type="button" data-detail aria-controls="settings"
                  (click)="show(true, panel)">表示幅を調整</button>
              </ui-stack>
              <ui-sortable-list controlId="requests" label="確認待ちの申請" keyField="id"
                labelField="title" [items]="rows()" (itemsChange)="rows.set($event)"
                [uiMotion]="'standard'">
                <ng-template uiCollectionItem [uiCollectionItemOf]="rows()" let-row let-i="index">
                  <div class="comparison">
                    <h2 uiTypography="section-title" [style.flex-basis.%]="saved()">{{ i + 1 }}. {{ row.title }}</h2>
                    <p>{{ row.detail }}</p>
                  </div>
                </ng-template>
              </ui-sortable-list>
            </ui-stack>
          </div>
          <section id="settings" #panel [hidden]="!details()" tabindex="-1" aria-labelledby="settings-label">
            <ui-stack>
              <h2 id="settings-label" uiTypography="section-title">件名欄の表示幅</h2>
              <label for="width">件名に使う幅　{{ width() }} %</label>
              <input id="width" #range data-width type="range" min="20" max="80" step="1"
                [value]="width()" (input)="width.set(range.valueAsNumber)" />
              <div class="comparison" aria-label="先頭の申請のプレビュー" role="group">
                <h3 uiTypography="subheading" [style.flex-basis.%]="width()">1. {{ rows()[0]!.title }}</h3>
                <p>{{ rows()[0]!.detail }}</p>
              </div>
              <p>保存せずに戻ると、調整した幅は一覧に反映されません。</p>
              <ui-stack direction="horizontal">
                <button uiAction type="button" data-save emphasis="primary" tone="normal"
                  [disabled]="width() === saved()" (click)="saved.set(width())">表示幅を保存</button>
                <button uiAction type="button" data-back (click)="show(false, queue)">一覧に戻る</button>
              </ui-stack>
            </ui-stack>
          </section>
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  private readonly injector = inject(Injector);
  readonly details = signal(false);
  readonly saved = signal(40);
  readonly width = signal(this.saved());
  readonly rows = signal<readonly RequestRow[]>([
    { id: 'A', title: 'A　交通費', detail: '往復の経路と領収書の金額を照合します。' },
    { id: 'B', title: 'B　備品購入', detail: '見積書の数量と申請数を照合します。' },
    { id: 'C', title: 'C　研修参加', detail: '開催日と参加予定者を確認します。' },
  ]);
  readonly order = computed(() => this.rows().map(row => row.id).join(''));

  show(details: boolean, target: HTMLElement): void {
    this.width.set(this.saved());
    this.details.set(details);
    afterNextRender(() => target.focus(), { injector: this.injector });
  }

  deferFirst(): void {
    this.rows.update(rows => moveCollection(rows, 0, rows.length - 1));
  }
}
