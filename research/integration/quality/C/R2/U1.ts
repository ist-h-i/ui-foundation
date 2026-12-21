import { afterNextRender, Component, computed, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { Typography } from '../../.ui/generated/angular/display';
import { Splitter } from '../../.ui/generated/angular/interaction';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { SortableListMotion } from '../../.ui/generated/angular/motion';
import { CollectionItem, moveCollection, SortableList } from '../../.ui/generated/angular/sortable-list';

interface Review { id: string; title: string; detail: string }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Disclosure, Typography, Container, Stack, Splitter,
    SortableListMotion, CollectionItem, SortableList],
  styles: `
    input[type=range] { inline-size: 100%; min-block-size: var(--ui-size-control); accent-color: var(--ui-color-action); }
  `,
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">申請の確認順</h1>
        <ui-form-field controlId="queue-note" label="確認メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p>現在の順番　<output data-state>{{ order() }}</output></p>
        <p>保存した一覧の幅　<output data-saved>{{ saved() }}</output>%</p>
        @if (details()) {
          <section aria-labelledby="panel-title">
            <h2 uiTypography="section-title" id="panel-title">先頭の申請を確認</h2>
            <label>一覧の幅（プレビュー）　{{ preview() }}%
              <input #width data-width type="range" min="20" max="80" [value]="preview()"
                [disabled]="!canEdit()" (input)="previewWidth(width.valueAsNumber)">
            </label>
            <p role="status">{{ canEdit() ? '一覧の幅を編集できます。' : '幅の編集権限がありません。保存するには権限を戻してください。' }}</p>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="button" data-save emphasis="primary" [disabled]="!canSave()"
                (click)="saveWidth()">幅を保存</button>
              @if (canEdit()) {
                <button uiAction type="button" data-revoke (click)="setPermission(false)">幅の編集権限を取り消す</button>
              } @else {
                <button #restore uiAction type="button" data-restore (click)="setPermission(true)">幅の編集権限を戻す</button>
              }
              <button uiAction type="button" data-back (click)="showPanel(false)">一覧に戻る</button>
            </ui-stack>
            <ui-splitter splitterId="review" primaryLabel="確認順" secondaryLabel="先頭の申請内容"
              [minRatio]="20" [maxRatio]="80" [ratio]="preview()" [collapsible]="false"
              [disabled]="!canEdit()" (ratioCommitted)="previewWidth($event.value)">
              <ol uiSplitPrimary>
                @for (row of queue(); track row.id) { <li>{{ row.title }}</li> }
              </ol>
              <div>
                <h3 uiTypography="subheading">{{ queue()[0].title }}</h3>
                <p>{{ queue()[0].detail }}</p>
              </div>
            </ui-splitter>
          </section>
        } @else {
          <ui-stack direction="horizontal" gap="compact">
            <button uiAction type="button" emphasis="primary" data-move (click)="deferFirst()">
              先頭の {{ queue()[0].id }} を最後に回す
            </button>
            <button #opener uiAction type="button" data-detail (click)="showPanel(true)">先頭の詳細を開く</button>
          </ui-stack>
          <ui-sortable-list controlId="queue" label="確認待ちの申請" keyField="id" labelField="title"
            [items]="queue()" (itemsChange)="queue.set($event)" [uiMotion]="'standard'">
            <ng-template uiCollectionItem [uiCollectionItemOf]="queue()" let-row>
              <ui-disclosure [title]="row.title" [open]="expanded()[row.id] ?? true"
                (openChange)="setOpen(row.id, $event)">{{ row.detail }}</ui-disclosure>
            </ng-template>
          </ui-sortable-list>
        }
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

  readonly details = signal(false);
  readonly saved = signal(40);
  readonly preview = signal(this.saved());
  readonly canEdit = signal(true);
  readonly canSave = computed(() => this.details() && this.canEdit() && this.preview() !== this.saved());
  private readonly restore = viewChild('restore', { read: ElementRef<HTMLButtonElement> });
  private readonly opener = viewChild('opener', { read: ElementRef<HTMLButtonElement> });
  private readonly width = viewChild<ElementRef<HTMLInputElement>>('width');
  private readonly injector = inject(Injector);

  previewWidth(value: number) {
    if (this.details() && this.canEdit() && value >= 20 && value <= 80) this.preview.set(Math.round(value));
  }

  saveWidth() {
    if (this.canSave()) this.saved.set(this.preview());
  }

  setPermission(allowed: boolean) {
    this.canEdit.set(allowed);
    this.focusPanel(true);
  }

  showPanel(show: boolean) {
    this.details.set(show);
    this.focusPanel(show);
  }

  private focusPanel(show: boolean) {
    afterNextRender(() => {
      if (show !== this.details()) return;
      const destination = show ? (this.canEdit() ? this.width() : this.restore()) : this.opener();
      destination?.nativeElement.focus();
    }, { injector: this.injector });
  }

  setOpen(id: string, open: boolean) {
    this.expanded.update(previous => ({ ...previous, [id]: open }));
  }

  deferFirst() {
    this.queue.update(rows => moveCollection(rows, 0, rows.length - 1));
  }
}
