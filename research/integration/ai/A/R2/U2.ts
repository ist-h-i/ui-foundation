import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { ExecutionStatus, beginExecution, receiveExecution, requestExecution, stopExecutionObservation, type ExecutionState } from '../../.ui/generated/angular/execution';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import { createDrawingState, makeDrawingConnection, makeDrawingObject, newDrawingPage } from '../../.ui/generated/angular/drawing-model';

interface Job {
  label: string;
  state: ExecutionState;
  chunks: readonly string[];
  batch: number;
  text: string;
}

const requests = ['A', 'B', 'C'] as const;

function receiveChunk(job: Job, completed: number): Job {
  const { state, chunks } = job;
  if (state.phase !== 'running' && state.phase !== 'retrying') return job;
  if (completed <= state.completed || completed > chunks.length) return job;
  // The local source can replay a missing range before we append the arriving chunk.
  const missing = chunks.slice(state.completed, completed - 1);
  const next = [...missing, chunks[completed - 1]!];
  const updated = receiveExecution(state, {
    key: state.key, requestId: state.requestId, sequence: state.sequence + 1,
    completed, phase: completed === chunks.length ? 'succeeded' : 'running',
  });
  if (updated === state) return job;
  return { ...job, state: updated, text: job.text + next.join('') };
}

function advance(job: Job): Job {
  return receiveChunk(job, Math.min(job.state.completed + job.batch, job.chunks.length));
}

