import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { Chart, type ChartSelection, type ChartSeries } from '../../.ui/generated/angular/chart';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, ScrollArea } from '../../.ui/generated/angular/layout';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Chart, ActionControl, FieldControl, FormField, Typography, Container, ScrollArea, PlaybackControls],
  styles: `
    [data-chart] { inline-size: 100%; min-inline-size: 0; }
    label { display: flex; align-items: center; gap: var(--ui-space-control-gap); min-block-size: var(--ui-size-control); }
    table { inline-size: 100%; }
    th, td { text-align: start; padding-block: var(--ui-space-table-y); }
  `,
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">読み取り件数の推移</h1>
        <ui-form-field controlId="series-note" label="観測メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p>{{ selected().timeMs }} ms の読み取り件数　<output data-state>{{ player.frame().samples[0].value }}</output> 件</p>
        <ui-playback-controls [controller]="player" />
        <ui-scroll-area direction="horizontal" height="auto" label="観測記録">
          <table>
            <caption>観測時刻を選んで件数を確認</caption>
            <thead><tr><th scope="col">経過時間</th><th scope="col">件数</th><th scope="col">選択状態</th></tr></thead>
            <tbody>
              @for (row of readings; track row.timeMs) {
                <tr>
                  <th scope="row">
                    <button uiAction type="button" [attr.data-pick]="row.timeMs === 1000 ? '' : null"
                      [attr.aria-pressed]="row === selected()" (click)="player.seek(row.timeMs)">{{ row.timeMs }} ms</button>
                  </th>
                  <td>{{ row.value }}</td>
                  <td>{{ row === selected() ? '選択中' : '' }}</td>
                </tr>
              }
            </tbody>
          </table>
        </ui-scroll-area>
        <label>
          <input type="checkbox" #show [checked]="showChart()" (change)="showChart.set(show.checked)">
          読み取り件数のグラフを表示
        </label>
        @if (showChart()) {
          <div data-chart>
            <ui-chart kind="bar" label="経過時間別の読み取り件数" [legend]="false" [series]="series"
              [xAxis]="{ type: 'category', label: '経過時間（ms）' }"
              [yAxis]="{ type: 'value', label: '件数', min: 0 }"
              [selected]="selection()" (selectionChange)="selectPoint($event)" />
          </div>
        }
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly readings = [
    { timeMs: 0, value: 10 }, { timeMs: 1000, value: 20 }, { timeMs: 2000, value: 30 },
  ];
  readonly showChart = signal(true);
  readonly series: readonly ChartSeries[] = [{
    id: 'count', label: '読み取り件数',
    points: this.readings.map(row => ({ id: String(row.timeMs), label: String(row.timeMs), value: row.value })),
  }];
  readonly player = new PlaybackController({ version: 1, scenes: [{
    id: 'scan', name: '読み取り件数', durationMs: this.readings.at(-1)!.timeMs,
    tracks: [{ id: 'count', name: '件数', kind: 'number', target: 'scan', property: 'count',
      keys: this.readings.map(row => ({ ...row, curve: 'step' })) }],
  }] });
  readonly selected = computed(() => {
    const time = this.player.frame().timeMs;
    return this.readings.filter(row => row.timeMs <= time).at(-1)!;
  });

  readonly selection = computed<ChartSelection>(() => ({
    seriesId: this.series[0].id, pointId: String(this.selected().timeMs),
  }));

  selectPoint(selection: ChartSelection) {
    if (selection.seriesId !== this.series[0].id) return;
    const point = this.readings.find(row => String(row.timeMs) === selection.pointId);
    if (point) this.player.seek(point.timeMs);
  }

  constructor() {
    inject(DestroyRef).onDestroy(() => this.player.destroy());
  }
}
