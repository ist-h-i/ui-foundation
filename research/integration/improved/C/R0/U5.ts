import { Component, signal } from '@angular/core';
import { FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { Navigation, NavigationItem } from '../../.ui/generated/angular/navigation';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Typography, FormField, FieldControl, Navigation, NavigationItem],
  host: { '(window:hashchange)': 'syncChapter()' },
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
              [attr.aria-current]="chapter() === 'one' ? 'location' : null">第1章　証拠書類をそろえる</a></li>
            <li><a uiNavigationItem data-chapter href="#two" (click)="visit($event, two)"
              [attr.aria-current]="chapter() === 'two' ? 'location' : null">第2章　申請内容を照合する</a></li>
          </ul>
        </nav>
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
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly chapter = signal(location.hash === '#two' ? 'two' : 'one');

  syncChapter(): void {
    this.chapter.set(location.hash === '#two' ? 'two' : 'one');
  }

  visit(event: MouseEvent, heading: HTMLElement): void {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    location.hash = heading.id;
    this.syncChapter();
    heading.focus();
    heading.scrollIntoView({ block: 'start' });
  }
}
