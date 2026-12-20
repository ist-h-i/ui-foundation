import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, ScrollArea, Stack } from '../../.ui/generated/angular/layout';
import {
  appendPlaybackData, PlaybackController, PlaybackControls, type PlaybackPoint,
} from '../../.ui/generated/angular/playback';

const initial = [
  { seriesId: 'count', sequence: 1, timeMs: 0, value: 10 },
  { seriesId: 'count', sequence: 1, timeMs: 1000, value: 20 },
  { seriesId: 'count', sequence: 1, timeMs: 2000, value: 30 },
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Container, ScrollArea, Stack, PlaybackControls],
  styles: `
    figure { margin: 0; }
    svg { display: block; inline-size: 100%; max-block-size: var(--ui-size-grid-item); }
    rect { fill: var(--ui-color-border); }
    rect.selected { fill: var(--ui-color-action); stroke: var(--ui-color-text); stroke-width: var(--ui-border-focus); }
    text { text-anchor: middle; fill: var(--ui-color-text); font-size: var(--ui-text-body); }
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
        <figure>
          <svg viewBox="0 0 360 180" role="img" aria-label="経過時間別の読み取り件数。選択中の棒には枠が付きます。">
            @for (row of readings(); track row.timeMs) {
              @let center = $index * 120 + 60;
              @if (row.value !== null) {
                <rect [attr.x]="center - 30" [attr.y]="150 - row.value * 4" width="60"
                  [attr.height]="row.value * 4" [class.selected]="row === selected()" />
                <text [attr.x]="center" [attr.y]="140 - row.value * 4">{{ row.value }}</text>
              }
              <text [attr.x]="center" y="174">{{ row.timeMs }}</text>
            }
          </svg>
          <figcaption>経過時間（ms）ごとの件数。下の表から観測時刻を選べます。</figcaption>
        </figure>
        <ui-playback-controls [controller]="player" />
        <ui-scroll-area direction="horizontal" height="auto" label="観測記録">
          <table>
            <caption>観測時刻を選んで件数を確認</caption>
            <thead><tr><th scope="col">経過時間</th><th scope="col">件数</th><th scope="col">選択状態</th></tr></thead>
            <tbody>
              @for (row of readings(); track row.timeMs) {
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
        <ui-stack direction="horizontal" gap="compact">
          <button uiAction type="button" data-correct (click)="correct()">1000 ms の件数を27件に訂正</button>
          <button uiAction type="button" data-stale (click)="deliverLate()">以前の購読からの遅延を再現</button>
        </ui-stack>
        <p role="status">{{ message() }}</p>
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly player = new PlaybackController({ version: 1, scenes: [{
    id: 'scan', name: '読み取り件数', durationMs: initial.at(-1)!.timeMs,
    tracks: [{ id: 'count', name: '件数', kind: 'number', target: 'scan', property: 'count', seriesId: 'count',
      keys: initial.map(({ timeMs, value }) => ({ timeMs, value, curve: 'step' })) }],
  }] });
  readonly readings = computed(() => this.player.data()!.series['count']);
  readonly selected = computed(() => {
    const time = this.player.frame().timeMs;
    return this.readings().filter(row => row.timeMs <= time).at(-1)!;
  });
  readonly message = signal('');
  private generation = 1;
  private readonly original = { generation: this.generation, point: initial[1] };

  constructor() {
    this.player.resetData(appendPlaybackData(null, initial));
    inject(DestroyRef).onDestroy(() => this.player.destroy());
  }

  correct() {
    const generation = ++this.generation;
    this.receive(generation, { ...this.original.point, sequence: generation, value: 27 });
  }

  deliverLate() {
    this.receive(this.original.generation, this.original.point);
  }

  private receive(generation: number, point: PlaybackPoint) {
    const current = this.player.data();
    const next = generation === this.generation ? appendPlaybackData(current, [point]) : current;
    if (next === current) {
      this.message.set('以前の観測結果は反映せず、現在の値を保持しました。');
      return;
    }
    // Pin the same time, so the graphic and table update together without changing selection.
    this.player.resetData(next);
    this.message.set(point.timeMs + ' ms の件数を' + point.value + '件に訂正しました。');
  }
}
