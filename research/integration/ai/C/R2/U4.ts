import { Component, computed, signal, type OnDestroy } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Stack } from '../../.ui/generated/angular/layout';
import { PlaybackController } from '../../.ui/generated/angular/playback';

interface Reading {
  readonly timeMs: number;
  readonly value: number;
}

const initial: readonly Reading[] = [
  { timeMs: 0, value: 10 },
  { timeMs: 1000, value: 20 },
  { timeMs: 2000, value: 30 },
];

function timeline(rows: readonly Reading[]) {
  return {
    version: 1 as const,
    scenes: [{
      id: 'batch', name: '申請処理', durationMs: rows[rows.length - 1]!.timeMs,
      tracks: [{
        id: 'processed', name: '処理件数', target: 'applications', property: 'count', kind: 'number' as const,
        keys: rows.map(row => ({ ...row, curve: 'step' as const })),
      }],
    }],
  };
}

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
          <svg [attr.viewBox]="'0 0 ' + readings().length + ' 1'" role="img"
              aria-label="処理件数は左から時刻順です。各時刻の値は下の表にあります。">
            @for (item of readings(); track item.timeMs; let index = $index) {
              <rect [attr.x]="index" width="1" [attr.y]="1 - item.value / maximum()"
                  [attr.height]="item.value / maximum()" [class.selected]="player.frame().timeMs === item.timeMs" />
            }
          </svg>
          <figcaption>開始からの経過時間ごとの累計件数</figcaption>
        </figure>
        <ui-stack direction="horizontal">
          <button uiAction type="button" data-correct (click)="correct()">1000 ms の値を27件に訂正</button>
          <button uiAction type="button" data-stale (click)="receivePrevious()">訂正前の観測結果を受信</button>
        </ui-stack>
        <p role="status">{{ message() }}</p>
        <table>
          <caption>観測時刻を選択</caption>
          <thead><tr><th scope="col">時刻（ms）</th><th scope="col">件数</th><th scope="col">操作</th></tr></thead>
          <tbody>
            @for (item of readings(); track item.timeMs) {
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
  readonly readings = signal(initial);
  readonly maximum = computed(() => Math.max(...this.readings().map(row => row.value)));
  readonly player = new PlaybackController(timeline(this.readings()));
  readonly count = computed(() => this.player.frame().samples[0]!.value);
  readonly message = signal('開始時の観測結果を表示しています。');

  private readonly original = Symbol('original');
  private subscription: symbol = this.original;

  correct() {
    this.subscription = Symbol('correction');
    this.receive(this.subscription, this.readings().map(row =>
      row.timeMs === 1000 ? { ...row, value: 27 } : row));
  }

  receivePrevious() {
    this.receive(this.original, initial);
  }

  private receive(subscription: symbol, rows: readonly Reading[]) {
    if (subscription !== this.subscription) {
      this.message.set('以前の購読の結果が届きました。訂正後の表示を維持しています。');
      return;
    }
    const selected = this.player.frame().timeMs;
    this.readings.set(rows);
    this.player.replace(timeline(rows), selected);
    this.message.set(subscription === this.original ? '初回の観測結果です。' : '1000 ms の値を訂正しました。');
  }

  ngOnDestroy() {
    this.player.destroy();
  }
}
