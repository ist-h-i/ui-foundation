import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { beginExecution, ExecutionStatus, receiveExecution } from '../../.ui/generated/angular/execution';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { Container, Stack } from '../../.ui/generated/angular/layout';

class LocalJob {
  readonly state;
  readonly text = signal('');

  constructor(readonly key: string, readonly label: string, readonly source: string, private readonly batch: number) {
    this.state = signal(beginExecution(key, 1));
  }

  advance() {
    const before = this.state();
    const chunk = this.source.slice(before.completed, before.completed + this.batch);
    if (!chunk) return;
    const completed = before.completed + chunk.length;
    const next = receiveExecution(before, {
      key: this.key, requestId: before.requestId, sequence: before.sequence + 1, completed,
      phase: completed === this.source.length ? 'succeeded' : 'running',
    });
    if (next === before) return;
    this.text.update(previous => previous + chunk);
    this.state.set(next);
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, ExecutionStatus, ProgressBar, Container, Stack],
  styles: `
    code { display: inline-block; min-inline-size: var(--ui-size-icon); min-block-size: var(--ui-text-body);
      font-family: var(--ui-font-code); background: var(--ui-color-background); }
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
          <button uiAction type="button" emphasis="primary" data-next [disabled]="done()" (click)="advance()">
            {{ done() ? 'すべて抽出済み' : '次のIDを抽出する' }}
          </button>
          @for (job of jobs; track job.key) {
            <ui-execution-status [state]="job.state()" [label]="job.label"
              [message]="job.label + 'は全部で' + job.source.length + '件です。'">
              <ui-progress-bar [controlId]="job.key" [label]="job.label + 'の抽出状況'" [showLabel]="false"
                [total]="job.source.length" [value]="job.state().completed" presentation="inline" />
              <div>抽出したID　<code [attr.data-text]="$first ? '' : null">{{ job.text() }}</code></div>
            </ui-execution-status>
          }
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly jobs = [new LocalJob('requests', '申請', 'AB', 1), new LocalJob('files', '添付書類', 'XY', 2)];
  readonly counts = computed(() => this.jobs.map(job => job.state().completed).join('/'));
  readonly done = computed(() => this.jobs.every(job => job.state().phase === 'succeeded'));

  advance() {
    this.jobs.forEach(job => job.advance());
  }
}
