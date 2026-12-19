import { Component, ElementRef, afterRenderEffect, computed, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { ExecutionStatus, beginExecution, receiveExecution, type ExecutionState } from '../../.ui/generated/angular/execution';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';

interface Job {
  label: string;
  state: ExecutionState;
  chunks: readonly string[];
  batchSize: number;
  text: string;
}

function advance(job: Job): Job {
  const state = job.state;
  if (state.phase !== 'running') return job;
  const batch = job.chunks.slice(state.completed, state.completed + job.batchSize);
  const completed = state.completed + batch.length;
  const next = receiveExecution(state, {
    key: state.key, requestId: state.requestId, sequence: state.sequence + 1,
    completed, phase: completed === job.chunks.length ? 'succeeded' : 'running',
  });
  if (next === state) return job;
  return { ...job, state: next, text: job.text + batch.join('') };
}

// Display only final receipts. No wall clock or decisions are needed to read a local batch.
class ResultCards {
  private root?: import('react-dom/client').Root;
  private revision = 0;

  async render(host: HTMLDivElement, jobs: readonly Job[]) {
    const revision = ++this.revision;
    const completed = jobs.filter(job => job.state.phase === 'succeeded');
    if (!completed.length) return;
    try {
      const [{ createElement }, { createRoot }, { ToolCallCard }] = await Promise.all([
        import('react'), import('react-dom/client'), import('../../vendor/affectui/components/tool-call-card'),
      ]);
      if (!host.isConnected || revision !== this.revision) return;
      const root = this.root ??= createRoot(host);
      root.render(completed.map(job => createElement(ToolCallCard, {
        key: job.state.key, name: job.label, status: 'success' as const,
        summary: '完了した処理の内訳',
        result: { '受信順': job.chunks, '出力': job.text },
      })));
    } catch {
      if (revision === this.revision) this.destroy();
    }
  }

  destroy() {
    this.revision++;
    this.root?.unmount();
    this.root = undefined;
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, Typography, ExecutionStatus, FormField, FieldControl],
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">申請データの読み取り</h1>
      <p role="status">本文と添付の読取件数 <strong data-state>{{ jobs()[0].state.completed }}/{{ jobs()[1].state.completed }}</strong></p>
      <button uiAction type="button" emphasis="primary" data-next [disabled]="done()" (click)="next()">
        {{ done() ? 'すべて読み取り済み' : '次のデータを読み取る' }}
      </button>
      @for (job of jobs(); track job.state.key; let first = $first) {
        <section [attr.aria-label]="job.label">
          <ui-execution-status [label]="job.label" [state]="job.state"
            [message]="job.state.completed + ' 件 / 全 ' + job.chunks.length + ' 件'" />
          <progress [attr.aria-label]="job.label + 'の進捗'" [value]="job.state.completed" [max]="job.chunks.length"></progress>
          <p aria-live="polite">出力 <code [attr.data-text]="first ? '' : null">{{ job.text }}</code>
            @if (!job.text) { <span>未読</span> }
          </p>
        </section>
      }
      <ui-form-field controlId="note" label="照合メモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
      <div #receipts class="receipts"></div>
    </main>
  `,
  styles: `
    main, section, .receipts { display: grid; gap: var(--ui-space-control-gap); }
    main { padding: var(--ui-space-page); gap: var(--ui-space-section); max-inline-size: var(--ui-size-content); margin-inline: auto; }
    h1, p { margin: 0; }
    button { justify-self: start; }
    progress { inline-size: 100%; }
    code { font-family: var(--ui-font-code); }
    .receipts { --aui-font: var(--ui-font-body); --aui-ink: var(--ui-color-text); --aui-muted: var(--ui-color-muted);
      --aui-surface: var(--ui-color-surface); --aui-focus: var(--ui-color-focus); --aui-border: var(--ui-color-border); }
  `,
})
export class AppComponent {
  readonly note = signal('');
  readonly jobs = signal<readonly [Job, Job]>([
    { label: '本文', state: beginExecution('body', 1), chunks: ['A', 'B'], batchSize: 1, text: '' },
    { label: '添付', state: beginExecution('files', 1), chunks: ['C', 'D'], batchSize: 2, text: '' },
  ]);
  readonly done = computed(() => this.jobs().every(job => job.state.phase === 'succeeded'));
  private readonly host = viewChild.required<ElementRef<HTMLDivElement>>('receipts');
  private readonly cards = new ResultCards();

  constructor() {
    afterRenderEffect(() => { void this.cards.render(this.host().nativeElement, this.jobs()); });
  }

  next() {
    if (!this.done()) this.jobs.update(([body, files]) => [advance(body), advance(files)]);
  }

  ngOnDestroy() { this.cards.destroy(); }
}
