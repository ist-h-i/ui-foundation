import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { Navigation, NavigationItem } from '../../.ui/generated/angular/navigation';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Typography, FormField, FieldControl, ActionControl, Navigation, NavigationItem],
  host: { '(window:hashchange)': 'syncChapter()', '(window:popstate)': 'syncChapter()' },
  styles: `
    [data-scroll] {
      position: relative; block-size: var(--ui-size-collection-viewport); max-block-size: 100dvh;
      overflow-y: auto; scroll-behavior: auto; border: var(--ui-border-control) solid var(--ui-color-border);
      border-radius: var(--ui-radius-surface);
    }
    [data-scroll]:focus-visible, h2:focus-visible {
      outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset);
    }
    section { display: flow-root; min-block-size: 100%; box-sizing: border-box; padding: var(--ui-space-field); }
    h2 { margin-block-start: 0; }
    svg { display: block; inline-size: 100%; max-inline-size: var(--ui-size-dialog); }
    path { fill: none; stroke: var(--ui-color-border); stroke-width: var(--ui-border-control); }
    .traveled { stroke: var(--ui-color-action); }
    circle { fill: var(--ui-color-action); }
  `,
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">経費申請の手引き</h1>
        <ui-form-field controlId="chapter-note" label="確認したいこと">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p role="status">現在の章　<span data-state>{{ chapter() }}</span></p>
        <nav uiNavigation label="目次">
          <ul>
            <li><a uiNavigationItem data-home href="#one" (click)="visit($event, one)"
              [currentPage]="chapter() === 'one'">第1章　証拠書類をそろえる</a></li>
            <li><a uiNavigationItem data-chapter href="#two" (click)="visit($event, two)"
              [currentPage]="chapter() === 'two'">第2章　申請内容を照合する</a></li>
          </ul>
        </nav>
        <button uiAction type="button" data-static emphasis="secondary" tone="normal"
          [attr.aria-pressed]="isStatic()" [disabled]="reduced()" (click)="fixed.set(!fixed())">図を静止表示にする</button>
        <p role="status">図の表示　<span data-mode>{{ isStatic() ? 'static' : 'linked' }}</span>
          {{ reduced() ? '端末の「動きを減らす」設定に合わせています。' :
            isStatic() ? '図を止めています。章のリンクで移動できます。' : '図は本文のスクロール位置と連動します。' }}
        </p>
        <p>本文のスクロール位置　<output data-progress>{{ progress() }}</output>%</p>
        <svg role="img" viewBox="0 0 120 16"
          [attr.aria-label]="isStatic() ? '書類を準備し、申請と照合する手順' : '書類の準備から申請の照合までの読書位置 ' + progress() + '%'">
          <path d="M10 8 H110 M10 3 V13 M60 5 V11 M110 3 V13" />
          @if (!isStatic()) {
            <path class="traveled" [attr.d]="'M10 8 H' + (10 + progress())" />
            <circle [attr.cx]="10 + progress()" cy="8" r="4" />
          }
        </svg>
        <div data-scroll #reader role="region" aria-label="手引きの本文" tabindex="0" (scroll)="measure()">
          <section aria-labelledby="one">
            <h2 uiTypography="section-title" id="one" #one tabindex="-1">第1章　証拠書類をそろえる</h2>
            <p>領収書を利用日順に並べます。各書類で支払先、日付、金額が読めることを確認してください。</p>
            <p>写真を添えるときは、領収書の四隅を画面に収めます。文字がぼやけた箇所は撮り直してください。</p>
          </section>
          <section aria-labelledby="two">
            <h2 uiTypography="section-title" id="two" #two tabindex="-1">第2章　申請内容を照合する</h2>
            <p>申請の明細を一行ずつ領収書と照合します。金額が異なるときは、税額や値引きの記載を確認します。</p>
            <p>最後に明細の合計と申請額を比べます。差額の理由が分からない場合は、該当する日付と支払先をメモに残してください。</p>
          </section>
        </div>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly chapter = signal(location.hash === '#two' ? 'two' : 'one');
  readonly progress = signal(0);
  private readonly preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  readonly reduced = signal(this.preference.matches);
  readonly fixed = signal(false);
  readonly isStatic = computed(() => this.fixed() || this.reduced());
  private readonly reader = viewChild.required<ElementRef<HTMLDivElement>>('reader');
  private readonly second = viewChild.required<ElementRef<HTMLElement>>('two');
  private readonly lifetime = inject(DestroyRef);

  constructor() {
    const updateMotion = () => this.reduced.set(this.preference.matches);
    this.preference.addEventListener('change', updateMotion);
    this.lifetime.onDestroy(() => this.preference.removeEventListener('change', updateMotion));
    afterNextRender(() => {
      const reader = this.reader().nativeElement;
      this.syncChapter();
      const sizing = new ResizeObserver(() => this.measure());
      sizing.observe(reader);
      for (const section of Array.from(reader.children)) sizing.observe(section);
      this.lifetime.onDestroy(() => sizing.disconnect());
    });
  }

  measure(): void {
    const reader = this.reader().nativeElement;
    const extent = reader.scrollHeight - reader.clientHeight;
    const fraction = extent > 0 ? Math.min(1, Math.max(0, reader.scrollTop / extent)) : 0;
    this.progress.set(Math.round(fraction * 100));
    const boundary = this.second().nativeElement.parentElement!.offsetTop;
    this.chapter.set(reader.scrollTop + 1 >= boundary ? 'two' : 'one');
  }

  syncChapter(): void {
    const reader = this.reader().nativeElement;
    reader.scrollTop = location.hash === '#two' ? this.second().nativeElement.parentElement!.offsetTop : 0;
    this.measure();
  }

  visit(event: MouseEvent, heading: HTMLElement): void {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    const hash = '#' + heading.id;
    if (location.hash !== hash) history.pushState(history.state, '', hash);
    this.syncChapter();
    heading.focus({ preventScroll: true });
  }
}
