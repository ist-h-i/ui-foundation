import { Component, signal } from '@angular/core';
import { ActionLink, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';

function currentChapter(): 'one' | 'two' {
  return typeof location !== 'undefined' && location.hash === '#two' ? 'two' : 'one';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionLink, FieldControl, FormField, Typography, Container, Stack],
  host: { '(window:hashchange)': 'syncChapter()' },
  template: `
    <main lang="ja">
      <ui-container>
        <ui-stack>
          <h1 uiTypography="page-title">交通費申請の手引き</h1>
          <ui-form-field controlId="note" label="申請前のメモ">
            <input uiFieldControl type="text" id="note" data-note />
          </ui-form-field>
          <nav aria-label="目次">
            <ui-stack direction="horizontal">
              <a uiAction href="#one" data-home [attr.aria-current]="chapter() === 'one' ? 'location' : null"
                (click)="navigate($event, one)">第1章　経路を記録する</a>
              <a uiAction href="#two" data-chapter [attr.aria-current]="chapter() === 'two' ? 'location' : null"
                (click)="navigate($event, two)">第2章　領収書と照合する</a>
            </ui-stack>
          </nav>
          <p role="status">現在の章　{{ chapter() === 'one' ? '第1章' : '第2章' }}
            （リンク先 #<span data-state>{{ chapter() }}</span>）</p>
          <section aria-labelledby="one">
            <h2 id="one" #one tabindex="-1" uiTypography="section-title">第1章　経路を記録する</h2>
            <p>移動した日付と訪問先を記入します。出発駅から到着駅まで、乗り換えた路線を順に書き出しましょう。</p>
            <p>行きと帰りの経路が異なるときは、それぞれの区間と運賃を分けて記録します。</p>
          </section>
          <section aria-labelledby="two">
            <h2 id="two" #two tabindex="-1" uiTypography="section-title">第2章　領収書と照合する</h2>
            <p>利用日と区間を手がかりに、記録した運賃を領収書と一件ずつ照合します。</p>
            <p>合計額が合わないときは、往復の重複や特急料金の記入漏れを確認してから申請します。</p>
          </section>
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly chapter = signal(currentChapter());

  syncChapter(): void {
    this.chapter.set(currentChapter());
  }

  navigate(event: MouseEvent, heading: HTMLElement): void {
    if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    location.hash = heading.id;
    this.syncChapter();
    heading.focus();
    heading.scrollIntoView({ block: 'start' });
  }
}
