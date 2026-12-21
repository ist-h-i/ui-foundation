import { Component, computed, signal, type OnDestroy } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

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
    version: 1,
    scenes: [{
      id: 'processing', name: '処理件数', durationMs: rows[rows.length - 1]!.timeMs,
      tracks: [{
        id: 'counts', name: '処理件数', kind: 'number', target: 'requests', property: 'count',
        keys: rows.map(row => ({ ...row, curve: 'step' as const })),
      }],
    }],
  } as const;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionControl, FieldControl, FormField, Typography, Container, Stack, PlaybackControls],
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
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-correct (click)="correct()"
              [disabled]="readings()[1]!.value === 27">1000 ms の処理件数を27件に訂正</button>
            <button uiAction type="button" data-stale (click)="receive(previousId, initialRows)">
              以前の購読から遅れた応答を受信
            </button>
          </ui-stack>
          <p role="status">{{ notice() }}</p>
          <svg [attr.viewBox]="'0 0 ' + readings().length * peak() + ' ' + peak()"
            role="img" aria-label="左から時間順に処理件数を示す棒グラフ。数値は表に掲載しています。">
            @for (row of readings(); track row.timeMs; let i = $index) {
              <rect [attr.x]="(i + 0.25) * peak()" [attr.y]="peak() - row.value"
                [attr.width]="peak() / 2" [attr.height]="row.value"
                [class.selected]="row.timeMs === selectedTime()" />
            }
          </svg>
          <table>
            <caption>観測時点ごとの処理件数</caption>
            <thead>
              <tr><th scope="col">経過時間</th><th scope="col">件数</th><th scope="col">観測点</th></tr>
            </thead>
            <tbody>
              @for (row of readings(); track row.timeMs) {
                <tr>
                  <th scope="row">{{ row.timeMs }} ms</th>
                  <td>{{ row.value }} 件</td>
                  <td>
                    <button uiAction type="button" [attr.data-pick]="row.timeMs === 1000 ? '' : null"
                      [attr.aria-pressed]="row.timeMs === selectedTime()"
                      [attr.aria-label]="(row.timeMs === selectedTime() ? '選択中' : '選択') + '　' + row.timeMs + ' ms'"
                      (click)="player.seek(row.timeMs)">{{ row.timeMs === selectedTime() ? '選択中' : '選択' }}</button>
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
  readonly initialRows = initial;
  readonly readings = signal(initial);
  readonly peak = computed(() => Math.max(...this.readings().map(row => row.value)));
  readonly player = new PlaybackController(timeline(initial));
  readonly value = computed(() => this.player.frame().samples[0]!.value);
  readonly selectedTime = computed(() => {
    const time = this.player.frame().timeMs;
    return this.readings().reduce((start, row) => row.timeMs <= time ? row.timeMs : start, 0);
  });
  readonly notice = signal('表の観測点を選択すると、その時点の処理件数を確認できます。');
  private subscription = 1;
  previousId = 0;

  correct(): void {
    if (this.readings()[1]!.value === 27) return;
    this.previousId = this.subscription;
    this.subscription += 1;
    const revised = this.readings().map(row => row.timeMs === 1000 ? { ...row, value: 27 } : row);
    this.receive(this.subscription, revised);
  }

  receive(subscription: number, rows: readonly Reading[]): void {
    if (subscription !== this.subscription) {
      this.notice.set('以前の購読から応答が届きました。現在の観測値は変更していません。');
      return;
    }
    const time = this.player.frame().timeMs;
    this.readings.set(rows);
    this.player.replace(timeline(rows), time);
    this.notice.set('1000 ms の処理件数を27件に訂正しました。');
  }

  ngOnDestroy(): void {
    this.player.destroy();
  }
}
