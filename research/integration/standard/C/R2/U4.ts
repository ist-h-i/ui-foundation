import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { DataTable, TableContainer } from '../../.ui/generated/angular/data-table';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { appendPlaybackData, PlaybackController, type PlaybackPoint } from '../../.ui/generated/angular/playback';

const samples = [
  { seriesId: 'level', timeMs: 0, sequence: 1, value: 10 },
  { seriesId: 'level', timeMs: 1000, sequence: 1, value: 20 },
  { seriesId: 'level', timeMs: 2000, sequence: 1, value: 30 },
];

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, Container, DataTable, FieldControl, FormField, Stack, TableContainer, Typography],
  template: `
    <main lang="ja">
      <ui-container background="surface" padding="compact">
        <ui-stack [wrap]="false">
          <h1 uiTypography="page-title">測定値の推移</h1>
          <ui-form-field controlId="reading-note" label="測定メモ">
            <input uiFieldControl data-note type="text">
          </ui-form-field>
          <p role="status" aria-atomic="true">
            {{ frame().timeMs }} ms の測定値　<strong data-state>{{ frame().samples[0].value }}</strong>
          </p>
          <figure>
            <div data-standard>
              <svg viewBox="0 0 300 126" role="img" [attr.aria-label]="description()">
                <polyline [attr.points]="line()" />
                @for (point of plot(); track point.timeMs) {
                  <circle [attr.cx]="point.x" [attr.cy]="point.y" r="7"
                          [class.selected]="point.timeMs === frame().timeMs" />
                }
              </svg>
            </div>
            <figcaption>
              @for (point of rows(); track point.timeMs) {
                <div [class.selected]="point.timeMs === frame().timeMs">
                  <strong>{{ point.value }}</strong>
                  <span>{{ point.timeMs }} ms</span>
                </div>
              }
            </figcaption>
          </figure>
          <ui-table-container label="測定一覧">
            <table uiTable caption="時刻を選んで測定値を確認">
              <thead><tr><th scope="col">時刻 (ms)</th><th scope="col">測定値</th></tr></thead>
              <tbody>
                @for (point of rows(); track point.timeMs) {
                  <tr>
                    <th scope="row">
                      <button uiAction type="button" emphasis="secondary" tone="normal"
                          [attr.data-pick]="point.timeMs === 1000 ? '' : null"
                          [attr.aria-label]="point.timeMs + ' ms を選択'"
                          [attr.aria-pressed]="point.timeMs === frame().timeMs"
                          (click)="player.seek(point.timeMs)">{{ point.timeMs }}</button>
                    </th>
                    <td>{{ point.value }} @if (point.timeMs === frame().timeMs) { <strong>選択中</strong> }</td>
                  </tr>
                }
              </tbody>
            </table>
          </ui-table-container>
          <form novalidate (submit)="$event.preventDefault(); correct()">
            <ui-form-field controlId="reading-edit" [label]="frame().timeMs + ' ms の訂正値'"
                [required]="true" hint="0以上の整数" hintPosition="before" [error]="error()">
              <input uiFieldControl #entry type="text" inputmode="numeric" [value]="draft()"
                  (input)="edit(entry.value)">
            </ui-form-field>
            <button uiAction type="submit" emphasis="primary" tone="normal"
                [disabled]="!!error() || draft() === acceptedText()" [focusOnDisable]="entry">測定値を訂正</button>
          </form>
          <ui-stack direction="horizontal">
            <button uiAction type="button" data-correct emphasis="secondary" tone="normal"
                [disabled]="corrected()" [focusOnDisable]="updateResult"
                (click)="revise(1000, 27)">1000 ms の測定値を27に訂正</button>
            <button uiAction type="button" data-stale emphasis="tertiary" tone="normal"
                [disabled]="!prior()" (click)="deliverLate()">訂正前の遅延受信を再現</button>
          </ui-stack>
          <p #updateResult role="status" tabindex="-1" aria-atomic="true">
            {{ updateMessage() }}
          </p>
        </ui-stack>
      </ui-container>
    </main>
  `,
  styles: `
    :host { display: block; min-inline-size: 0; }
    h1, p, figure { margin: 0; }
    input, button { box-sizing: border-box; max-inline-size: 100%; }
    th button { min-inline-size: max-content; }
    td strong { display: block; }
    figure, [data-standard], svg { display: block; inline-size: 100%; min-inline-size: 0; }
    svg { block-size: auto; }
    [role=status]:focus {
      outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: var(--ui-border-focus-offset);
    }
    polyline, circle { fill: none; stroke: var(--ui-color-action); stroke-width: var(--ui-border-focus); }
    circle { fill: var(--ui-color-surface); }
    circle.selected { fill: var(--ui-color-action); }
    figcaption {
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); text-align: center;
      font-variant-numeric: tabular-nums; font-size: var(--ui-text-small); overflow-wrap: anywhere;
    }
    figcaption strong, figcaption span { display: block; }
    figcaption .selected strong { text-decoration: underline; text-decoration-thickness: var(--ui-border-focus); }
  `,
})
export class AppComponent {
  readonly player = new PlaybackController({ version: 1, scenes: [{
    id: 'measurement', name: '測定', durationMs: 2000,
    tracks: [{ id: 'level', name: '測定値', target: 'display', property: 'value',
      kind: 'number', seriesId: 'level', keys: [{ timeMs: 0, value: samples[0].value }] }],
  }] });
  readonly frame = this.player.frame;
  readonly rows = computed(() => this.player.data()!.series['level']);
  private generation = 1;
  readonly prior = signal<{ generation: number; point: PlaybackPoint } | null>(null);
  readonly updateMessage = signal('訂正すると、訂正前に送られた測定値の遅延受信を試せます。');
  readonly corrected = computed(() => this.rows().some(row => row.timeMs === 1000 && row.value === 27));
  readonly description = computed(() => this.rows().map(row => row.timeMs + ' ms で' + row.value).join('、'));
  readonly plot = computed(() => {
    const rows = this.rows();
    const maximum = Math.max(1, ...rows.map(point => point.value!));
    return rows.map((point, i) => ({
      timeMs: point.timeMs, x: 50 + i * 100, y: 113 - 100 * point.value! / maximum,
    }));
  });
  readonly line = computed(() => this.plot().map(point => point.x + ',' + point.y).join(' '));
  private readonly drafts = signal<Partial<Record<number, string>>>({});
  readonly acceptedText = computed(() => String(this.frame().samples[0].value));
  readonly draft = computed(() => this.drafts()[this.frame().timeMs] ?? this.acceptedText());
  readonly error = computed(() => /^[0-9]+$/.test(this.draft()) && Number.isSafeInteger(Number(this.draft()))
    ? null : '0以上の整数を入力してください。');

