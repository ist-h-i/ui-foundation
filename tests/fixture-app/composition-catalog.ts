import { afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { ActionFeedback, type ActionFeedbackState } from '../../.ui/generated/angular/action-feedback';
import { Badge, Tag, Typography } from '../../.ui/generated/angular/display';
import { CollectionItem, DataView, createCollectionView, type CollectionViewState } from '../../.ui/generated/angular/collections';
import { DataTableView, type TableRowAction } from '../../.ui/generated/angular/advanced-table';
import { Menu, type MenuItem } from '../../.ui/generated/angular/navigation-menus';
import { NotificationHost, NotificationService } from '../../.ui/generated/angular/notification';
import { PageFrame } from '../../.ui/generated/angular/page-frame';
import { SearchInput } from '../../.ui/generated/angular/form-controls';
import { Select, type SelectOption } from '../../.ui/generated/angular/selection';
import { TabPanel, Tabs } from '../../.ui/generated/angular/containers';
import { Toolbar, type ToolbarItem } from '../../.ui/generated/angular/action-tools';
import { createTableState, type TableColumn, type TableKey, type TableState } from '../../.ui/generated/angular/data-table';

interface RequestRow {
  id: string;
  title: string;
  status: '未確認' | '確認済み';
}

@Component({
  selector: 'fixture-app',
  imports: [ActionControl, ActionFeedback, Badge, CollectionItem, DataTableView, DataView, Menu,
    NotificationHost, PageFrame, SearchInput, Select, TabPanel, Tabs, Tag, Toolbar, Typography],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="request-composition">
      <ui-page-frame [fixedFooter]="!!detail()">
        <h1 uiPageTitle uiTypography="page-title">申請を確認する</h1>
        <p uiPageContext uiText data-testid="workspace-description">申請の内容と確認状況を照合します。</p>
        <div class="request-workspace" [attr.data-detail]="!!detail()">
          <section class="request-list" aria-label="申請一覧">
            <ui-toolbar appearance="plain" controlId="request-toolbar" label="一覧の操作" [items]="actions"
              (selected)="act($event)">
              <div uiToolbarControls class="request-filters">
                <div class="request-search">
                  <span id="request-search-label">申請名</span>
                  <ui-search-input controlId="request-search" presentation="standalone" label="申請名" labelledBy="request-search-label"
                    [value]="browse().query" [showClearButton]="false" [showSearchButton]="false" (valueChange)="changeQuery($event)" />
                </div>
                <div class="request-view">
                  <span id="request-view-label">表示形式</span>
                  <ui-select controlId="request-view" presentation="standalone" labelledBy="request-view-label"
                    [options]="viewOptions" [value]="browse().layout" (valueChange)="changeView($event)" />
                </div>
              </div>
            </ui-toolbar>
            @if (filter(); as status) {
              <ui-tag [label]="'確認状況 '+status" removable (removed)="clearStatusFilter()" />
            }
            @if (selection().length) {
              <div class="selection-actions">
                <span role="status">このページで {{selection().length}}件を選択中</span>
                <button uiAction (click)="markReviewed()">選択した申請を確認済みにする</button>
                <button uiAction (click)="selection.set([])">選択を解除</button>
              </div>
            }
            @if (browse().layout === 'list') {
              <ui-data-table caption="申請の一覧" tableId="request-table" keyField="id" mode="server"
                [rows]="pageRows()" [columns]="columns" [state]="tableState()" (stateChange)="setTableState($event)"
                [totalItems]="filtered().length" [pageSizeOptions]="pageSizes" [sortable]="false"
                [columnControls]="false" [resizableColumns]="false"
                selectionMode="multiple" [selectedKeys]="selection()" (selectedKeysChange)="selection.set($event)"
                [rowActions]="rowActions" (rowAction)="openDetail($event.row)" />
            } @else {
              <ui-data-view label="申請カード" keyField="id" labelField="title" mode="server" [items]="pageRows()"
                [state]="browse()" (stateChange)="setBrowse($event)" [totalItems]="filtered().length"
                [pageSizes]="pageSizes" [showToolbar]="false" [searchable]="false" [sortable]="false">
                <ng-template uiCollectionItem [uiCollectionItemOf]="pageRows()" let-row>
                  <div class="request-card-heading">
                    <button uiAction emphasis="tertiary" [attr.data-request-row]="row.id" (click)="openDetail(row)">{{row.title}}</button>
                    <ui-badge [text]="row.status" [tone]="row.status === '確認済み' ? 'success' : 'info'" />
                  </div>
                  <label><input type="checkbox" [checked]="selection().includes(row.id)" (change)="toggleRow(row.id)"> {{row.title}}を選択</label>
                </ng-template>
              </ui-data-view>
            }
          </section>
          @if (detail(); as row) {
            <section class="request-detail" aria-labelledby="request-detail-heading">
              <div class="request-detail-header">
                <h2 #detailHeading id="request-detail-heading" tabindex="-1">{{row.title}}</h2>
                <button uiAction (click)="closeDetail()">詳細を閉じる</button>
                <button #detailMenuButton uiAction aria-label="申請の補助操作"><span aria-hidden="true">⋯</span></button>
                <ui-menu menuId="request-detail-menu" label="申請の補助操作" [anchor]="alternateMenuAnchor() ? (saveControl()?.nativeElement ?? null) : (detailMenuAnchor()?.nativeElement ?? null)"
                  [open]="detailMenuOpen()" (openChange)="detailMenuOpen.set($event)" [trigger]="detailMenuTrigger()"
                  [items]="detailActions" (selected)="closeDetail()" />
              </div>
              <ui-tabs label="申請詳細">
                <ui-tab-panel panelId="request-edit" label="メモ" [status]="dirty() ? '未保存' : null">
                  <label>確認メモ<textarea class="ui-field-control" [value]="draft()" (input)="editDraft($event)"></textarea></label>
                </ui-tab-panel>
                <ui-tab-panel panelId="request-history" label="確認状況">
                  <ui-badge [text]="row.status" [tone]="row.status === '確認済み' ? 'success' : 'info'" />
                </ui-tab-panel>
              </ui-tabs>
            </section>
          }
        </div>
        @if (detail()) {
          <div uiPageFooter class="request-footer">
            <ui-action-feedback [state]="feedback()" [recoveryLabel]="feedback().kind === 'error' ? '保存を再試行' : ''"
              [focusFallback]="saveControl()?.nativeElement ?? null" (recover)="save()" />
            <button #saveButton uiAction emphasis="primary" [disabled]="!dirty()" (click)="save()">メモを保存</button>
          </div>
        }
        <ui-notification-host [maxConcurrency]="2" />
      </ui-page-frame>
    </main>
  `,
  styles: `
    .request-composition {
      min-inline-size: 0;
      max-inline-size: var(--ui-size-content);
      container-type: inline-size;
      margin-inline: auto;
      padding: var(--ui-space-page);
      background: var(--ui-color-background);
      color: var(--ui-color-text);
    }
    .request-workspace {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--ui-space-section);
    }
    @container (min-width: 56rem) {
      .request-workspace[data-detail="true"] { grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); }
      .request-workspace[data-detail="true"] > .request-list { display: block; }
    }
    .request-workspace[data-detail="true"] > :where(.request-list) { display: none; }
    .request-list, .request-detail { min-inline-size: 0; }
    .request-detail {
      background: var(--ui-color-card-surface);
      padding: var(--ui-space-field);
      border: var(--ui-border-control) solid var(--ui-color-border);
      border-radius: var(--ui-radius-surface);
    }
    .request-detail-header, .request-card-heading, .selection-actions, .request-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--ui-space-control-gap);
      min-inline-size: 0;
    }
    .request-filters {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: end;
      gap: var(--ui-space-control-gap);
    }
    .request-search, .request-view {
      display: grid;
      gap: var(--ui-space-control-gap);
      min-inline-size: 0;
    }
    .request-detail-header h2 { flex: 1 1 var(--ui-size-form-label); margin: 0; overflow-wrap: anywhere; }
    .request-footer, .selection-actions { padding-block: var(--ui-space-control-gap); }
  `,
})
export class CompositionCatalog {
  private readonly injector = inject(Injector);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly notifications = inject(NotificationService);
  private readonly detailHeading = viewChild<ElementRef<HTMLElement>>('detailHeading');
  readonly alternateMenuAnchor = signal(false);
  readonly detailMenuOpen = signal(false);
  readonly detailMenuTrigger = signal<'click' | 'context'>('click');
  readonly detailMenuAnchor = viewChild<unknown, ElementRef<HTMLElement>>('detailMenuButton', { read: ElementRef });
  readonly saveControl = viewChild<unknown, ElementRef<HTMLElement>>('saveButton', { read: ElementRef });
  private readonly rows = signal<readonly RequestRow[]>([
    { id: 'r-1', title: '会議室の備品購入', status: '未確認' },
    { id: 'r-2', title: '出張後の精算', status: '未確認' },
    { id: 'r-3', title: '資料の増刷', status: '確認済み' },
  ]);
  readonly columns: readonly TableColumn<RequestRow>[] = [
    { id: 'title', field: 'title', header: '申請名' },
    { id: 'status', field: 'status', header: '確認状況' },
  ];
  readonly rowActions: readonly TableRowAction<RequestRow>[] = [{ id: 'view', label: '詳細を見る' }];
  readonly viewOptions: readonly SelectOption[] = [{ value: 'list', label: '表' }, { value: 'grid', label: 'カード' }];
  readonly actions: readonly ToolbarItem[] = [
    { id: 'clear', label: '検索条件を解除' },
    { id: 'reviewed', label: '確認済みの申請を表示' },
    { id: 'unreviewed', label: '未確認の申請', emphasis: 'primary', keepVisible: true },
  ];
  readonly detailActions: readonly MenuItem[] = [
    { id: 'close', label: '詳細を閉じる' },
    { id: 'navigate', label: 'ほかの表示', children: [{ id: 'list', label: '一覧に戻る' }] },
  ];
  readonly pageSizes = [2, 4];
  readonly browse = signal(createCollectionView({ pageSize: 2 }));
  readonly selection = signal<readonly TableKey[]>([]);
  readonly filter = signal<RequestRow['status'] | null>(null);
  private readonly detailId = signal<string | null>(null);
  private readonly drafts = signal<Record<string, string>>({});
  private readonly saved = signal<Record<string, string>>({});
  readonly feedback = signal<ActionFeedbackState>({ kind: 'idle' });
  readonly filtered = computed(() => this.rows().filter(row => (!this.filter() || this.filter() === row.status) && row.title.includes(this.browse().query)));
  readonly pageRows = computed(() => {
    const { page, pageSize } = this.browse();
    return this.filtered().slice((page - 1) * pageSize, page * pageSize);
  });
  readonly tableState = computed(() => {
    const { page, pageSize, query } = this.browse();
    return { ...createTableState(pageSize), page, search: query };
  });
  readonly detail = computed(() => this.rows().find(row => row.id === this.detailId()) ?? null);
  readonly draft = computed(() => {
    const id = this.detailId();
    return id ? this.drafts()[id] ?? this.saved()[id] ?? '' : '';
  });
  readonly dirty = computed(() => this.draft() !== (this.saved()[this.detailId() ?? ''] ?? ''));
  private failNextSave = true;

  setBrowse(next: CollectionViewState): void {
    const previous = this.browse();
    if (next.page !== previous.page || next.pageSize !== previous.pageSize || next.query !== previous.query) this.selection.set([]);
    this.browse.set(next);
  }

  setTableState(next: TableState): void {
    this.setBrowse({ ...this.browse(), query: next.search, page: next.page, pageSize: next.pageSize });
  }

  changeQuery(query: string): void {
    this.setBrowse({ ...this.browse(), query, page: 1 });
  }

  changeView(layout: string | null): void {
    if (layout === 'list' || layout === 'grid') this.setBrowse({ ...this.browse(), layout });
  }

  act(action: ToolbarItem): void {
    const status = action.id === 'reviewed' ? '確認済み' : action.id === 'unreviewed' ? '未確認' : null;
    this.applyFilter(status, action.id === 'clear' ? '' : this.browse().query);
  }

  clearStatusFilter(): void {
    this.applyFilter(null, this.browse().query);
    this.element.querySelector<HTMLInputElement>('#request-search')?.focus();
  }

  private applyFilter(status: RequestRow['status'] | null, query: string): void {
    this.filter.set(status);
    this.setBrowse({ ...this.browse(), page: 1, query });
    this.selection.set([]);
  }

  toggleRow(id: string): void {
    this.selection.update(keys => keys.includes(id) ? keys.filter(key => key !== id) : [...keys, id]);
  }

  markReviewed(): void {
    const selected = new Set(this.selection());
    this.rows.update(rows => rows.map(row => selected.has(row.id) ? { ...row, status: '確認済み' } : row));
    this.setBrowse({ ...this.browse(), page: 1 });
    this.selection.set([]);
  }

  openDetail(row: RequestRow): void {
    this.detailId.set(row.id);
    this.feedback.set({ kind: 'idle' });
    afterNextRender(() => this.detailHeading()?.nativeElement.focus(), { injector: this.injector });
  }

  closeDetail(): void {
    const id = this.detailId();
    this.detailId.set(null);
    afterNextRender(() => {
      const rowKey = id ? CSS.escape(id) : '';
      const sameRow = this.element.querySelector<HTMLElement>(
        `[data-request-row="${rowKey}"], [data-row-key="${rowKey}"] [data-table-row-action-anchor]`,
      );
      (sameRow ?? this.element.querySelector<HTMLElement>('#request-search'))?.focus();
    }, { injector: this.injector });
  }

  editDraft(event: Event): void {
    const id = this.detailId();
    if (!id) return;
    const text = (event.target as HTMLTextAreaElement).value;
    this.drafts.update(previous => ({ ...previous, [id]: text }));
    if (this.feedback().kind === 'success') this.feedback.set({ kind: 'idle' });
  }

  save(): void {
    const id = this.detailId();
    if (!id || !this.dirty()) return;
    if (this.failNextSave) {
      this.failNextSave = false;
      this.feedback.set({ kind: 'error', message: 'メモを保存できませんでした。入力内容は保持しています。' });
      return;
    }
    this.saved.update(current => ({ ...current, [id]: this.draft() }));
    this.feedback.set({ kind: 'success', message: '確認メモを保存しました。' });
    this.notifications.notify({ message: '確認メモを保存しました。', severity: 'success' });
  }
}
