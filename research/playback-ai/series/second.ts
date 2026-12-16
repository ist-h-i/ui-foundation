import { Component, computed, DestroyRef, inject } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Meter, Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Stack } from '../../.ui/generated/angular/layout';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, Meter, Typography, FieldControl, FormField, Stack, PlaybackControls],
  template: `
    <main lang="ja">
      <ui-stack>
        <h1 uiTypography="page-title">測定値と基準値の比較</h1>
        <p uiTypography="body">
          <span data-phase lang="en">{{ phase() }}</span> の測定値は
          <strong data-reading>{{ reading() ?? '不明' }}</strong>
        </p>
        <ui-meter controlId="current" label="測定値" [value]="reading()" [maximum]="40" />
        <ui-meter controlId="baseline" label="基準値" [value]="baseline" [maximum]="40" />
        <p uiTypography="body">基準値との差の絶対値は
          <strong data-reference>{{ distance() ?? '不明' }}</strong>
        </p>
        <ui-playback-controls [controller]="player" />
        <button uiAction type="button" emphasis="secondary" tone="normal" data-jump
          (click)="player.seek(1000)">開始から1秒の位置で一時停止</button>
        <ui-form-field controlId="series-note" label="観察メモ">
          <input uiFieldControl type="text" data-note />
        </ui-form-field>
      </ui-stack>
    </main>
  `,
})
export class AppComponent {
  readonly baseline = 30;
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'day', name: '一日の推移', durationMs: 4000,
      tracks: [
        {
          id: 'reading', name: '測定値', target: 'series', property: 'value', kind: 'number',
          keys: [{ timeMs: 0, value: 20, curve: 'linear' }, { timeMs: 4000, value: 40 }],
        },
        {
          id: 'phase', name: '時間帯', target: 'series', property: 'phase', kind: 'text',
          keys: [{ timeMs: 0, value: 'Morning' }, { timeMs: 2000, value: 'Evening' }],
        },
      ],
    }],
  });

  readonly reading = computed(() => {
    const value = this.player.frame().samples.find(sample => sample.track.id === 'reading')?.value;
    return typeof value === 'number' ? value : null;
  });
  readonly phase = computed(() =>
    this.player.frame().samples.find(sample => sample.track.id === 'phase')?.value
  );

  readonly distance = computed(() => {
    const value = this.reading();
    return value === null ? null : Math.abs(value - this.baseline);
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.player.destroy());
  }
}
