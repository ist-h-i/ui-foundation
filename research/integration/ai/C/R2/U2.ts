import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { beginExecution, ExecutionStatus, receiveExecution, requestExecution, stopExecutionObservation } from '../../.ui/generated/angular/execution';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { Stack } from '../../.ui/generated/angular/layout';

let run = 0;

function beginReview() {
  const current = beginExecution('matching-policy', ++run);
  return receiveExecution(current, {
    key: current.key, requestId: current.requestId, sequence: current.sequence + 1, completed: 0, phase: 'review',
  });
}

function makeJob(key: string, chunks: readonly string[], batchSize: number, initialTotal = chunks.length) {
  const total = signal(initialTotal);
  const state = signal(beginExecution(key, ++run));
  const count = computed(() => state().completed);
  const done = computed(() => count() === total());
  const collected = signal<readonly string[]>([]);
  const text = computed(() => collected().join(''));
  const partial = computed(() => state().phase === 'partial');

  function process(batch: readonly string[], current = state()) {
    const missing = batch.findIndex(chunk => !chunk.trim());
    const accepted = missing < 0 ? batch : batch.slice(0, missing);
    const output = [...collected().slice(0, current.completed), ...accepted];
    const update = receiveExecution(current, {
      key, requestId: current.requestId, sequence: current.sequence + 1, completed: output.length,
      phase: missing >= 0 ? 'partial' : output.length === total() ? 'succeeded' : 'running',
    });
    if (update === current) return;
    collected.set(output);
    state.set(update);
  }

  function recover(delivered: readonly number[]) {
    // Each packet refers to a one-based position in the local extraction log.
    const output = [...collected()];
    for (const sequence of delivered) {
      if (sequence <= output.length || sequence > chunks.length) continue;
      if (sequence > output.length + 1) output.push(...chunks.slice(output.length, sequence - 1));
      output.push(chunks[sequence - 1]!);
    }
    if (output.length === count()) return;
    total.set(output.length);
    process(output, beginExecution(key, ++run));
  }

  function next() {
    if (!done() && !partial()) process(chunks.slice(count(), Math.min(total(), count() + batchSize)));
  }

  function checkMissingLast() {
    if (partial()) return;
    state.set(beginExecution(key, ++run));
    process([...chunks.slice(0, -1), '']);
  }

  function retryMissing() {
    const current = state();
    if (!partial()) return;
    const pending = requestExecution(current, {
      key, requestId: current.requestId, sequence: current.sequence, action: 'retry',
    }, ['retry'], ++run);
    if (pending === current) return;
    state.set(pending);
    process(chunks.slice(current.completed));
  }

  return { state, count, done, text, partial, total, next, recover, checkMissingLast, retryMissing };
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Stack, ExecutionStatus, ProgressBar],
  styles: `
    output { display: inline-block; min-inline-size: var(--ui-size-icon); min-block-size: var(--ui-text-body); }
    svg { inline-size: 100%; max-inline-size: var(--ui-size-dialog); display: block; }
    path, rect { stroke: var(--ui-color-border); stroke-width: var(--ui-border-control); fill: none; }
    rect { fill: var(--ui-color-surface); }
    rect.failed { fill: var(--ui-color-error-surface); stroke: var(--ui-color-danger); }
    text { fill: var(--ui-color-text); font-size: var(--ui-text-small); text-anchor: middle; }
  `,
  template: `
    <main lang="ja" data-ui-profile="guided">
      <ui-stack>
        <h1 uiTypography="page-title">申請番号と添付番号の抽出</h1>
        <p role="status">抽出件数（申請／添付）　<strong data-state>{{ forms.count() }}/{{ files.count() }}</strong></p>
        <ui-stack direction="horizontal">
          <button uiAction type="button" emphasis="primary" tone="normal" data-next
              [disabled]="forms.done() && (files.done() || files.partial())" (click)="next()">
            {{ forms.done() && files.done() ? 'すべて抽出済み' : '次のまとまりを抽出' }}
          </button>
        </ui-stack>
        <figure>
          <svg viewBox="0 0 320 110" role="img" [attr.aria-label]="'申請番号と添付番号の抽出後に照合。' + matchStatus()">
            <path d="M125 26 H158 V55 H194 M125 84 H158 V55 M184 49 L194 55 L184 61" />
            <rect x="2" y="5" width="123" height="42" />
            <text x="63" y="31">申請 {{ forms.count() }}/{{ forms.total() }}</text>
            <rect x="2" y="63" width="123" height="42" [class.failed]="files.partial()" />
            <text x="63" y="89">添付 {{ files.count() }}/{{ files.total() }}</text>
            <rect x="195" y="34" width="123" height="42" />
            <text x="256" y="60">{{ matchStatus() }}</text>
          </svg>
          <figcaption>両方の抽出が終わると番号を照合できます。</figcaption>
        </figure>
        <section aria-label="申請の処理">
          <ui-execution-status label="申請番号" [state]="forms.state()"
              [message]="forms.done() ? '申請番号をすべて抽出しました。' : '申請は1件ずつ抽出します。'" />
          <ui-progress-bar controlId="form-progress" label="申請の進捗" [value]="forms.count()" [total]="forms.total()" />
          <p>申請番号の出力　<output data-text aria-label="申請番号">{{ forms.text() }}</output></p>
          <button uiAction type="button" data-gap (click)="forms.recover([1, 3])">
            申請 A と C を受信し、抜けた B を抽出記録から補う
          </button>
        </section>
        <section aria-label="添付の処理">
          <ui-execution-status label="添付番号" [state]="files.state()"
              [message]="files.partial() ? 'X は抽出済みです。欠けていた Y だけを再処理できます。' :
                files.done() ? '添付番号をすべて抽出しました。' : '添付は2件ずつ抽出します。'" />
          <ui-progress-bar controlId="file-progress" label="添付の進捗" [value]="files.count()" [total]="files.total()" />
          <p>添付番号の出力　<output aria-label="添付番号">{{ files.text() }}</output></p>
          <p role="status">添付の再処理　<strong data-result>{{ result() }}</strong></p>
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-fail [disabled]="files.partial()" (click)="files.checkMissingLast()">
              添付番号 Y が欠けたデータを検査
            </button>
            <button uiAction type="button" data-retry [disabled]="!files.partial()" (click)="files.retryMissing()">
              Y だけを再処理
            </button>
          </ui-stack>
        </section>
        <section aria-labelledby="policy">
          <h2 id="policy" uiTypography="section-title">照合方法の承認</h2>
          <p>申請と添付の両方を抽出できた場合に限り、番号を照合する方針を承認します。</p>
          <ui-execution-status label="照合方針" [state]="decision()"
              [message]="status() === 'unknown' ? '承認の応答を受信できませんでした。元の承認結果を確認してください。' :
                  status() === 'approved' ? '承認済みです。' : '照合方針を確認してください。'" />
          <p role="status">承認状況　<strong data-status>{{ status() }}</strong></p>
          <p>承認記録　<output data-count>{{ approvals().length }}</output> 件</p>
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-approve [disabled]="status() !== 'review'"
                (click)="decide('approve')">照合方針を承認</button>
            <button uiAction type="button" data-inspect [disabled]="status() !== 'unknown'"
                (click)="decide('inspect')">承認結果を確認</button>
          </ui-stack>
        </section>
        <ui-form-field label="照合メモ" controlId="job-note">
          <input id="job-note" data-note uiFieldControl type="text">
        </ui-form-field>
      </ui-stack>
    </main>
  `,
})
export class AppComponent {
  readonly forms = makeJob('forms', ['A', 'B', 'C'], 1, 2);
  readonly files = makeJob('attachments', ['X', 'Y'], 2);

