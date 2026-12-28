import { afterNextRender, ChangeDetectionStrategy, Component, computed, inject, Injector, input, output } from '@angular/core';
import { injectUiLocale } from './locale-token';
import { formatPlotTicks, plotGeometry, type ReadingPoint } from './reading-plot-model';
export type { ReadingPoint } from './reading-plot-model';

/**
 * A single, evenly sampled, zero-based series for a reading and its immediate
 * context. Labels, values with units, empty state and selection belong to the app.
 * Use Chart for multiple series, irregular time intervals, or missing samples.
 */
@Component({
  selector: 'ui-reading-plot',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './reading-plot.css',
  template: `
    @if (plot(); as data) {
      <div class="graph" role="group" [attr.aria-label]="label()" dir="ltr"
        [class.curve]="kind() === 'line'" [class.dense]="points().length > 12"
        (focusout)="keepFocus($event)">
        <div class="plot">
          <div class="axes" aria-hidden="true">
            @for (value of major(); track $index) {
              <div class="grid-line wide"><span>{{value}}</span></div>
            }
            @for (value of minor(); track $index) {
              <div class="grid-line narrow"><span>{{value}}</span></div>
            }
          </div>
          @if (kind() === 'line') {
            <svg class="line" aria-hidden="true" [attr.viewBox]="data.viewBox"
                preserveAspectRatio="none" [style.width.%]="data.span">
              <path class="wash" [attr.d]="data.area" fill="currentColor"/>
              <path [attr.d]="data.path" stroke="currentColor" fill="none" vector-effect="non-scaling-stroke"
                stroke-linejoin="round" stroke-linecap="round"/>
            </svg>
          }
          <div class="bars">
            @for (point of points(); track $index; let i = $index) {
              <div class="sample" [class.current]="i === selected()">
                <div class="measure" aria-hidden="true">
                  <span class="mark" [style.height.%]="data.percent[i]"></span>
                </div>
                <span class="tick" aria-hidden="true" [class.secondary]="!labelled(i)"
                  [class.leading]="i * 8 < points().length" [class.trailing]="(points().length - 1 - i) * 8 < points().length">
                  <bdi>{{i === selected() ? point.label : point.tick}}</bdi>
                </span>
                <button type="button" [attr.aria-label]="point.description" [title]="point.description"
                  [attr.aria-pressed]="i === selected()" (click)="choose(i)"></button>
              </div>
            }
          </div>
          <div class="scrub" [style.width.%]="data.span">
            <input #slider type="range" min="0" [max]="points().length - 1" step="1"
              [attr.aria-label]="label()" [attr.aria-valuetext]="points()[selected()].description"
              [value]="selected()" (input)="choose(slider.valueAsNumber, slider)">
          </div>
        </div>
      </div>
    } @else {
      <p role="status">{{unavailableLabel()}}</p>
    }
  `,
})
export class ReadingPlot {
  readonly points = input.required<readonly ReadingPoint[]>();
  readonly label = input.required<string>();
  readonly unavailableLabel = input.required<string>();
  readonly maximum = input.required<number>();
  readonly kind = input<'line' | 'bar'>('bar');
  readonly selected = input.required<number>();
  readonly selectedChange = output<number>();

  private readonly geometry = computed(() => plotGeometry(this.points(), this.maximum()));
  protected readonly plot = computed(() => {
    const index = this.selected();
    const data = this.geometry();
    const name = this.label();
    return data && typeof name === 'string' && name.trim() && Number.isSafeInteger(index) && index >= 0 && index < data.percent.length &&
      (this.kind() === 'bar' || this.kind() === 'line') ? data : null;
  });
  private readonly locale = injectUiLocale();
  protected readonly major = computed(() => formatPlotTicks(this.maximum(), 5, this.locale().locale));
  protected readonly minor = computed(() => formatPlotTicks(this.maximum(), 2, this.locale().locale));

  protected labelled(index: number): boolean {
    const last = this.points().length - 1;
    const step = Math.ceil(last / 4);
    const distance = Math.abs(index - this.selected());
    // An edge-aligned time occupies the whole adjacent slot. Reserve a
    // quarter of the short scale, or a third for the denser slider layout.
    const clearance = Math.ceil(last / (last >= 12 ? 3 : 4));
    return !distance || (distance >= clearance && (index === last ||
      (index % step === 0 && (last - index) >= Math.ceil(last / 6))));
  }

  private readonly injector = inject(Injector);
  private pending: { index: number; slider: HTMLInputElement | undefined } | undefined;

  protected choose(index: number, slider?: HTMLInputElement): void {
    if (!Number.isSafeInteger(index) || index < 0 || index >= this.points().length) return;
    // A second button can reverse a request before selected() reflects it.
    // Only the parent can accept the position. Keep the native range in sync
    // even if the controls switch during a resize or the request is rejected.
    if (!slider && index === (this.pending?.index ?? this.selected())) return;
    if (!this.pending) {
      afterNextRender(() => {
        const range = this.pending?.slider;
        this.pending = undefined;
        if (range?.isConnected && range.valueAsNumber !== this.selected()) range.valueAsNumber = this.selected();
      }, { injector: this.injector });
    }
    this.pending = { index, slider: slider ?? this.pending?.slider };
    this.selectedChange.emit(index);
  }

  protected keepFocus(event: FocusEvent): void {
    const from = event.target;
    // A real Tab or pointer handoff must win. Only transfer from a control
    // hidden by a change in available width, and stay in this plot instance.
    if (event.relatedTarget || !(from instanceof HTMLElement) || !from.isConnected || from.getClientRects().length) return;
    const target = from instanceof HTMLInputElement ? '.current button' : '.scrub input';
    from.closest('.graph')?.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
  }
}
