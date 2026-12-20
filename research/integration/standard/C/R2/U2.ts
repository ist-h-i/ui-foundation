import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import {
  beginExecution, executionActions, ExecutionStatus, receiveExecution, requestExecution,
  stopExecutionObservation, type ExecutionState,
} from '../../.ui/generated/angular/execution';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Container, Stack } from '../../.ui/generated/angular/layout';

const requestLog = ['A', 'B', 'C'] as const;
const permissions = ['approve', 'inspect'] as const;

function startReview() {
  const initial = beginExecution('travel-plan-A', 1);
  return receiveExecution(initial, { ...initial, sequence: 1, phase: 'review' });
}

interface Job {
  state: ExecutionState;
  chunks: readonly string[];
  output: string;
}

function start(key: string, chunks: readonly string[]): Job {
  return { state: beginExecution(key, 1), chunks, output: '' };
}

function processBatch(job: Job, size: number, offset = job.state.completed): Job {
  const { state, chunks } = job;
  if (state.phase !== 'running' && state.phase !== 'retrying') return job;
  const batch = chunks.slice(offset, offset + size);
  const completed = offset + batch.length;
  if (!batch.length || completed <= state.completed) return job;
  // On a gap or overlap, read the complete prefix from the local log, never append a replay.
  const output = offset === state.completed ? job.output + batch.join('') : chunks.slice(0, completed).join('');
  const next = receiveExecution(state, {
    key: state.key, requestId: state.requestId, sequence: state.sequence + 1,
    completed, phase: completed === chunks.length ? 'succeeded' : 'running',
  });
  return next === state ? job : { state: next, chunks, output };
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
                [disabled]="!canAdvance()" [focusOnDisable]="result" (click)="advance()">集計を進める</button>
          </ui-stack>
          <p #result tabindex="-1" role="status" aria-atomic="true">
            件数（申請／添付） <strong data-state>{{ requests().state.completed }}/{{ files().state.completed }}</strong>
            @if (finished()) { 完了。出力を確認できます。 }
          </p>
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-fail emphasis="secondary" tone="normal"
                [disabled]="partial()" [focusOnDisable]="recovery" (click)="fail()">添付02を読取失敗にする</button>
            <button uiAction type="button" data-retry emphasis="primary" tone="normal"
                [disabled]="!partial()" [focusOnDisable]="recovery" (click)="retry()">添付02を再試行</button>
          </ui-stack>
          <p #recovery tabindex="-1" role="status" aria-atomic="true">
            添付の再確認　<span data-result lang="en">{{ recoveryState() }}</span>
            @if (partial()) { 01は確認済みです。02を再試行してください。 }
            @else if (recoveryState() === 'done') { 02の読み取りが完了しました。 }
          </p>
          <div class="jobs">
            <ui-execution-status label="申請" [state]="requests().state" message="申請記号を1件ずつ出力します。">
              <progress aria-label="申請の集計" [max]="requests().chunks.length" [value]="requests().state.completed"></progress>
              <p #stream tabindex="-1" role="status" aria-atomic="true">
                申請記号 @if (recovered()) { 全3件を復元しました。 }
                <code data-text>{{ requests().output }}</code>
              </p>
              <button uiAction type="button" data-gap emphasis="secondary" tone="normal"
                  [disabled]="recovered()" [focusOnDisable]="stream" (click)="recoverGap()">
                Bが欠けた出力を復元
              </button>
            </ui-execution-status>
            <ui-execution-status label="添付" [state]="files().state"
                [message]="partial() ? '02を読み取れず、添付の集計が未完了です。' : '添付番号を2件ずつ出力します。'">
              <progress aria-label="添付の集計" [max]="files().chunks.length" [value]="files().state.completed"></progress>
              <p>添付番号</p>
              <code>{{ files().output }}</code>
            </ui-execution-status>
          </div>
          <figure>
            <svg viewBox="0 0 300 120" role="img" aria-labelledby="dependencies">
              <path d="M50 26 H115 L190 60 H226 M50 94 H115 L190 60 M214 50 L226 60 L214 70" />
              <circle cx="32" cy="26" r="18" [class.complete]="requests().state.phase === 'succeeded'">
                <title>申請 {{ requests().state.completed }} 件</title>
              </circle>
              <circle cx="32" cy="94" r="18" [class.complete]="files().state.phase === 'succeeded'"
                  [class.missing]="partial()">
                <title>添付 {{ files().state.completed }} 件</title>
              </circle>
              <rect x="226" y="36" width="58" height="48" [class.complete]="finished()">
                <title>{{ finished() ? '集計完了' : '集計中' }}</title>
              </rect>
            </svg>
            <figcaption id="dependencies">
              申請（左上）と添付（左下）がそろうと、右の集計が完了します。
              {{ finished() ? '集計が完了しました。' : partial() ? '添付02の再試行が必要です。' : '集計中です。' }}
            </figcaption>
          </figure>
          <ui-execution-status [state]="decision()" label="申請Aの出張計画"
              message="東京から大阪までの往復です。旅費の集計とは別に、出張の可否を審査します。">
            <p #decisionResult tabindex="-1" role="status" aria-atomic="true">
              審査状態　<span lang="en" data-status>{{ status() }}</span>
              承認記録　<span data-count>{{ approvals().size }}</span>件
              @if (status() === 'unknown') { 応答が途切れました。再送せずに承認結果を確認してください。 }
              @else if (status() === 'approved') { 承認済みです。 }
            </p>
            <ui-stack direction="horizontal">
              <button uiAction type="button" data-approve emphasis="primary" tone="normal"
                  [disabled]="!actions().includes('approve')" [focusOnDisable]="decisionResult"
                  (click)="decide('approve')">出張計画を承認</button>
              <button uiAction type="button" data-inspect emphasis="secondary" tone="normal"
                  [disabled]="!actions().includes('inspect')" [focusOnDisable]="decisionResult"
                  (click)="decide('inspect')">承認結果を確認</button>
            </ui-stack>
          </ui-execution-status>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    :host { display: block; min-inline-size: 0; }
    h1, p, figure { margin: 0; }
    svg { display: block; inline-size: 100%; block-size: auto; max-inline-size: var(--ui-size-dialog); }
    path, circle, rect { stroke: var(--ui-color-text); stroke-width: var(--ui-border-focus); fill: none; }
    .complete { fill: var(--ui-color-success); }
    .missing { fill: var(--ui-color-warning); }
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
  readonly requests = signal(start('requests', requestLog.slice(0, 2)));
  readonly recovered = computed(() => this.requests().state.completed === requestLog.length);
  readonly files = signal(start('files', ['01', ' 02']));
  readonly partial = computed(() => this.files().state.phase === 'partial');
  readonly recoveryState = computed(() => this.partial() ? 'partial' :
    this.files().state.operation === 'retry' && this.files().state.phase === 'succeeded' ? 'done' : 'ready');
  readonly canAdvance = computed(() =>
    this.requests().state.phase === 'running' || this.files().state.phase === 'running');
  readonly finished = computed(() =>
    this.requests().state.phase === 'succeeded' && this.files().state.phase === 'succeeded');

  readonly decision = signal(startReview());
  readonly actions = computed(() => executionActions(this.decision(), permissions));
  readonly status = computed(() => this.decision().phase === 'succeeded' ? 'approved' : this.decision().phase);
  readonly approvals = signal<ReadonlyMap<string, number>>(new Map());

  decide(action: 'approve' | 'inspect') {
    const before = this.decision();
    const request = requestExecution(before, { ...before, action }, permissions, before.requestId + 1);
    if (request === before) return;
    this.decision.set(request);
    const { key, operationId } = request;
    if (action === 'approve') {
      // The local record survives a lost acknowledgement. Only one write per application.
      this.approvals.update(entries => entries.has(key) ? entries : new Map(entries).set(key, operationId));
      this.decision.update(current => stopExecutionObservation(current, request));
      return;
    }
    const confirmed = this.approvals().get(key) === operationId;
    this.decision.update(current => receiveExecution(current, {
      ...request, sequence: 1, phase: confirmed ? 'succeeded' : 'unknown', completed: confirmed ? 1 : 0,
    }));
  }

  recoverGap() {
    if (this.recovered()) return;
    const job = this.requests();
    // Observe the extended log in a fresh request. Only A and C arrive on this stream.
    const state = beginExecution(job.state.key, job.state.requestId + 1);
    const first = processBatch({ state, chunks: requestLog, output: '' }, 1, 0);
    this.requests.set(processBatch(first, 1, 2));
  }

  fail() {
    if (this.partial()) return;
    // A separate check can find a missing attachment even after the initial count finished.
    const job = this.files();
    const check = beginExecution(job.state.key, job.state.requestId + 1);
    const state = receiveExecution(check, {
      key: check.key, requestId: check.requestId, sequence: 1, phase: 'partial', completed: 1,
    });
    this.files.set({ ...job, state, output: job.chunks[0] });
  }

  retry() {
    const job = this.files();
    const current = job.state;
    const state = requestExecution(current, { ...current, action: 'retry' }, ['retry'], current.requestId + 1);
    if (state === current) return;
    // Start exactly at the failed offset. The verified prefix is already in the output.
    this.files.set(processBatch({ ...job, state }, 1));
  }

  advance() {
    this.requests.update(job => processBatch(job, 1));
    this.files.update(job => processBatch(job, 2));
  }
}