  readonly decision = signal(beginReview());
  readonly approvals = signal<readonly number[]>([]);
  readonly status = computed(() => this.decision().phase === 'succeeded' ? 'approved' : this.decision().phase);
  readonly result = computed(() => this.files.partial() ? 'partial' :
    this.files.done() && this.files.state().operation === 'retry' ? 'done' : 'ready');
  readonly matchStatus = computed(() => this.files.partial() ? '添付エラー' :
    this.forms.done() && this.files.done() ? '照合可能' : '抽出待ち');

  decide(action: 'approve' | 'inspect') {
    const current = this.decision();
    if (action === 'approve' ? current.phase !== 'review' || this.approvals().length > 0 : current.phase !== 'unknown') return;
    const { key, requestId, sequence } = current;
    const pending = requestExecution(current, { key, requestId, sequence, action }, [action], ++run);
    if (pending === current) return;
    this.decision.set(pending);
    if (action === 'approve') {
      this.approvals.update(log => [...log, pending.operationId]);
      this.decision.set(stopExecutionObservation(pending, { key, requestId: pending.requestId }));
      return;
    }
    const recorded = this.approvals().includes(pending.operationId);
    this.decision.set(receiveExecution(pending, {
      key, requestId: pending.requestId, sequence: pending.sequence + 1,
      completed: recorded ? 1 : 0, phase: recorded ? 'succeeded' : 'unknown',
    }));
  }

  next() {
    this.forms.next();
    this.files.next();
  }
}
