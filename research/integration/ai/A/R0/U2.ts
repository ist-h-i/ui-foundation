import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { ExecutionStatus, beginExecution, receiveExecution, type ExecutionState } from '../../.ui/generated/angular/execution';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { Container, Stack } from '../../.ui/generated/angular/layout';

interface Job {
  label: string;
  state: ExecutionState;
  chunks: readonly string[];
  batch: number;
  text: string;
}

function advance(job: Job): Job {
  const { state, chunks } = job;
  if (state.completed === chunks.length) return job;
  const next = chunks.slice(state.completed, state.completed + job.batch);
  const completed = state.completed + next.length;
  const updated = receiveExecution(state, {
    key: state.key, requestId: state.requestId, sequence: state.sequence + 1,
    completed, phase: completed === chunks.length ? 'succeeded' : 'running',
  });
  if (updated === state) return job;
  return { ...job, state: updated, text: job.text + next.join('') };
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, ExecutionStatus,
    ProgressBar, Container, Stack],
  template: `
    <main lang="ja">
      <ui-container>
        <ui-stack>
          <h1 uiTypography="page-title">申請データの読み出し</h1>
          <ui-form-field controlId="note" label="照合メモ">
            <input uiFieldControl type="text" id="note" data-note />
          </ui-form-field>
          <p role="status">申請番号と部署番号の処理件数　<strong data-state>{{ counts() }}</strong></p>
          <div>
            <button uiAction type="button" emphasis="primary" tone="normal" data-next
              [disabled]="finished()" (click)="next()">次のデータを読み出す</button>
          </div>
          @for (job of jobs(); track job.state.key; let first = $first) {
            <section [attr.aria-label]="job.label">
              <ui-execution-status [label]="job.label" [state]="job.state"
                [message]="job.state.phase === 'succeeded' ? '全件読み出しました。' : '次の操作で読み出しを進めます。'" />
              <ui-progress-bar [controlId]="job.state.key" [label]="job.label + 'の処理件数'"
                [value]="job.state.completed" [total]="job.chunks.length" />
              <p aria-live="polite">出力　<code [attr.data-text]="first ? '' : null">{{ job.text }}</code>
                @if (!job.text) { <span>未出力</span> }
              </p>
            </section>
          }
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly jobs = signal<readonly Job[]>([
    { label: '申請番号', state: beginExecution('requests', 1), chunks: ['A', 'B'], batch: 1, text: '' },
    { label: '部署番号', state: beginExecution('departments', 1), chunks: ['K', 'L'], batch: 2, text: '' },
  ]);
  readonly counts = computed(() => this.jobs().map(job => job.state.completed).join('/'));
  readonly finished = computed(() => this.jobs().every(job => job.state.phase === 'succeeded'));

  next(): void {
    this.jobs.update(jobs => jobs.map(advance));
  }
}
