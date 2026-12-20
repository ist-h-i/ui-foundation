import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { DataTable, TableContainer } from '../../.ui/generated/angular/data-table';
import { appendPlaybackData, PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Stack, Typography, FormField, FieldControl, ActionControl, DataTable, TableContainer, PlaybackControls],
  styles: `
    svg { display: block; inline-size: 100%; max-inline-size: var(--ui-size-grid-item); }
    rect { fill: var(--ui-color-muted); }
    rect.selected { fill: var(--ui-color-action); }
    line { stroke: var(--ui-color-text); stroke-width: var(--ui-border-control); }
  `,
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">観測値の推移</h1>
        <ui-form-field controlId="reading-note" label="観測メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p role="status">選択中の観測値　<strong data-state>{{ value() ?? '欠測' }}</strong></p>
        <ui-table-container label="時刻別の観測記録">
          <table uiTable caption="時刻を選んで観測値を確認">
            <thead><tr><th scope="col">経過時間</th><th scope="col">観測値</th></tr></thead>
            <tbody>
              @for (row of readings(); track row.timeMs) {
                <tr>
                  <th scope="row">
                    <button uiAction type="button" [attr.data-pick]="row.timeMs === 1000 ? '' : null"
                      [attr.aria-pressed]="row.timeMs === selectedTime()"
                      [emphasis]="row.timeMs === selectedTime() ? 'primary' : 'secondary'"
                      tone="normal" (click)="player.seek(row.timeMs)">{{ row.timeMs }} ms</button>
                  </th>
                  <td>{{ row.value ?? '欠測' }}</td>
                </tr>
              }
            </tbody>
          </table>
        </ui-table-container>
        <ui-stack direction="horizontal" gap="compact">
          <button uiAction type="button" data-correct emphasis="primary" tone="normal"
            [disabled]="corrected()" (click)="correct()">1000 ms の観測値を27に訂正</button>
          <button uiAction type="button" data-stale emphasis="secondary" tone="normal"
            [disabled]="!corrected()" (click)="receive(original, 3, 20)">訂正前の配信から遅れて届いた値を照合</button>
        </ui-stack>
        <p role="status">{{ message() }}</p>
        <svg viewBox="0 0 60 36" role="img" aria-label="時刻順の観測値。下線は選択中の棒を示します。">
          @for (row of readings(); track row.timeMs; let i = $index) {
            @if (row.value !== null) {
              <rect [attr.x]="i * 20 + 2" [attr.y]="30 - row.value" width="16" [attr.height]="row.value"
                [class.selected]="row.timeMs === selectedTime()" />
            }
            @if (row.timeMs === selectedTime()) {
              <line [attr.x1]="i * 20 + 2" [attr.x2]="i * 20 + 18" y1="33" y2="33" />
            }
          }
        </svg>
        <ui-playback-controls [controller]="player" />
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly original = Symbol('original');
  private subscription: symbol = this.original;
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'measurements', name: '観測記録', durationMs: 2000,
      tracks: [{
        id: 'sensor', name: '観測値', kind: 'number', target: 'sensor', property: 'reading',
        seriesId: 'sensor', keys: [{ timeMs: 0, value: 10, curve: 'step' }],
      }],
    }],
  });
  readonly readings = computed(() => this.player.data()!.series['sensor']!);
  readonly value = computed(() => this.player.frame().samples[0]!.value);
  readonly selectedTime = computed(() => {
    const time = this.player.frame().timeMs;
    return this.readings().findLast(row => row.timeMs <= time)!.timeMs;
  });
  readonly corrected = computed(() => this.readings()[1]!.value === 27);
  readonly message = signal('初回の配信で受け取った観測値を表示しています。');

  constructor() {
    this.player.resetData(appendPlaybackData(null, [
      { seriesId: 'sensor', timeMs: 0, sequence: 1, value: 10 },
      { seriesId: 'sensor', timeMs: 1000, sequence: 1, value: 20 },
      { seriesId: 'sensor', timeMs: 2000, sequence: 1, value: 30 },
    ]));
  }

  correct(): void {
    if (this.corrected()) return;
    this.subscription = Symbol('corrected');
    this.receive(this.subscription, 2, 27);
  }

  receive(subscription: symbol, sequence: number, value: number): void {
    if (subscription !== this.subscription) {
      this.message.set('以前の配信から届いた値は反映せず、訂正後の観測値を保持しました。');
      return;
    }
    const current = this.player.data();
    const next = appendPlaybackData(current, [{ seriesId: 'sensor', timeMs: 1000, sequence, value }]);
    if (next === current) return;
    this.player.resetData(next);
    this.message.set('選択時刻を保ったまま、1000 ms の観測値を訂正しました。');
  }

  ngOnDestroy(): void {
    this.player.destroy();
  }
}
