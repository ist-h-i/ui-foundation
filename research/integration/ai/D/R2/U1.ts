import { Component, ElementRef, afterRenderEffect, computed, signal, viewChild, viewChildren } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { InteractionSession, type InteractionSource } from '../../.ui/generated/angular/interaction';
import { moveCollection } from '../../.ui/generated/angular/sortable-list';

interface Review {
  id: string;
  title: string;
  detail: string;
  open: boolean;
}

// Only the positions of the already committed rows are animated.
class QueueMotion {
  private starts = new Map<HTMLElement, number>();
  private stops: Array<() => void> = [];
  private version = 0;
  private readonly listeners = new AbortController();
  private readonly reduced = typeof window === 'undefined' ? null : window.matchMedia('(prefers-reduced-motion: reduce)');

  constructor() {
    const { signal } = this.listeners;
    this.reduced?.addEventListener('change', this.reset, { signal });
    if (typeof document !== 'undefined') document.addEventListener('visibilitychange', this.reset, { signal });
  }

  readonly reset = () => {
    this.version++;
    this.starts.clear();
    for (const stop of this.stops.splice(0)) stop();
  };

  capture(rows: HTMLElement[]) {
    this.reset();
    if (this.reduced?.matches || document.hidden) return;
    for (const row of rows) this.starts.set(row, row.getBoundingClientRect().top);
  }

  async render(rows: HTMLElement[]) {
    if (!this.starts.size) return;
    const version = this.version;
    const positions = this.starts;
    this.starts = new Map();
    try {
      const { animate } = await import('motion');
      if (version !== this.version || this.reduced?.matches || document.hidden) return;
      for (const row of rows) {
        const top = positions.get(row);
        if (top == null || !row.isConnected) continue;
        const offset = top - row.getBoundingClientRect().top;
        const time = getComputedStyle(row).getPropertyValue('--ui-motion-duration').trim();
        const duration = parseFloat(time) / (time.endsWith('ms') ? 1000 : 1);
        if (!offset || !(duration > 0)) continue;
        const player = animate(row, { y: [offset, 0] }, { duration, ease: 'easeOut' });
        this.stops.push(() => { player.stop(); row.style.removeProperty('transform'); });
      }
    } catch {
      if (version === this.version) this.reset();
    }
  }

