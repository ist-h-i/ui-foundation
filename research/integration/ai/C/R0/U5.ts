import { Component, signal } from '@angular/core';
import { ActionLink, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Stack } from '../../.ui/generated/angular/layout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionLink, FieldControl, FormField, Typography, Stack],
  host: { '(window:hashchange)': 'syncChapter()' },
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
        <ui-form-field label="確認したいこと" controlId="chapter-note">
          <input id="chapter-note" data-note uiFieldControl type="text">
        </ui-form-field>
        <section aria-labelledby="one">
          <h2 #first id="one" tabindex="-1" uiTypography="section-title">第1章　記録の準備</h2>
          <p>訪問先ごとに日付、移動の目的、乗車駅と降車駅を控えます。往路と復路で経路が違う日は別々に記録します。</p>
          <p>利用履歴と領収書を日付順に並べ、各区間の運賃を記録に書き添えます。</p>
        </section>
        <section aria-labelledby="two">
          <h2 #second id="two" tabindex="-1" uiTypography="section-title">第2章　提出前の確認</h2>
          <p>区間ごとに利用日と運賃を照合し、往復の重複や入力漏れがないかを確認します。最後に明細の合計と申請額を比べます。</p>
          <p>金額が一致しないときは、差額のある区間と日付をメモし、利用履歴を確認してから申請額を修正します。</p>
        </section>
      </ui-stack>
    </main>
  `,
})
export class AppComponent {
  readonly chapter = signal<'one' | 'two'>('one');

  constructor() {
    if (typeof window === 'undefined') return;
    if (!window.location.hash) {
      const target = new URL(window.location.href);
      target.hash = 'one';
      window.history.replaceState(window.history.state, '', target);
    }
    this.syncChapter();
  }

  syncChapter() {
    this.chapter.set(window.location.hash === '#two' ? 'two' : 'one');
  }

  jump(event: MouseEvent, target: HTMLElement) {
    if (event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    window.location.hash = target.id;
    this.syncChapter();
    target.focus();
  }
}
