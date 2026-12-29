import { ChangeDetectionStrategy, Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { ToggleButton } from '../../.ui/generated/angular/action-tools';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { DisclosureMotion, SortableListMotion } from '../../.ui/generated/angular/motion';
import { CollectionItem, SortableList, type CollectionMove } from '../../.ui/generated/angular/sortable-list';

const applications = [
  {id: 1, name: '備品の購入'},
  {id: 2, name: '出張の精算'},
  {id: 3, name: '研修の申込'},
];
type Application = typeof applications[number];

@Component({
  selector: 'fixture-app', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, ToggleButton, Disclosure, FieldControl, FormField, DisclosureMotion, SortableListMotion,
    SortableList, CollectionItem],
  template: `
    <main class="fixture-main" [attr.data-ui-profile]="dense() ? 'dense' : 'guided'" [dir]="rtl() ? 'rtl' : 'ltr'">
      <header>
        <p class="eyebrow">申請管理　／　確認待ち</p>
        <h1>確認する順番を決める</h1>
        <p><bdi>先に確認する申請から順に並べてください。各申請の確認事項や引き継ぎメモは、作業画面を閉じても残ります。</bdi></p>
      </header>
      @if (shown()) {
        <ui-disclosure title="引き継ぎメモ" [open]="expanded()" (openChange)="toggle($event)"
          [uiMotion]="off() ? 'none' : physical() ? 'spring' : 'standard'">
          <ui-form-field controlId="note" label="担当者への補足">
            <input uiFieldControl [value]="note()" (input)="note.set(read($event))">
          </ui-form-field>
          <button uiAction id="close-inside" (click)="setMemoOpen(false)">メモを閉じる</button>
        </ui-disclosure>
        <section aria-labelledby="queue-title">
          <h2 id="queue-title">確認待ちの申請</h2>
          <ui-sortable-list label="確認する順番" controlId="applications" keyField="id" labelField="name"
            [uiMotion]="off() ? 'none' : physical() ? 'inertia' : 'standard'"
            [items]="items()" [orientation]="horizontal() ? 'horizontal' : 'vertical'"
            (itemsChange)="update($event)" (moved)="moved($event)">
            <ng-template uiCollectionItem [uiCollectionItemOf]="items()" let-application let-i="index">
              <label class="application"><bdi>{{ i + 1 }}. {{ application.name }}</bdi>
                <input class="ui-field-control" [attr.aria-label]="application.name + 'の確認事項'"
                  [value]="drafts()[application.id] ?? ''" (input)="edit(application.id, $event)">
              </label>
            </ng-template>
          </ui-sortable-list>
          @if (request()) {
            <p role="status" id="request"><bdi>確認順の保存結果を照会中です（要求番号 {{ request() }}）。</bdi></p>
          }
        </section>
      }
      <section class="controls" aria-labelledby="display-title">
        <h2 id="display-title">表示と操作の比較</h2>
        <div class="fixture-actions">
          <button uiToggleButton id="motion" label="動きを付ける" onLabel="オン" offLabel="オフ"
            [checked]="!off()" (checkedChange)="off.set(!$event)"></button>
          <button uiToggleButton id="physical" label="ばねと慣性" onLabel="オン" offLabel="オフ" [(checked)]="physical"></button>
          <button uiToggleButton id="dense" label="高密度表示" onLabel="オン" offLabel="オフ" [(checked)]="dense"></button>
          <button uiToggleButton id="rtl" label="右から左" onLabel="オン" offLabel="オフ" [(checked)]="rtl"></button>
          <button uiToggleButton id="horizontal" label="横並び" onLabel="オン" offLabel="オフ" [(checked)]="horizontal"></button>
        </div>
        <div class="fixture-actions">
          <button uiAction id="external" (click)="setMemoOpen()">外部から開閉</button>
          <button uiAction id="rotate" (click)="rotate()">先頭を末尾へ</button>
          <button uiAction id="remove" (click)="remove()">末尾を除外</button>
          <button uiAction id="add" [disabled]="added()" (click)="add()">申請を追加</button>
          <button uiAction id="mount" (click)="shown.set(!shown())">{{ shown() ? '作業画面を閉じる' : '作業画面を戻す' }}</button>
          <button uiAction id="reset" (click)="reset()">初期の順番に戻す</button>
        </div>
        <p><bdi>申請番号の並び <bdi id="order" dir="ltr">{{ order() || 'なし' }}</bdi>。
          開閉の通知 <span id="toggles">{{ toggles() }}</span> 回、
          順序の更新 <span id="changes">{{ changes() }}</span> 回、
          移動の確定 <span id="moves">{{ moves() }}</span> 回、
          保存要求 <span id="requests">{{ request() }}</span> 回。</bdi></p>
      </section>
    </main>
  `,
  styles: `
    main { display: grid; gap: var(--ui-space-section); overflow-wrap: anywhere; }
    main > * { min-inline-size: 0; }
    h1, h2 { font-weight: var(--ui-weight-heading); line-height: var(--ui-leading-heading); }
    h1 { font-size: var(--ui-text-page-title); margin-block-end: var(--ui-space-field); }
    h2 { font-size: var(--ui-text-section-title); }
    .eyebrow { font-size: var(--ui-text-small); color: var(--ui-color-link); }
    .controls { border-block-start: var(--ui-border-control) solid var(--ui-color-border); padding-block-start: var(--ui-space-section); }
    .application { display: grid; gap: var(--ui-space-control-gap); min-inline-size: 0; }
    input { min-inline-size: 0; max-inline-size: 100%; }
    .fixture-actions, ui-form-field { margin-block-end: var(--ui-space-field); }
    p { margin-block-end: 0; }
  `,
})
export class MotionCatalog {
  protected readonly items = signal<readonly Application[]>(applications);
  protected readonly order = computed(() => this.items().map(item => item.id).join(','));
  protected readonly added = computed(() => this.items().some(item => item.id === 4));
  protected readonly note = signal('');
  protected readonly drafts = signal<Readonly<Partial<Record<number, string>>>>({});
  protected readonly expanded = signal(false);
  protected readonly shown = signal(true);
  protected readonly off = signal(false);
  protected readonly dense = signal(false);
  protected readonly physical = signal(false);
  protected readonly horizontal = signal(false);
  protected readonly rtl = signal(false);
  protected readonly changes = signal(0);
  protected readonly toggles = signal(0);
  protected readonly moves = signal(0);
  protected readonly request = signal(0);

