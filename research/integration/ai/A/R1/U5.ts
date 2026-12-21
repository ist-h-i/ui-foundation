import { Component, type ElementRef, afterNextRender, signal, viewChild } from '@angular/core';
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
  host: { '(window:hashchange)': 'syncChapter()', '(window:resize)': 'measure()' },
  styles: [`
    .reading { position: relative; overflow: auto; block-size: var(--ui-size-collection-viewport, 50dvh); }
    .reading section { min-block-size: 100%; display: flow-root; }
    h2 { margin-block-start: 0; }
    svg { display: block; inline-size: 100%; max-inline-size: var(--ui-size-dialog); }
    line, rect { stroke: var(--ui-color-border, currentColor); }
    rect { fill: var(--ui-color-surface, none); }
    text { fill: var(--ui-color-text); text-anchor: middle; dominant-baseline: middle; }
    circle { fill: var(--ui-color-action); }
  `],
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
          <div>
            <p>読み進めた割合　<span data-progress>{{ progress() }}</span> %</p>
            <svg role="img" viewBox="0 0 320 64"
              [attr.aria-label]="'経路の記録から照合までの進み具合 ' + progress() + ' %'">
              <rect x="1" y="12" width="90" height="40" />
              <text x="46" y="32">経路の記録</text>
              <line x1="91" y1="32" x2="229" y2="32" />
              <circle [attr.cx]="91 + 138 * progress() / 100" cy="32" r="6" />
              <rect x="229" y="12" width="90" height="40" />
              <text x="274" y="32">照合</text>
            </svg>
          </div>
          <div class="reading" role="region" aria-label="手引きの本文" tabindex="0"
            data-scroll #reading (scroll)="measure()">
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
          </div>
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly chapter = signal(currentChapter());

  readonly progress = signal(0);
  private readonly region = viewChild.required<ElementRef<HTMLElement>>('reading');
  private readonly second = viewChild.required<ElementRef<HTMLElement>>('two');

  constructor() {
    afterNextRender(() => this.syncChapter());
  }

  measure(): void {
    const box = this.region().nativeElement;
    const end = box.scrollHeight - box.clientHeight;
    const fraction = end <= 0 ? 0 : Math.max(0, Math.min(1, box.scrollTop / end));
    this.progress.set(Math.round(fraction * 100));
    this.chapter.set(box.scrollTop >= this.second().nativeElement.offsetTop - 1 ? 'two' : 'one');
  }

  syncChapter(): void {
    const box = this.region().nativeElement;
    box.scrollTop = currentChapter() === 'two' ? this.second().nativeElement.offsetTop : 0;
    this.measure();
  }

  navigate(event: MouseEvent, heading: HTMLElement): void {
    if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    location.hash = heading.id;
    this.syncChapter();
    heading.focus({ preventScroll: true });
  }
}
