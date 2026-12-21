import { Component, ElementRef, afterRenderEffect, computed, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Chart, type ChartSeries, type ChartSelection } from '../../.ui/generated/angular/chart';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { PlaybackController } from '../../.ui/generated/angular/playback';

const samples = [
  { timeMs: 0, value: 10 },
  { timeMs: 1000, value: 20 },
  { timeMs: 2000, value: 30 },
] as const;

// Document units, with the baseline at the maximum measurement.
const height = Math.max(...samples.map(row => row.value));
const column = 20;
const width = samples.length * column;
const bars = samples.map(({ timeMs, value }, index) => ({
  timeMs, x: column * (index + 0.25), y: height - value, width: column / 2, height: value,
}));

class ReadingGraph {
  private generation = 0;
  private clear = () => {};
  private previous: number | null = null;

  async render(canvas: HTMLCanvasElement, timeMs: number) {
    this.destroy();
    const generation = this.generation;
    const changed = this.previous !== null && this.previous !== timeMs;
    this.previous = timeMs;
    try {
      const { default: Konva } = await import('konva');
      if (generation !== this.generation || !canvas.isConnected) return;
      const context = canvas.getContext('2d');
      const parent = canvas.parentElement;
      if (!context || !parent || !parent.clientWidth) return;
      const style = getComputedStyle(canvas);
      const scene = new Konva.Group();
      try {
        for (const { timeMs: at, ...box } of bars) {
          const fill = at === timeMs ? style.color : style.getPropertyValue('--ui-color-muted').trim() || style.color;
          scene.add(new Konva.Rect({ ...box, fill }));
        }
        const image = scene.toCanvas({
          x: 0, y: 0, width, height, pixelRatio: window.devicePixelRatio * parent.clientWidth / width,
        });
        canvas.width = image.width;
        canvas.height = image.height;
        context.drawImage(image, 0, 0);
      } finally {
        scene.destroy();
      }
      canvas.hidden = false;
      this.clear = () => { canvas.hidden = true; };
      if (!changed) return;
      const { animate } = await import('animejs');
      if (generation !== this.generation || !canvas.isConnected || document.hidden) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
      const time = style.getPropertyValue('--ui-motion-duration').trim();
      const duration = parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
      if (reduced.matches || !(duration > 0)) return;
      const effect = animate(canvas, { opacity: [0, 1], duration });
      const finish = () => { effect.revert(); };
      reduced.addEventListener('change', finish, { once: true });
      document.addEventListener('visibilitychange', finish, { once: true });
      this.clear = () => {
        reduced.removeEventListener('change', finish);
        document.removeEventListener('visibilitychange', finish);
        finish();
        canvas.hidden = true;
      };
    } catch {
      if (generation === this.generation) this.destroy();
    }
  }

