import { Component, computed, DestroyRef, inject } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, Typography, ProgressBar, PlaybackControls, FormField, FieldControl],
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">申請処理の進み方</h1>
      <p>再生位置を動かすと、処理が半分進んだところで審査に移る様子を確認できます。</p>
      <p role="status">現在の段階　<strong data-phase lang="en">{{ phase() }}</strong></p>
      <div>
        <ui-progress-bar controlId="workflow-progress" label="処理の進捗"
          [value]="reading()" [total]="4" [showDescription]="false" />
        <p><strong data-reading>{{ reading() ?? '不明' }}</strong> / 4 工程</p>
        <p>中間点（2工程）との差　<strong data-reference>{{ difference() ?? '不明' }}</strong> 工程</p>
      </div>
      <ui-playback-controls [controller]="player" />
      <div>
        <button type="button" uiAction emphasis="secondary" tone="normal" data-jump
          (click)="player.seek(1000)">開始から1秒の位置で一時停止</button>
      </div>
      <ui-form-field controlId="workflow-note" label="確認メモ" hint="この画面を閉じるとメモは消えます。">
        <input uiFieldControl type="text" data-note />
      </ui-form-field>
    </main>
  `,
  styles: [`
    main {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--ui-space-field);
      max-inline-size: var(--ui-size-content);
      margin-inline: auto;
      padding: var(--ui-space-page);
      font-family: var(--ui-font-body);
      font-size: var(--ui-text-body);
      line-height: var(--ui-leading-body);
      color: var(--ui-color-text);
      overflow-wrap: anywhere;
      font-variant-numeric: tabular-nums;
    }
    h1, p { margin: 0; }
  `],
})
export class AppComponent {
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'application', name: '申請処理', durationMs: 4000,
      tracks: [
        {
          id: 'progress', name: '進捗', target: 'application', property: 'progress', kind: 'number',
          keys: [{ timeMs: 0, value: 0, curve: 'linear' }, { timeMs: 4000, value: 4 }],
        },
        {
          id: 'phase', name: '段階', target: 'application', property: 'phase', kind: 'text',
          keys: [{ timeMs: 0, value: 'Running' }, { timeMs: 2000, value: 'Review' }],
        },
      ],
    }],
  });

  readonly reading = computed(() => {
    const value = this.player.frame().samples.find(s => s.track.id === 'progress')?.value;
    return typeof value === 'number' ? value : null;
  });
  readonly difference = computed(() => {
    const progress = this.reading();
    return progress === null ? null : Math.abs(progress - 2);
  });
  readonly phase = computed(() => this.player.frame().samples.find(s => s.track.id === 'phase')?.value);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.player.destroy());
  }
}
