import { booleanAttribute, Directive, effect, ElementRef, inject, input, output, untracked } from '@angular/core';
import type { InteractionCommit } from './interaction-model';
import { HandleInteraction } from './interaction-runtime';
import { injectUiMessage } from './locale';

export interface PanelRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface PanelContext {
  target: HTMLElement;
  revision: unknown;
  rendered: PanelRect;
  viewportWidth: number;
  viewportHeight: number;
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
}

function pixels(value: string, fallback: number): number {
  return value.endsWith('px') && Number.isFinite(parseFloat(value)) ? parseFloat(value) : fallback;
}

function limits(min: string, max: string, frame: number, borderBox: boolean, available: number) {
  // A border box can never shrink below its padding and borders, even if
  // min-height is smaller. Both input and output use getBoundingClientRect.
  const offset = borderBox ? 0 : frame;
  return {
    min: Math.max(frame, pixels(min, 0) + offset),
    max: Math.min(available, pixels(max, available) + offset),
  };
}

// A browser may round a requested CSS rectangle to fractional layout pixels.
function matches(actual: PanelRect, expected: PanelRect): boolean {
  return Math.abs(actual.left - expected.left) < .5 && Math.abs(actual.top - expected.top) < .5 &&
    Math.abs(actual.width - expected.width) < .5 && Math.abs(actual.height - expected.height) < .5;
}

@Directive({ standalone: true })
abstract class PanelHandle {
  readonly target = input.required<HTMLElement>();
  /** Change this input when replacing the layout even if the measured bounds coincide. */
  readonly uiHandleRevision = input<unknown>();
  readonly uiHandleDisabled = input(false, {transform: booleanAttribute});
  readonly rectChange = output<PanelRect>();
  readonly rectCommitted = output<InteractionCommit<PanelRect>>();
  protected abstract readonly operation: 'move' | 'resize';
  protected readonly message = injectUiMessage();
  private readonly handle = inject<ElementRef<HTMLButtonElement>>(ElementRef).nativeElement;
  protected readonly interaction = new HandleInteraction<PanelRect, PanelContext>({
    snapshot: () => {
      const target = this.target(), view = target.ownerDocument.defaultView;
      if (!view || !target.isConnected || this.blocked()) return null;
      const {left, top, width, height} = target.getBoundingClientRect();
      const style = view.getComputedStyle(target);
      const borderBox = style.boxSizing === 'border-box';
      const horizontal = limits(style.minWidth, style.maxWidth, pixels(style.paddingLeft, 0) + pixels(style.paddingRight, 0)
        + pixels(style.borderLeftWidth, 0) + pixels(style.borderRightWidth, 0), borderBox, view.innerWidth);
      const vertical = limits(style.minHeight, style.maxHeight, pixels(style.paddingTop, 0) + pixels(style.paddingBottom, 0)
        + pixels(style.borderTopWidth, 0) + pixels(style.borderBottomWidth, 0), borderBox, view.innerHeight);
      return {
        initial: {left, top, width, height},
        context: {
          target, revision: this.uiHandleRevision(), rendered: {left, top, width, height},
          viewportWidth: view.innerWidth, viewportHeight: view.innerHeight,
          minWidth: horizontal.min, minHeight: vertical.min,
          maxWidth: horizontal.max, maxHeight: vertical.max,
        },
      };
    },
    invalidated: (context, value) => {
      const view = context.target.ownerDocument.defaultView;
      if (context.target !== this.target() || !Object.is(context.revision, this.uiHandleRevision()) || !context.target.isConnected ||
          view?.innerWidth !== context.viewportWidth || view.innerHeight !== context.viewportHeight) return 'replaced';
      // Accept both a synchronous preview and the previous layout until Angular renders.
      const actual = context.target.getBoundingClientRect();
      if (matches(actual, value)) context.rendered = actual;
      else if (!matches(actual, context.rendered)) return 'replaced';
      return this.blocked() ? 'disabled' : null;
    },
    offset: (rect, context, x, y) => this.adjust(rect, context, x, y),
    equal: (a, b) => a.left === b.left && a.top === b.top && a.width === b.width && a.height === b.height,
    change: rect => {
      this.rectChange.emit({...rect});
      this.interaction.check();
    },
    commit: change => this.rectCommitted.emit(change),
  });

  /** Read-only temporary layout. A removed handle cannot leave a preview here. */
  readonly previewRect = this.interaction.previewValue;

  constructor() {
    effect(() => {
      this.target();
      this.uiHandleRevision();
      this.uiHandleDisabled();
      untracked(() => this.interaction.check());
    });
  }

  private blocked(): boolean {
    return this.uiHandleDisabled() || this.handle.matches(':disabled,[aria-disabled="true"]');
  }

  protected start(event: PointerEvent): void {
    if (!this.blocked()) this.interaction.start(event);
  }

  protected key(event: KeyboardEvent): void {
    if (!this.interaction.acceptsKey(event) || this.blocked()) return;
    const style = this.handle.ownerDocument.defaultView?.getComputedStyle(this.handle);
    const step = (parseFloat(style?.paddingInlineStart ?? '') || 1) * (event.shiftKey ? 4 : 1);
    const x = event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0;
    const y = event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0;
    if (!x && !y) return;
    event.preventDefault();
    this.interaction.adjust('keyboard', (rect, context) => this.adjust(rect, context, x, y));
  }

  private adjust(rect: PanelRect, bounds: PanelContext, x: number, y: number): PanelRect {
    const {viewportWidth, viewportHeight} = bounds;
    const move = this.operation === 'move';
    const width = move ? rect.width : Math.max(Math.min(bounds.minWidth, viewportWidth),
      Math.min(rect.width + x, viewportWidth - rect.left, bounds.maxWidth));
    const height = move ? rect.height : Math.max(Math.min(bounds.minHeight, viewportHeight),
      Math.min(rect.height + y, viewportHeight - rect.top, bounds.maxHeight));
    return {
      left: Math.max(0, Math.min(rect.left + (move ? x : 0), viewportWidth - width)),
      top: Math.max(0, Math.min(rect.top + (move ? y : 0), viewportHeight - height)),
      width, height,
    };
  }
}

const events = {
  '(pointerdown)': 'start($event)',
  '(pointermove)': 'interaction.track($event)',
  '(pointerup)': 'interaction.track($event)',
  '(pointercancel)': 'interaction.track($event)',
  '(lostpointercapture)': 'interaction.track($event)',
  '(keydown)': 'key($event)',
  '[style.touch-action]': '"none"',
  '[attr.data-interaction]': 'interaction.source()',
  '[attr.aria-pressed]': 'interaction.source() === "keyboard"',
  '[attr.aria-description]': 'interaction.source() === "keyboard" ? message({id: "uiFoundation.interaction.previewInstructions"}) : null',
  '[style.box-shadow]': 'interaction.source() === "keyboard" ? "inset 0 0 0 var(--ui-border-focus) currentColor" : null',
};

@Directive({selector: 'button[uiMoveHandle]', standalone: true, host: events})
export class MoveHandle extends PanelHandle {
  protected readonly operation = 'move';
}

@Directive({selector: 'button[uiResizeHandle]', standalone: true, host: events})
export class ResizeHandle extends PanelHandle {
  protected readonly operation = 'resize';
}
