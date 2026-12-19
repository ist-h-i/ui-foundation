import { Component, ElementRef, afterRenderEffect, computed, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { ExecutionStatus, beginExecution, receiveExecution, requestExecution, type ExecutionState } from '../../.ui/generated/angular/execution';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';

interface Job {
  label: string;
  state: ExecutionState;
  chunks: readonly string[];
  batchSize: number;
  text: string;
  check?: ExecutionState;
}

function advance(job: Job): Job {
  const state = job.state;
  if (state.phase !== 'running') return job;
  const batch = job.chunks.slice(state.completed, state.completed + job.batchSize);
  const completed = state.completed + batch.length;
  const next = receiveExecution(state, {
    key: state.key, requestId: state.requestId, sequence: state.sequence + 1,
    completed, phase: completed === job.chunks.length ? 'succeeded' : 'running',
  });
  if (next === state) return job;
  return { ...job, state: next, text: job.text + batch.join('') };
}

// Validate the remaining attachments locally, keeping the confirmed prefix on retry.
function checkFiles(job: Job, request: ExecutionState, available: readonly string[]): Job {
  let completed = request.completed;
  for (const file of job.chunks.slice(completed)) {
    if (!available.includes(file)) break;
    completed++;
  }
  const check = receiveExecution(request, {
    key: request.key, requestId: request.requestId, sequence: request.sequence + 1,
    completed, phase: completed === job.chunks.length ? 'succeeded' : 'partial',
  });
  return { ...job, check };
}

interface Branch {
  points: number[];
  phase: ExecutionState['phase'];
}

class Dependencies {
  private version = 0;

  async render(canvas: HTMLCanvasElement, branches: readonly Branch[]) {
    const version = ++this.version;
    canvas.hidden = true;
    try {
      const { default: Konva } = await import('konva');
      if (version !== this.version || !canvas.isConnected) return;
      const context = canvas.getContext('2d');
      const span = canvas.parentElement?.clientWidth;
      if (!context || !span) return;
      const css = getComputedStyle(canvas);
      const scene = new Konva.Group();
      try {
        for (const branch of branches) {
          const role = branch.phase === 'partial' ? 'danger' : branch.phase === 'succeeded' ? 'success' : 'muted';
          const color = css.getPropertyValue('--ui-color-' + role).trim() || css.color;
          scene.add(new Konva.Arrow({
            points: branch.points, stroke: color, fill: color, strokeWidth: 2, pointerLength: 6, pointerWidth: 6,
          }));
        }
        const image = scene.toCanvas({ x: 0, y: 0, width: 200, height: 60, pixelRatio: devicePixelRatio * span / 200 });
        canvas.width = image.width;
        canvas.height = image.height;
        context.drawImage(image, 0, 0);
        canvas.hidden = false;
      } finally {
        scene.destroy();
      }
    } catch {
      if (version === this.version) canvas.hidden = true;
    }
  }

  destroy() { this.version++; }
}

// Display only final receipts. No wall clock or decisions are needed to read a local batch.
class ResultCards {
  private root: import('react-dom/client').Root | undefined;
  private revision = 0;

  async render(host: HTMLDivElement, jobs: readonly Job[]) {
    const revision = ++this.revision;
    const completed = jobs.filter(job => job.state.phase === 'succeeded');
    if (!completed.length) return;
    try {
      const [{ createElement }, { createRoot }, { ToolCallCard }] = await Promise.all([
        import('react'), import('react-dom/client'), import('../../vendor/affectui/components/tool-call-card'),
      ]);
      if (!host.isConnected || revision !== this.revision) return;
      const root = this.root ??= createRoot(host);
      root.render(completed.map(job => createElement(ToolCallCard, {
        key: job.state.key, name: job.label, status: 'success' as const,
        summary: '読み取りが完了したデータの内訳',
        result: { '受信順': job.chunks, '出力': job.text },
      })));
    } catch {
      if (revision === this.revision) this.destroy();
    }
  }

  destroy() {
    this.revision++;
    this.root?.unmount();
    this.root = undefined;
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, Typography, ExecutionStatus, FormField, FieldControl],
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">申請データの読み取り</h1>
      <p role="status">本文と添付の読取件数 <strong data-state>{{ jobs()[0].state.completed }}/{{ jobs()[1].state.completed }}</strong></p>
      <button uiAction type="button" emphasis="primary" data-next [disabled]="done()" (click)="next()">
        {{ done() ? 'すべて読み取り済み' : '次のデータを読み取る' }}
      </button>
      <section aria-label="添付の照合">
        <p role="status">添付の照合 <strong data-result>{{ result() }}</strong></p>
        @if (result() === 'partial') {
          <p>添付 C は確認済みです。添付 D が不足したため、D だけを補って再確認できます。</p>
        } @else if (result() === 'done') {
          <p>添付 C と D の照合が完了しました。</p>
        }
        <div class="actions">
          <button type="button" uiAction data-fail [disabled]="result() !== 'ready'" (click)="fail()">添付 D がない場合を確認</button>
          <button type="button" uiAction data-retry [disabled]="result() !== 'partial'" (click)="retry()">添付 D だけ再試行</button>
        </div>
      </section>
      @for (job of jobs(); track job.state.key; let first = $first) {
        <section [attr.aria-label]="job.label">
          <ui-execution-status [label]="job.check ? '添付の照合' : job.label" [state]="job.check ?? job.state"
            [message]="(job.check ?? job.state).completed + ' 件 / 全 ' + job.chunks.length + ' 件'" />
          <progress [attr.aria-label]="job.label + 'の進捗'" [value]="job.state.completed" [max]="job.chunks.length"></progress>
          <p aria-live="polite">出力 <code [attr.data-text]="first ? '' : null">{{ job.text }}</code>
            @if (!job.text) { <span>未読</span> }
          </p>
        </section>
      }
      <figure>
        <figcaption>本文と添付の両方を確認して申請をまとめます。</figcaption>
        <div class="nodes">
          @for (job of jobs(); track job.state.key) {
            <span>{{ job.label }} · {{ (job.check ?? job.state).completed }}/{{ job.chunks.length }}</span>
          }
        </div>
        <div class="graph" aria-hidden="true">
          <canvas hidden #paths></canvas>
          <svg viewBox="0 0 200 60">
            @for (branch of branches(); track $index) {
              <polyline [attr.points]="branch.points.join(' ')" [class.failed]="branch.phase === 'partial'" />
            }
          </svg>
        </div>
        <p>{{ result() === 'partial' ? '添付の復旧待ち' : done() ? '申請データが揃いました' : '読み取り待ち' }}</p>
      </figure>
      <ui-form-field controlId="note" label="照合メモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
      <div #receipts class="receipts"></div>
    </main>
  `,
  styles: `
    main, section, .receipts { display: grid; gap: var(--ui-space-control-gap); }
    main { padding: var(--ui-space-page); gap: var(--ui-space-section); max-inline-size: var(--ui-size-content); margin-inline: auto; }
    h1, p { margin: 0; }
    button { justify-self: start; }
    progress { inline-size: 100%; }
    .actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-control-gap); }
    figure { margin: 0; max-inline-size: var(--ui-size-drawer-inline); text-align: center; }
    .nodes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: var(--ui-space-field); }
    .graph { position: relative; }
    canvas { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; }
    svg { display: block; inline-size: 100%; stroke: var(--ui-color-muted); fill: none; }
    canvas:not([hidden]) + svg { visibility: hidden; }
    .failed { stroke: var(--ui-color-danger); }
    code { font-family: var(--ui-font-code); }
    .receipts { --aui-font: var(--ui-font-body); --aui-ink: var(--ui-color-text); --aui-muted: var(--ui-color-muted);
      --aui-surface: var(--ui-color-surface); --aui-focus: var(--ui-color-focus); --aui-border: var(--ui-color-border); }
  `,
})
export class AppComponent {
  readonly note = signal('');
  readonly jobs = signal<readonly [Job, Job]>([
    { label: '本文', state: beginExecution('body', 1), chunks: ['A', 'B'], batchSize: 1, text: '' },
    { label: '添付', state: beginExecution('files', 1), chunks: ['C', 'D'], batchSize: 2, text: '' },
  ]);
  readonly done = computed(() => this.jobs().every(job => job.state.phase === 'succeeded'));
  readonly result = computed(() => {
    const check = this.jobs()[1].check;
    return !check ? 'ready' : check.phase === 'succeeded' ? 'done' : 'partial';
  });
  readonly branches = computed<readonly Branch[]>(() => this.jobs().map((job, index) => ({
    points: index === 0 ? [50, 0, 50, 20, 98, 56] : [150, 0, 150, 20, 102, 56],
    phase: (job.check ?? job.state).phase,
  })));
  private readonly paths = viewChild.required<ElementRef<HTMLCanvasElement>>('paths');
  private readonly dependencies = new Dependencies();
  private readonly host = viewChild.required<ElementRef<HTMLDivElement>>('receipts');
  private readonly cards = new ResultCards();

  constructor() {
    afterRenderEffect(() => { void this.dependencies.render(this.paths().nativeElement, this.branches()); });
    afterRenderEffect(() => { void this.cards.render(this.host().nativeElement, this.jobs()); });
  }

  next() {
    if (!this.done()) this.jobs.update(([body, files]) => [advance(body), advance(files)]);
  }

  fail() {
    const [body, files] = this.jobs();
    if (files.check) return;
    const read = advance(files);
    const request = beginExecution('attachment-check', 1);
    this.jobs.set([body, checkFiles(read, request, read.chunks.slice(0, 1))]);
  }

  retry() {
    const [body, files] = this.jobs();
    const prior = files.check;
    if (prior?.phase !== 'partial') return;
    const request = requestExecution(prior, { ...prior, action: 'retry' }, ['retry'], prior.requestId + 1);
    if (prior === request) return;
    this.jobs.set([body, { ...files, check: request }]);
    this.jobs.set([body, checkFiles(files, request, files.chunks.slice(prior.completed))]);
  }

  ngOnDestroy() { this.dependencies.destroy(); this.cards.destroy(); }
}