  constructor() { this.player.resetData(appendPlaybackData(null, samples)); }
  ngOnDestroy() { this.player.destroy(); }

  edit(value: string) {
    this.drafts.update(drafts => ({ ...drafts, [this.frame().timeMs]: value }));
  }

  correct() {
    if (this.error() || this.draft() === this.acceptedText()) return;
    const timeMs = this.frame().timeMs;
    this.revise(timeMs, Number(this.draft()));
    this.drafts.update(drafts => ({ ...drafts, [timeMs]: undefined }));
  }

  revise(timeMs: number, value: number) {
    const point = this.rows().find(row => row.timeMs === timeMs);
    if (!point || point.value === value) return;
    // The old subscription can have a later sequence than our correction.
    this.prior.set({ generation: this.generation, point: { ...point, sequence: point.sequence + 2 } });
    this.generation++;
    this.receive(this.generation, { ...point, value, sequence: point.sequence + 1 });
    this.updateMessage.set(timeMs + ' ms の測定値を' + value + 'に訂正しました。');
  }

  deliverLate() {
    const old = this.prior();
    if (old && !this.receive(old.generation, old.point)) {
      this.updateMessage.set('訂正前の受信分は反映しませんでした。現在の測定値を維持しています。');
    }
  }

  private receive(generation: number, point: PlaybackPoint) {
    if (generation !== this.generation) return false;
    const current = this.player.data();
    const next = appendPlaybackData(current, [point]);
    if (next === current) return false;
    this.player.resetData(next);
    return true;
  }
}
