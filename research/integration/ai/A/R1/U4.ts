import { Component, computed, signal, type OnDestroy } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Chart, type ChartSelection, type ChartSeries } from '../../.ui/generated/angular/chart';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Container, Stack, PlaybackControls, Chart],
  styles: [`
    svg { display: block; inline-size: 100%; max-inline-size: var(--ui-size-dialog); }
    rect { fill: var(--ui-color-muted); }
    rect.selected { fill: var(--ui-color-action); }
    th, td { text-align: start; padding: var(--ui-space-table-y) var(--ui-space-table-x); }
  `],
  template: `
    <main lang="ja">
      <ui-container>
        <ui-stack>
          <h1 uiTypography="page-title">申請の処理件数の推移</h1>
          <ui-form-field controlId="note" label="観測メモ">
            <input uiFieldControl type="text" id="note" data-note />
          </ui-form-field>
          <p role="status">選択中の処理件数　<strong data-state>{{ value() }}</strong> 件</p>
          <div>
            <button type="button" uiAction [attr.aria-pressed]="chartVisible()"
              (click)="toggleChart()">グラフの詳細表示</button>
          </div>
          @if (chartVisible()) {
            <div data-chart>
              <ui-chart label="経過時間別の処理件数" kind="bar" [series]="series"
                [legend]="false" [selected]="selection()" (selectionChange)="pick($event)" />
            </div>
          } @else {
            <svg [attr.viewBox]="'0 0 ' + readings.length * peak + ' ' + peak"
              role="img" aria-label="左から時間順に処理件数を示す棒グラフ。数値は表に掲載しています。">
              @for (row of readings; track row.timeMs; let i = $index) {
                <rect [attr.x]="(i + 0.25) * peak" [attr.y]="peak - row.value"
                  [attr.width]="peak / 2" [attr.height]="row.value"
                  [class.selected]="row.value === value()" />
              }
            </svg>
          }
          <table>
            <caption>観測時点ごとの処理件数</caption>
            <thead>
              <tr><th scope="col">経過時間</th><th scope="col">件数</th><th scope="col">観測点</th></tr>
            </thead>
            <tbody>
              @for (row of readings; track row.timeMs) {
                <tr>
                  <th scope="row">{{ row.timeMs }} ms</th>
                  <td>{{ row.value }} 件</td>
                  <td>
                    <button uiAction type="button" [attr.data-pick]="row.timeMs === 1000 ? '' : null"
                      [attr.aria-pressed]="row.value === value()"
                      [attr.aria-label]="(row.value === value() ? '選択中' : '選択') + '　' + row.timeMs + ' ms'"
                      (click)="player.seek(row.timeMs)">{{ row.value === value() ? '選択中' : '選択' }}</button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
          <ui-playback-controls [controller]="player" />
        </ui-stack>
      </ui-container>
    </main>
  `,
})
export class AppComponent implements OnDestroy {
  readonly readings = [
    { timeMs: 0, value: 10 },
    { timeMs: 1000, value: 20 },
    { timeMs: 2000, value: 30 },
  ] as const;
  readonly peak = Math.max(...this.readings.map(row => row.value));
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'processing', name: '処理件数', durationMs: this.readings[2].timeMs,
      tracks: [{
        id: 'counts', name: '処理件数', kind: 'number', target: 'requests', property: 'count',
        keys: this.readings.map(row => ({ ...row, curve: 'step' as const })),
      }],
    }],
  });
  readonly value = computed(() => this.player.frame().samples[0]!.value);

  readonly chartVisible = signal(true);
  readonly series: readonly ChartSeries[] = [{
    id: 'requests', label: '処理件数',
    points: this.readings.map(row => ({
      id: 'time-' + row.timeMs, label: row.timeMs + ' ms', value: row.value,
    })),
  }];
  readonly selection = computed<ChartSelection | null>(() => {
    const point = this.series[0]!.points.find(item => item.value === this.value());
    return point ? { seriesId: this.series[0]!.id, pointId: point.id } : null;
  });

  toggleChart(): void {
    this.chartVisible.update(visible => !visible);
  }

  pick(selection: ChartSelection): void {
    if (selection.seriesId !== this.series[0]!.id) return;
    const row = this.readings.find(item => 'time-' + item.timeMs === selection.pointId);
    if (row) this.player.seek(row.timeMs);
  }

  ngOnDestroy(): void {
    this.player.destroy();
  }
}
