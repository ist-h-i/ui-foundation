import { Component, ElementRef, afterRenderEffect, signal, viewChildren } from '@angular/core';
import { ActionLink } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';

type Chapter = 'one' | 'two';

class ChapterMarkers {
  private generation = 0;
  private previous: HTMLElement | null = null;
  private readonly stops: Array<() => void> = [];

  private readonly stop = () => {
    this.generation++;
    for (const stop of this.stops.splice(0)) stop();
  };

  async render(marker: HTMLElement, rule: HTMLElement) {
    this.stop();
    const previous = this.previous;
    this.previous = marker;
    if (!previous || previous === marker || document.hidden) return;
    const generation = this.generation;
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
      const token = getComputedStyle(marker).getPropertyValue('--ui-motion-duration').trim();
      const ms = parseFloat(token) * (token.endsWith('ms') ? 1 : 1000);
      if (reduced.matches || !(ms > 0)) return;
      const [motion, anime] = await Promise.all([import('motion'), import('animejs')]);
      if (generation !== this.generation || document.hidden || reduced.matches ||
          !previous.isConnected || !marker.isConnected || !rule.isConnected) return;
      const from = previous.getBoundingClientRect();
      const to = marker.getBoundingClientRect();
      const move = motion.animate(marker, {
        x: [from.left - to.left, 0], y: [from.top - to.top, 0],
      }, { duration: ms / 1000, ease: 'easeOut' });
      this.stops.push(() => { move.stop(); marker.style.removeProperty('transform'); });
      const reveal = anime.animate(rule, { scaleX: [0, 1], duration: ms });
      this.stops.push(() => { reveal.revert(); });
      reduced.addEventListener('change', this.stop);
      document.addEventListener('visibilitychange', this.stop);
      this.stops.push(() => {
        reduced.removeEventListener('change', this.stop);
        document.removeEventListener('visibilitychange', this.stop);
      });
    } catch {
      if (generation === this.generation) this.stop();
    }
  }

  destroy() {
    this.stop();
    this.previous = null;
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionLink, Typography, FieldControl, FormField],
  host: { '(window:hashchange)': 'readLocation()' },
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">交通費申請の手引き</h1>
      <nav aria-label="目次">
        @for (chapter of chapters; track chapter.id) {
          <div>
            <a uiAction [href]="'#' + chapter.id" (click)="go($event, chapter.id)"
               [attr.data-home]="chapter.id === 'one' ? '' : null"
               [attr.data-chapter]="chapter.id === 'two' ? '' : null"
               [attr.aria-current]="active() === chapter.id ? 'location' : null">{{ chapter.title }}</a>
            <span #marker aria-hidden="true" [class.current]="active() === chapter.id"></span>
          </div>
        }
      </nav>
      <p role="status">現在の章 <strong data-state>{{ active() }}</strong></p>
      @for (chapter of chapters; track chapter.id) {
        <section [attr.aria-labelledby]="chapter.id">
          <h2 uiTypography="section-title" [id]="chapter.id" tabindex="-1">
            {{ chapter.title }}
            <span #rule aria-hidden="true" [class.current]="active() === chapter.id"></span>
          </h2>
          <p>{{ chapter.body }}</p>
        </section>
      }
      <ui-form-field controlId="note" label="申請前のメモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
    </main>
  `,
  styles: `
    main { display: grid; gap: var(--ui-space-section); padding: var(--ui-space-page);
      max-inline-size: var(--ui-size-content); margin-inline: auto; }
    nav { display: flex; flex-wrap: wrap; gap: var(--ui-space-field); }
    h1, h2, p { margin: 0; }
    h2 { scroll-margin-block-start: var(--ui-space-page); margin-block-end: var(--ui-space-control-gap); }
    span { display: block; visibility: hidden; block-size: var(--ui-border-focus); transform-origin: left;
      background: var(--ui-color-link); margin-block-start: var(--ui-space-control-gap); }
    span.current { visibility: visible; }
  `,
})
export class AppComponent {
  readonly chapters = [
    { id: 'one', title: '第1章　経路を整理する',
      body: '乗車日ごとに出発駅、乗換駅、到着駅を書き出します。往路と復路が異なる場合は別々の行に分け、利用した交通機関と運賃を記入します。' },
    { id: 'two', title: '第2章　証明書類を照合する',
      body: '領収書や利用履歴の日時を経路ごとに照合します。運賃の合計と申請額が違うときは、重複した区間や入力漏れがないか確認してから提出します。' },
  ] as const;
  readonly active = signal<Chapter>(typeof window !== 'undefined' && window.location.hash === '#two' ? 'two' : 'one');
  readonly note = signal('');
  private readonly markers = viewChildren<ElementRef<HTMLElement>>('marker');
  private readonly rules = viewChildren<ElementRef<HTMLElement>>('rule');
  private readonly effects = new ChapterMarkers();

  constructor() {
    afterRenderEffect(() => {
      const index = this.active() === 'one' ? 0 : 1;
      void this.effects.render(this.markers()[index]!.nativeElement, this.rules()[index]!.nativeElement);
    });
  }

  readLocation() {
    this.active.set(window.location.hash === '#two' ? 'two' : 'one');
  }

  go(event: MouseEvent, chapter: Chapter) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    window.location.hash = chapter;
    this.readLocation();
    document.getElementById(chapter)?.focus();
  }

  ngOnDestroy() { this.effects.destroy(); }
}
