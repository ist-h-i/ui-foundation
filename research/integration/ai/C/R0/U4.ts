import { Component, computed, type OnDestroy } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Stack } from '../../.ui/generated/angular/layout';
import { PlaybackController } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Stack],
  styles: `
    svg { display: block; inline-size: 100%; max-inline-size: var(--ui-size-dialog); }
    rect {
      fill: var(--ui-color-muted);
      stroke: var(--ui-color-surface);
      stroke-width: var(--ui-border-control);
      vector-effect: non-scaling-stroke;
    }
    rect.selected { fill: var(--ui-color-action); }
    td, th { text-align: start; padding: var(--ui-space-table-y) var(--ui-space-table-x); }
  `,
  template: `
    <main lang="ja" data-ui-profile="guided">
      <ui-stack>
        <h1 uiTypography="page-title">申請の処理件数の推移</h1>
        <p role="status">選択中　{{ player.frame().timeMs }} ms 時点で <strong data-state>{{ count() }}</strong> 件</p>
        <figure>
          <svg [attr.viewBox]="'0 0 ' + readings.length + ' 1'" role="img"
              aria-label="処理件数は左から時刻順です。各時刻の値は下の表にあります。">
            @for (item of readings; track item.timeMs; let index = $index) {
              <rect [attr.x]="index" width="1" [attr.y]="1 - item.value / maximum"
                  [attr.height]="item.value / maximum" [class.selected]="player.frame().timeMs === item.timeMs" />
            }
          </svg>
          <figcaption>開始からの経過時間ごとの累計件数</figcaption>
        </figure>
        <table>
          <caption>観測時刻を選択</caption>
          <thead><tr><th scope="col">時刻（ms）</th><th scope="col">件数</th><th scope="col">操作</th></tr></thead>
          <tbody>
            @for (item of readings; track item.timeMs) {
              <tr>
                <th scope="row">{{ item.timeMs }}</th>
                <td>{{ item.value }}</td>
                <td>
                  <button uiAction type="button" [attr.data-pick]="item.timeMs === 1000 ? '' : null"
                      [attr.aria-pressed]="player.frame().timeMs === item.timeMs"
                      [attr.aria-label]="item.timeMs + ' ms の観測値を選択'"
                      (click)="player.seek(item.timeMs)">
                    {{ player.frame().timeMs === item.timeMs ? '選択中' : '選択' }}
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
        <ui-form-field label="観測メモ" controlId="measurement-note">
          <input id="measurement-note" data-note uiFieldControl type="text">
        </ui-form-field>
      </ui-stack>
    </main>
  `,
})
export class AppComponent implements OnDestroy {
  readonly readings = [
    { timeMs: 0, value: 10 },
    { timeMs: 1000, value: 20 },
    { timeMs: 2000, value: 30 },
  ] as const;
  readonly maximum = Math.max(...this.readings.map(row => row.value));
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'batch', name: '申請処理', durationMs: this.readings[2].timeMs,
      tracks: [{
        id: 'processed', name: '処理件数', target: 'applications', property: 'count', kind: 'number',
        keys: this.readings.map(row => ({ ...row, curve: 'step' as const })),
      }],
    }],
  });
  readonly count = computed(() => this.player.frame().samples[0]!.value);

  ngOnDestroy() {
    this.player.destroy();
  }
}
