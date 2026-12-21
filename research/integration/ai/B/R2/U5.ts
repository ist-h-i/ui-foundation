import { Component, ElementRef, HostListener, computed, signal, viewChild } from '@angular/core';
import { animate } from 'animejs';
import { scrollInfo } from 'motion';

type Chapter = 'one' | 'two';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main>
      <h1>Field guide to observing birds</h1>
      <label>Field note <input data-note type="text"></label>
      <p>Reading mode <output data-mode>{{ staticMode() ? 'static' : 'interactive' }}</output></p>
      <button type="button" data-static (click)="chooseStatic(true)">Use static mode</button>
      <button type="button" [disabled]="reduced()" (click)="chooseStatic(false)">Link chapters to scrolling</button>
      @if (staticMode()) {
        <p>Links mark a chapter without moving the page. Scroll through the guide at your own pace.</p>
        @if (reduced()) { <p>Your system preference for reduced motion is active.</p> }
      }
      <nav aria-label="Chapters">
        <ol>
          <li><a data-home href="#one" [attr.aria-current]="chapter() === 'one' ? 'location' : null"
                 (click)="visit($event, 'one')">Choose a spot</a></li>
          <li><a data-chapter href="#two" [attr.aria-current]="chapter() === 'two' ? 'location' : null"
                 (click)="visit($event, 'two')">Record a sighting</a></li>
        </ol>
      </nav>
      <p>Current chapter <output data-state>{{ chapter() }}</output></p>
      <figure>
        <figcaption>Guide progress <output data-progress aria-live="off">{{ progress() }}</output>%</figcaption>
        <svg viewBox="-5 -5 110 10" aria-hidden="true">
          <path d="M0 0 H100"></path>
          <circle cx="0" cy="0" r="4"></circle>
          <circle cx="100" cy="0" r="4"></circle>
          @if (!staticMode()) {
            <circle class="position" [attr.cx]="progress()" cy="0" r="2"></circle>
          }
        </svg>
        <div class="ends"><span>Observe</span><span>Record</span></div>
      </figure>
      <article #reader data-scroll (scroll)="manualProgress()" tabindex="0" aria-label="Birdwatching guide">
        <section #first id="one" [class.current]="chapter() === 'one'" tabindex="-1" aria-labelledby="observe">
          <h2 id="observe">1. Choose a spot</h2>
          <p>Stand where you can see the edge of a hedge against the sky.
             Stay still and listen before you lift your binoculars.</p>
          <p>Pick a landmark near the bird. If you lose sight of it, start your search at that landmark.</p>
          <p>Trace the outline first. Is the bird upright or leaning forward?
             Compare its size with a familiar bird on the same branch.</p>
        </section>
        <section #second id="two" [class.current]="chapter() === 'two'" tabindex="-1" aria-labelledby="record">
          <h2 id="record">2. Record a sighting</h2>
          <p>Write down the time and place. Describe the shape of the bill and tail,
             then add a field mark you could recognize again.</p>
          <p>If the bird moves out of view, record what you saw and leave the species open for later review.</p>
          <p>Sketch the pattern of the markings. Add a short note on the light and weather
             so you can interpret the colors when you revisit your record.</p>
        </section>
      </article>
    </main>
  `,
  styles: `
    input, button { box-sizing: border-box; max-inline-size: 100%; font: inherit; }
    [aria-current] { font-weight: bold; }
    .current h2 { text-decoration: underline; }
    svg { display: block; inline-size: 100%; fill: none; stroke: currentColor; }
    .position { fill: currentColor; }
    .ends { display: flex; justify-content: space-between; }
    [data-scroll] { position: relative; scroll-behavior: auto; overflow-y: auto; overflow-x: hidden; block-size: min(40dvh, 14lh); }
    section { display: flow-root; min-block-size: 100%; overflow-wrap: anywhere; }
  `,
})
export class AppComponent {
  readonly chapter = signal<Chapter>(location.hash === '#two' ? 'two' : 'one');
  readonly progress = signal(0);
  private readonly reader = viewChild.required<ElementRef<HTMLElement>>('reader');
  private readonly first = viewChild.required<ElementRef<HTMLElement>>('first');
  private readonly second = viewChild.required<ElementRef<HTMLElement>>('second');
  private readonly preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  readonly reduced = signal(this.preference.matches);
  private readonly requestedStatic = signal(false);
  readonly staticMode = computed(() => this.reduced() || this.requestedStatic());
  private readonly restoration = history.scrollRestoration;
  private entrance: ReturnType<typeof animate> | undefined;
  private unlink: VoidFunction | undefined;
  private generation = 0;

  ngAfterViewInit(): void {
    history.scrollRestoration = 'manual';
    if (!location.hash) history.replaceState(history.state, '', '#one');
    this.preference.addEventListener('change', this.preferenceChanged);
    this.connect();
  }

  private readonly preferenceChanged = (): void => {
    this.reduced.set(this.preference.matches);
    this.connect();
  };

  chooseStatic(value: boolean): void {
    this.requestedStatic.set(value);
    this.connect();
  }

  private disconnect(): void {
    ++this.generation;
    this.unlink?.();
    this.unlink = undefined;
    this.entrance?.revert();
    this.entrance = undefined;
  }

  private connect(): void {
    this.disconnect();
    if (this.staticMode()) {
      this.manualProgress();
      return;
    }
    const generation = this.generation;
    const container = this.reader().nativeElement;
    container.scrollTop = this.section().offsetTop;
    this.unlink = scrollInfo(({ y }) => {
      if (generation !== this.generation || y.current !== container.scrollTop) return;
      this.progress.set(Math.round(Math.min(1, Math.max(0, y.progress)) * 100));
      const next = y.current + container.clientHeight / 2 >= this.second().nativeElement.offsetTop ? 'two' : 'one';
      if (next !== this.chapter()) {
        this.chapter.set(next);
        history.replaceState(history.state, '', '#' + next);
      }
    }, { container });
  }

  manualProgress(): void {
    if (!this.staticMode()) return;
    const reader = this.reader().nativeElement;
    const range = reader.scrollHeight - reader.clientHeight;
    const ratio = range > 0 ? reader.scrollTop / range : 0;
    this.progress.set(Math.round(Math.min(1, Math.max(0, ratio)) * 100));
  }

  visit(event: MouseEvent, chapter: Chapter): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const hash = '#' + chapter;
    if (location.hash !== hash) history.pushState(history.state, '', hash);
    this.syncChapter();
    this.section().focus({ preventScroll: true });
  }

  @HostListener('window:popstate')
  traverse(): void {
    this.syncChapter();
  }

  @HostListener('window:hashchange')
  syncChapter(): void {
    const next = location.hash === '#two' ? 'two' : 'one';
    const changed = next !== this.chapter();
    this.chapter.set(next);
    if (this.staticMode()) return;
    const section = this.section();
    this.reader().nativeElement.scrollTop = section.offsetTop;
    if (!changed) return;
    this.entrance?.revert();
    const title = section.querySelector('h2');
    if (title && !this.preference.matches) {
      this.entrance = animate(title, { x: [title.offsetHeight, 0], ease: 'outCubic' });
    }
  }

  private section(): HTMLElement {
    return (this.chapter() === 'one' ? this.first() : this.second()).nativeElement;
  }

  ngOnDestroy(): void {
    this.preference.removeEventListener('change', this.preferenceChanged);
    this.disconnect();
    history.scrollRestoration = this.restoration;
  }
}
