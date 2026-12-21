import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { Fragment, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { ToolCallCard } from '../../vendor/affectui/components/tool-call-card';
import { DecisionInbox, type Decision } from '../../vendor/affectui/components/decision-inbox';

const batches = [
  { labels: ['A'], flags: ['1', '0'] },
  { labels: ['B'], flags: [] },
];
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
      <button data-next type="button" [disabled]="finished()" (click)="next()">Read next local batch</button>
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
      </section>
      <section>
        <h2>Batch receipts</h2>
        @if (!labels().length) { <p>Read a batch to inspect its chunks.</p> }
        <div #receipts></div>
        <p role="status">{{ decision() }}</p>
      </section>
    </main>
  `,
  styles: `
    input, button, progress { font: inherit; box-sizing: border-box; max-inline-size: 100%; }
  `,
})
export class AppComponent {
  readonly labels = signal<string[]>([]);
  readonly flags = signal<string[]>([]);
  readonly totalLabels = batches.flatMap(batch => batch.labels).length;
  readonly totalFlags = batches.flatMap(batch => batch.flags).length;
  readonly decision = signal('');
  private readonly receipts = viewChild.required<ElementRef<HTMLDivElement>>('receipts');
  private root?: Root;
  private read = 0;

  ngAfterViewInit(): void {
    this.root = createRoot(this.receipts().nativeElement);
  }

  finished(): boolean {
    return this.read === batches.length;
  }

  next(): void {
    const batch = batches[this.read];
    if (!batch) return;
    this.labels.update(chunks => chunks.concat(batch.labels));
    this.flags.update(chunks => chunks.concat(batch.flags));
    this.read++;

    const receipts = batches.slice(0, this.read).map((item, index) =>
      createElement(ToolCallCard, {
        key: index, name: 'read_batch', status: 'success',
        summary: 'Batch ' + (index + 1), result: item,
      }),
    );
    this.root?.render(createElement(Fragment, null, receipts,
      this.finished() ? createElement(DecisionInbox, {
        decisions: [review],
        onDecide: (item: Decision, answer: 'primary' | 'secondary') => {
          this.decision.set('Recorded locally · ' + item[answer]);
        },
      }) : null,
    ));
  }

  ngOnDestroy(): void {
    this.root?.unmount();
  }
}
