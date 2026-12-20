import {
  afterNextRender, Component, computed, ElementRef, inject, Injector, signal, viewChild, type WritableSignal,
} from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { CollectionItem, moveCollection, SortableList } from '../../.ui/generated/angular/sortable-list';
import { SortableListMotion } from '../../.ui/generated/angular/motion';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { Splitter } from '../../.ui/generated/angular/interaction';

interface Review {
  id: string;
  title: string;
  detail: string;
  expanded: WritableSignal<boolean>;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Stack, Typography, FormField, FieldControl, ActionControl,
    SortableList, SortableListMotion, CollectionItem, Disclosure, Splitter],
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">審査待ちの申請</h1>
        <ui-form-field controlId="review-note" label="審査メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p role="status">審査する順番　<strong data-state>{{ order() }}</strong></p>
        <p>保存した一覧の幅　<output data-saved>{{ saved() }}</output>%</p>
        <section id="detail" aria-labelledby="review-title" [hidden]="!inDetail()">
          <h2 uiTypography="section-title" id="review-title" #heading tabindex="-1">{{ rows()[0]!.title }}</h2>
          <ui-form-field controlId="list-width" label="一覧の幅" [hint]="'プレビュー　' + width() + '%'">
            <input uiFieldControl type="range" data-width #slider min="20" max="80" step="1"
              [disabled]="!canEdit()" [value]="width()" [attr.aria-valuetext]="width() + '%'"
              (input)="preview(slider.valueAsNumber)">
          </ui-form-field>
          <p role="status">{{ canEdit() ? '幅を変更したら保存してください。' :
            '幅の編集権限は解除されています。プレビューを保存するには権限を戻してください。' }}</p>
          <ui-stack direction="horizontal" gap="compact">
            <button uiAction type="button" data-save emphasis="primary" tone="normal"
              [disabled]="!canSave()" (click)="save()">一覧の幅を保存</button>
            <button uiAction type="button" data-revoke emphasis="secondary" tone="normal"
              [disabled]="!canEdit()" (click)="canEdit.set(false)">幅の編集権限を解除</button>
            <button uiAction type="button" data-restore emphasis="secondary" tone="normal"
              [disabled]="canEdit()" (click)="canEdit.set(true)">幅の編集権限を戻す</button>
            <button uiAction type="button" data-back emphasis="secondary" tone="normal"
              (click)="showDetail(false)">一覧に戻る</button>
          </ui-stack>
          <ui-splitter splitterId="review-panes" primaryLabel="申請の一覧" secondaryLabel="先頭の申請の詳細"
            [collapsible]="false" [ratio]="ratio()" [minRatio]="20" [maxRatio]="80"
            [disabled]="!canEdit() || !inDetail()" (ratioChange)="preview($event)">
            <ol uiSplitPrimary>
              @for (row of rows(); track row.id) { <li>{{ row.title }}</li> }
            </ol>
            <p>{{ rows()[0]!.detail }}</p>
          </ui-splitter>
        </section>
        <div [hidden]="inDetail()">
          <ui-stack direction="horizontal" gap="compact">
            <button uiAction type="button" emphasis="primary" tone="normal" data-move (click)="deferFirst()">
              先頭の申請を最後に回す
            </button>
            <button uiAction type="button" emphasis="secondary" tone="normal" data-detail #opener
              aria-controls="detail" (click)="showDetail(true)">先頭の申請を詳しく見る</button>
          </ui-stack>
          <ui-sortable-list controlId="requests" label="申請の審査順" keyField="id" labelField="title"
            [items]="rows()" (itemsChange)="rows.set($event)" [uiMotion]="'standard'">
            <ng-template uiCollectionItem [uiCollectionItemOf]="rows()" let-row>
              <ui-disclosure [title]="row.title" [open]="row.expanded()" (openChange)="row.expanded.set($event)">
                {{ row.detail }}
              </ui-disclosure>
            </ng-template>
          </ui-sortable-list>
        </div>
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
  readonly inDetail = signal(false);
  readonly canEdit = signal(true);
  readonly saved = signal(40);
  readonly ratio = signal(this.saved());
  readonly width = computed(() => Math.round(this.ratio()));
  readonly canSave = computed(() => this.inDetail() && this.canEdit() && this.width() !== this.saved());
  private readonly injector = inject(Injector);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');
  private readonly opener = viewChild.required<ElementRef<HTMLButtonElement>>('opener', { read: ElementRef });

  deferFirst(): void {
    this.rows.update(rows => moveCollection(rows, 0, rows.length - 1));
  }

  preview(ratio: number): void {
    if (this.inDetail() && this.canEdit() && ratio >= 20 && ratio <= 80) this.ratio.set(ratio);
  }

  save(): void {
    if (!this.canSave()) return;
    this.saved.set(this.width());
    this.ratio.set(this.saved());
  }

  showDetail(open: boolean): void {
    this.inDetail.set(open);
    afterNextRender(() => {
      if (open === this.inDetail()) (open ? this.heading() : this.opener()).nativeElement.focus();
    }, { injector: this.injector });
  }
}
