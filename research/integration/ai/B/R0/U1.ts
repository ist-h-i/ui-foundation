import { ChangeDetectorRef, Component, ElementRef, computed, inject, signal, viewChildren } from '@angular/core';
import { animate, type AnimationPlaybackControls } from 'motion';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main>
      <h1>Review queue</h1>
      <label>Review note <input data-note type="text"></label>
      <p>Review order <output data-state>{{ order() }}</output></p>
      <button data-move type="button" (click)="move()">Move first review to the end</button>
      <ol>
        @for (review of reviews(); track review.id) {
          <li #row>
            <details open>
              <summary>{{ review.id }} · {{ review.title }}</summary>
              <p>{{ review.detail }}</p>
            </details>
          </li>
        }
      </ol>
    </main>
  `,
  styles: `
    input, button { font: inherit; box-sizing: border-box; max-inline-size: 100%; }
    summary { cursor: pointer; }
  `,
})
export class AppComponent {
  readonly reviews = signal([
    { id: 'A', title: 'Sign-up form', detail: 'Check that each field has a visible label.' },
    { id: 'B', title: 'Account menu', detail: 'Open the menu and return focus with Escape.' },
    { id: 'C', title: 'Search results', detail: 'Read the empty state and check the next action.' },
  ]);
  readonly order = computed(() => this.reviews().map(review => review.id).join(''));
  private readonly rows = viewChildren<ElementRef<HTMLLIElement>>('row');
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly moves: AnimationPlaybackControls[] = [];

  move(): void {
    for (const move of this.moves.splice(0)) move.complete();
    const positions = this.rows().map(({ nativeElement }) => ({
      row: nativeElement, top: nativeElement.offsetTop,
    }));
    this.reviews.update(items => [...items.slice(1), items[0]!]);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.changeDetector.detectChanges();
    for (const { row, top } of positions) {
      const offset = top - row.offsetTop;
      if (offset) this.moves.push(animate(row, { y: [offset, 0] }, { ease: 'easeOut' }));
    }
  }

  ngOnDestroy(): void {
    for (const move of this.moves) move.stop();
  }
}
