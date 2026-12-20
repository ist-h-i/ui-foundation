import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import {
  beginExecution, ExecutionStatus, receiveExecution, requestExecution, stopExecutionObservation,
} from '../../.ui/generated/angular/execution';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { Container, Stack } from '../../.ui/generated/angular/layout';

class LocalJob {
  readonly state;
  readonly source;
  readonly text = signal('');

  constructor(readonly key: string, readonly label: string, source: string, private readonly batch: number) {
    this.state = signal(beginExecution(key, 1));
    this.source = signal(source);
  }

  advance() {
    const before = this.state();
    if (before.phase !== 'running' && before.phase !== 'retrying') return;
    const chunk = this.source().slice(before.completed, before.completed + this.batch);
    if (!chunk) return;
    const completed = before.completed + chunk.length;
    const next = receiveExecution(before, {
      key: this.key, requestId: before.requestId, sequence: before.sequence + 1, completed,
      phase: completed === this.source().length ? 'succeeded' : 'running',
    });
    if (next === before) return;
    this.text.update(previous => previous + chunk);
    this.state.set(next);
  }

  // A fresh subscription can miss a chunk. Replace the prefix from the complete
  // local record on a sequence gap, then publish the recovered snapshot once.
  recover(snapshot: string, missing: number) {
    if (this.text() === snapshot) return;
    let state = beginExecution(this.key, this.state().requestId + 1);
    let text = '';
    for (let sequence = 1; sequence <= snapshot.length; sequence++) {
      if (sequence === missing) continue;
      const next = receiveExecution(state, {
        key: this.key, requestId: state.requestId, sequence, completed: sequence,
        phase: sequence === snapshot.length ? 'succeeded' : 'running',
      });
      if (next === state) return;
      text = sequence === state.sequence + 1 ? text + snapshot[sequence - 1] : snapshot.slice(0, sequence);
      state = next;
    }
    if (state.phase !== 'succeeded') return;
    this.source.set(snapshot);
    this.text.set(text);
    this.state.set(state);
  }

  // A truncated local import is a new operation even if the previous one succeeded.
  importPartial() {
    if (this.state().phase === 'partial') return;
    const request = beginExecution(this.key, this.state().requestId + 1);
    const available = this.source().slice(0, -1);
    this.text.set(available);
    this.state.set(receiveExecution(request, {
      key: this.key, requestId: request.requestId, sequence: 1, completed: available.length, phase: 'partial',
    }));
  }

