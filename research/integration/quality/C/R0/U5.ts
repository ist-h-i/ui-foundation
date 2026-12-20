import { afterNextRender, Component, ElementRef, signal, viewChild } from '@angular/core';
import { FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container } from '../../.ui/generated/angular/layout';
import { Navigation, NavigationItem } from '../../.ui/generated/angular/navigation';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FieldControl, FormField, Typography, Container, Navigation, NavigationItem],
  host: { '(window:hashchange)': 'readChapter()' },
  styles: `
    a[aria-current] { font-weight: var(--ui-weight-heading); background: var(--ui-color-background); }
    h2:focus { outline: var(--ui-border-focus) solid var(--ui-color-focus); outline-offset: var(--ui-border-focus-offset); }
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
              [attr.aria-current]="chapter() === 'one' ? 'location' : null">第1章　明細の記入</a></li>
            <li><a uiNavigationItem data-chapter href="#two"
              [attr.aria-current]="chapter() === 'two' ? 'location' : null">第2章　提出前の確認</a></li>
          </ul>
        </nav>
        <p>現在の章　#<output data-state>{{ chapter() }}</output></p>
        <article>
          <h2 #one id="one" tabindex="-1" uiTypography="section-title">第1章　明細の記入</h2>
          <p>移動した日ごとに、出発地と到着地を記入します。途中で交通手段を変えた場合は、区間を分けて運賃を入力します。</p>
          <h2 #two id="two" tabindex="-1" uiTypography="section-title">第2章　提出前の確認</h2>
          <p>領収書の日付と金額を明細に照らして確認します。往復分をまとめて購入した場合は、帰りの運賃を二重に計上していないか確認します。</p>
        </article>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly chapter = signal<'one' | 'two'>('one');
  private readonly one = viewChild.required<ElementRef<HTMLHeadingElement>>('one');
  private readonly two = viewChild.required<ElementRef<HTMLHeadingElement>>('two');

  constructor() {
    afterNextRender(() => {
      if (!location.hash) history.replaceState(history.state, '', '#one');
      this.readChapter();
    });
  }

  readChapter() {
    const current = location.hash === '#two' ? 'two' : 'one';
    this.chapter.set(current);
    const heading = this[current]().nativeElement;
    heading.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    heading.focus({ preventScroll: true });
  }
}
