import { Component, computed, DestroyRef, inject } from '@angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { ProgressBar } from '../../.ui/generated/angular/feedback';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Typography, ProgressBar, FieldControl, FormField, PlaybackControls],
  template: `
    <main lang="ja">
      <h1 uiTypography="page-title">レッスンの進み具合</h1>
      <p>
        <strong lang="en" data-phase role="status">{{ phase() }}</strong>
        <span data-reading>{{ reading() }}</span>%
      </p>
      <ui-progress-bar controlId="lesson-progress" label="レッスンの進捗率"
        [value]="reading()" [showLabel]="false" [showDescription]="false" />
      <p>全4秒のうち、前半は解説、後半は練習です。</p>
      <ui-playback-controls [controller]="player" />
      <ui-form-field controlId="lesson-note" label="レッスンのメモ">
        <input uiFieldControl data-note type="text" />
      </ui-form-field>
    </main>
  `,
  styles: `
    main {
      display: grid;
      gap: var(--ui-space-control-gap);
      max-inline-size: var(--ui-size-content);
      margin-inline: auto;
      padding: var(--ui-space-page);
    }
    h1, p { margin: 0; }
    strong { margin-inline-end: var(--ui-space-control-gap); }
    [data-reading] { font-variant-numeric: tabular-nums; }
  `,
})
export class AppComponent {
  readonly player = new PlaybackController({
    version: 1,
    scenes: [{
      id: 'lesson', name: 'レッスン', durationMs: 4000,
      tracks: [
        {
          id: 'progress', name: '進捗率', target: 'lesson', property: 'percent', kind: 'number',
          keys: [{ timeMs: 0, value: 0, curve: 'linear' }, { timeMs: 4000, value: 100 }],
        },
        {
          id: 'phase', name: '区間', target: 'lesson', property: 'phase', kind: 'text',
          keys: [{ timeMs: 0, value: 'Intro' }, { timeMs: 2000, value: 'Practice' }],
        },
      ],
    }],
  });

  readonly reading = computed(() => {
    const value = this.player.frame().samples.find(sample => sample.track.id === 'progress')?.value;
    return typeof value === 'number' ? Math.round(value * 1000) / 1000 : null;
  });
  readonly phase = computed(() =>
    this.player.frame().samples.find(sample => sample.track.id === 'phase')?.value
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => this.player.destroy());
  }
}
