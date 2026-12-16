import { ChangeDetectionStrategy, Component, computed, signal, viewChild, type AfterViewInit, type OnDestroy } from '@angular/core';
import { ActionControl, FieldControl, FormField, UiLocaleScope } from '../../.ui/generated/angular/core';
import { Typography } from '../../.ui/generated/angular/display';
import { DrawingSurface } from '../../.ui/generated/angular/drawing';
import { makeDrawingObject, type DrawingIntent } from '../../.ui/generated/angular/drawing-model';
import { PlaybackController, PlaybackControls } from '../../.ui/generated/angular/playback';
import { applyPlaybackProjectIntent, createPlaybackWorkspace, projectDrawing } from '../../.ui/generated/angular/playback-drawing';

function productTransfer() {
  const layer = 'route';
  return createPlaybackWorkspace({
    version: 1,
    drawing: {
      version: 1,
      pages: [{
        id: 'transfer', name: 'Product route', width: 464, height: 160, margin: 8, grid: 20,
        layers: [{ id: layer, name: 'Route', visible: true, locked: false }],
        groups: [], connections: [],
        objects: [
          makeDrawingObject('line', layer, { x: 32, y: 78, width: 400, height: 4 }, {
            id: 'path', name: 'Travel path', points: [{ x: 0, y: 0.5 }, { x: 1, y: 0.5 }],
          }),
          makeDrawingObject('line', layer, { x: 230, y: 58, width: 4, height: 44 }, {
            id: 'marker', name: 'Halfway mark', points: [{ x: 0.5, y: 0 }, { x: 0.5, y: 1 }],
          }),
          makeDrawingObject('text', layer, { x: 16, y: 104, width: 100, height: 32 }, {
            id: 'start', text: 'Source', align: 'left',
          }),
          makeDrawingObject('text', layer, { x: 182, y: 22, width: 100, height: 32 }, {
            id: 'middle', text: 'Halfway',
          }),
          makeDrawingObject('text', layer, { x: 328, y: 104, width: 120, height: 32 }, {
            id: 'end', text: 'Destination', align: 'right',
          }),
          makeDrawingObject('circle', layer, { x: 20, y: 68, width: 24, height: 24 }, {
            id: 'dot', name: 'Product',
          }),
        ],
      }],
    },
    playback: {
      version: 1,
      scenes: [{
        id: 'journey', name: 'Transfer', durationMs: 4000,
        tracks: [
          {
            id: 'position', name: 'Horizontal position', pageId: 'transfer', target: 'dot', property: 'x',
            kind: 'number', keys: [{ timeMs: 0, value: 20, curve: 'linear' }, { timeMs: 4000, value: 420 }],
          },
          {
            id: 'phase', name: 'Route section', target: 'product', property: 'phase', kind: 'text',
            keys: [{ timeMs: 0, value: 'Source' }, { timeMs: 2000, value: 'Destination' }],
          },
        ],
      }],
    },
  });
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, DrawingSurface, PlaybackControls, FieldControl, FormField, Typography, UiLocaleScope],
  styles: `
    main {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--ui-space-control-gap);
      padding: var(--ui-space-page);
      max-inline-size: var(--ui-size-content);
      margin-inline: auto;
      font-family: var(--ui-font-body);
      font-size: var(--ui-text-body);
      line-height: var(--ui-leading-body);
      color: var(--ui-color-text);
      overflow-wrap: anywhere;
    }
    h1, p { margin: 0; }
    .readings { display: flex; flex-wrap: wrap; gap: var(--ui-space-control-gap) var(--ui-space-field); }
    strong { font-variant-numeric: tabular-nums; font-weight: var(--ui-weight-control); }
  `,
  template: `
    <main [uiLocale]="{ locale: 'en' }">
      <h1 uiTypography="page-title">Product transfer</h1>
      <p>Move the slider to follow the product. The destination section begins at the halfway mark.</p>
      <div class="readings">
        <p>Horizontal position <strong data-reading>{{ reading() }}</strong></p>
        <p>Distance from halfway <strong data-reference>{{ distance() }}</strong></p>
        <p>Section <strong data-phase role="status">{{ phase() }}</strong></p>
      </div>
      <ui-drawing-surface label="Product route from source to destination" [readonly]="true"
        [state]="drawing()" (intent)="navigate($event)" />
      <ui-playback-controls [controller]="player" />
      <div>
        <button uiAction type="button" emphasis="secondary" tone="normal" data-jump
          (click)="player.seek(1000)">Pause at 1 second</button>
      </div>
      <ui-form-field controlId="transfer-note" label="Notes">
        <input uiFieldControl type="text" data-note />
      </ui-form-field>
    </main>
  `,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private readonly workspace = signal(productTransfer());
  private readonly surface = viewChild.required(DrawingSurface);
  readonly player = new PlaybackController(this.workspace().playback);
  readonly drawing = computed(() => projectDrawing(this.workspace().drawing, this.player.frame()));
  readonly reading = computed(() => {
    const x = this.player.frame().samples.find(({ track }) => track.id === 'position')?.value;
    return typeof x === 'number' ? x : null;
  });
  readonly distance = computed(() => {
    const x = this.reading();
    return x === null ? null : Math.abs(x - 220);
  });
  readonly phase = computed(() => this.player.frame().samples.find(({ track }) => track.id === 'phase')?.value);

  ngAfterViewInit() {
    this.surface().fit();
  }

  navigate(action: DrawingIntent) {
    if (action.type !== 'viewport' && action.type !== 'select') return;
    const next = applyPlaybackProjectIntent(this.workspace(), { type: 'drawing', action });
    if (next.accepted) this.workspace.set(next.state);
  }

  ngOnDestroy() {
    this.player.destroy();
  }
}
