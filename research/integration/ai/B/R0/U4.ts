import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { animate } from 'animejs';
import Konva from 'konva';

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
      <figure>
        <div #plot role="img" [attr.aria-label]="'Rising readings. Selected point at ' + selected().ms + ' ms'"></div>
        <figcaption>Time increases to the right. The ring marks the selected reading.</figcaption>
      </figure>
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
    [role="img"] { overflow: hidden; }
    [aria-pressed="true"] { font-weight: bold; text-decoration: underline; }
  `,
})
export class AppComponent {
  readonly samples = readings;
  readonly selected = signal<(typeof readings)[number]>(readings[0]);
  private readonly plot = viewChild.required<ElementRef<HTMLDivElement>>('plot');
  private readonly line = new Konva.Line();
  private readonly dots = readings.map(() => new Konva.Circle());
  private readonly ring = new Konva.Circle();
  private stage?: Konva.Stage;
  private observer?: ResizeObserver;
  private pulse?: ReturnType<typeof animate>;

  ngAfterViewInit(): void {
    const container = this.plot().nativeElement;
    this.stage = new Konva.Stage({ container });
    const layer = new Konva.Layer({ listening: false });
    layer.add(this.line, ...this.dots, this.ring);
    this.stage.add(layer);
    this.draw(false);
    this.observer = new ResizeObserver(() => this.draw(false));
    this.observer.observe(container);
  }

  pick(sample: (typeof readings)[number]): void {
    this.selected.set(sample);
    this.draw(true);
  }

  private draw(highlight: boolean): void {
    if (!this.stage) return;
    this.pulse?.cancel();
    const host = this.plot().nativeElement;
    const style = getComputedStyle(host);
    const unit = parseFloat(style.fontSize);
    const width = host.clientWidth;
    const height = Math.max(unit * 5, width / 3);
    this.stage.size({ width, height });
    const inset = unit * 2;
    const end = readings[readings.length - 1]!;
    const points = readings.map(({ ms, value }, index) => {
      const x = inset + (width - 2 * inset) * ms / end.ms;
      const y = height - inset - (height - 2 * inset) * value / end.value;
      this.dots[index]!.setAttrs({ x, y, radius: unit / 4, fill: style.color });
      return [x, y];
    });
    this.line.setAttrs({ points: points.flat(), stroke: style.color });
    const dot = this.dots[readings.indexOf(this.selected())]!;
    const radius = unit / 2;
    this.ring.setAttrs({ ...dot.position(), radius, stroke: style.color });
    this.stage.draw();

    if (highlight && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = { radius: unit };
      this.pulse = animate(frame, {
        radius, ease: 'outCubic',
        onUpdate: () => { this.ring.radius(frame.radius); },
      });
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.pulse?.cancel();
    this.stage?.destroy();
  }
}
