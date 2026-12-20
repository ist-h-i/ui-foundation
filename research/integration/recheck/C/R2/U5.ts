import {
  afterNextRender, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild,
} from '@angular/core';
import { ActionLink, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { PlaybackController } from '../../.ui/generated/angular/playback';

type Chapter = 'one' | 'two';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionLink, FieldControl, FormField, Typography, Container, Stack],
  host: {
    '(window:hashchange)': 'followFragment()',
    '(window:resize)': 'reflow()',
    '(window:wheel)': 'onWheel($event)',
    '(window:touchstart)': 'release()',
    '(window:pointerdown)': 'release()',
    '(window:keydown)': 'onKey($event)',
  },
  template: `
    <main lang="ja">
      <ui-container background="surface">
        <ui-stack [wrap]="false">
          <header #intro>
            <h1 uiTypography="page-title">申請の手引き</h1>
            <ui-form-field controlId="reader-note" label="読書メモ">
              <input uiFieldControl data-note type="text">
            </ui-form-field>
            <nav aria-label="目次">
              <ui-stack direction="horizontal" gap="compact">
                <a uiAction href="#one" data-home emphasis="secondary" tone="normal"
                  [attr.aria-current]="chapter() === 'one' ? 'location' : null"
                  (click)="revisit('one', $event)">第1章　準備</a>
                <a uiAction href="#two" data-chapter emphasis="secondary" tone="normal"
                  [attr.aria-current]="chapter() === 'two' ? 'location' : null"
                  (click)="revisit('two', $event)">第2章　提出</a>
              </ui-stack>
            </nav>
            <p role="status" aria-atomic="true">
              現在の章　<strong data-state lang="en">{{ chapter() }}</strong>
              図の表示　<strong data-mode lang="en">{{ mode() }}</strong>
            </p>
            <label>
              <input #fixed type="checkbox" data-static class="ui-field-control"
                [checked]="staticReading()" (change)="staticReading.set(fixed.checked)">
              図を常に静止表示にする
            </label>
            @if (player.reduced()) { <p>端末の設定に従い、図を固定しています。</p> }
          </header>
          <div #spread>
            <figure>
              <figcaption>本文の位置　<strong data-progress>{{ progress() }}</strong>%</figcaption>
              <svg viewBox="0 0 220 40" role="img" aria-label="第1章の準備から第2章の提出まで">
                <path d="M20 20 H200 M185 10 L200 20 L185 30" />
                <circle cx="20" cy="20" r="6" />
                <circle cx="200" cy="20" r="6" />
                @if (mode() === 'dynamic') {
                  <circle class="marker" [attr.cx]="20 + progress() * 1.8" cy="20" r="12" />
                }
              </svg>
            </figure>
            <article #reader data-scroll tabindex="0" aria-label="申請手順の本文" (scroll)="scrolled()">
              <section #firstChapter aria-labelledby="one">
                <h2 #one id="one" tabindex="-1" uiTypography="section-title">第1章　準備</h2>
                <p>申請する費用の領収書を日付順に並べます。申請書の日付、金額、支払先を一枚ずつ照合してください。</p>
                <p>複数の支払いをまとめる場合は、領収書の合計と申請額が一致することを確認します。</p>
              </section>
              <section #secondChapter aria-labelledby="two">
                <h2 #two id="two" tabindex="-1" uiTypography="section-title">第2章　提出</h2>
                <p>提出前に添付ファイルを開き、金額や日付が読めることを確かめてから申請書を送信します。</p>
                <p>受付番号が表示されたら控えておきましょう。結果が表示されなかった場合は、再送の前に申請一覧で受付状況を確認します。</p>
              </section>
            </article>
          </div>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, h2, figure { margin: 0; }
    h1, figure { margin-block-end: var(--ui-space-field); }
    p { margin-block: var(--ui-space-field) 0; }
    article {
      position: relative;
      box-sizing: border-box;
      block-size: clamp(var(--ui-size-overlay-min), 50dvh, var(--ui-size-media-viewport));
      overflow-y: auto;
      border: var(--ui-border-control) solid var(--ui-color-border);
      border-radius: var(--ui-radius-surface);
    }
    section { min-block-size: 100%; box-sizing: border-box; padding: var(--ui-space-control-gap); }
    h2 { scroll-margin-block: var(--ui-space-control-gap); }
    h2:focus, article:focus-visible {
      outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset);
    }
    a[aria-current] { text-decoration: underline; }
    label { display: flex; align-items: center; min-block-size: var(--ui-size-control); }
    input[type=checkbox] { flex: none; }
    svg { display: block; inline-size: 100%; max-inline-size: var(--ui-size-grid-item); }
    path, .marker { fill: none; stroke: var(--ui-color-text); stroke-width: var(--ui-border-focus); }
    circle { fill: var(--ui-color-text); }
    .marker { stroke: var(--ui-color-action); }
  `,
})
export class AppComponent {
  readonly chapter = signal<Chapter>('one');
  readonly staticReading = signal(false);
  readonly player = new PlaybackController({ version: 1, scenes: [{
    id: 'guide', name: '準備から提出まで', durationMs: 1000, tracks: [{
      id: 'position', name: '本文の位置', target: 'marker', property: 'progress', kind: 'number',
      keys: [{ timeMs: 0, value: 0 }, { timeMs: 1000, value: 100 }],
    }],
  }] });
  readonly mode = computed(() => this.staticReading() || this.player.reduced() ? 'static' : 'dynamic');
  readonly progress = computed(() => Math.round(Number(this.player.frame().samples[0].value)));

