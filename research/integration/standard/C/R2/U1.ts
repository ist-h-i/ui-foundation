import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, inject, Injector, signal, viewChild,
} from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { InteractionSession, type InteractionSource } from '../../.ui/generated/angular/interaction';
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
          <p role="status" aria-atomic="true">現在の順番　<strong data-state>{{ order() }}</strong></p>
          <section [hidden]="!details()" aria-labelledby="width-title">
            <ui-stack [wrap]="false">
              <h2 #title id="width-title" uiTypography="section-title" tabindex="-1">詳細の表示幅</h2>
              <p>{{ queue()[0].title }}　{{ queue()[0].detail }}</p>
              <ui-form-field controlId="panel-width" label="詳細欄の幅" requirementDisplay="none"
                  hint="20%から80%の範囲で調整できます。" hintPosition="before">
                <input uiFieldControl data-width #range type="range" min="20" max="80" step="1"
                    [disabled]="!editable()" [value]="preview()" [attr.aria-valuetext]="preview() + '%'"
                    (pointerdown)="source = 'pointer'" (keydown)="source = 'keyboard'"
                    (input)="resize(range.valueAsNumber)">
              </ui-form-field>
              <div>
                <p>プレビュー　{{ preview() }}%</p>
                <div class="layout" aria-hidden="true">
                  <div class="sample" [style.inline-size.%]="preview()">{{ queue()[0].id }}</div>
                </div>
              </div>
              <ui-stack direction="horizontal">
                <button uiAction data-save type="button" emphasis="primary" tone="normal"
                    [disabled]="!editable() || preview() === saved()" [focusOnDisable]="notice" (click)="save()">幅を保存</button>
                <button uiAction data-back type="button" emphasis="secondary" tone="normal"
                    (click)="showPanel(false, $event)">一覧へ戻る</button>
              </ui-stack>
              <ui-stack direction="horizontal">
                <button uiAction data-revoke type="button" emphasis="secondary" tone="normal"
                    [disabled]="!editable()" [focusOnDisable]="notice"
                    (click)="setEditable(false)">編集権限を取り消す</button>
                <button uiAction data-restore type="button" emphasis="secondary" tone="normal"
                    [disabled]="editable()" [focusOnDisable]="notice"
                    (click)="setEditable(true)">編集権限を戻す</button>
              </ui-stack>
            </ui-stack>
          </section>
          <div [hidden]="details()">
            <ui-stack direction="horizontal" align="center">
              <button uiAction data-move type="button" emphasis="primary" tone="normal"
                  (click)="deferFirst()">先頭の{{ queue()[0].id }}を最後へ</button>
              <button uiAction data-detail type="button" #opener emphasis="secondary" tone="normal"
                  (click)="showPanel(true, $event)">詳細の幅を調整</button>
            </ui-stack>
          </div>
          <p #notice role="status" aria-atomic="true" tabindex="-1">
            保存済みの幅　<output data-saved>{{ saved() }}</output>%
            @if (preview() !== saved()) { 未保存の変更があります。 }
            @if (!editable()) {
              幅の変更と保存はできません。詳細で「編集権限を戻す」を選ぶと再開できます。
            } @else if (details()) { 編集できます。 }
          </p>
          <ui-sortable-list [hidden]="details()" controlId="review-queue" label="審査待ちの申請"
              [items]="queue()" keyField="id" labelField="title" (itemsChange)="queue.set($event)">
            <ng-template uiCollectionItem [uiCollectionItemOf]="queue()" let-request>
              <ui-disclosure [title]="request.title" [open]="request.expanded()"
                  (openChange)="request.expanded.set($event)">
                <p class="detail" [style.inline-size.%]="saved()">{{ request.detail }}</p>
              </ui-disclosure>
            </ng-template>
          </ui-sortable-list>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    :host { display: block; min-inline-size: 0; }
    h1, h2, p { margin: 0; }
    [hidden] { display: none; }
    input[type=range] { margin: 0; padding-inline: 0; accent-color: var(--ui-color-action); }
    .layout { background: var(--ui-color-background); border: var(--ui-border-control) solid var(--ui-color-border); }
    .sample { color: var(--ui-color-on-action); background: var(--ui-color-action); text-align: center; }
    .detail { min-inline-size: min(100%, var(--ui-size-grid-item)); overflow-wrap: anywhere; }
    input, button { box-sizing: border-box; max-inline-size: 100%; }
    button:focus, [tabindex="-1"]:focus { outline: var(--ui-border-focus) solid var(--ui-color-focus); outline-offset: var(--ui-border-focus-offset); }
  `,
})
export class AppComponent {
  private readonly rows = requests.map(row => ({ ...row, expanded: signal(true) }));
  readonly queue = signal<Readonly<typeof this.rows>>(this.rows);
  readonly order = computed(() => this.queue().map(request => request.id).join(''));

  readonly details = signal(false);
  readonly editable = signal(true);
  readonly saved = signal(40);
  readonly preview = signal(this.saved());
  source: InteractionSource = 'keyboard';
  private readonly resizing = new InteractionSession<number>();
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required<ActionControl, ElementRef<HTMLButtonElement>>('opener', { read: ElementRef });
  private readonly title = viewChild.required<ElementRef<HTMLElement>>('title');

  showPanel(open: boolean, event: MouseEvent) {
    const trigger = event.currentTarget as HTMLElement;
    const doc = trigger.ownerDocument;
    this.details.set(open);
    if (doc.activeElement !== trigger && doc.activeElement !== doc.body) return;
    afterNextRender(() => {
      if (this.details() !== open || (doc.activeElement !== trigger && doc.activeElement !== doc.body)) return;
      (open ? this.title() : this.opener()).nativeElement.focus();
    }, { injector: this.injector });
  }

  setEditable(allowed: boolean) {
    if (!this.details() || this.editable() === allowed) return;
    this.editable.set(allowed);
    // Keep the user's draft, but retire the gesture issued under the old permission.
    const active = this.resizing.active;
    if (active) this.resizing.cancel(active.id, 'disabled');
    if (allowed && this.preview() !== this.saved()) {
      this.source = 'button';
      this.resize(this.preview());
    }
  }

  resize(value: number) {
    if (!this.details() || !this.editable() || !Number.isInteger(value) || value < 20 || value > 80) return;
    const id = this.resizing.active?.id ?? this.resizing.begin(this.source, this.saved());
    if (id !== null && this.resizing.preview(id, value)) this.preview.set(value);
  }

  save() {
    const active = this.resizing.active;
    if (!this.details() || !this.editable() || !active) return;
    const change = this.resizing.commit(active.id);
    if (change) this.saved.set(change.value);
  }

  ngOnDestroy() { this.resizing.dispose(); }

  deferFirst() {
    this.queue.update(items => moveCollection(items, 0, items.length - 1));
  }
}
