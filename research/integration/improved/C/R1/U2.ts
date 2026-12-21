import { Component, computed, signal, type WritableSignal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import {
  beginExecution, ExecutionStatus, receiveExecution, requestExecution, type ExecutionState,
} from '../../.ui/generated/angular/execution';

class LocalJob {
  readonly state: WritableSignal<ExecutionState>;
  readonly text = signal('');

  constructor(key: string, readonly chunks: readonly string[]) {
    this.state = signal(beginExecution(key, 1));
  }

  read(count: number, source: readonly (string | null)[] = this.chunks): void {
    const previous = this.state();
    if (previous.phase !== 'running' && previous.phase !== 'retrying') return;
    const batch = source.slice(previous.completed, previous.completed + count);
    if (!batch.length) return;
    const missing = batch.indexOf(null);
    const next = missing < 0 ? batch : batch.slice(0, missing);
    const completed = previous.completed + next.length;
    const accepted = receiveExecution(previous, {
      key: previous.key, requestId: previous.requestId, sequence: previous.sequence + 1, completed,
      phase: missing >= 0 ? 'partial' : completed === this.chunks.length ? 'succeeded' : 'running',
    });
    if (accepted === previous) return;
    this.text.update(text => text + next.join(''));
    this.state.set(accepted);
  }

  checkIncompleteCopy(): void {
    const previous = this.state();
    if (previous.phase === 'partial') return;
    this.state.set(beginExecution(previous.key, previous.requestId + 1));
    this.text.set('');
    this.read(this.chunks.length, [...this.chunks.slice(0, -1), null]);
  }

  retryMissing(): void {
    const previous = this.state();
    const pending = requestExecution(previous, { ...previous, action: 'retry' }, ['retry'], previous.requestId + 1);
    if (pending === previous) return;
    this.state.set(pending);
    this.read(this.chunks.length - pending.completed);
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Stack, Typography, FormField, FieldControl, ActionControl, ExecutionStatus, ProgressBar],
  styles: `
    svg { display: block; inline-size: 100%; max-inline-size: var(--ui-size-dialog); }
    path, rect { stroke: var(--ui-color-text); stroke-width: var(--ui-border-control); fill: none; }
    rect.ready { fill: var(--ui-color-success-surface); }
    text { text-anchor: middle; fill: var(--ui-color-text); font-size: var(--ui-text-small); }
  `,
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
            [disabled]="codes.state().phase !== 'running' && numbers.state().phase !== 'running'"
            (click)="readNext()">次のデータを読み込む</button>
          <ui-execution-status label="分類記号" [state]="codes.state()" message="一度に1件ずつ読み込みます。">
            <ui-progress-bar controlId="codes" label="分類記号の進捗" [showLabel]="false"
              [value]="codes.state().completed" [total]="codes.chunks.length" />
            <p aria-live="polite">分類記号の出力　<code data-text>{{ codes.text() }}</code></p>
          </ui-execution-status>
          <ui-execution-status label="受付番号" [state]="numbers.state()"
            [message]="result() === 'partial' ? '2件目が欠けています。原本から欠損分を読み直せます。' :
              result() === 'done' ? '欠けていた2件目を原本から復元しました。' : '一度に2件ずつ読み込みます。'">
            <ui-progress-bar controlId="numbers" label="受付番号の進捗" [showLabel]="false"
              [value]="numbers.state().completed" [total]="numbers.chunks.length" />
            <p aria-live="polite">受付番号の出力　<code>{{ numbers.text() }}</code></p>
            <p>欠損の復旧状況　<output data-result>{{ result() }}</output></p>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="button" data-fail emphasis="secondary" tone="normal"
                [disabled]="result() === 'partial'" (click)="numbers.checkIncompleteCopy()">欠損のある控えを読み込む</button>
              <button uiAction type="button" data-retry emphasis="primary" tone="normal"
                [disabled]="result() !== 'partial'" (click)="numbers.retryMissing()">欠損分だけ読み直す</button>
            </ui-stack>
          </ui-execution-status>
          <svg viewBox="0 0 360 128" role="img" [attr.aria-label]="'分類記号と受付番号がそろうと照合できます。' + joinLabel()">
            <rect x="2" y="4" width="154" height="48" [class.ready]="codes.state().phase === 'succeeded'" />
            <rect x="2" y="76" width="154" height="48" [class.ready]="numbers.state().phase === 'succeeded'" />
            <path d="M156 28 H186 V64 H220 M156 100 H186 V64 M212 56 L220 64 L212 72" />
            <rect x="220" y="40" width="138" height="48" [class.ready]="complete()" />
            <text x="79" y="34">分類記号 {{ codes.state().completed }}/2</text>
            <text x="79" y="106">受付番号 {{ numbers.state().completed }}/2</text>
            <text x="289" y="70">{{ joinLabel() }}</text>
          </svg>
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly codes = new LocalJob('codes', ['A', 'B']);
  readonly numbers = new LocalJob('numbers', ['1', '2']);
  readonly result = computed(() => {
    const state = this.numbers.state();
    if (state.phase === 'partial') return 'partial';
    return state.operation === 'retry' && state.phase === 'succeeded' ? 'done' : 'ready';
  });
  readonly complete = computed(() => this.codes.state().phase === 'succeeded' && this.numbers.state().phase === 'succeeded');
  readonly joinLabel = computed(() => this.complete() ? '照合可能' : 'データ待ち');

  readNext(): void {
    this.codes.read(1);
    this.numbers.read(2);
  }
}
