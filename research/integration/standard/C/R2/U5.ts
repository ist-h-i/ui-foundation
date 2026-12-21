import {
  afterRenderEffect, ChangeDetectionStrategy, Component, computed, DestroyRef, DOCUMENT, ElementRef,
  inject, signal, viewChild,
} from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { ChapterNavigation, Navigation, NavigationItem } from '../../.ui/generated/angular/navigation';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, ChapterNavigation, Container, FieldControl, FormField, Navigation,
    NavigationItem, Stack, Typography],
  template: `
    <main lang="ja">
      <ui-container background="surface" padding="compact">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">旅費申請の確認手順</h1>
          <ui-form-field controlId="reading-note" label="読書メモ">
            <input uiFieldControl type="text" data-note>
          </ui-form-field>
          <ui-stack direction="horizontal" align="center">
            <button uiAction type="button" data-static emphasis="secondary" tone="normal"
                [attr.aria-pressed]="manualStatic()" (click)="manualStatic.update(toggle)">図を常に静止表示</button>
            <p role="status" aria-atomic="true">
              表示　<span data-mode lang="en">{{ staticMode() ? 'static' : 'dynamic' }}</span>
              @if (reduced()) { 端末の設定により図の動きを止めています。 }
              @else if (staticMode()) { 図は現在の章だけを示します。 }
              @else { 図の印が読書位置に合わせて動きます。 }
            </p>
          </ui-stack>
          <nav uiNavigation uiChapterNavigation label="目次"
               [chapterIds]="chapters" [chapterRoot]="reader" (currentChapterChange)="current.set($event)">
            <ul>
              <li><a uiNavigationItem href="#one" data-home [currentLocation]="current() === 'one'">1　明細の照合</a></li>
              <li><a uiNavigationItem href="#two" data-chapter [currentLocation]="current() === 'two'">2　確認の依頼</a></li>
            </ul>
          </nav>
          <figure>
            <figcaption>
              <span>章　<span data-state lang="en">{{ current() }}</span></span>
              <span>読了率　<strong data-progress>{{ progress() }}</strong>%</span>
            </figcaption>
            <svg role="img" viewBox="0 0 300 40" [class.static]="staticMode()"
                 [attr.aria-label]="staticMode() ? (current() === 'one' ? '現在は明細の照合' : '現在は確認の依頼')
                   : '明細の照合から確認の依頼までの読書位置 ' + progress() + '%'">
              <path d="M16 20 H284" />
              @if (!staticMode()) { <path class="read" [attr.d]="'M16 20 H' + marker()" /> }
              <circle cx="16" cy="20" r="10" [class.here]="current() === 'one'" />
              <circle cx="284" cy="20" r="10" [class.here]="current() === 'two'" />
              @if (!staticMode()) { <circle class="marker" [attr.cx]="marker()" cy="20" r="6" /> }
            </svg>
          </figure>
          <article #reader data-scroll tabindex="0" aria-label="確認手順の本文" (scroll)="measure(reader)">
            <section>
              <h2 uiTypography="section-title" id="one" tabindex="-1">1　明細の照合</h2>
              <p>旅程を開いて、利用日、出発地、到着地を順番に確認します。同じ日の乗車券が複数あるときは、区間ごとに明細と並べましょう。</p>
              <p>次に、乗車券に記載された金額を合計して申請額と照合します。差額があれば、その金額と該当する区間をメモします。</p>
            </section>
            <section>
              <h2 uiTypography="section-title" id="two" tabindex="-1">2　確認の依頼</h2>
              <p>領収書が見つからないときは、添付の一覧を確認します。見つからなかった書類の利用日と区間を申請者に伝え、該当する書類を依頼します。</p>
              <p>回答を受け取ったら、該当する明細をもう一度照合します。解決した点と確認が残っている点を分けて記録すると、次の担当者にも伝わります。</p>
            </section>
          </article>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    :host { display: block; min-inline-size: 0; }
    h1, h2, p, figure { margin: 0; }
    figure { min-inline-size: 0; max-inline-size: var(--ui-size-dialog); }
    figcaption {
      display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: var(--ui-space-field);
      font-variant-numeric: tabular-nums;
    }
    svg { display: block; inline-size: 100%; block-size: auto; }
    path, circle { stroke: var(--ui-color-border); stroke-width: var(--ui-border-focus); fill: var(--ui-color-surface); }
    .read, .here { stroke: var(--ui-color-action); }
    .marker, .static .here { stroke: var(--ui-color-action); fill: var(--ui-color-action); }
    input, button { box-sizing: border-box; max-inline-size: 100%; }
    article {
      min-inline-size: 0; block-size: var(--ui-size-collection-viewport); max-block-size: 100dvh;
      overflow-y: auto; overflow-wrap: anywhere; scroll-behavior: auto; border-block: var(--ui-border-control) solid var(--ui-color-border);
    }
    section { box-sizing: border-box; min-block-size: 100%; padding: var(--ui-space-field); }
    section p { margin-block-start: var(--ui-space-field); }
    article:focus-visible, h2:focus {
      outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset);
    }
  `,
})
export class AppComponent {
  private readonly media = inject(DOCUMENT).defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');
  readonly reduced = signal(this.media?.matches ?? false);
  readonly manualStatic = signal(false);
  readonly staticMode = computed(() => this.manualStatic() || this.reduced());
  readonly toggle = (current: boolean) => !current;
  readonly chapters = ['one', 'two'];
  readonly current = signal(this.chapters[0]);
  readonly progress = signal(0);
  private readonly reader = viewChild.required<ElementRef<HTMLElement>>('reader');

  constructor() {
    const media = this.media;
    if (media) {
      const syncPreference = () => this.reduced.set(media.matches);
      media.addEventListener('change', syncPreference);
      inject(DestroyRef).onDestroy(() => media.removeEventListener('change', syncPreference));
    }

    // ChapterNavigation owns explicit visits, history and heading focus in both modes.
    afterRenderEffect(onCleanup => {
      const root = this.reader().nativeElement;
      const observer = new ResizeObserver(() => this.measure(root));
      observer.observe(root);
      for (const section of root.children) observer.observe(section);
      this.measure(root);
      onCleanup(() => observer.disconnect());
    });
  }

  measure(root: HTMLElement) {
    const extent = root.scrollHeight - root.clientHeight;
    const fraction = extent > 0 ? Math.min(1, Math.max(0, root.scrollTop / extent)) : 0;
    this.progress.set(Math.round(100 * fraction));
  }

  marker() { return 16 + 268 * this.progress() / 100; }
}
