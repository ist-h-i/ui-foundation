import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { ChapterNavigation, Navigation, NavigationItem } from '../../.ui/generated/angular/navigation';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ChapterNavigation, Container, FieldControl, FormField, Navigation, NavigationItem, Stack, Typography],
  template: `
    <main lang="ja">
      <ui-container background="surface" padding="compact">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">旅費申請の確認手順</h1>
          <ui-form-field controlId="reading-note" label="読書メモ">
            <input uiFieldControl type="text" data-note>
          </ui-form-field>
          <nav uiNavigation uiChapterNavigation label="目次"
               [chapterIds]="chapters" [chapterRoot]="reader" (currentChapterChange)="current.set($event)">
            <ul>
              <li><a uiNavigationItem href="#one" data-home [currentLocation]="current() === 'one'">1　明細の照合</a></li>
              <li><a uiNavigationItem href="#two" data-chapter [currentLocation]="current() === 'two'">2　確認の依頼</a></li>
            </ul>
          </nav>
          <p>表示中の章　<span data-state lang="en">{{ current() }}</span></p>
          <article #reader tabindex="0" aria-label="確認手順の本文">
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
    h1, h2, p { margin: 0; }
    input { box-sizing: border-box; max-inline-size: 100%; }
    article {
      min-inline-size: 0; block-size: var(--ui-size-collection-viewport); max-block-size: 100dvh;
      overflow-y: auto; overflow-wrap: anywhere; border-block: var(--ui-border-control) solid var(--ui-color-border);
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
  readonly chapters = ['one', 'two'];
  readonly current = signal(this.chapters[0]);
}