  private readonly disclosure = viewChild(Disclosure);
  private readonly memo = viewChild(Disclosure, {read: ElementRef<HTMLElement>});

  protected setMemoOpen(open?: boolean): void {
    const details = this.memo()?.nativeElement.querySelector('details');
    // Native activation precedes the toggle event and Angular's input update.
    // During that gap writing the old input again cannot close the visible field.
    if (details && details.open !== this.disclosure()?.open()) {
      if (details.open !== open) details.querySelector('summary')?.click();
      this.expanded.set(details.open);
      return;
    }
    this.expanded.set(open ?? !this.expanded());
  }

  protected toggle(open: boolean): void {
    this.expanded.set(open);
    this.toggles.update(n => n + 1);
  }
  protected update(items: readonly Application[]): void {
    this.items.set(items);
    this.changes.update(n => n + 1);
  }
  protected moved(event: CollectionMove<Application>): void {
    this.moves.update(n => n + 1);
    if (event.items === this.items()) this.request.update(n => n + 1);
  }
  protected rotate(): void {
    this.items.update(items => [...items.slice(1), ...items.slice(0, 1)].map(item => ({...item})));
  }
  protected remove(): void { this.items.update(items => items.slice(0, -1)); }
  protected add(): void {
    if (!this.added()) this.items.update(items => [...items, {id: 4, name: '書籍の購入'}]);
  }
  protected reset(): void { this.items.set(applications); }
  protected edit(id: number, event: Event): void {
    const value = this.read(event);
    this.drafts.update(previous => ({...previous, [id]: value}));
  }
  protected read(event: Event): string { return (event.target as HTMLInputElement).value; }
}
