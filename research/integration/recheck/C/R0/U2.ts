import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { beginExecution, ExecutionStatus, receiveExecution } from '../../.ui/generated/angular/execution';
import { Container, Stack } from '../../.ui/generated/angular/layout';

function createJob(key: string, label: string, chunks: readonly string[], batchSize: number) {
  const state = signal(beginExecution(key, 1));
  const output = computed(() => chunks.slice(0, state().completed).join(''));
  const advance = () => state.update(current => {
    if (current.phase !== 'running') return current;
    const completed = Math.min(current.completed + batchSize, chunks.length);
    return receiveExecution(current, {
      key, requestId: current.requestId, sequence: current.sequence + 1, completed,
      phase: completed === chunks.length ? 'succeeded' : 'running',
    });
  });
  return { key, label, state, output, total: chunks.length, advance };
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FormField, FieldControl, Typography, ExecutionStatus, Container, Stack],
  template: `
    <main lang="ja">
      <ui-container background="surface">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">申請番号の読み取り</h1>
          <ui-form-field controlId="job-note" label="作業メモ">
            <input uiFieldControl data-note type="text">
          </ui-form-field>
          <ui-stack direction="horizontal" align="center" justify="space-between">
            <p role="status" aria-atomic="true">記号と数字の文字数　
              <strong data-state>{{ letters.state().completed }}/{{ digits.state().completed }}</strong>
            </p>
            <button uiAction type="button" data-next emphasis="primary" tone="normal"
              (click)="next()" [disabled]="complete()">次を読み取る</button>
          </ui-stack>
          <ui-stack direction="horizontal">
            @for (job of jobs; track job.key; let first = $first) {
              <ui-execution-status [state]="job.state()" [label]="job.label"
                [message]="job.state().completed + ' / ' + job.total + ' 文字を読み取りました。'">
                <progress [value]="job.state().completed" [max]="job.total"
                  [attr.aria-label]="job.label + 'の進捗'"></progress>
                <div>出力
                  <output [attr.data-text]="first ? '' : null" aria-live="polite"
                    [attr.aria-label]="job.label + 'の出力'">{{ job.output() }}</output>
                </div>
              </ui-execution-status>
            }
          </ui-stack>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, p { margin: 0; }
    p { min-inline-size: 0; }
    ui-execution-status { flex: 1 1 var(--ui-size-grid-item); min-inline-size: 0; }
    progress { inline-size: 100%; accent-color: var(--ui-color-action); }
    output {
      display: block;
      min-block-size: var(--ui-size-control);
      overflow-wrap: anywhere;
      font-family: var(--ui-font-code);
      font-size: var(--ui-text-body);
      background: var(--ui-color-background);
      padding: var(--ui-space-control-gap);
    }
  `,
})
export class AppComponent {
  readonly letters = createJob('letters', '記号欄', ['A', 'B'], 1);
  readonly digits = createJob('digits', '数字欄', ['3', '7'], 2);
  readonly jobs = [this.letters, this.digits];
  readonly complete = computed(() => this.jobs.every(job => job.state().phase === 'succeeded'));

  next() {
    for (const job of this.jobs) job.advance();
  }
}
