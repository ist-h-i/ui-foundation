import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { beginExecution, ExecutionStatus, receiveExecution, type ExecutionState } from '../../.ui/generated/angular/execution';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Container, Stack } from '../../.ui/generated/angular/layout';

interface Job {
  state: ExecutionState;
  chunks: readonly string[];
  output: string;
}

function start(key: string, chunks: readonly string[]): Job {
  return { state: beginExecution(key, 1), chunks, output: '' };
}

function processBatch(job: Job, size: number): Job {
  const { state, chunks } = job;
  if (state.phase !== 'running') return job;
  const batch = chunks.slice(state.completed, state.completed + size);
  const completed = state.completed + batch.length;
  const next = receiveExecution(state, {
    key: state.key, requestId: state.requestId, sequence: state.sequence + 1,
    completed, phase: completed === chunks.length ? 'succeeded' : 'running',
  });
  return next === state ? job : { state: next, chunks, output: job.output + batch.join('') };
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, Container, ExecutionStatus, FieldControl, FormField, Stack, Typography],
  template: `
    <main lang="ja">
      <ui-container background="surface" padding="compact">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">申請と添付の集計</h1>
          <ui-form-field controlId="job-note" label="作業メモ">
            <input uiFieldControl data-note type="text">
          </ui-form-field>
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-next emphasis="primary" tone="normal"
                [disabled]="finished()" [focusOnDisable]="result" (click)="advance()">集計を進める</button>
          </ui-stack>
          <p #result tabindex="-1" role="status" aria-atomic="true">
            件数（申請／添付） <strong data-state>{{ requests().state.completed }}/{{ files().state.completed }}</strong>
            @if (finished()) { 完了。出力を確認できます。 }
          </p>
          <div class="jobs">
            <ui-execution-status label="申請" [state]="requests().state" message="申請記号を1件ずつ出力します。">
              <progress aria-label="申請の集計" [max]="requests().chunks.length" [value]="requests().state.completed"></progress>
              <p>申請記号</p>
              <code data-text>{{ requests().output }}</code>
            </ui-execution-status>
            <ui-execution-status label="添付" [state]="files().state" message="添付番号を2件ずつ出力します。">
              <progress aria-label="添付の集計" [max]="files().chunks.length" [value]="files().state.completed"></progress>
              <p>添付番号</p>
              <code>{{ files().output }}</code>
            </ui-execution-status>
          </div>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    :host { display: block; min-inline-size: 0; }
    h1, p { margin: 0; }
    input, button { box-sizing: border-box; max-inline-size: 100%; }
    button:focus, [role=status]:focus {
      outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset);
    }
    .jobs { display: flex; flex-wrap: wrap; gap: var(--ui-space-field); min-inline-size: 0; }
    ui-execution-status { flex: 1 1 var(--ui-size-grid-item); }
    progress { inline-size: 100%; max-inline-size: 100%; min-inline-size: 0; accent-color: var(--ui-color-action); }
    code {
      display: block; min-block-size: var(--ui-size-control); padding: var(--ui-space-control-gap);
      background: var(--ui-color-background); font-family: var(--ui-font-code); overflow-wrap: anywhere;
    }
  `,
})
export class AppComponent {
  readonly requests = signal(start('requests', ['A', 'B']));
  readonly files = signal(start('files', ['01', ' 02']));
  readonly finished = computed(() =>
    this.requests().state.phase === 'succeeded' && this.files().state.phase === 'succeeded');

  advance() {
    this.requests.update(job => processBatch(job, 1));
    this.files.update(job => processBatch(job, 2));
  }
}