  retryMissing() {
    const before = this.state();
    const next = requestExecution(before, { ...before, action: 'retry' }, ['retry'], before.requestId + 1);
    if (next === before) return;
    this.state.set(next);
    this.advance();
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, ExecutionStatus, ProgressBar, Container, Stack],
  styles: `
    code { display: inline-block; min-inline-size: var(--ui-size-icon); min-block-size: var(--ui-text-body);
      font-family: var(--ui-font-code); background: var(--ui-color-background); }
    figure { margin: 0; }
    svg { display: block; inline-size: 100%; max-block-size: var(--ui-size-grid-item); }
    rect { fill: var(--ui-color-surface); stroke: var(--ui-color-border); stroke-width: var(--ui-border-control); }
    rect.failed { fill: var(--ui-color-warning-surface); stroke: var(--ui-color-warning); }
    path { fill: none; stroke: var(--ui-color-text); stroke-width: var(--ui-border-focus); }
    text { text-anchor: middle; fill: var(--ui-color-text); font-size: var(--ui-text-body); }
  `,
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">申請と添付書類のID抽出</h1>
        <ui-form-field controlId="job-note" label="作業メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p>抽出件数（申請／添付書類）　<output data-state>{{ counts() }}</output></p>
        <ui-stack [wrap]="false" gap="compact">
          <button uiAction type="button" emphasis="primary" data-next [disabled]="!canAdvance()" (click)="advance()">
            {{ done() ? 'すべて抽出済み' : '次のIDを抽出する' }}
          </button>
          @for (job of jobs; track job.key) {
            <ui-execution-status [state]="job.state()" [label]="job.label"
              [message]="job.state().phase === 'partial' ? '書類Yの抽出に失敗しました。書類Xの結果は保持しています。'
                : job.label + 'は全部で' + job.source().length + '件です。'">
              <ui-progress-bar [controlId]="job.key" [label]="job.label + 'の抽出状況'" [showLabel]="false"
                [total]="job.source().length" [value]="job.state().completed" presentation="inline" />
              <div>抽出したID　<code [attr.data-text]="$first ? '' : null">{{ job.text() }}</code></div>
              @if (job === requests) {
                <button uiAction type="button" data-gap (click)="requests.recover(fullList, 2)">
                  申請Bが届かなかった一覧を全件復元
                </button>
              } @else {
                <p>添付書類の復旧状況　<output lang="en" data-result>{{ result() }}</output></p>
                <ui-stack direction="horizontal" gap="compact">
                  <button uiAction type="button" data-fail (click)="files.importPartial()"
                    [disabled]="result() === 'partial'">書類Yが欠けた一覧を読み込む</button>
                  <button uiAction type="button" data-retry (click)="files.retryMissing()"
                    [disabled]="result() !== 'partial'">書類Yだけ再抽出</button>
                </ui-stack>
              }
            </ui-execution-status>
          }
          <figure>
            <svg viewBox="0 0 400 170" role="img" aria-label="申請と添付書類のID抽出が揃うと照合できます">
              <path d="M165 40 H195 L226 85 H251 M165 130 H195 L226 85 M240 75 L251 85 L240 95"/>
              <rect x="5" y="10" width="160" height="60"/>
              <rect x="5" y="100" width="160" height="60" [class.failed]="result() === 'partial'"/>
              <rect x="253" y="55" width="142" height="60"/>
              <text x="85" y="46">申請 {{ jobs[0].state().completed }} 件</text>
              <text x="85" y="136">書類 {{ files.state().completed }} 件</text>
              <text x="324" y="91">{{ done() ? '照合可能' : '照合待ち' }}</text>
            </svg>
            <figcaption>申請と添付書類のIDが全件揃うと、照合に進めます。</figcaption>
          </figure>
          <ui-execution-status label="照合方法の承認" [state]="decision()"
            [message]="status() === 'unknown' ? '応答が届いていません。再承認せずに、今回の結果を確認してください。'
              : status() === 'approved' ? '承認を確認しました。' : '申請と添付書類をIDで照合する方法を承認します。'">
            <p>承認状態　<output lang="en" data-status>{{ status() }}</output></p>
            <p>承認の実行回数　<output data-count>{{ approvals().length }}</output> 回</p>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="button" data-approve emphasis="primary" [disabled]="status() !== 'review'"
                (click)="decide('approve')">照合方法を承認</button>
              <button uiAction type="button" data-inspect [disabled]="status() !== 'unknown'"
                (click)="decide('inspect')">承認結果を確認</button>
            </ui-stack>
          </ui-execution-status>
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly files = new LocalJob('files', '添付書類', 'XY', 2);
  readonly requests = new LocalJob('requests', '申請', 'AB', 1);
  readonly fullList = 'ABC';
  readonly jobs = [this.requests, this.files];
  readonly counts = computed(() => this.jobs.map(job => job.state().completed).join('/'));
  readonly canAdvance = computed(() => this.jobs.some(job => job.state().phase === 'running'));
  readonly done = computed(() => this.jobs.every(job => job.state().phase === 'succeeded'));
  readonly result = computed(() => {
    const state = this.files.state();
    if (state.phase === 'partial') return 'partial';
    return state.operation === 'retry' && state.phase === 'succeeded' ? 'done' : 'ready';
  });

  readonly approvals = signal<readonly number[]>([]);
  readonly decision = signal(receiveExecution(beginExecution('method', 1), {
    key: 'method', requestId: 1, sequence: 1, phase: 'review', completed: 0,
  }));
  readonly status = computed(() => this.decision().phase === 'succeeded' ? 'approved' : this.decision().phase);

  advance() {
    this.jobs.forEach(job => job.advance());
  }

  decide(action: 'approve' | 'inspect') {
    const before = this.decision();
    const next = requestExecution(before, { ...before, action }, ['approve', 'inspect'], before.requestId + 1);
    if (next === before) return;
    this.decision.set(next);
    if (action === 'approve') {
      // Record the local decision, then lose observation before acknowledgement.
      if (!this.approvals().length) this.approvals.set([next.operationId]);
      this.decision.update(current => stopExecutionObservation(current, next));
    } else if (this.approvals().includes(next.operationId)) {
      this.decision.update(current => receiveExecution(current, {
        key: next.key, requestId: next.requestId, sequence: 1, phase: 'succeeded', completed: 1,
      }));
    } else {
      this.decision.update(current => stopExecutionObservation(current, next));
    }
  }
}
