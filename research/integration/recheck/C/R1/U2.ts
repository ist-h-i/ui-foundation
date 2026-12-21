import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import {
  beginExecution, ExecutionStatus, receiveExecution, requestExecution, type ExecutionState,
} from '../../.ui/generated/angular/execution';
import { Container, Stack } from '../../.ui/generated/angular/layout';

function createJob(key: string, label: string, chunks: readonly string[], batchSize: number) {
  const state = signal(beginExecution(key, 1));
  const output = computed(() => chunks.slice(0, state().completed).join(''));
  const read = (current: ExecutionState, count: number) => {
    const completed = Math.min(current.completed + count, chunks.length);
    return receiveExecution(current, {
      key, requestId: current.requestId, sequence: current.sequence + 1, completed,
      phase: completed === chunks.length ? 'succeeded' : 'running',
    });
  };
  const advance = () => state.update(current =>
    current.phase === 'running' ? read(current, batchSize) : current);
  return { key, label, state, output, total: chunks.length, advance, read };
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
              <ui-execution-status [state]="job.state()" [label]="job.label"
                [message]="job.state().phase === 'partial'
                  ? '末尾の数字が読めません。先頭の数字は確認済みです。'
                  : job.state().completed + ' / ' + job.total + ' 文字を読み取りました。'">
                <progress [value]="job.state().completed" [max]="job.total"
                  [attr.aria-label]="job.label + 'の進捗'"></progress>
                <div>出力
                  <output [attr.data-text]="first ? '' : null" aria-live="polite"
                    [attr.aria-label]="job.label + 'の出力'">{{ job.output() }}</output>
                </div>
                @if (!first) {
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
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, p, figure { margin: 0; }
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
  readonly letters = createJob('letters', '記号欄', ['A', 'B'], 1);
  readonly digits = createJob('digits', '数字欄', ['3', '7'], 2);
  readonly jobs = [this.letters, this.digits];
  readonly canAdvance = computed(() => this.jobs.some(job => job.state().phase === 'running'));
  readonly complete = computed(() => this.jobs.every(job => job.state().phase === 'succeeded'));
  readonly result = computed(() => {
    const review = this.digits.state();
    if (review.phase === 'partial') return 'partial';
    return review.operation === 'retry' && review.phase === 'succeeded' ? 'done' : 'ready';
  });

  next() {
    for (const job of this.jobs) job.advance();
  }

  fail() {
    const job = this.digits;
    if (job.state().phase === 'partial') return;
    // A new local review invalidates the final digit only, including after a completed read.
    const review = beginExecution(job.key, job.state().requestId + 1);
    job.state.set(receiveExecution(review, {
      key: job.key, requestId: review.requestId, sequence: 1, completed: job.total - 1, phase: 'partial',
    }));
  }

  retry() {
    const job = this.digits;
    const current = job.state();
    const retry = requestExecution(current, { ...current, action: 'retry' }, ['retry'], current.requestId + 1);
    if (retry === current) return;
    job.state.set(retry);
    job.state.set(job.read(retry, job.total - retry.completed));
  }
}
