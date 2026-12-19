import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { Fragment, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import Konva from 'konva';
import { ToolCallCard } from '../../vendor/affectui/components/tool-call-card';
import { DecisionInbox, type Decision } from '../../vendor/affectui/components/decision-inbox';

const labelChunks = ['A', 'B'];
const flagChunks = ['1', '0'];
const review: Decision = {
  id: 'pair', title: 'How should these labels and flags be handled?',
  detail: 'Each label takes the flag at the same position. Record your review locally.',
  primary: 'Accept pairing', secondary: 'Flag for correction',
};

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main>
      <h1>Packet review</h1>
      <label>Packet note <input data-note type="text"></label>
      <p>Chunks received (labels / flags) <output data-state>{{ labels().length }}/{{ flags().length }}</output></p>
      <button data-next type="button" [disabled]="labels().length === totalLabels"
              (click)="next()">Read next local batch</button>
      <section>
        <h2>Label stream</h2>
        <label>Labels {{ labels().length }} of {{ totalLabels }}
          <progress [max]="totalLabels" [value]="labels().length"></progress>
        </label>
        <p>Output <code data-text aria-live="polite">{{ labels().join('') }}</code></p>
      </section>
      <section>
        <h2>Flag stream</h2>
        <label>Flags {{ flags().length }} of {{ totalFlags }}
          <progress [max]="totalFlags" [value]="flags().length"></progress>
        </label>
        <p>Output <code aria-live="polite">{{ flags().join('') }}</code></p>
        <p>Flag recovery <output data-result>{{ result() }}</output></p>
        @if (result() === 'partial') {
          <p>Flag 2 failed validation. The labels and flag 1 are intact.</p>
        }
        <button data-fail type="button" [disabled]="result() !== 'ready'"
                (click)="fail()">Reject flag 2</button>
        <button data-retry type="button" [disabled]="result() !== 'partial'"
                (click)="retry()">Retry flag 2</button>
      </section>
      <figure>
        <div data-graph #graph aria-hidden="true"></div>
        <figcaption>Review depends on both streams. {{ graphStatus() }}</figcaption>
      </figure>
      <section>
        <h2>Batch receipts</h2>
        @if (!labels().length && !flags().length) { <p>Read a batch to inspect its chunks.</p> }
        <div #receipts></div>
        <p role="status">{{ decision() }}</p>
      </section>
    </main>
  `,
  styles: `
    input, button, progress { font: inherit; box-sizing: border-box; max-inline-size: 100%; }
    [data-graph] { overflow: hidden; }
  `,
})
export class AppComponent {
  readonly labels = signal<string[]>([]);
  readonly flags = signal<string[]>([]);
  readonly totalLabels = labelChunks.length;
  readonly totalFlags = flagChunks.length;
  readonly decision = signal('');
  readonly result = signal<'ready' | 'partial' | 'done'>('ready');
  readonly complete = computed(() =>
    this.labels().length === this.totalLabels && this.flags().length === this.totalFlags);
  readonly graphStatus = computed(() => this.result() === 'partial'
    ? 'Waiting for flag 2' : this.complete() ? 'Ready for review' : 'Waiting for chunks');
  private readonly receipts = viewChild.required<ElementRef<HTMLDivElement>>('receipts');
  private readonly graph = viewChild.required<ElementRef<HTMLDivElement>>('graph');
  private root?: Root;
  private stage?: Konva.Stage;
  private observer?: ResizeObserver;

  ngAfterViewInit(): void {
    this.root = createRoot(this.receipts().nativeElement);
    const container = this.graph().nativeElement;
    this.stage = new Konva.Stage({ container });
    this.stage.add(new Konva.Layer({ listening: false }));
    this.drawGraph();
    this.observer = new ResizeObserver(() => this.drawGraph());
    this.observer.observe(container);
  }

  next(): void {
    const label = labelChunks[this.labels().length];
    if (label === undefined) return;
    this.labels.update(chunks => chunks.concat(label));
    if (!this.flags().length) this.flags.set(flagChunks.slice());
    this.render();
  }

  fail(): void {
    if (this.result() !== 'ready') return;
    this.flags.set(flagChunks.slice(0, 1));
    this.result.set('partial');
    this.render();
  }

  retry(): void {
    if (this.result() !== 'partial') return;
    this.flags.update(chunks => chunks.concat(flagChunks[1]!));
    this.result.set('done');
    this.render();
  }

  private render(): void {
    this.drawGraph();
    const failed = this.result() === 'partial';
    this.root?.render(createElement(Fragment, null,
      this.labels().length ? createElement(ToolCallCard, {
        key: 'labels', name: 'read_labels', status: 'success', result: this.labels(),
      }) : null,
      createElement(ToolCallCard, {
        key: 'flags', name: 'read_flags', status: failed ? 'error' : 'success',
        error: 'Flag 2 failed validation.', result: this.flags(),
      }),
      this.complete() && !this.decision() ? createElement(DecisionInbox, {
        decisions: [review],
        onDecide: (item: Decision, answer: 'primary' | 'secondary') => {
          this.decision.set('Recorded locally · ' + item[answer]);
        },
      }) : null,
    ));
  }

  private drawGraph(): void {
    if (!this.stage) return;
    const host = this.graph().nativeElement;
    const style = getComputedStyle(host);
    const unit = parseFloat(style.fontSize);
    const width = host.clientWidth;
    this.stage.size({ width, height: unit * 6 });
    const layer = this.stage.getLayers()[0]!;
    layer.destroyChildren();
    const text = { fontFamily: style.fontFamily, fontSize: unit, fill: style.color, align: 'center' };
    const inputs = ['Labels ' + this.labels().length + '/' + this.totalLabels,
                    'Flags ' + this.flags().length + '/' + this.totalFlags];
    inputs.forEach((label, index) => {
      const x = width * index / inputs.length;
      layer.add(new Konva.Text({ ...text, text: label, x, width: width / inputs.length }));
      layer.add(new Konva.Arrow({
        points: [x + width / 4, unit * 2, width / 2, unit * 4],
        stroke: style.color, fill: style.color,
        dash: index === 1 && this.result() === 'partial' ? [unit / 2, unit / 2] : [],
      }));
    });
    layer.add(new Konva.Text({ ...text, text: this.graphStatus(), y: unit * 4.5, width }));
    this.stage.draw();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.stage?.destroy();
    this.root?.unmount();
  }
}
