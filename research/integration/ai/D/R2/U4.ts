import { Component, ElementRef, afterRenderEffect, computed, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { PlaybackController, appendPlaybackData, type PlaybackPoint } from '../../.ui/generated/angular/playback';

const initial = [
  { timeMs: 0, value: 10 },
  { timeMs: 1000, value: 20 },
  { timeMs: 2000, value: 30 },
] as const;

// Document units, with the baseline at the maximum measurement.
const height = Math.max(...initial.map(row => row.value));
const column = 20;
const width = initial.length * column;
function makeBars(rows: readonly PlaybackPoint[]) {
  return rows.flatMap(({ timeMs, value }, index) => value === null ? [] : [{
    timeMs, x: column * (index + 0.25), y: height - value, width: column / 2, height: value,
  }]);
}

class ReadingGraph {
  private generation = 0;
  private clear = () => {};
  private previous: number | null = null;

  async render(canvas: HTMLCanvasElement, timeMs: number, bars: ReturnType<typeof makeBars>) {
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
  imports: [ActionControl, FieldControl, FormField, Typography],
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">観測値の比較</h1>
      <p role="status">{{ player.frame().timeMs }} ms の値 <strong data-state>{{ player.frame().samples[0]!.value }}</strong></p>
      <figure>
        <div class="plot" aria-hidden="true">
          <canvas #graph hidden></canvas>
          <svg [attr.viewBox]="viewBox">
            @for (bar of bars(); track bar.timeMs) {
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
          @for (sample of samples(); track sample.timeMs) {
            <tr>
              <th scope="row">{{ sample.timeMs }} ms</th>
              <td>{{ sample.value ?? '欠測' }}</td>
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
      <div class="actions">
        <button type="button" uiAction data-correct [disabled]="corrected()" (click)="correct()">1000 ms の値を27に訂正</button>
        <button type="button" uiAction data-stale [disabled]="!corrected()" (click)="stale()">訂正前の接続から届いた応答を確認</button>
      </div>
      <p role="status">{{ feedback() }}</p>
      <ui-form-field controlId="note" label="観測メモ">
        <input uiFieldControl id="note" data-note type="text" #draft [value]="note()" (input)="note.set(draft.value)">
      </ui-form-field>
    </main>
  `,
  styles: `
    main { display: grid; gap: var(--ui-space-field); padding: var(--ui-space-page);
      max-inline-size: var(--ui-size-content); margin-inline: auto; }
    h1, p, figure { margin: 0; }
    .actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-control-gap); }
    .plot { position: relative; max-inline-size: var(--ui-size-grid-item); color: var(--ui-color-focus); }
    svg { display: block; inline-size: 100%; fill: var(--ui-color-muted); }
    canvas { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; }
    canvas[hidden] + svg .selected { fill: currentColor; }
    th, td { text-align: start; padding-block: var(--ui-space-table-y); border-bottom: var(--ui-border-control) solid var(--ui-color-border); }
    caption, figcaption { text-align: start; padding-block: var(--ui-space-control-gap); }
  `,
})
export class AppComponent {
  readonly viewBox = `0 0 ${width} ${height}`;
  readonly note = signal('');
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'measurements', name: '観測記録', durationMs: initial[2].timeMs,
      tracks: [{ id: 'value', name: '観測値', target: 'sensor', property: 'value', kind: 'number',
        seriesId: 'sensor', keys: initial }],
    }],
  });
  readonly samples = computed(() => this.player.data()?.series['sensor'] ?? []);
  readonly bars = computed(() => makeBars(this.samples()));
  readonly corrected = computed(() => this.samples().some(row => row.timeMs === 1000 && row.value === 27));
  readonly feedback = signal('観測した時刻を選ぶと、その時点の値を確認できます。');
  private subscription = 1;
  private readonly original = this.subscription;
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('graph');
  private readonly graph = new ReadingGraph();

  constructor() {
    this.receive(this.original, initial.map(row => ({ ...row, seriesId: 'sensor', sequence: 1 })));
    afterRenderEffect(() => {
      void this.graph.render(this.canvas().nativeElement, this.player.frame().timeMs, this.bars());
    });
  }

  pick(timeMs: number) {
    this.player.seek(timeMs);
  }

  private receive(subscription: number, points: readonly PlaybackPoint[]) {
    if (subscription !== this.subscription) return false;
    const current = this.player.data();
    const revised = appendPlaybackData(current, points);
    if (revised === current) return false;
    // An explicit revision changes the measured series, keeping the selected time.
    this.player.resetData(revised);
    return true;
  }

  correct() {
    if (this.corrected()) return;
    const subscription = ++this.subscription;
    if (this.receive(subscription, [{ seriesId: 'sensor', timeMs: 1000, value: 27, sequence: 2 }])) {
      this.feedback.set('1000 ms の値を20から27に訂正しました。');
    }
  }

  stale() {
    if (!this.corrected()) return;
    // A higher point sequence from a retired subscription is still obsolete.
    const accepted = this.receive(this.original, [{ seriesId: 'sensor', timeMs: 1000, value: 20, sequence: 3 }]);
    if (!accepted) this.feedback.set('古い接続の応答を破棄しました。訂正した値を表示しています。');
  }

  ngOnDestroy() {
    this.subscription++;
    this.graph.destroy();
    this.player.destroy();
  }
}
