import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { animate } from 'animejs';
import Konva from 'konva';

interface Reading {
  ms: number;
  value: number;
}

const readings: readonly Reading[] = [
  { ms: 0, value: 10 },
  { ms: 1000, value: 20 },
  { ms: 2000, value: 30 },
];

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main>
      <h1>Sensor readings</h1>
      <label>Observation note <input data-note type="text"></label>
      <figure>
        <div #plot role="img" [attr.aria-label]="'Readings over time. Selected ' + selected().ms + ' ms at ' + selected().value"></div>
        <figcaption>Time increases to the right. The ring marks your selection.</figcaption>
      </figure>
      <button data-correct type="button" (click)="correct()">Correct and select the 1000 ms reading</button>
      <button data-stale type="button" [disabled]="!revised()" (click)="stale()">Replay an earlier response</button>
      <p role="status">{{ notice() }}</p>
      <p>Value at {{ selected().ms }} ms <output data-state>{{ selected().value }}</output></p>
      <table>
        <caption>Choose a sample to inspect</caption>
        <thead><tr><th scope="col">Time</th><th scope="col">Value</th><th scope="col">Selection</th></tr></thead>
        <tbody>
          @for (sample of samples(); track sample.ms) {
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
  readonly samples = signal(readings);
  private readonly time = signal(0);
  readonly selected = computed(() => this.samples().find(item => item.ms === this.time())!);
  readonly notice = signal('');
  readonly revised = signal(false);
  private readonly plot = viewChild.required<ElementRef<HTMLDivElement>>('plot');
  private stage?: Konva.Stage;
  private observer?: ResizeObserver;
  private pulse?: ReturnType<typeof animate>;
  private subscription = 0;
  private readonly firstSubscription = this.subscribe();

  ngAfterViewInit(): void {
    const container = this.plot().nativeElement;
    this.stage = new Konva.Stage({ container });
    this.stage.add(new Konva.Layer({ listening: false }));
    this.draw();
    this.observer = new ResizeObserver(() => this.draw());
    this.observer.observe(container);
  }

  pick(sample: Reading): void {
    this.time.set(sample.ms);
    this.draw(true);
  }

  correct(): void {
    this.time.set(1000);
    const current = this.subscribe();
    current({ ms: 1000, value: 27 });
    this.revised.set(true);
  }

  stale(): void {
    this.firstSubscription(readings[1]!);
  }

  private subscribe(): (reading: Reading) => void {
    const version = ++this.subscription;
    return reading => {
      if (version !== this.subscription) {
        this.notice.set('Ignored a response from an earlier subscription. The current readings are unchanged.');
        return;
      }
      this.samples.update(items => items.map(item => item.ms === reading.ms ? reading : item));
      this.notice.set('Updated the reading at ' + reading.ms + ' ms to ' + reading.value + '.');
      this.draw(true);
    };
  }

  private draw(highlight = false): void {
    if (!this.stage) return;
    this.pulse?.cancel();
    const host = this.plot().nativeElement;
    const style = getComputedStyle(host);
    const unit = parseFloat(style.fontSize);
    const width = host.clientWidth;
    const height = unit * 9;
    const pad = unit * 2;
    const points = this.samples();
    const end = Math.max(...points.map(sample => sample.ms));
    const peak = Math.max(...points.map(sample => sample.value));
    const position = (sample: Reading) => ({
      x: pad + sample.ms / end * Math.max(0, width - pad * 2),
      y: height - pad - sample.value / peak * (height - pad * 2),
    });
    const layer = this.stage.getLayers()[0]!;
    layer.destroyChildren();
    this.stage.size({ width, height });
    layer.add(new Konva.Line({
      points: points.flatMap(sample => {
        const { x, y } = position(sample);
        return [x, y];
      }),
      stroke: style.color,
    }));
    for (const sample of points) {
      const { x, y } = position(sample);
      layer.add(new Konva.Circle({ x, y, radius: unit / 4, fill: style.color }));
      layer.add(new Konva.Text({
        text: String(sample.value), fontSize: unit, fontFamily: style.fontFamily, fill: style.color,
        x: x - pad, y: y - pad, width: pad * 2, align: 'center',
      }));
    }
    const ring = new Konva.Circle({ ...position(this.selected()), radius: unit / 2, stroke: style.color });
    layer.add(ring);
    this.stage.draw();
    if (highlight && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const size = { radius: unit };
      this.pulse = animate(size, {
        radius: unit / 2, ease: 'outCubic',
        onUpdate: () => {
          ring.radius(size.radius);
          layer.batchDraw();
        },
      });
    }
  }

  ngOnDestroy(): void {
    ++this.subscription;
    this.observer?.disconnect();
    this.pulse?.cancel();
    this.stage?.destroy();
  }
}
