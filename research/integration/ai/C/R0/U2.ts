import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { beginExecution, ExecutionStatus, receiveExecution } from '../../.ui/generated/angular/execution';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { Stack } from '../../.ui/generated/angular/layout';

let run = 0;

function makeJob(key: string, chunks: readonly string[], batchSize: number) {
  const state = signal(beginExecution(key, ++run));
  const count = computed(() => state().completed);
  const done = computed(() => count() === chunks.length);
  const text = computed(() => chunks.slice(0, count()).join(''));
  function next() {
    if (done()) return;
    const current = state();
    const completed = Math.min(current.completed + batchSize, chunks.length);
    state.set(receiveExecution(current, {
      key, requestId: current.requestId, sequence: current.sequence + 1, completed,
      phase: completed === chunks.length ? 'succeeded' : 'running',
    }));
  }
  return { state, count, done, text, total: chunks.length, next };
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Stack, ExecutionStatus, ProgressBar],
  styles: `output { display: inline-block; min-inline-size: var(--ui-size-icon); min-block-size: var(--ui-text-body); }`,
  template: `
    <main lang="ja" data-ui-profile="guided">
      <ui-stack>
        <h1 uiTypography="page-title">申請番号と添付番号の抽出</h1>
        <p role="status">抽出件数（申請／添付）　<strong data-state>{{ forms.count() }}/{{ files.count() }}</strong></p>
        <ui-stack direction="horizontal">
          <button uiAction type="button" emphasis="primary" tone="normal" data-next
              [disabled]="forms.done() && files.done()" (click)="next()">
            {{ forms.done() && files.done() ? 'すべて抽出済み' : '次のまとまりを抽出' }}
          </button>
        </ui-stack>
        <section aria-label="申請の処理">
          <ui-execution-status label="申請番号" [state]="forms.state()"
              [message]="forms.done() ? '申請番号をすべて抽出しました。' : '申請は1件ずつ抽出します。'" />
          <ui-progress-bar controlId="form-progress" label="申請の進捗" [value]="forms.count()" [total]="forms.total" />
          <p>申請番号の出力　<output data-text aria-label="申請番号">{{ forms.text() }}</output></p>
        </section>
        <section aria-label="添付の処理">
          <ui-execution-status label="添付番号" [state]="files.state()"
              [message]="files.done() ? '添付番号をすべて抽出しました。' : '添付は2件ずつ抽出します。'" />
          <ui-progress-bar controlId="file-progress" label="添付の進捗" [value]="files.count()" [total]="files.total" />
          <p>添付番号の出力　<output aria-label="添付番号">{{ files.text() }}</output></p>
        </section>
        <ui-form-field label="照合メモ" controlId="job-note">
          <input id="job-note" data-note uiFieldControl type="text">
        </ui-form-field>
      </ui-stack>
    </main>
  `,
})
export class AppComponent {
  readonly forms = makeJob('forms', ['A', 'B'], 1);
  readonly files = makeJob('attachments', ['X', 'Y'], 2);

  next() {
    this.forms.next();
    this.files.next();
  }
}
