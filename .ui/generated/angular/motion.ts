import {
  afterNextRender, afterRenderEffect, type AfterRenderRef, DestroyRef, Directive, ElementRef,
  inject, Injector, input, type Signal,
} from '@angular/core';
import { sortablePresentation, type SortablePresentation } from './collection-runtime';
import { revealHeights } from './motion-model';
import { MotionRun } from './motion-runtime';

export type DisclosureMotionMode = 'none' | 'standard' | 'spring';
export type SortableListMotionMode = 'none' | 'standard' | 'inertia';

/** Observe native open changes. Never delay or synthesize a toggle. */
@Directive({selector: 'ui-disclosure[uiMotion]', standalone: true})
export class DisclosureMotion {
  readonly uiMotion = input.required<DisclosureMotionMode>();
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly run = new MotionRun();

  constructor() {
    const lifetime = inject(DestroyRef);
    afterRenderEffect(onCleanup => {
      const mode = this.uiMotion();
      const details = this.host.querySelector<HTMLDetailsElement>(':scope > details');
      const viewport = details?.querySelector<HTMLElement>(':scope > .ui-disclosure-viewport');
      const content = viewport?.firstElementChild;
      const view = this.host.ownerDocument.defaultView;
      if (!details || !viewport || !content || !view?.MutationObserver ||
          (mode !== 'standard' && mode !== 'spring')) return;

      let open = details.open;
      const reveal = () => {
        if (open === details.open) return;
        open = details.open;
        const canExpose = view.CSS?.supports('selector(details::details-content)') && 'inert' in viewport;
        // A caller can focus a field in the same task as opening. That
        // focusin happened before this mutation observer ran.
        const focused = open && viewport.contains(viewport.ownerDocument.activeElement);
        if (focused || (!open && !canExpose) || !this.run.canMeasure(this.host)) {
          this.run.stop('cancelled');
          return;
        }
        // The native state has already changed. Keep the same content in
        // place while closing, with the projected controls out of the tab order.
        const current = this.run.active ? viewport.getBoundingClientRect().height : null;
        this.run.stop('replaced');
        details.setAttribute('data-ui-reveal', '');
        viewport.inert = !open;
        const natural = content.getBoundingClientRect().height;
        const from = current ?? (open ? 0 : natural);
        const to = open ? natural : 0;
        const resize = view.ResizeObserver && new view.ResizeObserver(() => {
          if (Math.abs(content.getBoundingClientRect().height - natural) > 0.5) this.run.stop('cancelled');
        });
        resize?.observe(content);
        this.run.play(this.host, mode, progress => {
          if (natural <= 0 || from === to) return [];
          const frames = revealHeights(progress, from, to, view.innerHeight).map(height => ({height: height + 'px'}));
          return [{element: viewport, frames}];
        }, () => {
          resize?.disconnect();
          details.removeAttribute('data-ui-reveal');
          viewport.inert = false;
        });
      };
      const observer = new view.MutationObserver(reveal);
      observer.observe(details, {attributes: true, attributeFilter: ['open']});
      // Keyboard navigation must never leave the focused field clipped.
      const focus = () => this.run.stop('cancelled');
      viewport.addEventListener('focusin', focus);
      onCleanup(() => {
        observer.disconnect();
        viewport.removeEventListener('focusin', focus);
        this.run.stop(lifetime.destroyed ? 'disposed' : 'cancelled');
      });
    });
  }
}

interface Position { left: number; top: number }

/** Translate only retained rows. CDK owns the live drag and the list owns the draft. */
@Directive({
  selector: 'ui-sortable-list[uiMotion],ui-order-list[uiMotion]',
  standalone: true,
  providers: [{
    provide: sortablePresentation,
    useFactory: () => new RowMotion(inject(SortableListMotion).uiMotion),
  }],
})
export class SortableListMotion {
  readonly uiMotion = input.required<SortableListMotionMode>();
}

