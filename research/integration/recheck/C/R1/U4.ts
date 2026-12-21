import { Component, computed, signal } from '@angular/core';
import { Chart, type ChartSeries, type ChartSelection } from '../../.ui/generated/angular/chart';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { DataTable, TableContainer } from '../../.ui/generated/angular/data-table';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';

interface Reading {
  ms: number;
  value: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Chart, ActionControl, FieldControl, FormField, DataTable, TableContainer, Typography, Container, Stack],
  template: `
    <main lang="ja">
      <ui-container background="surface">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">測定記録</h1>
          <ui-form-field controlId="series-note" label="観察メモ">
            <input uiFieldControl data-note type="text">
          </ui-form-field>
          <p role="status" aria-atomic="true">選択中の {{ selected().ms }} ms の値　
            <strong data-state>{{ selected().value }}</strong>
          </p>
          <figure data-standard>
            <figcaption id="trend" uiTypography="subheading">測定値の推移</figcaption>
            <svg viewBox="0 0 300 120" role="img" aria-labelledby="trend" aria-describedby="readings">
              <polyline [attr.points]="line()" vector-effect="non-scaling-stroke" />
              @for (point of points(); track point.ms) {
                <circle [attr.cx]="point.x" [attr.cy]="point.y" r="5" />
                @if (point.ms === time()) {
                  <circle class="ring" [attr.cx]="point.x" [attr.cy]="point.y" r="10"
                    vector-effect="non-scaling-stroke" />
                }
              }
            </svg>
            <ul id="readings">
              @for (reading of readings(); track reading.ms) {
                <li>
                  <span>{{ reading.ms }} ms の値</span>
                  <strong>{{ reading.value }}</strong>
                  @if (time() === reading.ms) { <span>選択中</span> }
                </li>
              }
            </ul>
          </figure>
          <ui-table-container label="測定時刻の選択">
            <table uiTable caption="測定値の一覧">
              <thead>
                <tr><th scope="col">時刻</th><th scope="col">値</th><th scope="col">選択</th></tr>
              </thead>
              <tbody>
                @for (reading of readings(); track reading.ms) {
                  <tr>
                    <th scope="row">{{ reading.ms }} ms</th>
                    <td>{{ reading.value }}</td>
                    <td>
                      <button uiAction type="button" emphasis="secondary" tone="normal"
                        [attr.data-pick]="reading.ms === 1000 ? '' : null"
                        [attr.aria-label]="reading.ms + ' ms の測定値を選択' + (reading.ms === time() ? '中' : '')"
                        [attr.aria-pressed]="reading.ms === time()"
                        (click)="time.set(reading.ms)">{{ reading.ms === time() ? '選択中' : '選択' }}</button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </ui-table-container>
          <form (submit)="$event.preventDefault(); correct()">
            <ui-form-field controlId="correction" [label]="time() + ' ms の値を訂正'" [error]="error()">
              <input uiFieldControl type="text" inputmode="decimal" #value
                [value]="draft() ?? selected().value" (input)="edit(value.value)"
                (compositionstart)="composing.set(true)" (compositionend)="composing.set(false)">
            </ui-form-field>
            <ui-stack direction="horizontal" gap="compact">
              <button uiAction type="submit" emphasis="primary" tone="normal"
                [disabled]="draft() === undefined || composing() || !!error()">訂正を反映</button>
              <button uiAction type="button" emphasis="secondary" tone="normal"
                [disabled]="draft() === undefined || composing()" (click)="edit(undefined)">入力を破棄</button>
            </ui-stack>
          </form>
          <div>
            <button uiAction type="button" emphasis="secondary" tone="normal" data-toggle
              [attr.aria-pressed]="showChart()" (click)="showChart.set(!showChart())">
              詳細グラフの表示
            </button>
          </div>
          @if (showChart()) {
            <div data-chart>
              <ui-chart label="時刻別の測定値" kind="line" [series]="series()" [legend]="false"
                [xAxis]="{ type: 'category', label: '経過時間' }" [yAxis]="{ type: 'value', label: '測定値' }"
                [selected]="chartSelection()" (selectionChange)="selectChart($event)" />
            </div>
          }
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    h1, p, figure, ul { margin: 0; }
    figure, svg, [data-chart] { display: block; inline-size: 100%; min-inline-size: 0; }
    polyline, .ring { fill: none; stroke: var(--ui-color-muted); stroke-width: var(--ui-border-focus); }
    circle { fill: var(--ui-color-action); }
    .ring { stroke: var(--ui-color-action); }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--ui-size-grid-item)), 1fr));
      gap: var(--ui-space-control-gap);
      padding: 0;
      list-style: none;
    }
    li { display: flex; align-items: baseline; flex-wrap: wrap; gap: var(--ui-space-control-gap); }
    li > * { min-inline-size: 0; }
    th, td { white-space: nowrap; }
  `,
})
export class AppComponent {
  readonly readings = signal<readonly Reading[]>([
    { ms: 0, value: 10 }, { ms: 1000, value: 20 }, { ms: 2000, value: 30 },
  ]);
  readonly time = signal(0);
  readonly showChart = signal(true);
  readonly series = computed<readonly ChartSeries[]>(() => [{
    id: 'readings', label: '測定値',
    points: this.readings().map(row => ({ id: String(row.ms), label: row.ms + ' ms', value: row.value })),
  }]);
  readonly chartSelection = computed<ChartSelection>(() => ({ seriesId: 'readings', pointId: String(this.time()) }));

  selectChart(selection: ChartSelection) {
    const row = this.readings().find(item => String(item.ms) === selection.pointId);
    if (selection.seriesId === 'readings' && row) this.time.set(row.ms);
  }

  readonly selected = computed(() => this.readings().find(row => row.ms === this.time())!);
  readonly points = computed(() => {
    const rows = this.readings();
    const values = rows.map(row => row.value);
    const low = Math.min(0, ...values);
    const range = Math.max(0, ...values) - low || 1;
    return rows.map(row => ({
      ms: row.ms, x: 15 + 270 * row.ms / 2000, y: 105 - 90 * (row.value - low) / range,
    }));
  });
  readonly line = computed(() => this.points().map(p => p.x + ',' + p.y).join(' '));

  private readonly drafts = signal<Record<number, string | undefined>>({});
  readonly draft = computed(() => this.drafts()[this.time()]);
  readonly composing = signal(false);
  readonly error = computed(() => {
    const raw = this.draft();
    if (raw === undefined || this.composing()) return null;
    return raw.trim() && Math.abs(Number(raw)) <= Number.MAX_SAFE_INTEGER ? null : '測定値を数値で入力してください。';
  });

  edit(raw: string | undefined) {
    this.drafts.update(drafts => ({ ...drafts, [this.time()]: raw }));
  }

  correct() {
    if (this.composing() || this.draft() === undefined || this.error()) return;
    const value = Number(this.draft());
    this.readings.update(rows => rows.map(row => row.ms === this.time() ? { ...row, value } : row));
    this.edit(undefined);
  }
}
