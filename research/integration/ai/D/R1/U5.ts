import { Component, ElementRef, afterNextRender, afterRenderEffect, computed, signal, viewChild, viewChildren } from '@angular/core';
import { ActionLink } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';

import { PlaybackController } from '../../.ui/generated/angular/playback';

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
  host: { '(window:hashchange)': 'readLocation()', '(window:popstate)': 'readLocation()' },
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
      <figure>
        <figcaption>経路の整理から書類の照合まで　読了位置 <strong data-progress>{{ progress() }}</strong>%</figcaption>
        <svg aria-hidden="true" viewBox="-10 -10 120 20">
          <line x1="0" x2="100" y1="0" y2="0" />
          <line class="travelled" x1="0" [attr.x2]="progress()" y1="0" y2="0" />
          <circle cx="0" cy="0" r="4" />
          <circle cx="100" cy="0" r="4" />
          <circle class="cursor" [attr.cx]="progress()" cy="0" r="7" />
        </svg>
      </figure>
      <div #viewport data-scroll class="reading" role="region" aria-label="申請の手引き本文" tabindex="0"
        (scroll)="measure(viewport)">
        @for (chapter of chapters; track chapter.id) {
          <section #chapterPanel [attr.aria-labelledby]="chapter.id">
            <h2 uiTypography="section-title" [id]="chapter.id" tabindex="-1">
              {{ chapter.title }}
              <span #rule aria-hidden="true" [class.current]="active() === chapter.id"></span>
            </h2>
            <p>{{ chapter.body }}</p>
            <h3 uiTypography="subheading">確認例</h3>
            <p>{{ chapter.example }}</p>
          </section>
        }
      </div>
      <ui-form-field controlId="note" label="申請前のメモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
    </main>
  `,
  styles: `
    main { display: grid; gap: var(--ui-space-section); padding: var(--ui-space-page);
      max-inline-size: var(--ui-size-content); margin-inline: auto; }
    nav { display: flex; flex-wrap: wrap; gap: var(--ui-space-field); }
    h1, h2, p, figure { margin: 0; }
    figure svg { display: block; inline-size: min(100%, var(--ui-size-grid-item)); }
    line { stroke: var(--ui-color-border); stroke-width: var(--ui-border-control); }
    .travelled { stroke: var(--ui-color-focus); stroke-width: var(--ui-border-focus); }
    circle { fill: var(--ui-color-surface); stroke: var(--ui-color-text); }
    .cursor { fill: var(--ui-color-focus); stroke: var(--ui-color-surface); }
    .reading { position: relative; overflow: auto; block-size: var(--ui-size-collection-viewport, 50vh);
      overscroll-behavior: contain; border: var(--ui-border-control) solid var(--ui-color-border); }
    section { box-sizing: border-box; min-block-size: 100%; padding: var(--ui-space-field); }
    h3 { margin-block: var(--ui-space-field) var(--ui-space-control-gap); }
    h2 { scroll-margin-block-start: var(--ui-space-page); margin-block-end: var(--ui-space-control-gap); }
    span { display: block; visibility: hidden; block-size: var(--ui-border-focus); transform-origin: left;
      background: var(--ui-color-link); margin-block-start: var(--ui-space-control-gap); }
    span.current { visibility: visible; }
  `,
})
export class AppComponent {
  readonly chapters = [
    { id: 'one', title: '第1章　経路を整理する',
      body: '乗車日ごとに出発駅、乗換駅、到着駅を書き出します。往路と復路が異なる場合は別々の行に分け、利用した交通機関と運賃を記入します。',
      example: '電車とバスを乗り継いだ場合は、乗り換えた駅を境に運賃を分けておくと、利用履歴を見ながら確認できます。' },
    { id: 'two', title: '第2章　証明書類を照合する',
      body: '領収書や利用履歴の日時を経路ごとに照合します。運賃の合計と申請額が違うときは、重複した区間や入力漏れがないか確認してから提出します。',
      example: '一枚の領収書に往復の金額がまとまっている場合は、往路と復路を合計し、領収書を二重に計上していないか確認します。' },
  ] as const;
  readonly active = signal<Chapter>(typeof window !== 'undefined' && window.location.hash === '#two' ? 'two' : 'one');
  readonly note = signal('');
  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly panels = viewChildren<ElementRef<HTMLElement>>('chapterPanel');
  private readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'guide', name: '手引き', durationMs: 1000,
      tracks: [{
        id: 'read', name: '読了位置', target: 'route', property: 'percent', kind: 'number',
        keys: [{ timeMs: 0, value: 0, curve: 'linear' }, { timeMs: 1000, value: 100 }],
      }],
    }],
  });
  readonly progress = computed(() => Math.round(Number(this.player.frame().samples[0]!.value)));
  private readonly markers = viewChildren<ElementRef<HTMLElement>>('marker');
  private readonly rules = viewChildren<ElementRef<HTMLElement>>('rule');
  private readonly effects = new ChapterMarkers();

  constructor() {
    afterNextRender(() => { this.readLocation(); });
    afterRenderEffect(() => {
      const index = this.active() === 'one' ? 0 : 1;
      void this.effects.render(this.markers()[index]!.nativeElement, this.rules()[index]!.nativeElement);
    });
  }

  readLocation() {
    const chapter = window.location.hash === '#two' ? 'two' : 'one';
    const region = this.viewport().nativeElement;
    this.active.set(chapter);
    region.scrollTop = chapter === 'two' ? this.panels()[1]!.nativeElement.offsetTop : 0;
    this.measure(region);
  }

  measure(region: HTMLElement) {
    const travel = region.scrollHeight - region.clientHeight;
    const fraction = travel > 0 ? Math.min(1, Math.max(0, region.scrollTop / travel)) : 0;
    this.player.seek(this.player.duration() * fraction);
    const boundary = this.panels()[1]!.nativeElement.offsetTop;
    const chapter = region.scrollTop + region.clientHeight / 2 >= boundary ? 'two' : 'one';
    if (this.active() !== chapter) {
      this.active.set(chapter);
      window.history.replaceState(window.history.state, '', '#' + chapter);
    }
  }

  go(event: MouseEvent, chapter: Chapter) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (window.location.hash !== '#' + chapter) {
      window.history.pushState(window.history.state, '', '#' + chapter);
    }
    this.readLocation();
    document.getElementById(chapter)?.focus({ preventScroll: true });
  }

  ngOnDestroy() { this.effects.destroy(); this.player.destroy(); }
}
