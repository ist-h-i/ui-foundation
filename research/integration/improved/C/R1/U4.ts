import { Component, computed, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { DataTable, TableContainer } from '../../.ui/generated/angular/data-table';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';
import { Chart } from '../../.ui/generated/angular/chart';
import type { ChartSeries } from '../../.ui/generated/angular/feature-models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Typography, FormField, FieldControl, ActionControl, DataTable, TableContainer, PlaybackControls, Chart],
  styles: `
    .plot { display: block; inline-size: 100%; min-inline-size: 0; }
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
        <p role="status">選択中の観測値　<strong data-state>{{ value() }}</strong></p>
        <ui-table-container label="時刻別の観測記録">
          <table uiTable caption="時刻を選んで観測値を確認">
            <thead><tr><th scope="col">経過時間</th><th scope="col">観測値</th></tr></thead>
            <tbody>
              @for (row of readings; track row.timeMs) {
                <tr>
                  <th scope="row">
                    <button uiAction type="button" [attr.data-pick]="row.timeMs === 1000 ? '' : null"
                      [attr.aria-pressed]="row.timeMs === selectedTime()"
                      [emphasis]="row.timeMs === selectedTime() ? 'primary' : 'secondary'"
                      tone="normal" (click)="player.seek(row.timeMs)">{{ row.timeMs }} ms</button>
                  </th>
                  <td>{{ row.value }}</td>
                </tr>
              }
            </tbody>
          </table>
        </ui-table-container>
        <ui-playback-controls [controller]="player" />
        <button uiAction type="button" emphasis="secondary" tone="normal" aria-controls="plot"
          [attr.aria-expanded]="chartVisible()" (click)="chartVisible.set(!chartVisible())">
          {{ chartVisible() ? '簡易表示に戻す' : '詳細グラフを表示' }}
        </button>
        <div id="plot" class="plot">
          @if (chartVisible()) {
            <div data-chart class="plot">
              @defer (on immediate) {
                <ui-chart kind="bar" label="経過時間ごとの観測値" [series]="series" [legend]="false"
                  [xAxis]="{ label: '経過時間', type: 'category' }" [yAxis]="{ label: '観測値', type: 'value' }"
                  [selected]="selection()" (selectionChange)="choose($event.pointId)" />
              } @error {
                <p role="alert">グラフを読み込めませんでした。上の表から時刻を選べます。</p>
              }
            </div>
          } @else {
            <svg viewBox="0 0 60 36" role="img" aria-label="時刻順の観測値。下線は選択中の棒を示します。">
              @for (row of readings; track row.timeMs; let i = $index) {
                <rect [attr.x]="i * 20 + 2" [attr.y]="30 - row.value" width="16" [attr.height]="row.value"
                  [class.selected]="row.timeMs === selectedTime()" />
                @if (row.timeMs === selectedTime()) {
                  <line [attr.x1]="i * 20 + 2" [attr.x2]="i * 20 + 18" y1="33" y2="33" />
                }
              }
            </svg>
          }
        </div>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly readings = [
    { timeMs: 0, value: 10 },
    { timeMs: 1000, value: 20 },
    { timeMs: 2000, value: 30 },
  ];
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'measurements', name: '観測記録', durationMs: 2000,
      tracks: [{
        id: 'sensor', name: '観測値', kind: 'number', target: 'sensor', property: 'reading',
        keys: this.readings.map(row => ({ ...row, curve: 'step' as const })),
      }],
    }],
  });
  readonly chartVisible = signal(true);
  readonly series: readonly ChartSeries[] = [{
    id: 'sensor', label: '観測値',
    points: this.readings.map(row => ({ id: String(row.timeMs), label: row.timeMs + ' ms', value: row.value })),
  }];
  readonly value = computed(() => this.player.frame().samples[0]!.value);
  readonly selectedTime = computed(() => {
    const time = this.player.frame().timeMs;
    return this.readings.findLast(row => row.timeMs <= time)!.timeMs;
  });
  readonly selection = computed(() => ({ seriesId: 'sensor', pointId: String(this.selectedTime()) }));

  choose(id: string): void {
    const row = this.readings.find(item => String(item.timeMs) === id);
    if (row) this.player.seek(row.timeMs);
  }

  ngOnDestroy(): void {
    this.player.destroy();
  }
}
