import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ActionControl, ActionLink, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Stack } from '../../.ui/generated/angular/layout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, ActionLink, FieldControl, FormField, Typography, Stack],
  host: {
    '(window:hashchange)': 'syncChapter()',
    '(window:popstate)': 'syncChapter()',
    '(window:resize)': 'onScroll()',
  },
  styles: `
    [data-scroll] {
      position: relative;
      block-size: 50vh;
      max-block-size: var(--ui-size-collection-viewport);
      overflow-y: auto;
      scroll-behavior: auto;
      padding-inline: var(--ui-space-field);
      border: var(--ui-border-control) solid var(--ui-color-border);
      border-radius: var(--ui-radius-surface);
    }
    section { min-block-size: 100%; display: flow-root; }
    h2 { margin-block-start: 0; }
    h2[aria-current="location"] { text-decoration: underline; }
    svg { display: block; inline-size: 100%; max-inline-size: var(--ui-size-dialog); }
    line { stroke: var(--ui-color-border); stroke-width: var(--ui-border-control); }
    circle { fill: var(--ui-color-muted); }
    .position { fill: var(--ui-color-action); }
    figcaption { display: flex; flex-wrap: wrap; justify-content: space-between; max-inline-size: var(--ui-size-dialog); }
  `,
  template: `
    <main lang="ja" data-ui-profile="guided">
      <ui-stack>
        <h1 uiTypography="page-title">交通費申請の手引き</h1>
        <nav aria-label="目次">
          <ui-stack direction="horizontal">
            <a uiAction href="#one" data-home [attr.aria-current]="chapter() === 'one' ? 'location' : null"
                (click)="jump($event, first)">第1章　記録の準備</a>
            <a uiAction href="#two" data-chapter [attr.aria-current]="chapter() === 'two' ? 'location' : null"
                (click)="jump($event, second)">第2章　提出前の確認</a>
          </ui-stack>
        </nav>
        <p role="status">選択した章　{{ chapter() === 'one' ? '第1章' : '第2章' }}（<span data-state>{{ chapter() }}</span>）</p>
        <ui-stack direction="horizontal">
          <button type="button" uiAction data-static [attr.aria-pressed]="staticRequested()"
              (click)="toggleMode()">常に静的表示</button>
          <p role="status">表示モード　<span data-mode>{{ isStatic() ? 'static' : 'linked' }}</span></p>
        </ui-stack>
        @if (isStatic()) {
          <p>{{ reduced() ? '端末で動きを減らす設定が有効です。' : '' }}目次で章を選び、本文は手動でスクロールできます。</p>
        }
        <ui-form-field label="確認したいこと" controlId="chapter-note">
          <input id="chapter-note" data-note uiFieldControl type="text">
        </ui-form-field>
        <figure>
          <svg viewBox="0 0 120 16" role="img" [attr.aria-label]="'第1章から第2章までの読書位置 ' + progress() + '%'">
            <line x1="10" x2="110" y1="8" y2="8" />
            <circle cx="10" cy="8" r="3" />
            <circle cx="110" cy="8" r="3" />
            @if (!isStatic()) {
              <circle class="position" [attr.cx]="10 + progress()" cy="8" r="5" />
            }
          </svg>
          <figcaption>
            <span>記録の準備</span>
            <span>読書位置　<output data-progress aria-live="off">{{ progress() }}</output> %</span>
            <span>提出前の確認</span>
          </figcaption>
        </figure>
        <div #reader data-scroll role="region" aria-label="手引きの本文" tabindex="0" (scroll)="onScroll()">
          <section aria-labelledby="one">
            <h2 #first id="one" tabindex="-1" [attr.aria-current]="chapter() === 'one' ? 'location' : null" uiTypography="section-title">第1章　記録の準備</h2>
            <p>訪問先ごとに日付、移動の目的、乗車駅と降車駅を控えます。往路と復路で経路が違う日は別々に記録します。</p>
            <p>利用履歴と領収書を日付順に並べ、各区間の運賃を記録に書き添えます。</p>
          </section>
          <section #chapterTwo aria-labelledby="two">
            <h2 #second id="two" tabindex="-1" [attr.aria-current]="chapter() === 'two' ? 'location' : null" uiTypography="section-title">第2章　提出前の確認</h2>
            <p>区間ごとに利用日と運賃を照合し、往復の重複や入力漏れがないかを確認します。最後に明細の合計と申請額を比べます。</p>
            <p>金額が一致しないときは、差額のある区間と日付をメモし、利用履歴を確認してから申請額を修正します。</p>
          </section>
        </div>
      </ui-stack>
    </main>
  `,
})
export class AppComponent {
  readonly chapter = signal<'one' | 'two'>('one');
  readonly progress = signal(0);
  readonly reduced = signal(false);
  readonly staticRequested = signal(false);
  readonly isStatic = computed(() => this.staticRequested() || this.reduced());
  private readonly destroyRef = inject(DestroyRef);
  private readonly reader = viewChild.required<ElementRef<HTMLDivElement>>('reader');
  private readonly chapterTwo = viewChild.required<ElementRef<HTMLElement>>('chapterTwo');

  constructor() {
    afterNextRender(() => {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      const update = () => this.reduced.set(media.matches);
      update();
      media.addEventListener('change', update);
      const previousRestoration = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      this.destroyRef.onDestroy(() => {
        media.removeEventListener('change', update);
        if (window.history.scrollRestoration === 'manual') window.history.scrollRestoration = previousRestoration;
      });
      if (!window.location.hash) this.replaceHash('one');
      this.syncChapter();
    });
  }

  private replaceHash(id: string) {
    const target = new URL(window.location.href);
    target.hash = id;
    window.history.replaceState(window.history.state, '', target);
  }

  toggleMode() {
    this.staticRequested.update(value => !value);
    if (!this.isStatic()) this.syncChapter();
  }

  syncChapter() {
    const id = window.location.hash === '#two' ? 'two' : 'one';
    this.chapter.set(id);
    if (this.isStatic()) return;
    this.reader().nativeElement.scrollTop = id === 'two' ? this.chapterTwo().nativeElement.offsetTop : 0;
    this.onScroll();
  }

  onScroll() {
    const region = this.reader().nativeElement;
    const range = region.scrollHeight - region.clientHeight;
    const offset = Math.min(range, Math.max(0, region.scrollTop));
    this.progress.set(range > 0 ? Math.round(100 * offset / range) : 0);
    if (this.isStatic()) return;
    const id = offset >= this.chapterTwo().nativeElement.offsetTop - 1 ? 'two' : 'one';
    if (this.chapter() !== id) {
      this.chapter.set(id);
      if (window.location.hash !== '#' + id) this.replaceHash(id);
    }
  }

  jump(event: MouseEvent, target: HTMLElement) {
    if (event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (window.location.hash !== '#' + target.id) {
      window.history.pushState(window.history.state, '', '#' + target.id);
    }
    this.syncChapter();
    target.focus({ preventScroll: true });
  }
}
