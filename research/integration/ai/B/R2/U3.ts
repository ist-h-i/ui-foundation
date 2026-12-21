import { ChangeDetectorRef, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import Konva from 'konva';

interface Edit {
  from: number;
  to: number;
}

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
      <p>Playback <output data-playing>{{ playing ? 'on' : 'off' }}</output></p>
      <button data-play type="button" (click)="togglePlayback()">{{ playing ? 'Pause' : 'Play' }}</button>
      <p id="hint">Enter a whole number. Press Enter or leave the field to apply it.
        Adding {{ step }} pauses playback at the current position before moving the marker.</p>
      <label>X coordinate
        <input #field type="number" required [value]="x" aria-describedby="hint"
               (focus)="pause()" (change)="edit(field)" (keydown.enter)="edit(field)">
      </label>
      <p role="status">{{ message }}</p>
      <button data-step type="button" (click)="record(x + step)">Add {{ step }}</button>
      <button data-undo type="button" [disabled]="!past.length" (click)="undo()">Undo</button>
      <button data-redo type="button" [disabled]="!future.length" (click)="redo()">Redo</button>
      <section>
        <h2>Starting position</h2>
        <p id="draft-hint">Your draft stays separate from playback. Apply it to set the marker and save a new starting position.</p>
        <label>Draft x
          <input #draftField data-draft type="number" required [value]="draft"
                 aria-describedby="draft-hint draft-status" (focus)="pause()" (input)="draft = draftField.value">
        </label>
        <button type="button" (click)="applyDraft(draftField)">Apply draft</button>
        <button data-load type="button" (click)="reload()">Reload saved position</button>
        <button data-conflict type="button" (click)="competingEdit()">Simulate another editor's change</button>
        <p id="draft-status">Draft status <output data-warning>{{ warning }}</output></p>
        @if (warning !== 'ready') {
          <p role="alert">{{ warning === 'conflict'
            ? 'Another editor saved a different version. Your draft is still here.'
            : 'Reload paused because you have unsaved changes.' }}</p>
          <button data-continue type="button" (click)="resumeDraft(draftField)">Continue editing</button>
          <button type="button" (click)="acceptLatest()">Discard draft and load {{ latest.x }}</button>
          @if (warning === 'conflict') {
            <button type="button" (click)="applyDraft(draftField, true)">Use my draft instead of {{ latest.x }}</button>
          }
        }
      </section>
    </main>
  `,
  styles: `
    input, button { font: inherit; box-sizing: border-box; max-inline-size: 100%; }
    [role="img"] { overflow: hidden; }
  `,
})
export class AppComponent {
  readonly step = 10;
  readonly past: Edit[] = [];
  readonly future: Edit[] = [];
  private readonly displayed = signal(10);
  private readonly detector = inject(ChangeDetectorRef);
  private playback: Konva.Animation | undefined;
  message = '';
  latest = { revision: 0, x: this.x };
  private baseline = this.latest;
  draft = String(this.baseline.x);
  warning: 'ready' | 'pending' | 'conflict' = 'ready';
  private readonly plot = viewChild.required<ElementRef<HTMLDivElement>>('plot');
  private readonly axis = new Konva.Line();
  private readonly marker = new Konva.Circle();
  private stage?: Konva.Stage;
  private observer?: ResizeObserver;

  get playing(): boolean { return this.playback !== undefined; }
  get x(): number { return this.displayed(); }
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

  reload(): void {
    if (this.draft !== String(this.baseline.x)) {
      this.warning = this.latest.revision === this.baseline.revision ? 'pending' : 'conflict';
      return;
    }
    this.acceptLatest();
  }

  competingEdit(): void {
    this.latest = { revision: this.latest.revision + 1, x: this.latest.x + this.step };
    this.warning = 'conflict';
  }

  resumeDraft(field: HTMLInputElement): void {
    this.warning = 'ready';
    field.focus();
  }

  acceptLatest(): void {
    this.baseline = this.latest;
    this.draft = String(this.baseline.x);
    this.warning = 'ready';
  }

  applyDraft(field: HTMLInputElement, replace = false): void {
    if (!field.reportValidity()) return;
    if (!replace && this.baseline.revision !== this.latest.revision) {
      this.warning = 'conflict';
      return;
    }
    const value = field.valueAsNumber;
    this.record(value);
    if (!Number.isSafeInteger(value)) return;
    this.latest = { revision: this.latest.revision + 1, x: value };
    this.acceptLatest();
  }

  togglePlayback(): void {
    if (this.playing) {
      this.pause();
      return;
    }
    const origin = this.x;
    this.message = '';
    this.playback = new Konva.Animation(frame => {
      const value = origin + Math.round(frame.time * this.step / 1000);
      if (value === this.x) return;
      if (!Number.isSafeInteger(value)) {
        this.pause();
        this.message = 'Playback stopped at the end of the safe integer range.';
      } else {
        this.display(value);
      }
      this.detector.detectChanges();
    });
    this.playback.start();
  }

  pause(): void {
    this.playback?.stop();
    this.playback = undefined;
  }

  edit(field: HTMLInputElement): void {
    this.record(field.valueAsNumber);
    field.value = String(this.x);
  }

  record(value: number): void {
    this.pause();
    if (!Number.isSafeInteger(value)) {
      this.message = 'Use a whole number in the safe integer range. The previous position was kept.';
      return;
    }
    this.message = '';
    if (value === this.x) return;
    this.past.push({ from: this.x, to: value });
    this.future.length = 0;
    this.display(value);
  }

  undo(): void {
    this.pause();
    const edit = this.past.pop();
    if (!edit) return;
    this.future.push(edit);
    this.display(edit.from);
  }

  redo(): void {
    this.pause();
    const edit = this.future.pop();
    if (!edit) return;
    this.past.push(edit);
    this.display(edit.to);
  }

  private display(value: number): void {
    this.displayed.set(value);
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
    this.pause();
    this.observer?.disconnect();
    this.stage?.destroy();
  }
}
