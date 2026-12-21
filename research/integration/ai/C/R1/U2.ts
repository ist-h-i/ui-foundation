import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { beginExecution, ExecutionStatus, receiveExecution, requestExecution } from '../../.ui/generated/angular/execution';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { Stack } from '../../.ui/generated/angular/layout';

let run = 0;

function makeJob(key: string, chunks: readonly string[], batchSize: number) {
  const state = signal(beginExecution(key, ++run));
  const count = computed(() => state().completed);
  const done = computed(() => count() === chunks.length);
  const text = computed(() => chunks.slice(0, count()).join(''));
  const partial = computed(() => state().phase === 'partial');

  function process(batch: readonly string[]) {
    const current = state();
    const missing = batch.findIndex(chunk => !chunk.trim());
    const completed = current.completed + (missing < 0 ? batch.length : missing);
    state.set(receiveExecution(current, {
      key, requestId: current.requestId, sequence: current.sequence + 1, completed,
      phase: missing >= 0 ? 'partial' : completed === chunks.length ? 'succeeded' : 'running',
    }));
  }

  function next() {
    if (!done() && !partial()) process(chunks.slice(count(), count() + batchSize));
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

  return { state, count, done, text, partial, total: chunks.length, next, checkMissingLast, retryMissing };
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
            <text x="63" y="31">申請 {{ forms.count() }}/{{ forms.total }}</text>
            <rect x="2" y="63" width="123" height="42" [class.failed]="files.partial()" />
            <text x="63" y="89">添付 {{ files.count() }}/{{ files.total }}</text>
            <rect x="195" y="34" width="123" height="42" />
            <text x="256" y="60">{{ matchStatus() }}</text>
          </svg>
          <figcaption>両方の抽出が終わると番号を照合できます。</figcaption>
        </figure>
        <section aria-label="申請の処理">
          <ui-execution-status label="申請番号" [state]="forms.state()"
              [message]="forms.done() ? '申請番号をすべて抽出しました。' : '申請は1件ずつ抽出します。'" />
          <ui-progress-bar controlId="form-progress" label="申請の進捗" [value]="forms.count()" [total]="forms.total" />
          <p>申請番号の出力　<output data-text aria-label="申請番号">{{ forms.text() }}</output></p>
        </section>
        <section aria-label="添付の処理">
          <ui-execution-status label="添付番号" [state]="files.state()"
              [message]="files.partial() ? 'X は抽出済みです。欠けていた Y だけを再処理できます。' :
                files.done() ? '添付番号をすべて抽出しました。' : '添付は2件ずつ抽出します。'" />
          <ui-progress-bar controlId="file-progress" label="添付の進捗" [value]="files.count()" [total]="files.total" />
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
        <ui-form-field label="照合メモ" controlId="job-note">
          <input id="job-note" data-note uiFieldControl type="text">
        </ui-form-field>
      </ui-stack>
    </main>
  `,
})
export class AppComponent {
  readonly forms = makeJob('forms', ['A', 'B'], 1);
  readonly files = makeJob('attachments', ['X', 'Y'], 2);

  readonly result = computed(() => this.files.partial() ? 'partial' :
    this.files.done() && this.files.state().operation === 'retry' ? 'done' : 'ready');
  readonly matchStatus = computed(() => this.files.partial() ? '添付エラー' :
    this.forms.done() && this.files.done() ? '照合可能' : '抽出待ち');

  next() {
    this.forms.next();
    this.files.next();
  }
}