  destroy() {
    this.listeners.abort();
    this.reset();
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, Disclosure, Typography, FormField, FieldControl],
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">申請の確認順</h1>
      <p role="status">現在の順序 <strong data-state>{{ order() }}</strong></p>
      <p>保存済みの詳細欄の幅 <output data-saved>{{ saved() }}</output>%</p>
      @if (detail()) {
        <section aria-labelledby="panel">
          <h2 #panelTitle tabindex="-1" id="panel" uiTypography="section-title">申請{{ queue()[0]!.id }}の確認と表示設定</h2>
          <p role="status" id="permission">{{ editable() ? '詳細欄の幅を編集できます。' :
            '編集権限がありません。現在のプレビューを残しています。権限を戻すと編集を再開できます。' }}</p>
          <ui-form-field controlId="width" label="詳細欄の幅" describedBy="permission" hint="20～80% の範囲で調整できます。">
            <input uiFieldControl id="width" type="range" min="20" max="80" step="1" #widthInput
              data-width [disabled]="!editable()" [value]="width()" [attr.aria-valuetext]="width() + '%'"
              (pointerdown)="source = 'pointer'" (keydown)="source = 'keyboard'"
              (input)="preview(widthInput.valueAsNumber)">
          </ui-form-field>
          <p>プレビュー {{ width() }}%</p>
          <div class="preview">
            <p [style.inline-size.%]="width()">{{ queue()[0]!.detail }}</p>
            <p>{{ queue()[0]!.title }}</p>
          </div>
          <div class="actions">
            <button type="button" data-save [disabled]="!editable() || width() === saved()" (click)="save()">幅を保存</button>
            <button type="button" data-back (click)="changePanel(false)">一覧に戻る</button>
            <button type="button" data-revoke [disabled]="!editable()" aria-describedby="permission"
              (click)="changePermission(false)">編集権限を取り消す</button>
            <button type="button" data-restore [disabled]="editable()" aria-describedby="permission"
              (click)="changePermission(true)">編集権限を戻す</button>
          </div>
          @if (width() !== saved()) { <p>戻っても調整中の幅は保持されます。</p> }
        </section>
      } @else {
        <div class="actions">
          <button type="button" uiAction emphasis="primary" data-move (click)="rotate()">
            先頭の申請{{ queue()[0]!.id }}を最後に移す
          </button>
          <button type="button" uiAction #opener data-detail (click)="changePanel(true)">先頭の詳細を開く</button>
        </div>
        <ol aria-label="確認待ちの申請">
          @for (item of queue(); track item.id) {
            <li #row>
              <ui-disclosure [title]="item.id + '　' + item.title" [open]="item.open"
                             (openChange)="setOpen(item.id, $event)">
                <p>{{ item.detail }}</p>
              </ui-disclosure>
            </li>
          }
        </ol>
      }
      <ui-form-field controlId="note" label="確認メモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
    </main>
  `,
  styles: `
    main, ol, section { display: grid; gap: var(--ui-space-field); min-inline-size: 0; }
    main { padding: var(--ui-space-page); max-inline-size: var(--ui-size-content); margin-inline: auto; }
    h1, h2, p, ol { margin: 0; }
    ol { padding-inline-start: var(--ui-space-section); }
    .actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-control-gap); }
    section button { font: inherit; min-block-size: var(--ui-size-control); padding: var(--ui-space-control-y) var(--ui-space-control-x);
      border: var(--ui-border-control) solid var(--ui-color-border); border-radius: var(--ui-radius-control);
      color: var(--ui-color-text); background: var(--ui-color-secondary-action-surface); }
    section button:enabled { cursor: pointer; }
    section button:disabled { background: var(--ui-color-disabled-surface); color: var(--ui-color-muted); }
    section button[data-save]:enabled { color: var(--ui-color-on-action); background: var(--ui-color-action); }
    section button:focus-visible { outline: var(--ui-border-focus) solid var(--ui-color-focus); outline-offset: var(--ui-border-focus-offset); }
    .preview { display: flex; border: var(--ui-border-control) solid var(--ui-color-border); }
    .preview p { box-sizing: border-box; padding: var(--ui-space-control-gap); min-inline-size: 0; overflow-wrap: anywhere; }
    .preview p + p { flex: 1; border-inline-start: var(--ui-border-control) solid var(--ui-color-border); }
  `,
})
export class AppComponent {
  readonly note = signal('');
  readonly detail = signal(false);
  readonly editable = signal(true);
  readonly saved = signal(40);
  readonly width = signal(this.saved());
  source: InteractionSource = 'keyboard';
  private readonly adjustments = new InteractionSession<number>();
  private readonly opener = viewChild('opener', { read: ElementRef });
  private readonly slider = viewChild('widthInput', { read: ElementRef });
  private readonly heading = viewChild('panelTitle', { read: ElementRef });
  private restoreFocus = false;
  readonly queue = signal<readonly Review[]>([
    { id: 'A', title: '交通費', detail: '申請区間と領収書の経路を照合します。', open: true },
    { id: 'B', title: '備品購入', detail: '見積書の数量と申請額を確認します。', open: true },
    { id: 'C', title: '出張手配', detail: '出張期間と宿泊日が一致するか確認します。', open: true },
  ]);
  readonly order = computed(() => this.queue().map(item => item.id).join(''));
  private readonly rows = viewChildren<ElementRef<HTMLLIElement>>('row');
  private readonly motion = new QueueMotion();

  constructor() {
    afterRenderEffect(() => { void this.motion.render(this.rows().map(row => row.nativeElement)); });
    afterRenderEffect(() => {
      const target = this.detail() ? (this.editable() ? this.slider() : this.heading()) : this.opener();
      if (this.restoreFocus && target) {
        this.restoreFocus = false;
        target.nativeElement.focus();
      }
    });
  }

  changePanel(open: boolean) {
    this.motion.reset();
    this.restoreFocus = true;
    this.detail.set(open);
  }

  changePermission(allow: boolean) {
    if (!this.detail() || allow === this.editable()) return;
    this.restoreFocus = true;
    this.editable.set(allow);
    const active = this.adjustments.active;
    if (active) this.adjustments.cancel(active.id, 'disabled');
    // A retained preview needs a new, authorized session and an explicit save.
    if (allow && this.width() !== this.saved()) {
      this.source = 'button';
      this.preview(this.width());
    }
  }

  preview(value: number) {
    if (!this.detail() || !this.editable() || !Number.isInteger(value) || value < 20 || value > 80) return;
    const id = this.adjustments.active?.id ?? this.adjustments.begin(this.source, this.saved());
    if (id !== null && this.adjustments.preview(id, value)) this.width.set(value);
  }

  save() {
    const active = this.adjustments.active;
    if (!this.detail() || !this.editable() || !active || active.value !== this.width()) return;
    const commit = this.adjustments.commit(active.id);
    if (commit) this.saved.set(commit.value);
  }

  setOpen(id: string, open: boolean) {
    this.queue.update(items => items.map(item => item.id === id ? { ...item, open } : item));
  }

  rotate() {
    this.motion.capture(this.rows().map(row => row.nativeElement));
    this.queue.update(items => moveCollection(items, 0, items.length - 1));
  }

  ngOnDestroy() { this.adjustments.dispose(); this.motion.destroy(); }
}
