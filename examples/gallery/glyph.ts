import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { glyphs } from './pictograms';

@Component({
  selector: 'sample-glyph',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
    [class.dots]="name() === 'more'" focusable="false">
    <path [attr.d]="paths[name()]" [attr.fill]="name() === 'pin2' ? 'currentColor' : 'none'" />
  </svg>`,
  styles: `
    :host { display: inline-flex; flex: none; inline-size: var(--ui-size-icon); vertical-align: middle; }
    svg { inline-size: 100%; aspect-ratio: 1; stroke-width: var(--ui-border-icon); }
    .dots { stroke-width: var(--ui-border-current); }
  `,
})
export class Glyph {
  readonly name = input.required<keyof typeof glyphs>();
  readonly paths = glyphs;
}
