import { Component, signal, type WritableSignal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { beginExecution, ExecutionStatus, receiveExecution, type ExecutionState } from '../../.ui/generated/angular/execution';

class LocalJob {
  readonly state: WritableSignal<ExecutionState>;
  readonly text = signal('');

  constructor(key: string, readonly chunks: readonly string[]) {
    this.state = signal(beginExecution(key, 1));
  }

  read(count: number): void {
    const previous = this.state();
    const next = this.chunks.slice(previous.completed, previous.completed + count);
    if (!next.length) return;
    const completed = previous.completed + next.length;
    const accepted = receiveExecution(previous, {
      key: previous.key, requestId: previous.requestId, sequence: previous.sequence + 1,
      completed, phase: completed === this.chunks.length ? 'succeeded' : 'running',
    });
    if (accepted === previous) return;
    this.text.update(text => text + next.join(''));
    this.state.set(accepted);
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Stack, Typography, FormField, FieldControl, ActionControl, ExecutionStatus, ProgressBar],
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">申請台帳の読み込み</h1>
        <ui-form-field controlId="job-note" label="照合メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p role="status">読み込み件数（分類記号／受付番号）
          <strong data-state>{{ codes.state().completed }}/{{ numbers.state().completed }}</strong>
        </p>
        <ui-stack [wrap]="false">
          <button uiAction type="button" emphasis="primary" tone="normal" data-next
            [disabled]="codes.state().phase === 'succeeded' && numbers.state().phase === 'succeeded'"
            (click)="readNext()">次のデータを読み込む</button>
          <ui-execution-status label="分類記号" [state]="codes.state()" message="一度に1件ずつ読み込みます。">
            <ui-progress-bar controlId="codes" label="分類記号の進捗" [showLabel]="false"
              [value]="codes.state().completed" [total]="codes.chunks.length" />
            <p aria-live="polite">分類記号の出力　<code data-text>{{ codes.text() }}</code></p>
          </ui-execution-status>
          <ui-execution-status label="受付番号" [state]="numbers.state()" message="一度に2件ずつ読み込みます。">
            <ui-progress-bar controlId="numbers" label="受付番号の進捗" [showLabel]="false"
              [value]="numbers.state().completed" [total]="numbers.chunks.length" />
            <p aria-live="polite">受付番号の出力　<code>{{ numbers.text() }}</code></p>
          </ui-execution-status>
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly codes = new LocalJob('codes', ['A', 'B']);
  readonly numbers = new LocalJob('numbers', ['1', '2']);

  readNext(): void {
    this.codes.read(1);
    this.numbers.read(2);
  }
}
