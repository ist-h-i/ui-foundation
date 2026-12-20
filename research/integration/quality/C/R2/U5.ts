import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { Navigation, NavigationItem } from '../../.ui/generated/angular/navigation';
import { PlaybackController } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Container, Stack, Navigation, NavigationItem],
  host: { '(window:hashchange)': 'readChapter()' },
  styles: `
    a[aria-current] { font-weight: var(--ui-weight-heading); background: var(--ui-color-background); }
    article { scroll-behavior: auto; overflow: auto; block-size: var(--ui-size-collection-viewport);
      border: var(--ui-border-control) solid var(--ui-color-border); border-radius: var(--ui-radius-surface); }
    section { box-sizing: border-box; min-block-size: 100%; padding: var(--ui-space-field); }
    h2 { margin-block-start: 0; scroll-margin-block-start: var(--ui-space-field); }
    article:focus-visible, h2:focus { outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset); }
    figure { margin: 0; }
    figcaption { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--ui-space-control-gap); }
    svg { display: block; inline-size: 100%; block-size: var(--ui-size-avatar); }
    path, line { stroke: var(--ui-color-border); stroke-width: var(--ui-border-focus); }
    line { stroke: var(--ui-color-action); }
    circle { fill: var(--ui-color-surface); stroke: var(--ui-color-text); stroke-width: var(--ui-border-control); }
    .marker { fill: var(--ui-color-action); }
    input[type=range] { inline-size: 100%; min-block-size: var(--ui-size-control); accent-color: var(--ui-color-action); }
  `,
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">旅費申請ガイド</h1>
        <ui-form-field controlId="guide-note" label="読書メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <nav uiNavigation label="目次">
          <ul>
            <li><a uiNavigationItem data-home href="#one"
              [currentPage]="chapter() === 'one'" (click)="repeatLink($event, 'one')">第1章　明細の記入</a></li>
            <li><a uiNavigationItem data-chapter href="#two"
              [currentPage]="chapter() === 'two'" (click)="repeatLink($event, 'two')">第2章　提出前の確認</a></li>
          </ul>
        </nav>
        <ui-stack direction="horizontal" align="center" gap="compact">
          <p>現在の章　#<output data-state>{{ chapter() }}</output></p>
          <p>表示　<output lang="en" data-mode>{{ mode() }}</output></p>
          <button uiAction type="button" data-static [disabled]="manualStatic()" (click)="manualStatic.set(true)">
            図の位置を章ごとに固定
          </button>
        </ui-stack>
        <figure>
          <figcaption>
            <span>明細の記入</span>
            <span>読んだ位置　<output data-progress aria-live="off">{{ progress() }}</output>%</span>
            <span>提出前の確認</span>
          </figcaption>
          <svg role="img" [attr.aria-label]="mode() === 'static' ? '目次で選んだ章の位置' : '明細の記入から提出前の確認までの読書位置'"
            viewBox="0 0 240 40">
            <path d="M20 20 H220"/>
            <line x1="20" y1="20" [attr.x2]="markerX()" y2="20"/>
            <circle cx="20" cy="20" r="8"/>
            <circle cx="220" cy="20" r="8"/>
            <circle class="marker" [attr.cx]="markerX()" cy="20" r="6"/>
          </svg>
        </figure>
        <label>本文の位置を調整
          <input #position type="range" min="0" max="100" [value]="progress()" (input)="scrub(position.valueAsNumber)">
        </label>
        <article #reading data-scroll tabindex="0" aria-label="旅費申請ガイド本文" (scroll)="syncPosition()">
          <section #first>
            <h2 #one id="one" tabindex="-1" uiTypography="section-title">第1章　明細の記入</h2>
            <p>移動した日ごとに、出発地と到着地を記入します。途中で交通手段を変えた場合は、区間を分けて運賃を入力します。</p>
            <p>例えば、駅から会場までバスを利用した場合は、鉄道とバスの運賃を別の行に記入します。</p>
          </section>
          <section #second>
            <h2 #two id="two" tabindex="-1" uiTypography="section-title">第2章　提出前の確認</h2>
            <p>領収書の日付と金額を明細に照らして確認します。往復分をまとめて購入した場合は、帰りの運賃を二重に計上していないか確認します。</p>
            <p>最後に、明細の合計額と領収書の合計額を比べます。差があれば、該当する区間の明細に戻って確認します。</p>
          </section>
        </article>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly chapter = signal<'one' | 'two'>('one');
  readonly manualStatic = signal(false);
  private readonly reading = viewChild.required<ElementRef<HTMLElement>>('reading');
  private readonly first = viewChild.required<ElementRef<HTMLElement>>('first');
  private readonly second = viewChild.required<ElementRef<HTMLElement>>('second');
  private readonly one = viewChild.required<ElementRef<HTMLHeadingElement>>('one');
  private readonly two = viewChild.required<ElementRef<HTMLHeadingElement>>('two');
  private readonly player = new PlaybackController({ version: 1, scenes: [{
    id: 'guide', name: '旅費申請ガイド', durationMs: 1000,
    tracks: [{ id: 'position', name: '読書位置', target: 'route', property: 'percent', kind: 'number',
      keys: [{ timeMs: 0, value: 0 }, { timeMs: 1000, value: 100 }] }],
  }] });
  readonly mode = computed(() => this.manualStatic() || this.player.reduced() ? 'static' : 'dynamic');
  readonly progress = computed(() => Math.round(Number(this.player.frame().samples[0].value)));
  readonly markerX = computed(() => this.mode() === 'static'
    ? (this.chapter() === 'one' ? 20 : 220)
    : 20 + this.progress() * 2);

  constructor() {
    const destroy = inject(DestroyRef);
    destroy.onDestroy(() => this.player.destroy());
    afterNextRender(() => {
      if (!location.hash) history.replaceState(history.state, '', '#one');
      this.readChapter();
      const resize = new ResizeObserver(() => this.syncPosition());
      for (const element of [this.reading(), this.first(), this.second()]) resize.observe(element.nativeElement);
      destroy.onDestroy(() => resize.disconnect());
    });
  }

  repeatLink(event: MouseEvent, id: 'one' | 'two') {
    // Re-activating the current fragment does not fire hashchange.
    if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey &&
        location.hash === '#' + id) this.readChapter();
  }

  readChapter() {
    const current = location.hash === '#two' ? 'two' : 'one';
    this.chapter.set(current);
    const heading = this[current]().nativeElement;
    const bounds = heading.getBoundingClientRect();
    const viewport = this.reading().nativeElement.getBoundingClientRect();
    // Let the native anchor and history own scrolling. Correct only a clipped
    // destination, for example after the browser restores an old scroll offset.
    if (bounds.top < Math.max(viewport.top, 0) || bounds.bottom > Math.min(viewport.bottom, window.innerHeight)) {
      heading.scrollIntoView({ behavior: 'instant', block: 'start', inline: 'nearest' });
    }
    heading.focus({ preventScroll: true });
    this.syncPosition();
  }

  scrub(percent: number) {
    const article = this.reading().nativeElement;
    article.scrollTo({ top: (article.scrollHeight - article.clientHeight) * percent / 100, behavior: 'instant' });
    this.syncPosition();
  }

  syncPosition() {
    const article = this.reading().nativeElement;
    const extent = article.scrollHeight - article.clientHeight;
    this.player.seek(extent > 0 ? this.player.duration() * article.scrollTop / extent : 0);
  }
}