// Keep geometry and cancellation private to the device-independent list contract.
class RowMotion implements SortablePresentation {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly run = new MotionRun();
  private contact?: {resume: () => void; release: () => void};
  private readonly positions = new Map<HTMLElement, Position>();
  private pending?: AfterRenderRef;

  private mode(): SortableListMotionMode {
    const value = this.setting();
    return value === 'standard' || value === 'inertia' ? value : 'none';
  }

  constructor(private readonly setting: Signal<SortableListMotionMode>) {
    afterRenderEffect(() => {
      if (this.mode() === 'none') this.cancel();
    });
    inject(DestroyRef).onDestroy(() => {
      this.run.stop('disposed');
      this.reset();
    });
  }

  /** A press belongs to the list, even if a new order replaces the effects. */
  press(pointerId: number): void {
    if (this.contact || this.mode() === 'none') return;
    const doc = this.host.ownerDocument;
    const release = () => {
      doc.removeEventListener('pointerup', up, true);
      doc.removeEventListener('pointercancel', up, true);
      doc.removeEventListener('visibilitychange', visibility);
      doc.defaultView?.removeEventListener('blur', release);
      doc.defaultView?.removeEventListener('pagehide', release);
      const held = this.contact;
      this.contact = undefined;
      held?.resume();
    };
    const up = (event: PointerEvent) => { if (event.pointerId === pointerId) release(); };
    const visibility = () => { if (doc.hidden) release(); };
    this.contact = {release, resume: this.run.pause()};
    doc.addEventListener('pointerup', up, true);
    doc.addEventListener('pointercancel', up, true);
    doc.addEventListener('visibilitychange', visibility);
    doc.defaultView?.addEventListener('blur', release);
    doc.defaultView?.addEventListener('pagehide', release);
  }

  /** @internal Capture prior to Angular's keyed reconciliation or CDK preview removal. */
  capture(rows: readonly HTMLElement[], dragging?: HTMLElement): void {
    if (this.pending || this.mode() === 'none') return;
    if (!this.run.canMeasure(this.host)) {
      this.cancel();
      return;
    }
    const origin = this.host.getBoundingClientRect();
    const preview = dragging && this.host.querySelector<HTMLElement>(':scope > section > ul > .cdk-drag-preview');
    this.positions.clear();
    for (const row of rows) {
      const shown = row === dragging ? preview : row;
      if (!shown || !this.host.contains(shown)) continue;
      const box = shown.getBoundingClientRect();
      if (box.width && box.height) this.positions.set(row, {left: box.left - origin.left, top: box.top - origin.top});
    }
    // Reading first preserves the rendered position when a move is interrupted.
    this.run.stop('replaced');
  }

  /** @internal Wait for the application to render the order it actually accepted. */
  commit(): void {
    if (this.pending || !this.positions.size) return;
    this.pending = afterNextRender(() => {
      this.pending = undefined;
      this.run.play(this.host, this.mode(), progress => {
        const origin = this.host.getBoundingClientRect();
        const effects = [];
        for (const [row, before] of this.positions) {
          if (!this.host.contains(row)) continue;
          const box = row.getBoundingClientRect();
          if (!box.width || !box.height) continue;
          const dx = before.left - (box.left - origin.left);
          const dy = before.top - (box.top - origin.top);
          if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
          const frames = progress.map(t => ({translate: dx * (1 - t) + 'px ' + dy * (1 - t) + 'px'}));
          effects.push({element: row, frames});
        }
        if (effects.length) this.host.setAttribute('data-ui-moving', '');
        return effects;
      }, () => this.host.removeAttribute('data-ui-moving'));
      if (this.contact) this.contact.resume = this.run.pause();
      this.positions.clear();
    }, {injector: this.injector});
  }

  /** @internal Relinquish geometry to a new drag or keyboard draft. */
  cancel(): void {
    this.run.stop('cancelled');
    this.reset();
  }

  private reset(): void {
    this.contact?.release();
    this.pending?.destroy();
    this.pending = undefined;
    this.positions.clear();
  }
}
