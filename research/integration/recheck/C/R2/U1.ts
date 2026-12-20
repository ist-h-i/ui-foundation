import {
  afterNextRender, Component, computed, DestroyRef, ElementRef, inject, Injector, signal, viewChild,
} from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { Typography } from '../../.ui/generated/angular/display';
import { InteractionSession, type InteractionSource } from '../../.ui/generated/angular/interaction';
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
          <p role="status" aria-atomic="true">現在の順番　<strong data-state>{{ order() }}</strong></p>
          @if (detail()) {
            <section aria-labelledby="detail-title">
              <ui-stack [wrap]="false">
                <ui-stack direction="horizontal" align="center" justify="space-between">
                  <h2 id="detail-title" uiTypography="section-title">先頭の申請</h2>
                  <button uiAction #back type="button" data-back emphasis="secondary" tone="normal"
                    (click)="showDetail(false)">一覧へ戻る</button>
                </ui-stack>
                <ui-stack direction="horizontal" align="center">
                  <p role="status">{{ canEdit() ? '幅を変更できます。' : '閲覧のみです。編集権限を戻すと、調整中の幅を保存できます。' }}</p>
                  <button uiAction type="button" emphasis="secondary" tone="normal"
                    [attr.data-revoke]="canEdit() ? '' : null" [attr.data-restore]="canEdit() ? null : ''"
                    (click)="canEdit.set(!canEdit())">{{ canEdit() ? '編集権限を取り消す' : '編集権限を戻す' }}</button>
                </ui-stack>
                <ui-form-field controlId="width" label="詳細欄の幅" requirementDisplay="none"
                  hint="20～80% で調整します。狭い画面では読みやすい幅を確保します。">
                  <input uiFieldControl #width data-width type="range" min="20" max="80" step="1"
                    [disabled]="!canEdit()" [value]="preview()" [attr.aria-valuetext]="preview() + '%'"
                    (pointerdown)="begin('pointer')" (keydown)="begin('keyboard')"
                    (input)="adjust(width.valueAsNumber)" (keydown.escape)="cancel()">
                </ui-form-field>
                <p>プレビュー　<output for="width">{{ preview() }}</output>%</p>
                <div class="preview" [style.inline-size.%]="preview()">
                  <h3 uiTypography="subheading">{{ queue()[0].title }}</h3>
                  <p>{{ queue()[0].detail }}</p>
                </div>
                <ui-stack direction="horizontal" align="center">
                  <button uiAction type="button" data-save emphasis="primary" tone="normal"
                    [disabled]="!canEdit() || saved() === preview()" (click)="save()">幅を保存</button>
                  <button uiAction type="button" emphasis="secondary" tone="normal"
                    [disabled]="!canEdit() || saved() === preview()" (click)="cancel()">変更を破棄</button>
                </ui-stack>
              </ui-stack>
            </section>
          } @else {
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="button" emphasis="primary" tone="normal" data-move
                (click)="rotate()">先頭を末尾へ</button>
              <button uiAction #opener type="button" data-detail emphasis="secondary" tone="normal"
                (click)="showDetail(true)">先頭の詳細</button>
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
          }
          <p role="status">保存した幅　<output data-saved>{{ saved() }}</output>%</p>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, h2, h3, p, input[type=range] { margin: 0; min-inline-size: 0; }
    input[type=range] { accent-color: var(--ui-color-action); }
    .preview {
      box-sizing: border-box;
      min-inline-size: min(100%, var(--ui-size-grid-item));
      background: var(--ui-color-background);
      padding: var(--ui-space-field);
      border-inline-start: var(--ui-border-focus) solid var(--ui-color-action);
    }
  `,
})
export class AppComponent {
  readonly queue = signal<readonly ReturnType<typeof request>[]>([
    request('A', '交通費', '出張経路と領収書の区間を照合します。'),
    request('B', '備品購入', '見積書の数量と申請額を確認します。'),
    request('C', '研修費', '研修日と参加者の名簿を照合します。'),
  ]);
  readonly order = computed(() => this.queue().map(row => row.id).join(''));
  readonly detail = signal(false);
  readonly canEdit = signal(true);
  readonly saved = signal(40);
  readonly preview = signal(this.saved());
  private readonly resize = new InteractionSession<number>();
  private readonly injector = inject(Injector);
  private readonly back = viewChild<ActionControl, ElementRef<HTMLButtonElement>>('back', { read: ElementRef });
  private readonly opener = viewChild<ActionControl, ElementRef<HTMLButtonElement>>('opener', { read: ElementRef });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.resize.dispose());
  }

  rotate() {
    this.queue.update(rows => moveCollection(rows, 0, rows.length - 1));
  }

  showDetail(open: boolean) {
    this.detail.set(open);
    afterNextRender(() => {
      if (this.detail() === open) (open ? this.back() : this.opener())?.nativeElement.focus();
    }, { injector: this.injector });
  }

  begin(source: InteractionSource) {
    if (!this.canEdit() || !this.detail()) return;
    if (!this.resize.active) this.resize.begin(source, this.saved());
  }

  adjust(value: number) {
    if (!this.canEdit() || !this.detail() || !Number.isFinite(value) || value < 20 || value > 80) return;
    this.begin('keyboard');
    const session = this.resize.active;
    if (session && this.resize.preview(session.id, value)) this.preview.set(value);
  }

  save() {
    if (!this.canEdit() || !this.detail()) return;
    const session = this.resize.active;
    const commit = session && this.resize.commit(session.id);
    if (commit) this.saved.set(commit.value);
  }

  cancel() {
    if (!this.canEdit() || !this.detail()) return;
    const session = this.resize.active;
    if (session) this.resize.cancel(session.id, 'escape');
    this.preview.set(this.saved());
  }
}