  destroy() {
    this.generation++;
    this.clear();
    this.clear = () => {};
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, Chart, FieldControl, FormField, Typography],
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">観測値の比較</h1>
      <p role="status">{{ player.frame().timeMs }} ms の値 <strong data-state>{{ player.frame().samples[0]!.value }}</strong></p>
      <figure>
        <div class="plot" aria-hidden="true">
          <canvas #graph hidden></canvas>
          <svg [attr.viewBox]="viewBox">
            @for (bar of bars; track bar.timeMs) {
              <rect [attr.x]="bar.x" [attr.y]="bar.y" [attr.width]="bar.width" [attr.height]="bar.height"
                [class.selected]="bar.timeMs === player.frame().timeMs" />
            }
          </svg>
        </div>
        <figcaption>左から時刻順に観測値を表示。表で時刻を選択できます。</figcaption>
      </figure>
      <table>
        <caption>観測記録</caption>
        <thead><tr><th scope="col">時刻</th><th scope="col">値</th><th scope="col">表示</th></tr></thead>
        <tbody>
          @for (sample of samples; track sample.timeMs) {
            <tr>
              <th scope="row">{{ sample.timeMs }} ms</th>
              <td>{{ sample.value }}</td>
              <td>
                <button uiAction type="button" [attr.data-pick]="sample.timeMs === 1000 ? '' : null"
                  [attr.aria-pressed]="player.frame().timeMs === sample.timeMs"
                  [attr.aria-label]="sample.timeMs + ' ms を選択'" (click)="pick(sample.timeMs)">
                  {{ player.frame().timeMs === sample.timeMs ? '選択中' : '選択' }}
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
      <button type="button" uiAction aria-controls="trend" [attr.aria-expanded]="showChart()" (click)="toggleChart()">
        {{ showChart() ? '推移グラフを閉じる' : '推移グラフを表示' }}
      </button>
      <section id="trend" data-chart>
        @if (showChart()) {
          <h2 uiTypography="section-title">時間ごとの変化</h2>
          <p>線は観測点どうしを結んでいます。観測値は表でも確認できます。</p>
          <ui-chart kind="line" label="観測値の推移" [series]="series" [legend]="false"
            [xAxis]="{ label: '時刻 (ms)', type: 'category' }" [yAxis]="{ label: '観測値', type: 'value' }"
            [selected]="selection()" (selectionChange)="inspect($event)" />
          @if (inspected(); as point) {
            <button type="button" uiAction (click)="pick(point.timeMs)">{{ point.timeMs }} ms を表で選択</button>
          }
        }
      </section>
      <ui-form-field controlId="note" label="観測メモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
    </main>
  `,
  styles: `
    main { display: grid; gap: var(--ui-space-field); padding: var(--ui-space-page);
      max-inline-size: var(--ui-size-content); margin-inline: auto; }
    h1, h2, p, figure { margin: 0; }
    button { justify-self: start; }
    #trend { min-inline-size: 0; }
    ui-chart { display: block; max-inline-size: 100%; }
    .plot { position: relative; max-inline-size: var(--ui-size-grid-item); color: var(--ui-color-focus); }
    svg { display: block; inline-size: 100%; fill: var(--ui-color-muted); }
    canvas { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; }
    canvas[hidden] + svg .selected { fill: currentColor; }
    th, td { text-align: start; padding-block: var(--ui-space-table-y); border-bottom: var(--ui-border-control) solid var(--ui-color-border); }
    caption, figcaption { text-align: start; padding-block: var(--ui-space-control-gap); }
  `,
})
export class AppComponent {
  readonly samples = samples;
  readonly bars = bars;
  readonly viewBox = `0 0 ${width} ${height}`;
  readonly note = signal('');
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'measurements', name: '観測記録', durationMs: samples[2].timeMs,
      tracks: [{ id: 'value', name: '観測値', target: 'sensor', property: 'value', kind: 'number', keys: samples }],
    }],
  });
  readonly showChart = signal(true);
  readonly inspected = signal<(typeof samples)[number] | null>(null);
  readonly series: readonly ChartSeries[] = [{
    id: 'sensor', label: '観測値',
    points: samples.map(({ timeMs, value }) => ({ id: 't' + timeMs, label: String(timeMs), value })),
  }];
  readonly selection = computed<ChartSelection>(() => ({
    seriesId: 'sensor', pointId: 't' + (this.inspected()?.timeMs ?? this.player.frame().timeMs),
  }));
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('graph');
  private readonly graph = new ReadingGraph();

  constructor() {
    afterRenderEffect(() => { void this.graph.render(this.canvas().nativeElement, this.player.frame().timeMs); });
  }

  toggleChart() {
    this.inspected.set(null);
    this.showChart.update(visible => !visible);
  }

  // A chart event can propose a reading. Only a native user action seeks the player.
  inspect(point: ChartSelection) {
    if (!this.showChart() || point.seriesId !== 'sensor') return;
    const sample = samples.find(row => 't' + row.timeMs === point.pointId);
    this.inspected.set(sample && sample.timeMs !== this.player.frame().timeMs ? sample : null);
  }

  pick(timeMs: number) {
    this.inspected.set(null);
    this.player.seek(timeMs);
  }

  ngOnDestroy() {
    this.showChart.set(false);
    this.graph.destroy();
    this.player.destroy();
  }
}
