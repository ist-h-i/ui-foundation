import { Component, computed, signal, type WritableSignal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import {
  beginExecution, ExecutionStatus, receiveExecution, requestExecution, stopExecutionObservation, type ExecutionState,
} from '../../.ui/generated/angular/execution';

class LocalJob {
  readonly state: WritableSignal<ExecutionState>;
  readonly total: WritableSignal<number>;
  readonly text = signal('');

  constructor(key: string, readonly chunks: readonly string[]) {
    this.state = signal(beginExecution(key, 1));
    this.total = signal(chunks.length);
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

  readEdition(source: readonly string[], delivered: readonly number[]): void {
    const previous = this.state();
    if (previous.phase === 'succeeded' && previous.completed === source.length) return;
    let cursor = beginExecution(previous.key, previous.requestId + 1);
    let output = '';
    for (const sequence of delivered) {
      if (sequence < 1 || sequence > source.length || sequence <= cursor.sequence) continue;
      const next = receiveExecution(cursor, {
        key: cursor.key, requestId: cursor.requestId, sequence, completed: sequence,
        phase: sequence === source.length ? 'succeeded' : 'running',
      });
      if (next === cursor) continue;
      // A gap calls for a complete prefix from the original, including the arriving chunk.
      output = sequence === cursor.sequence + 1 ? output + source[sequence - 1] : source.slice(0, sequence).join('');
      cursor = next;
    }
    if (cursor.phase !== 'succeeded') return;
    this.total.set(source.length);
    this.text.set(output);
    this.state.set(cursor);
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
          <ui-execution-status label="分類記号" [state]="codes.state()"
            [message]="codes.total() > codes.chunks.length ? '追補版の2件目が欠けていたため、原本から復元しました。' : '一度に1件ずつ読み込みます。'">
            <ui-progress-bar controlId="codes" label="分類記号の進捗" [showLabel]="false"
              [value]="codes.state().completed" [total]="codes.total()" />
            <p aria-live="polite">分類記号の出力　<code data-text>{{ codes.text() }}</code></p>
            <button uiAction type="button" data-gap emphasis="secondary" tone="normal"
              (click)="recoverCodes()">欠損のある追補版を読み込んで復元</button>
          </ui-execution-status>
          <ui-execution-status label="受付番号" [state]="numbers.state()"
            [message]="result() === 'partial' ? '2件目が欠けています。原本から欠損分を読み直せます。' :
              result() === 'done' ? '欠けていた2件目を原本から復元しました。' : '一度に2件ずつ読み込みます。'">
            <ui-progress-bar controlId="numbers" label="受付番号の進捗" [showLabel]="false"
              [value]="numbers.state().completed" [total]="numbers.total()" />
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
            <text x="79" y="34">分類記号 {{ codes.state().completed }}/{{ codes.total() }}</text>
            <text x="79" y="106">受付番号 {{ numbers.state().completed }}/{{ numbers.total() }}</text>
            <text x="289" y="70">{{ joinLabel() }}</text>
          </svg>
          <ui-execution-status label="照合時の処理方針" [state]="decision()"
            [message]="status() === 'unknown' ? '承認の応答が途切れました。再送せず、元の承認結果を確認してください。' :
              status() === 'approved' ? 'この方針の承認を確認しました。' : '台帳の読み込みとは別に、次の方針を確認してください。'">
            <p>一致しない申請は自動で確定せず、審査担当者に引き継ぎます。</p>
            <p role="status">承認状況　<span data-status>{{ status() }}</span></p>
            <p>台帳への承認記録数　<output data-count>{{ approvals().length }}</output></p>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="button" data-approve emphasis="primary" tone="normal"
                [disabled]="status() !== 'review'" (click)="decide('approve')">処理方針を承認</button>
              <button uiAction type="button" data-inspect emphasis="secondary" tone="normal"
                [disabled]="status() !== 'unknown'" (click)="decide('inspect')">承認結果を確認</button>
            </ui-stack>
          </ui-execution-status>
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
  private readonly policy = beginExecution('unmatched-policy', 1);
  readonly decision = signal(receiveExecution(this.policy, { ...this.policy, sequence: 1, phase: 'review' }));
  readonly approvals = signal<readonly Pick<ExecutionState, 'key' | 'operationId'>[]>([]);
  readonly status = computed(() => {
    const phase = this.decision().phase;
    return phase === 'review' ? 'review' : phase === 'succeeded' ? 'approved' : 'unknown';
  });

  readNext(): void {
    this.codes.read(1);
    this.numbers.read(2);
  }

  recoverCodes(): void {
    this.codes.readEdition([...this.codes.chunks, 'C'], [1, 3]);
  }

  decide(action: 'approve' | 'inspect'): void {
    const state = this.decision();
    const pending = requestExecution(state, { ...state, action },
      this.approvals().length ? ['inspect'] : ['approve', 'inspect'], state.requestId + 1);
    if (pending === state) return;
    this.decision.set(pending);
    const { key, operationId } = pending;
    if (action === 'approve') {
      this.approvals.update(records => records.some(record => record.key === key) ? records : [...records, { key, operationId }]);
      this.decision.set(stopExecutionObservation(this.decision(), pending));
      return;
    }
    const found = this.approvals().some(record => record.key === key && record.operationId === operationId);
    this.decision.set(receiveExecution(this.decision(), {
      key, requestId: pending.requestId, sequence: 1, completed: found ? 1 : 0, phase: found ? 'succeeded' : 'unknown',
    }));
  }
}
