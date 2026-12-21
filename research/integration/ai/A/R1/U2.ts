import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { ExecutionStatus, beginExecution, receiveExecution, requestExecution, type ExecutionState } from '../../.ui/generated/angular/execution';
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

function advance(job: Job): Job {
  const { state, chunks } = job;
  if (state.phase !== 'running' && state.phase !== 'retrying') return job;
  if (state.completed === chunks.length) return job;
  const next = chunks.slice(state.completed, state.completed + job.batch);
  const completed = state.completed + next.length;
  const updated = receiveExecution(state, {
    key: state.key, requestId: state.requestId, sequence: state.sequence + 1,
    completed, phase: completed === chunks.length ? 'succeeded' : 'running',
  });
  if (updated === state) return job;
  return { ...job, state: updated, text: job.text + next.join('') };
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
    { label: '申請番号', state: beginExecution('requests', 1), chunks: ['A', 'B'], batch: 1, text: '' },
    { label: '部署番号', state: beginExecution('departments', 1), chunks: ['K', 'L'], batch: 2, text: '' },
  ]);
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
