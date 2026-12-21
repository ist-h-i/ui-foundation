import { Component, ElementRef, HostListener, signal, viewChild } from '@angular/core';
import { animate as animateMeter } from 'animejs';
import { animate, type AnimationPlaybackControls } from 'motion';

type Chapter = 'one' | 'two';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main>
      <h1>Field guide to observing birds</h1>
      <label>Field note <input data-note type="text"></label>
      <nav aria-label="Chapters">
        <ol>
          <li><a data-home href="#one" [attr.aria-current]="chapter() === 'one' ? 'location' : null"
                 (click)="visit($event, 'one')">Choose a spot</a></li>
          <li><a data-chapter href="#two" [attr.aria-current]="chapter() === 'two' ? 'location' : null"
                 (click)="visit($event, 'two')">Record a sighting</a></li>
        </ol>
      </nav>
      <p>Current chapter <output data-state>{{ chapter() }}</output></p>
      <progress #meter max="2" value="1" aria-hidden="true"></progress>
      <article>
        <h2 #first id="one" tabindex="-1">1. Choose a spot</h2>
        <p>Stand where you can see the edge of a hedge against the sky.
           Stay still and listen before you lift your binoculars.</p>
        <p>Pick a landmark near the bird. If you lose sight of it, start your search at that landmark.</p>
        <h2 #second id="two" tabindex="-1">2. Record a sighting</h2>
        <p>Write down the time and place. Describe the shape of the bill and tail,
           then add a field mark you could recognize again.</p>
        <p>If the bird moves out of view, record what you saw and leave the species open for later review.</p>
      </article>
    </main>
  `,
  styles: `
    input, progress { box-sizing: border-box; max-inline-size: 100%; font: inherit; }
    [aria-current] { font-weight: bold; }
  `,
})
export class AppComponent {
  readonly chapter = signal<Chapter>(location.hash === '#two' ? 'two' : 'one');
  private readonly first = viewChild.required<ElementRef<HTMLElement>>('first');
  private readonly second = viewChild.required<ElementRef<HTMLElement>>('second');
  private readonly meter = viewChild.required<ElementRef<HTMLProgressElement>>('meter');
  private entrance?: AnimationPlaybackControls;
  private progress?: ReturnType<typeof animateMeter>;

  ngAfterViewInit(): void {
    this.meter().nativeElement.value = this.chapter() === 'one' ? 1 : 2;
  }

  visit(event: MouseEvent, chapter: Chapter): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    location.hash = chapter;
    this.syncChapter();
    const heading = this.heading();
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'nearest' });
  }

  @HostListener('window:hashchange')
  syncChapter(): void {
    const next = location.hash === '#two' ? 'two' : 'one';
    if (next === this.chapter()) return;
    this.chapter.set(next);
    this.entrance?.complete();
    this.progress?.cancel();
    const bar = this.meter().nativeElement;
    const position = next === 'one' ? 1 : 2;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bar.value = position;
      return;
    }
    const heading = this.heading();
    const distance = (position - bar.value) * heading.offsetHeight;
    this.entrance = animate(heading, { y: [distance, 0] }, { ease: 'easeOut' });
    const frame = { position: bar.value };
    this.progress = animateMeter(frame, {
      position, ease: 'outCubic',
      onUpdate: () => { bar.value = frame.position; },
    });
  }

  private heading(): HTMLElement {
    return (this.chapter() === 'one' ? this.first() : this.second()).nativeElement;
  }

  ngOnDestroy(): void {
    this.entrance?.stop();
    this.progress?.cancel();
  }
}
