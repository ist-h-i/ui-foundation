import { Component, ElementRef, signal, viewChild } from '@angular/core';
import type { ECharts } from 'echarts';

const readings = [
  { ms: 0, value: 10 },
  { ms: 1000, value: 20 },
  { ms: 2000, value: 30 },
] as const;

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main>
      <h1>Sensor readings</h1>
      <label>Observation note <input data-note type="text"></label>
      <button type="button" aria-controls="trend" [attr.aria-expanded]="visible()" (click)="toggleChart()">
        {{ visible() ? 'Hide chart' : 'Show chart' }}
      </button>
      <figure id="trend" [hidden]="!visible()">
        <div data-chart #plot role="img"
             [attr.aria-label]="'Rising readings. Selected point at ' + selected().ms + ' ms'"></div>
        <figcaption>Time increases to the right. The diamond marks the selected reading.</figcaption>
      </figure>
      <p role="status">{{ notice() }}</p>
      <p>Value at {{ selected().ms }} ms <output data-state>{{ selected().value }}</output></p>
      <table>
        <caption>Choose a sample to inspect</caption>
        <thead><tr><th scope="col">Time</th><th scope="col">Value</th><th scope="col">Selection</th></tr></thead>
        <tbody>
          @for (sample of samples; track sample.ms) {
            <tr>
              <th scope="row">{{ sample.ms }} ms</th>
              <td>{{ sample.value }}</td>
              <td>
                <button type="button" [attr.data-pick]="sample.ms === 1000 ? '' : null"
                        [attr.aria-pressed]="selected() === sample"
                        (click)="pick(sample)">Select {{ sample.ms }} ms</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </main>
  `,
  styles: `
    input, button { box-sizing: border-box; max-inline-size: 100%; font: inherit; }
    [data-chart] { block-size: 14lh; overflow: hidden; }
    [aria-pressed="true"] { font-weight: bold; text-decoration: underline; }
  `,
})
export class AppComponent {
  readonly samples = readings;
  readonly selected = signal<(typeof readings)[number]>(readings[0]);
  readonly visible = signal(true);
  readonly notice = signal('');
  private readonly plot = viewChild.required<ElementRef<HTMLDivElement>>('plot');
  private chart: ECharts | undefined;
  private observer: ResizeObserver | undefined;
  private generation = 0;

  ngAfterViewInit(): void {
    void this.loadChart();
  }

  toggleChart(): void {
    this.visible.update(show => !show);
    this.notice.set('');
    if (this.visible()) void this.loadChart();
    else this.releaseChart();
  }

  pick(sample: (typeof readings)[number]): void {
    this.selected.set(sample);
    this.draw();
  }

  private async loadChart(): Promise<void> {
    const generation = ++this.generation;
    try {
      const { init } = await import('echarts');
      if (generation !== this.generation) return;
      const container = this.plot().nativeElement;
      this.chart = init(container, undefined, { renderer: 'svg' });
      this.observer = new ResizeObserver(() => this.chart?.resize());
      this.observer.observe(container);
      this.draw();
    } catch {
      if (generation !== this.generation) return;
      this.releaseChart();
      this.visible.set(false);
      this.notice.set('Chart unavailable. Use the table or select Show chart to try again.');
    }
  }

  private draw(): void {
    this.chart?.setOption({
      animation: false,
      xAxis: { type: 'category', data: this.samples.map(sample => sample.ms + ' ms') },
      yAxis: { type: 'value' },
      series: [{
        type: 'line',
        name: 'Sensor reading',
        data: this.samples.map(sample => ({
          value: sample.value,
          symbol: sample === this.selected() ? 'diamond' : 'circle',
          label: { show: sample === this.selected() },
        })),
      }],
    });
  }

  private releaseChart(): void {
    ++this.generation;
    this.observer?.disconnect();
    this.observer = undefined;
    this.chart?.dispose();
    this.chart = undefined;
  }

  ngOnDestroy(): void {
    this.releaseChart();
  }
}
