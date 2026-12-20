import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import {
  beginExecution, ExecutionStatus, receiveExecution, requestExecution, stopExecutionObservation, type ExecutionState,
} from '../../.ui/generated/angular/execution';
import { Container, Stack } from '../../.ui/generated/angular/layout';

function createJob(key: string, label: string, initial: readonly string[], batchSize: number) {
  const chunks = signal(initial);
  const total = computed(() => chunks().length);
  const state = signal(beginExecution(key, 1));
  const output = computed(() => chunks().slice(0, state().completed).join(''));
  const read = (current: ExecutionState, count: number) => {
    const completed = Math.min(current.completed + count, total());
    return receiveExecution(current, {
      key, requestId: current.requestId, sequence: current.sequence + 1, completed,
      phase: completed === total() ? 'succeeded' : 'running',
    });
  };
  const advance = () => state.update(current =>
    current.phase === 'running' ? read(current, batchSize) : current);
  return { key, label, state, chunks, output, total, advance, read };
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
              (click)="next()" [disabled]="!canAdvance()">次を読み取る</button>
          </ui-stack>
          <ui-stack direction="horizontal">
            @for (job of jobs; track job.key; let first = $first) {
              <ui-execution-status class="job" [state]="job.state()" [label]="job.label"
                [message]="job.state().phase === 'partial'
                  ? '末尾の数字が読めません。先頭の数字は確認済みです。'
                  : job.state().completed + ' / ' + job.total() + ' 文字を読み取りました。'">
                <progress [value]="job.state().completed" [max]="job.total()"
                  [attr.aria-label]="job.label + 'の進捗'"></progress>
                <div>出力
                  <output [attr.data-text]="first ? '' : null" aria-live="polite"
                    [attr.aria-label]="job.label + 'の出力'">{{ job.output() }}</output>
                </div>
                @if (first) {
                  <button uiAction type="button" data-gap emphasis="secondary" tone="normal"
                    (click)="receiveLetter(2, 'C')">3文字目を受信し、抜けを原本から補う</button>
                  @if (job.total() === 3) { <p role="status">原本の3文字と一致しました。</p> }
                } @else {
                  <p role="status">再確認　<strong data-result lang="en">{{ result() }}</strong></p>
                  <ui-stack direction="horizontal" gap="compact">
                    <button uiAction type="button" data-fail emphasis="secondary" tone="normal"
                      [disabled]="result() === 'partial'" (click)="fail()">末尾を不鮮明にする</button>
                    <button uiAction type="button" data-retry emphasis="primary" tone="normal"
                      [disabled]="result() !== 'partial'" (click)="retry()">末尾だけ再試行</button>
                  </ui-stack>
                }
              </ui-execution-status>
            }
          </ui-stack>
          <figure>
            <figcaption uiTypography="subheading">両方の欄がそろうと申請番号が決まります</figcaption>
            <div class="sources">
              <span>記号欄　{{ letters.output() || '未読' }}</span>
              <span>数字欄　{{ digits.output() || '未読' }}</span>
            </div>
            <svg viewBox="0 0 240 64" role="img" aria-label="記号欄と数字欄から申請番号への依存関係">
              <path d="M60 10 V28 H120 V54 M180 10 V28 H120" />
              <circle cx="60" cy="10" r="7" [class.ready]="letters.state().phase === 'succeeded'" />
              <circle cx="180" cy="10" r="7" [class.ready]="digits.state().phase === 'succeeded'"
                [class.partial]="result() === 'partial'" />
              <circle cx="120" cy="54" r="7" [class.ready]="complete()" />
            </svg>
            <p role="status">申請番号　<strong>{{ complete() ? letters.output() + digits.output() : '未確定' }}</strong></p>
          </figure>
          <ui-execution-status [state]="decision()" label="申請書の原本保管"
            [message]="status() === 'review' ? '読み取りの進捗にかかわらず、原本の保管を承認できます。'
              : status() === 'unknown' ? '承認の応答がありません。再送せず、元の申請の結果を照会してください。'
              : '原本保管の承認を確認しました。'">
            <p role="status">承認状況　<strong data-status lang="en">{{ status() }}</strong></p>
            <p>承認の記録　<strong data-count>{{ approvals().length }}</strong> 件</p>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="button" data-approve emphasis="primary" tone="normal"
                [disabled]="decision().phase !== 'review'" (click)="decide('approve')">原本保管を承認</button>
              <button uiAction type="button" data-inspect emphasis="secondary" tone="normal"
                [disabled]="decision().phase !== 'unknown'" (click)="decide('inspect')">承認結果を照会</button>
            </ui-stack>
          </ui-execution-status>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, p, figure { margin: 0; }
    p { min-inline-size: 0; }
    .job { flex: 1 1 var(--ui-size-grid-item); min-inline-size: 0; }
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
    figure { text-align: center; }
    .sources { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
    svg { display: block; inline-size: 100%; }
    path, circle { stroke: var(--ui-color-text); stroke-width: var(--ui-border-control); fill: none; }
    circle { fill: var(--ui-color-surface); }
    .ready { fill: var(--ui-color-success); }
    .partial { fill: var(--ui-color-warning); }
  `,
})
export class AppComponent {
  private readonly original = ['A', 'B', 'C'] as const;
  readonly letters = createJob('letters', '記号欄', this.original.slice(0, 2), 1);
  readonly digits = createJob('digits', '数字欄', ['3', '7'], 2);
  readonly jobs = [this.letters, this.digits];
  readonly canAdvance = computed(() => this.jobs.some(job => job.state().phase === 'running'));
  readonly complete = computed(() => this.jobs.every(job => job.state().phase === 'succeeded'));
  readonly result = computed(() => {
    const review = this.digits.state();
    if (review.phase === 'partial') return 'partial';
    return review.operation === 'retry' && review.phase === 'succeeded' ? 'done' : 'ready';
  });

  private readonly review = beginExecution('original-storage', 1);
  readonly decision = signal(receiveExecution(this.review, { ...this.review, sequence: 1, phase: 'review' }));
  readonly approvals = signal<readonly Pick<ExecutionState, 'key' | 'operationId'>[]>([]);
  readonly status = computed(() => {
    const phase = this.decision().phase;
    return phase === 'succeeded' ? 'approved' : phase === 'review' ? 'review' : 'unknown';
  });

  decide(action: 'approve' | 'inspect') {
    const before = this.decision();
    const request = requestExecution(before, { ...before, action }, ['approve', 'inspect'], before.requestId + 1);
    if (request === before) return;
    this.decision.set(request);
    const { key, operationId } = request;
    if (action === 'approve') {
      // The local register records the operation even though observation stops before confirmation.
      this.approvals.update(entries => entries.some(entry => entry.key === key)
        ? entries : [...entries, { key, operationId }]);
      this.decision.update(current => stopExecutionObservation(current, request));
      return;
    }
    const found = this.approvals().some(entry => entry.key === key && entry.operationId === operationId);
    this.decision.update(current => found
      ? receiveExecution(current, { ...request, sequence: 1, completed: 1, phase: 'succeeded' })
      : stopExecutionObservation(current, request));
  }

  receiveLetter(index: number, letter: string) {
    const job = this.letters;
    const current = job.state();
    if (index < current.completed || this.original[index] !== letter) return;
    const prefix = job.chunks().slice(0, current.completed);
    const missing = this.original.slice(current.completed, index);
    job.chunks.set([...prefix, ...missing, letter]);
    // A longer original can arrive after the shorter read has already finished.
    const active = current.phase === 'succeeded' ? beginExecution(job.key, current.requestId + 1) : current;
    job.state.set(job.read(active, job.total() - active.completed));
  }

  next() {
    for (const job of this.jobs) job.advance();
  }

  fail() {
    const job = this.digits;
    if (job.state().phase === 'partial') return;
    // A new local review invalidates the final digit only, including after a completed read.
    const review = beginExecution(job.key, job.state().requestId + 1);
    job.state.set(receiveExecution(review, {
      key: job.key, requestId: review.requestId, sequence: 1, completed: job.total() - 1, phase: 'partial',
    }));
  }

  retry() {
    const job = this.digits;
    const current = job.state();
    const retry = requestExecution(current, { ...current, action: 'retry' }, ['retry'], current.requestId + 1);
    if (retry === current) return;
    job.state.set(retry);
    job.state.set(job.read(retry, job.total() - retry.completed));
  }
}
