import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Typography } from '../../.ui/generated/angular/display';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Typography, PlaybackControls, ActionControl, FormField, FieldControl],
  styles: `
    main {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--ui-space-field);
      max-inline-size: var(--ui-size-content);
      margin-inline: auto;
      padding: var(--ui-space-page);
      font-family: var(--ui-font-body);
      font-size: var(--ui-text-body);
      line-height: var(--ui-leading-body);
      color: var(--ui-color-text);
      background: var(--ui-color-background);
      overflow-wrap: anywhere;
    }
    h1, p, figure { margin: 0; }
    svg { display: block; inline-size: 100%; }
    figcaption { font-variant-numeric: tabular-nums; }
  `,
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">振動する点の位置</h1>
      <p>点は4秒で −1 から 1 へ移動し、2秒で中心の 0 を通ります。</p>
      @if (point(); as current) {
        <figure>
          <svg viewBox="0 0 240 46" aria-hidden="true" focusable="false">
            <path d="M20 12H220 M20 7V17 M120 7V17 M220 7V17" stroke="currentColor" />
            <circle [attr.cx]="120 + 100 * current.position" cy="12" r="6" fill="currentColor" />
            <g text-anchor="middle" fill="currentColor">
              <text x="20" y="38">−1</text>
              <text x="120" y="38">0</text>
              <text x="220" y="38">1</text>
            </g>
          </svg>
          <figcaption>
            位置 <strong data-reading>{{ current.position }}</strong>
            区間 <span data-phase lang="en">{{ current.phase }}</span>
            中心からの距離 <strong data-reference>{{ current.distance }}</strong>
          </figcaption>
        </figure>
      } @else {
        <p>この時点の位置と区間を取得できません。</p>
      }
      <ui-playback-controls [controller]="player" />
      <div>
        <button uiAction type="button" emphasis="secondary" tone="normal" data-jump
          (click)="player.seek(1000)">1秒の位置で一時停止</button>
      </div>
      <ui-form-field controlId="oscillator-note" label="観察メモ">
        <input uiFieldControl type="text" data-note />
      </ui-form-field>
    </main>
  `,
})
export class AppComponent {
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'sweep', name: '左端から右端へ', durationMs: 4000,
      tracks: [
        {
          id: 'position', name: '位置', target: 'point', property: 'x', kind: 'number',
          keys: [{ timeMs: 0, value: -1, curve: 'linear' }, { timeMs: 4000, value: 1 }],
        },
        {
          id: 'phase', name: '区間', target: 'point', property: 'phase', kind: 'text',
          keys: [{ timeMs: 0, value: 'Left' }, { timeMs: 2000, value: 'Right' }],
        },
      ],
    }],
  });

  readonly point = computed(() => {
    const { samples } = this.player.frame();
    const position = samples.find(sample => sample.track.id === 'position')?.value;
    const phase = samples.find(sample => sample.track.id === 'phase')?.value;
    return typeof position === 'number' && typeof phase === 'string'
      ? { position, phase, distance: Math.abs(position) } : null;
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.player.destroy());
  }
}