function reviewAccess(): ExecutionState {
  const state = beginExecution('read-access', 1);
  return receiveExecution(state, {
    key: state.key, requestId: state.requestId, sequence: 1, phase: 'review', completed: 0,
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, ExecutionStatus,
    ProgressBar, Container, Stack, DrawingSurface],
  template: `
    <main lang="ja">
      <ui-container>
        <ui-stack>
          <h1 uiTypography="page-title">申請データの読み出し</h1>
          <ui-form-field controlId="note" label="照合メモ">
            <input uiFieldControl type="text" id="note" data-note />
          </ui-form-field>
          <p role="status">申請番号と部署番号の処理件数　<strong data-state>{{ counts() }}</strong></p>
          <ui-stack direction="horizontal">
            <button uiAction type="button" emphasis="primary" tone="normal" data-next
              [disabled]="!canAdvance()" (click)="next()">次のデータを読み出す</button>
            <button uiAction type="button" data-gap (click)="recoverGap()">
              申請番号の3件目を受信して抜けた番号を補う
            </button>
            <button uiAction type="button" data-fail [disabled]="result() === 'partial'"
              (click)="omitLast()">部署番号の2件目を欠損にする</button>
            <button uiAction type="button" data-retry [disabled]="result() !== 'partial'"
              (click)="retry()">欠損した部署番号だけ再読込</button>
          </ui-stack>
          <p role="status">部署番号の復旧　<code data-result>{{ result() }}</code>
            @switch (result()) {
              @case ('partial') { 2件目が未取得です。欠損した番号を再読込できます。 }
              @case ('done') { 2件目の復旧が完了しました。 }
              @default { 復旧対象はありません。 }
            }
          </p>
          @for (job of jobs(); track job.state.key; let first = $first) {
            <section [attr.aria-label]="job.label">
              <ui-execution-status [label]="job.label" [state]="job.state"
                [message]="message(job)" />
              <ui-progress-bar [controlId]="job.state.key" [label]="job.label + 'の処理件数'"
                [value]="job.state.completed" [total]="job.chunks.length" />
              <p aria-live="polite">出力　<code [attr.data-text]="first ? '' : null">{{ job.text }}</code>
                @if (!job.text) { <span>未出力</span> }
              </p>
            </section>
          }
          <section aria-labelledby="decision">
            <ui-stack>
              <h2 id="decision" uiTypography="section-title">担当者への照合結果の開示</h2>
              <p>担当者が照合結果を閲覧できるようにするか、判断してください。</p>
              <ui-execution-status label="閲覧の承認" [state]="decision()" [message]="decisionMessage()" />
              <p role="status">承認状況　<code data-status>{{ status() }}</code></p>
              <ui-stack direction="horizontal">
                <button uiAction type="button" data-approve emphasis="primary" tone="normal"
                  [disabled]="status() !== 'review'" (click)="approve()">閲覧を承認する</button>
                <button uiAction type="button" data-inspect [disabled]="status() !== 'unknown'"
                  (click)="inspect()">承認結果を照会する</button>
              </ui-stack>
              <p>処理記録上の承認回数　<output data-count>{{ approvals().size }}</output> 回</p>
            </ui-stack>
          </section>
          <h2 uiTypography="section-title">照合に必要なデータ</h2>
          <p>申請番号と部署番号が両方そろうと照合できます。</p>
          <ui-drawing-surface [state]="graph()" readonly label="申請番号と部署番号から照合に進む依存関係" />
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly jobs = signal<readonly Job[]>([
    { label: '申請番号', state: beginExecution('requests', 1), chunks: requests.slice(0, 2), batch: 1, text: '' },
    { label: '部署番号', state: beginExecution('departments', 1), chunks: ['K', 'L'], batch: 2, text: '' },
  ]);
  readonly decision = signal(reviewAccess());
  readonly approvals = signal<ReadonlySet<number>>(new Set<number>());
  readonly status = computed(() => {
    const phase = this.decision().phase;
    return phase === 'succeeded' ? 'approved' : phase === 'review' ? 'review' : 'unknown';
  });
  readonly decisionMessage = computed(() => {
    switch (this.status()) {
      case 'review': return '閲覧の承認待ちです。';
      case 'unknown': return '承認の応答が届きませんでした。同じ操作の結果を照会してください。';
      case 'approved': return '承認を確認しました。担当者が結果を閲覧できます。';
    }
  });
  readonly counts = computed(() => this.jobs().map(job => job.state.completed).join('/'));
  readonly canAdvance = computed(() => this.jobs().some(job => job.state.phase === 'running'));
  readonly result = computed(() => {
    const { state } = this.jobs()[1]!;
    if (state.phase === 'partial') return 'partial';
    return state.phase === 'succeeded' && state.operation === 'retry' ? 'done' : 'ready';
  });
  readonly graph = computed(() => {
    const page = newDrawingPage('照合に必要なデータ');
    const layer = page.layers[0]!.id;
    const nodes = this.jobs().map((job, index) => makeDrawingObject('roundRect', layer,
      { x: 5, y: 5 + index * 90, width: 120, height: 50 },
      { name: job.label, text: job.label + ' ' + job.state.completed + '/' + job.chunks.length }));
    const ready = this.jobs().every(job => job.state.phase === 'succeeded');
    const match = makeDrawingObject('roundRect', layer, { x: 165, y: 50, width: 90, height: 50 },
      { name: '照合', text: ready ? '照合可能' : '照合待ち' });
    const connections = nodes.map(node => makeDrawingConnection(node.id, match.id, layer,
      { start: 'right', end: 'left', endMarker: 'arrow' }));
    return createDrawingState({ version: 1, pages: [
      { ...page, width: 260, height: 150, margin: 0, objects: [...nodes, match], connections },
    ] });
  });

  message(job: Job): string {
    if (job.state.phase === 'partial') return '1件目は保持しています。2件目だけ再読込してください。';
    return job.state.phase === 'succeeded' ? '全件読み出しました。' : '次の操作で読み出しを進めます。';
  }

  approve(): void {
    const current = this.decision();
    if (current.phase !== 'review' || this.approvals().size !== 0) return;
    const sending = requestExecution(current, { ...current, action: 'approve' },
      ['approve'], current.requestId + 1);
    if (sending === current) return;
    this.decision.set(sending);
    // The local operation commits, but its observer disconnects before confirmation.
    this.approvals.set(new Set([sending.operationId]));
    this.decision.set(stopExecutionObservation(sending, sending));
  }

  inspect(): void {
    const current = this.decision();
    if (current.phase !== 'unknown') return;
    const lookup = requestExecution(current, { ...current, action: 'inspect' },
      ['inspect'], current.requestId + 1);
    if (lookup === current) return;
    this.decision.set(lookup);
    const found = this.approvals().has(lookup.operationId);
    this.decision.set(receiveExecution(lookup, {
      key: lookup.key, requestId: lookup.requestId, sequence: lookup.sequence + 1,
      phase: found ? 'succeeded' : 'unknown', completed: found ? 1 : current.completed,
    }));
  }

  recoverGap(): void {
    const [first, other] = this.jobs();
    if (!first || !other || first.state.completed >= requests.length) return;
    let state = first.state;
    if (state.phase === 'succeeded') {
      // Extend the completed two-item snapshot without losing its confirmed prefix.
      const run = beginExecution(state.key, state.requestId + 1);
      state = receiveExecution(run, {
        key: run.key, requestId: run.requestId, sequence: 1, phase: 'running', completed: state.completed,
      });
    }
    const extended = { ...first, state, chunks: requests };
    const recovered = receiveChunk(receiveChunk(extended, 1), 3);
    this.jobs.set([recovered, other]);
  }

  omitLast(): void {
    if (this.result() === 'partial') return;
    const [first, second] = this.jobs();
    if (!first || !second) return;
    const run = beginExecution(second.state.key, second.state.requestId + 1);
    const state = receiveExecution(run, {
      key: run.key, requestId: run.requestId, sequence: 1, phase: 'partial', completed: 1,
    });
    this.jobs.set([first, { ...second, state, text: second.chunks[0]! }]);
  }

  retry(): void {
    const [first, second] = this.jobs();
    if (!first || !second || second.state.phase !== 'partial') return;
    const { key, requestId, sequence } = second.state;
    const state = requestExecution(second.state, { key, requestId, sequence, action: 'retry' },
      ['retry'], requestId + 1);
    if (state === second.state) return;
    this.jobs.set([first, advance({ ...second, state })]);
  }

  next(): void {
    this.jobs.update(jobs => jobs.map(advance));
  }
}
