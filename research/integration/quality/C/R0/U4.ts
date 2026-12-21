import { Component, computed, DestroyRef, inject } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, ScrollArea } from '../../.ui/generated/angular/layout';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Container, ScrollArea, PlaybackControls],
  styles: `
    figure { margin: 0; min-inline-size: 0; }
    svg { display: block; inline-size: 100%; block-size: var(--ui-size-knob); }
    rect { fill: var(--ui-color-muted); stroke: var(--ui-color-surface);
      stroke-width: var(--ui-border-focus); vector-effect: non-scaling-stroke; }
    rect.selected { fill: var(--ui-color-action); stroke: var(--ui-color-text); }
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
          <svg role="img" aria-label="時刻順に並べた読み取り件数" [attr.viewBox]="bounds" preserveAspectRatio="none">
            @for (row of readings; track row.timeMs; let i = $index) {
              <rect [attr.x]="i" [attr.y]="peak - row.value" width="1" [attr.height]="row.value"
                [class.selected]="row === selected()" />
            }
          </svg>
          <figcaption>左から順に 0、1000、2000 ms の観測値です。枠線は選択中の値です。</figcaption>
        </figure>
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
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly readings = [
    { timeMs: 0, value: 10 }, { timeMs: 1000, value: 20 }, { timeMs: 2000, value: 30 },
  ];
  readonly peak = Math.max(...this.readings.map(row => row.value));
  readonly bounds = `0 0 ${this.readings.length} ${this.peak}`;
  readonly player = new PlaybackController({ version: 1, scenes: [{
    id: 'scan', name: '読み取り件数', durationMs: this.readings.at(-1)!.timeMs,
    tracks: [{ id: 'count', name: '件数', kind: 'number', target: 'scan', property: 'count',
      keys: this.readings.map(row => ({ ...row, curve: 'step' })) }],
  }] });
  readonly selected = computed(() => {
    const time = this.player.frame().timeMs;
    return this.readings.filter(row => row.timeMs <= time).at(-1)!;
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.player.destroy());
  }
}
