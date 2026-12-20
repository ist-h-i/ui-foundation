import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ActionLink, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';

type Chapter = 'one' | 'two';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionLink, FieldControl, FormField, Typography, Container, Stack],
  host: {
    '(window:hashchange)': 'followFragment()',
    '(window:resize)': 'keepVisible()',
    '(window:wheel)': 'onWheel($event)',
    '(window:touchstart)': 'release()',
    '(window:pointerdown)': 'release()',
    '(window:keydown)': 'onKey($event)',
  },
  template: `
    <main lang="ja">
      <ui-container background="surface">
        <ui-stack [wrap]="false" gap="wide">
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
            <p role="status" aria-atomic="true">現在の章　<strong data-state lang="en">{{ chapter() }}</strong></p>
          </header>
          <section #firstChapter aria-labelledby="one">
            <h2 #one id="one" tabindex="-1" uiTypography="section-title">第1章　準備</h2>
            <p>申請する費用の領収書を日付順に並べます。申請書の日付、金額、支払先を一枚ずつ照合してください。</p>
            <p>複数の支払いをまとめる場合は、領収書の合計と申請額が一致することを確認します。</p>
          </section>
          <section aria-labelledby="two">
            <h2 #two id="two" tabindex="-1" uiTypography="section-title">第2章　提出</h2>
            <p>提出前に添付ファイルを開き、金額や日付が読めることを確かめてから申請書を送信します。</p>
            <p>受付番号が表示されたら控えておきましょう。結果が表示されなかった場合は、再送の前に申請一覧で受付状況を確認します。</p>
          </section>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, h2 { margin: 0; }
    h1 { margin-block-end: var(--ui-space-field); }
    p { margin-block: var(--ui-space-field) 0; }
    h2 { scroll-margin-block: var(--ui-space-page); }
    h2:focus {
      outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset);
    }
    a[aria-current] { text-decoration: underline; }
  `,
})
export class AppComponent {
  readonly chapter = signal<Chapter>('one');
  private readonly intro = viewChild.required<ElementRef<HTMLElement>>('intro');
  private readonly firstChapter = viewChild.required<ElementRef<HTMLElement>>('firstChapter');
  private readonly one = viewChild.required<ElementRef<HTMLHeadingElement>>('one');
  private readonly two = viewChild.required<ElementRef<HTMLHeadingElement>>('two');
  private target: HTMLHeadingElement | null = null;

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (location.hash) this.followFragment();
      const observer = new ResizeObserver(() => this.keepVisible());
      for (const area of [this.intro(), this.firstChapter(), this.one(), this.two()]) {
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
    if (location.hash === '#' + id) this.followFragment();
  }

  followFragment() {
    this.release();
    if (location.hash && location.hash !== '#one' && location.hash !== '#two') return;
    const chapter = location.hash === '#two' ? 'two' : 'one';
    this.chapter.set(chapter);
    this.target = (chapter === 'one' ? this.one() : this.two()).nativeElement;
    this.target.focus({ preventScroll: true });
    this.target.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  keepVisible() {
    const heading = this.target;
    if (!heading || heading.ownerDocument.activeElement !== heading) return;
    const bounds = heading.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > heading.ownerDocument.documentElement.clientHeight) {
      heading.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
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
