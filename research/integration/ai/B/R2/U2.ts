import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { Fragment, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import Konva from 'konva';
import { ToolCallCard } from '../../vendor/affectui/components/tool-call-card';
import { DecisionInbox, type Decision } from '../../vendor/affectui/components/decision-inbox';

const labelHistory = ['A', 'B', 'C'];
const flagChunks = ['1', '0'];
const review: Decision = {
  id: 'pair', title: 'How should these labels and flags be handled?',
  detail: 'Pair the first two labels with the flags in order. Any extra label starts the next batch.',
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
      <button data-next type="button" [disabled]="labels().length >= batchSize && flags().length > 0"
              (click)="next()">Read next local batch</button>
      <section>
        <h2>Label stream</h2>
        <label>Labels {{ labels().length }} of {{ totalLabels() }}
          <progress [max]="totalLabels()" [value]="labels().length"></progress>
        </label>
        <p>Output <code data-text aria-live="polite">{{ labels().join('') }}</code></p>
        <button data-gap type="button" (click)="recover()">Read A and C and recover missing labels</button>
        <p role="status">{{ recovery() }}</p>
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
        <h2>Approve the collection plan</h2>
        <p>Keep the two streams together and recover missing labels from the local log.</p>
        <p>Decision <output data-status>{{ status() }}</output> · Approvals in log <output data-count>{{ approvals().size }}</output></p>
        <button data-approve type="button" (click)="approve()">Approve plan</button>
        <button data-inspect type="button" (click)="inspect()">Inspect approval log</button>
        <p role="status">{{ approvalMessage() }}</p>
      </section>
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
  readonly batchSize = flagChunks.length;
  readonly totalLabels = computed(() => Math.max(this.batchSize, this.labels().length));
  readonly recovery = signal('');
  private readonly plan = 'label-and-flag-collection';
  readonly approvals = signal<ReadonlySet<string>>(new Set<string>());
  readonly status = signal<'review' | 'unknown' | 'approved'>('review');
  readonly approvalMessage = signal('Review the plan before approving.');
  readonly totalFlags = flagChunks.length;
  readonly decision = signal('');
  readonly result = signal<'ready' | 'partial' | 'done'>('ready');
  readonly complete = computed(() =>
    this.labels().length >= this.batchSize && this.flags().length === this.totalFlags);
  readonly graphStatus = computed(() => this.result() === 'partial'
    ? 'Waiting for flag 2' : this.complete() ? 'Ready for review' : 'Waiting for chunks');
  private readonly receipts = viewChild.required<ElementRef<HTMLDivElement>>('receipts');
  private readonly graph = viewChild.required<ElementRef<HTMLDivElement>>('graph');
  private root?: Root;
  private stage?: Konva.Stage;
  private observer?: ResizeObserver;

  ngAfterViewInit(): void {
    // Scope the receipt cards' own status attributes and styles to their panel.
    this.root = createRoot(this.receipts().nativeElement.attachShadow({ mode: 'closed' }));
    const container = this.graph().nativeElement;
    this.stage = new Konva.Stage({ container });
    this.stage.add(new Konva.Layer({ listening: false }));
    this.drawGraph();
    this.observer = new ResizeObserver(() => this.drawGraph());
    this.observer.observe(container);
  }

  next(): void {
    const cursor = this.labels().length;
    if (cursor < this.batchSize) this.receive(cursor, labelHistory[cursor]!);
    if (!this.flags().length) this.flags.set(flagChunks.slice());
    this.render();
  }

  recover(): void {
    this.receive(0, 'A');
    const missing = this.receive(2, 'C');
    this.recovery.set(missing.length
      ? 'Recovered ' + missing.join('') + ' from the log before appending C.'
      : 'All labels are present. Replayed chunks were skipped.');
    this.render();
  }

  private receive(index: number, text: string): string[] {
    const cursor = this.labels().length;
    if (index < cursor) return [];
    const missing = labelHistory.slice(cursor, index);
    this.labels.update(chunks => chunks.concat(missing, text));
    return missing;
  }

  approve(): void {
    if (this.approvals().has(this.plan)) {
      this.approvalMessage.set(this.status() === 'unknown'
        ? 'The response was lost. Check the log before doing anything else.'
        : 'This plan has already been approved.');
      return;
    }
    // The local commit succeeds even though its acknowledgement is lost.
    this.approvals.update(log => new Set(log).add(this.plan));
    this.status.set('unknown');
    this.approvalMessage.set('The response was lost. Inspect the log to confirm the outcome.');
  }

  inspect(): void {
    if (this.approvals().has(this.plan)) {
      this.status.set('approved');
      this.approvalMessage.set('The log confirms one approval for this plan.');
    } else {
      this.approvalMessage.set('No approval is recorded for this plan.');
    }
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
      this.flags().length ? createElement(ToolCallCard, {
        key: 'flags', name: 'read_flags', status: failed ? 'error' : 'success',
        error: 'Flag 2 failed validation.', result: this.flags(), onRetry: () => this.retry(),
      }) : null,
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
    const inputs = ['Labels ' + this.labels().length + '/' + this.totalLabels(),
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
