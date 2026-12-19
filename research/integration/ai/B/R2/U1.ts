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
      <p>Saved detail width <output data-saved>{{ saved() }}</output>%</p>
      <section [hidden]="editing()" aria-label="Reviews">
        <button data-move type="button" (click)="move()">Move first review to the end</button>
        <button #open data-detail type="button" (click)="showPanel(true, title)">{{ canEdit() ? 'Edit detail width' : 'View detail width' }}</button>
        <ol>
          @for (review of reviews(); track review.id) {
            <li #row>
              <details open>
                <summary>{{ review.id }} · {{ review.title }}</summary>
                <p [style.width.%]="saved()">{{ review.detail }}</p>
              </details>
            </li>
          }
        </ol>
      </section>
      <section [hidden]="!editing()" aria-labelledby="panel-title">
        <h2 #title id="panel-title" tabindex="-1">Detail width</h2>
        <p id="access" role="status">{{ canEdit()
          ? 'Editing is enabled.'
          : 'Editing was revoked. Your preview is preserved. Restore access to change or save it.' }}</p>
        <label>Width in percent
          <input #slider data-width type="range" min="20" max="80" [value]="draft()"
                 aria-describedby="access" [disabled]="!canEdit()" (input)="preview(slider)">
        </label>
        <p>Preview <output>{{ draft() }}</output>%</p>
        <div class="preview" [style.width.%]="draft()">{{ reviews()[0]!.detail }}</div>
        <p>{{ draft() === saved() ? 'The preview matches the list.' : 'The list still uses the saved width.' }}</p>
        <button data-save type="button" [disabled]="!canEdit()" (click)="save()">Save width</button>
        <button data-revoke type="button" [disabled]="!canEdit()" (click)="canEdit.set(false)">Revoke edit access</button>
        <button data-restore type="button" [disabled]="canEdit()" (click)="canEdit.set(true)">Restore edit access</button>
        <button data-back type="button" (click)="showPanel(false, open)">Back to reviews</button>
      </section>
    </main>
  `,
  styles: `
    input, button { font: inherit; box-sizing: border-box; max-inline-size: 100%; }
    summary { cursor: pointer; }
    details p, .preview { overflow-wrap: anywhere; }
    .preview { box-sizing: border-box; border: thin solid currentColor; }
  `,
})
export class AppComponent {
  readonly saved = signal(40);
  readonly draft = signal(this.saved());
  readonly editing = signal(false);
  readonly canEdit = signal(true);
  readonly reviews = signal([
    { id: 'A', title: 'Sign-up form', detail: 'Check that each field has a visible label.' },
    { id: 'B', title: 'Account menu', detail: 'Open the menu and return focus with Escape.' },
    { id: 'C', title: 'Search results', detail: 'Read the empty state and check the next action.' },
  ]);
  readonly order = computed(() => this.reviews().map(review => review.id).join(''));
  private readonly rows = viewChildren<ElementRef<HTMLLIElement>>('row');
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly moves: AnimationPlaybackControls[] = [];

  preview(slider: HTMLInputElement): void {
    if (this.editing() && this.canEdit() && slider.validity.valid) {
      this.draft.set(slider.valueAsNumber);
    }
  }

  save(): void {
    if (this.editing() && this.canEdit()) this.saved.set(this.draft());
  }

  showPanel(editing: boolean, focusTarget: HTMLElement): void {
    this.editing.set(editing);
    this.changeDetector.detectChanges();
    focusTarget.focus();
  }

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
