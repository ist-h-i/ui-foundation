import { Component, ElementRef, viewChild } from '@angular/core';
import Konva from 'konva';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main>
      <h1>Marker position</h1>
      <label>Drawing note <input data-note type="text"></label>
      <figure>
        <div #plot role="img" [attr.aria-label]="'Marker on the horizontal axis at x ' + x"></div>
        <figcaption>
          Axis {{ left }} to {{ right }} · Current x <output data-state>{{ x }}</output>
        </figcaption>
      </figure>
      <p id="hint">Enter a whole number. Press Enter or leave the field to apply it.</p>
      <label>X coordinate
        <input #field type="number" required [value]="x" aria-describedby="hint"
               (change)="edit(field)" (keydown.enter)="edit(field)">
      </label>
      <p role="status">{{ message }}</p>
      <button data-step type="button" (click)="record(x + step)">Add {{ step }}</button>
      <button data-undo type="button" [disabled]="cursor === 0" (click)="restore(cursor - 1)">Undo</button>
      <button data-redo type="button" [disabled]="cursor === history.length - 1"
              (click)="restore(cursor + 1)">Redo</button>
    </main>
  `,
  styles: `
    input, button { font: inherit; box-sizing: border-box; max-inline-size: 100%; }
    [role="img"] { overflow: hidden; }
  `,
})
export class AppComponent {
  readonly step = 10;
  readonly history = [10];
  cursor = 0;
  message = '';
  private readonly plot = viewChild.required<ElementRef<HTMLDivElement>>('plot');
  private readonly axis = new Konva.Line();
  private readonly marker = new Konva.Circle();
  private stage?: Konva.Stage;
  private observer?: ResizeObserver;

  get x(): number { return this.history[this.cursor]!; }
  get left(): number { return Math.min(0, Math.floor(this.x / 100) * 100); }
  get right(): number { return Math.max(100, Math.ceil(this.x / 100) * 100); }

  ngAfterViewInit(): void {
    const container = this.plot().nativeElement;
    this.stage = new Konva.Stage({ container });
    const layer = new Konva.Layer({ listening: false });
    layer.add(this.axis, this.marker);
    this.stage.add(layer);
    this.draw();
    this.observer = new ResizeObserver(() => this.draw());
    this.observer.observe(container);
  }

  edit(field: HTMLInputElement): void {
    this.record(field.valueAsNumber);
    field.value = String(this.x);
  }

  record(value: number): void {
    if (!Number.isSafeInteger(value)) {
      this.message = 'Use a whole number in the safe integer range. The previous position was kept.';
      return;
    }
    this.message = '';
    if (value === this.x) return;
    this.history.splice(this.cursor + 1);
    this.history.push(value);
    this.restore(this.history.length - 1);
  }

  restore(index: number): void {
    if (index < 0 || index >= this.history.length) return;
    this.cursor = index;
    this.message = '';
    this.draw();
  }

  private draw(): void {
    if (!this.stage) return;
    const host = this.plot().nativeElement;
    const style = getComputedStyle(host);
    const unit = parseFloat(style.fontSize);
    const width = host.clientWidth;
    const fraction = (this.x - this.left) / (this.right - this.left);
    this.stage.size({ width, height: unit * 2 });
    this.axis.setAttrs({ points: [unit, unit, width - unit, unit], stroke: style.color });
    this.marker.setAttrs({
      x: unit + fraction * (width - unit * 2), y: unit, radius: unit / 2, fill: style.color,
    });
    this.stage.draw();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.stage?.destroy();
  }
}
