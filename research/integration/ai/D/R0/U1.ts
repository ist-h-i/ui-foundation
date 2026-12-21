import { Component, ElementRef, afterRenderEffect, computed, signal, viewChildren } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Disclosure } from '../../.ui/generated/angular/disclosure';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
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

  private readonly reset = () => {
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
      <button type="button" uiAction emphasis="primary" data-move (click)="rotate()">
        先頭の申請{{ queue()[0]!.id }}を最後に移す
      </button>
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
      <ui-form-field controlId="note" label="確認メモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
    </main>
  `,
  styles: `
    main, ol { display: grid; gap: var(--ui-space-field); min-inline-size: 0; }
    main { padding: var(--ui-space-page); max-inline-size: var(--ui-size-content); margin-inline: auto; }
    h1, p, ol { margin: 0; }
    ol { padding-inline-start: var(--ui-space-section); }
    button { justify-self: start; }
  `,
})
export class AppComponent {
  readonly note = signal('');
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
  }

  setOpen(id: string, open: boolean) {
    this.queue.update(items => items.map(item => item.id === id ? { ...item, open } : item));
  }

  rotate() {
    this.motion.capture(this.rows().map(row => row.nativeElement));
    this.queue.update(items => moveCollection(items, 0, items.length - 1));
  }

  ngOnDestroy() { this.motion.destroy(); }
}