  private readonly intro = viewChild.required<ElementRef<HTMLElement>>('intro');
  private readonly spread = viewChild.required<ElementRef<HTMLElement>>('spread');
  private readonly reader = viewChild.required<ElementRef<HTMLElement>>('reader');
  private readonly firstChapter = viewChild.required<ElementRef<HTMLElement>>('firstChapter');
  private readonly secondChapter = viewChild.required<ElementRef<HTMLElement>>('secondChapter');
  private readonly one = viewChild.required<ElementRef<HTMLHeadingElement>>('one');
  private readonly two = viewChild.required<ElementRef<HTMLHeadingElement>>('two');
  private target: { heading: HTMLHeadingElement; offset: number; extent: number } | null = null;

  constructor() {
    const destroy = inject(DestroyRef);
    destroy.onDestroy(() => this.player.destroy());
    afterNextRender(() => {
      if (location.hash) this.followFragment();
      const observer = new ResizeObserver(() => this.reflow());
      for (const area of [this.intro(), this.spread(), this.reader(), this.firstChapter(),
                           this.secondChapter(), this.one(), this.two()]) {
        observer.observe(area.nativeElement);
      }
      destroy.onDestroy(() => {
        observer.disconnect();
        this.release();
      });
    });
  }

  // Repeating the current link does not fire hashchange.
  revisit(id: Chapter, event: MouseEvent) {
    if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (location.hash === '#' + id) {
      event.preventDefault();
      this.followFragment();
    }
  }

  followFragment() {
    this.release();
    if (location.hash && location.hash !== '#one' && location.hash !== '#two') return;
    const chapter = location.hash === '#two' ? 'two' : 'one';
    this.chapter.set(chapter);
    const heading = (chapter === 'one' ? this.one() : this.two()).nativeElement;
    heading.focus({ preventScroll: true });
    this.align(heading);
    this.syncProgress();
  }

  private align(heading: HTMLHeadingElement) {
    const pane = this.reader().nativeElement;
    const spread = this.spread().nativeElement;
    // Native fragment navigation usually puts the chapter in place. Back can restore a different offset.
    const top = heading.parentElement!.offsetTop;
    if (pane.scrollTop !== top) pane.scrollTo({ top, behavior: 'instant' });
    const visible = spread.offsetHeight <= document.documentElement.clientHeight ? spread : heading;
    visible.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    this.remember(heading);
  }

  private remember(heading: HTMLHeadingElement) {
    const pane = this.reader().nativeElement;
    this.target = { heading, offset: pane.scrollTop, extent: pane.scrollHeight - pane.clientHeight };
  }

  reflow() {
    const pane = this.reader().nativeElement;
    const heading = this.target?.heading;
    if (heading && document.activeElement === heading) {
      const bounds = heading.getBoundingClientRect();
      const top = pane.getBoundingClientRect().top + pane.clientTop;
      const bottom = Math.min(document.documentElement.clientHeight, top + pane.clientHeight);
      if (bounds.top < Math.max(0, top) || bounds.bottom > bottom) this.align(heading);
      else this.remember(heading);
    } else this.release();
    this.syncProgress();
  }

  scrolled() {
    const pane = this.reader().nativeElement;
    if (this.target && pane.scrollHeight - pane.clientHeight === this.target.extent &&
        pane.scrollTop !== this.target.offset) this.release();
    this.syncProgress();
  }

  private syncProgress() {
    const pane = this.reader().nativeElement;
    const extent = pane.scrollHeight - pane.clientHeight;
    const fraction = extent > 0 ? Math.min(1, Math.max(0, pane.scrollTop / extent)) : 0;
    const position = this.player.duration() * fraction;
    if (position !== this.player.state().timeMs) this.player.seek(position);
  }

  onWheel(event: WheelEvent) {
    if (!event.ctrlKey) this.release();
  }

  onKey(event: KeyboardEvent) {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Tab'].includes(event.key)) this.release();
  }

  release() {
    this.target = null;
  }
}
