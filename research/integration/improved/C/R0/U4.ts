import { Component, computed } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { DataTable, TableContainer } from '../../.ui/generated/angular/data-table';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Typography, FormField, FieldControl, ActionControl, DataTable, TableContainer, PlaybackControls],
  styles: `
    svg { display: block; inline-size: 100%; max-inline-size: var(--ui-size-grid-item); }
    rect { fill: var(--ui-color-muted); }
    rect.selected { fill: var(--ui-color-action); }
    line { stroke: var(--ui-color-text); stroke-width: var(--ui-border-control); }
  `,
  template: `
    <main lang="ja">
      <ui-container>
        <h1 uiTypography="page-title">観測値の推移</h1>
        <ui-form-field controlId="reading-note" label="観測メモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <p role="status">選択中の観測値　<strong data-state>{{ value() }}</strong></p>
        <svg viewBox="0 0 60 36" role="img" aria-label="時刻順の観測値。下線は選択中の棒を示します。">
          @for (row of readings; track row.timeMs; let i = $index) {
            <rect [attr.x]="i * 20 + 2" [attr.y]="30 - row.value" width="16" [attr.height]="row.value"
              [class.selected]="row.value === value()" />
            @if (row.value === value()) {
              <line [attr.x1]="i * 20 + 2" [attr.x2]="i * 20 + 18" y1="33" y2="33" />
            }
          }
        </svg>
        <ui-table-container label="時刻別の観測記録">
          <table uiTable caption="時刻を選んで観測値を確認">
            <thead><tr><th scope="col">経過時間</th><th scope="col">観測値</th></tr></thead>
            <tbody>
              @for (row of readings; track row.timeMs) {
                <tr>
                  <th scope="row">
                    <button uiAction type="button" [attr.data-pick]="row.timeMs === 1000 ? '' : null"
                      [attr.aria-pressed]="row.value === value()" [emphasis]="row.value === value() ? 'primary' : 'secondary'"
                      tone="normal" (click)="player.seek(row.timeMs)">{{ row.timeMs }} ms</button>
                  </th>
                  <td>{{ row.value }}</td>
                </tr>
              }
            </tbody>
          </table>
        </ui-table-container>
        <ui-playback-controls [controller]="player" />
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  readonly readings = [
    { timeMs: 0, value: 10 },
    { timeMs: 1000, value: 20 },
    { timeMs: 2000, value: 30 },
  ];
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'measurements', name: '観測記録', durationMs: 2000,
      tracks: [{
        id: 'sensor', name: '観測値', kind: 'number', target: 'sensor', property: 'reading',
        keys: this.readings.map(row => ({ ...row, curve: 'step' as const })),
      }],
    }],
  });
  readonly value = computed(() => this.player.frame().samples[0]!.value);

  ngOnDestroy(): void {
    this.player.destroy();
  }
}
