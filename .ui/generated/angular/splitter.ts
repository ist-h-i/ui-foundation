import {UiStableMessagePipe} from './locale';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, input, linkedSignal, output, untracked, viewChild } from '@angular/core';
import { ActionControl } from './action-control';
import { focusBeforeHiding } from './focus';
import { splitterBounds } from './layout-model';
import type { InteractionCommit } from './interaction-model'; import { HandleInteraction } from './interaction-runtime';
@Component({selector:'ui-splitter',standalone:true,imports:[ActionControl,UiStableMessagePipe],changeDetection:ChangeDetectionStrategy.OnPush, template:`<div class="ui-splitter-controls">@if(resizable()){<button uiAction [disabled]="disabled()||folded()||value()<=minRatio()" (click)="adjust(-step())">{{'uiFoundation.splitter.shrinkForLabel' | uiStableMessage:{label:primaryLabel()} }}</button><button uiAction [disabled]="disabled()||folded()||value()>=maxRatio()" (click)="adjust(step())">{{'uiFoundation.splitter.expandForLabel' | uiStableMessage:{label:primaryLabel()} }}</button>}@if(collapsible()){<button uiAction [disabled]="disabled()" [attr.aria-expanded]="!primaryHidden()" [attr.aria-controls]="splitterId()+'-primary'" (click)="toggle()">{{primaryHidden()?('uiFoundation.splitter.expandForSplitter' | uiStableMessage):('uiFoundation.splitter.collapse' | uiStableMessage)}}: {{primaryLabel()}}</button>}</div><div class="ui-splitter-preview" role="status" aria-atomic="true" [id]="splitterId()+'-preview'">@if(interaction.source()==='keyboard'){<bdi>{{'uiFoundation.interaction.previewInstructions' | uiStableMessage}}</bdi>}</div>
 <div #panes class="ui-splitter-panes" [attr.data-orientation]="orientation()" [style.block-size]="heightValue()">
 <section #primary tabindex="0" [id]="splitterId()+'-primary'" [attr.aria-label]="primaryLabel()" [hidden]="primaryHidden()" [style.flex]="value()+' 1 0%'" class="ui-splitter-pane"><div class="ui-splitter-inner"><ng-content select="[uiSplitPrimary]" /></div></section>
 <div #handle class="ui-splitter-handle" role="separator" [attr.tabindex]="disabled()?-1:0" [attr.aria-disabled]="disabled()" [attr.aria-orientation]="orientation()==='horizontal'?'vertical':'horizontal'" [attr.aria-label]="primaryLabel()" [attr.aria-controls]="splitterId()+'-primary'" [attr.aria-valuemin]="collapsible()?0:minRatio()" [attr.aria-valuemax]="maxRatio()" [attr.aria-valuenow]="folded()?0:value()" [attr.aria-valuetext]="primaryHidden()?('uiFoundation.splitter.collapsed' | uiStableMessage):rounded()+'%'" [attr.data-interaction]="interaction.source()" [attr.aria-describedby]="interaction.source()==='keyboard'?splitterId()+'-preview':null" (keydown)="key($event)" (pointerdown)="start($event)" (pointermove)="interaction.track($event)" (pointerup)="interaction.track($event)" (pointercancel)="interaction.track($event)" (lostpointercapture)="interaction.track($event)"><span aria-hidden="true">{{orientation()==='horizontal'?'⋮':'⋯'}}</span></div>
 <section #secondary tabindex="0" class="ui-splitter-pane" [attr.aria-label]="secondaryLabel()" [hidden]="secondaryHidden()" [style.flex]="(folded()?100:(100-value()))+' 1 0%'"><div class="ui-splitter-inner"><ng-content /></div></section></div>`,
 styles:`:host{display:block;min-inline-size:0;max-inline-size:100%;font-family:var(--ui-font-body);color:var(--ui-color-text);font-size:var(--ui-text-body);line-height:var(--ui-leading-body);}:host([hidden]),[hidden]{display:none!important;}.ui-splitter-controls{display:flex;flex-wrap:wrap;gap:var(--ui-space-control-gap);margin-block-end:var(--ui-space-control-gap);}.ui-splitter-panes{display:flex;min-inline-size:0;max-inline-size:100%;overflow:hidden;border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-surface);}.ui-splitter-panes[data-orientation="vertical"]{flex-direction:column;}.ui-splitter-pane{box-sizing:border-box;min-inline-size:0;min-block-size:0;overflow:auto;overflow-wrap:anywhere;}.ui-splitter-inner{padding:var(--ui-space-control-gap);}.ui-splitter-handle{display:flex;align-items:center;justify-content:center;flex:0 0 var(--ui-size-control);min-inline-size:0;min-block-size:0;touch-action:none;user-select:none;background:var(--ui-color-background);color:var(--ui-color-text);cursor:col-resize;}[data-orientation="vertical"] .ui-splitter-handle{cursor:row-resize;}.ui-splitter-pane:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:calc(-1*var(--ui-border-focus));}.ui-splitter-handle:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:calc(-1*var(--ui-border-focus));}.ui-splitter-handle[aria-disabled="true"]{cursor:default;color:var(--ui-color-muted);}
 .ui-splitter-handle{flex-direction:column;}
 .ui-splitter-handle::before,.ui-splitter-handle::after{content:"";flex:1;border-inline-start:var(--ui-border-control) solid var(--ui-color-border);}
 .ui-splitter-handle span{box-sizing:border-box;display:grid;place-items:center;min-inline-size:calc(var(--ui-size-control) / 2);min-block-size:var(--ui-size-control);line-height:var(--ui-leading-control);background:var(--ui-color-surface);border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-control);}
 [data-orientation="vertical"] .ui-splitter-handle{flex-direction:row;}
 [data-orientation="vertical"] .ui-splitter-handle::before,[data-orientation="vertical"] .ui-splitter-handle::after{border-inline-start:0;border-block-start:var(--ui-border-control) solid var(--ui-color-border);}
 [data-orientation="vertical"] .ui-splitter-handle span{min-inline-size:var(--ui-size-control);min-block-size:calc(var(--ui-size-control) / 2);}
 .ui-splitter-handle[data-interaction] span{background:var(--ui-color-action);color:var(--ui-color-on-action);border-color:var(--ui-color-action);}
 .ui-splitter-handle[data-interaction="keyboard"]{box-shadow:inset 0 0 0 var(--ui-border-focus) currentColor;}
 .ui-splitter-preview:not(:empty){margin-block-end:var(--ui-space-field);overflow-wrap:anywhere;}
`})
export class Splitter {
  readonly splitterId = input.required<string>();
  readonly primaryLabel = input.required<string>();
  readonly secondaryLabel = input.required<string>();
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly initialRatio = input(50);
  readonly ratio = input<number | null>(null);
  readonly minRatio = input(10);
  readonly maxRatio = input(90);
  readonly step = input(5);
  readonly ratioChange = output<number>();
  readonly ratioCommitted = output<InteractionCommit<number>>();
  readonly resizable = input(true, {transform: booleanAttribute});
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly collapsible = input(true, {transform: booleanAttribute});
  readonly collapsed = input(false, {transform: booleanAttribute});
  readonly collapsedChange = output<boolean>();
  readonly height = input<number | 'viewport'>('viewport');

  private readonly lifetime = inject(DestroyRef);
  private readonly internal = linkedSignal(() => this.ratio() ?? this.initialRatio());
  protected readonly value = computed(() => splitterBounds(this.minRatio(), this.maxRatio(), this.internal()));
  protected readonly rounded = computed(() => Math.round(this.value() * 10) / 10);
  protected readonly folded = linkedSignal(() => this.collapsible() && this.collapsed());
  protected readonly primaryHidden = computed(() => this.folded() || this.value() === 0);
  protected readonly secondaryHidden = computed(() => !this.folded() && this.value() === 100);
  private lastExpandedRatio: number | null = null;

  private readonly panes = viewChild<ElementRef<HTMLElement>>('panes');
  private readonly primary = viewChild<ElementRef<HTMLElement>>('primary');
  private readonly secondary = viewChild<ElementRef<HTMLElement>>('secondary');
  private readonly handle = viewChild<ElementRef<HTMLElement>>('handle');
  protected readonly heightValue = computed(() => {
    const value = this.height();
    if (value === 'viewport') return 'var(--ui-size-table-viewport)';
    if (!Number.isFinite(value) || value <= 0) throw new Error('ui-splitter height must be positive.');
    return value + 'px';
  });

  protected readonly interaction = new HandleInteraction<number, SplitContext>({
    snapshot: () => {
      const panes = this.panes()?.nativeElement, handle = this.handle()?.nativeElement;
      if (!panes || !handle || !this.canResize()) return null;
      const horizontal = this.orientation() === 'horizontal';
      const extent = horizontal ? panes.clientWidth - handle.getBoundingClientRect().width
        : panes.clientHeight - handle.getBoundingClientRect().height;
      const context = {initial: this.value(), horizontal, extent, rtl: this.rtl(), key: this.splitterId(), min: this.minRatio(), max: this.maxRatio()};
      return {initial: this.value(), context};
    },
    invalidated: (context, value) => {
      // Keep an explicit parent update or the existing ratio on an axis switch.
      // Never turn either into a user commit for the previous geometry.
      if (this.splitterId() !== context.key || this.value() !== value ||
          (this.orientation() === 'horizontal') !== context.horizontal) return 'replaced';
      if (!this.canResize() || context.min !== this.minRatio() || context.max !== this.maxRatio() ||
          this.rtl() !== context.rtl) return 'disabled';
      return null;
    },
    offset: (initial, {horizontal, rtl, extent}, x, y) => extent <= 0 ? initial :
      this.shifted(initial, (horizontal ? x : y) / extent * 100 * (rtl ? -1 : 1)),
    change: value => this.setRatio(value),
    commit: change => {
      // A second key can fold or restore the pane before the next render.
      // Only settled values are restoration points, never an intermediate drag.
      const expanded = change.value > 0 ? change.value : change.initial;
      if (expanded > 0) this.lastExpandedRatio = expanded;
      this.ratioCommitted.emit(change);
    },
  });

  constructor() {
    effect(() => {
      if (!Number.isFinite(this.step()) || this.step() <= 0 || !this.splitterId().trim() ||
          /\s/.test(this.splitterId()) || !this.primaryLabel().trim() || !this.secondaryLabel().trim()) {
        throw new Error('ui-splitter requires labels, a whitespace-free ID and positive step.');
      }
      if (this.interaction.source()) this.interaction.check();
      const ratio = this.value(), primary = this.primary(), secondary = this.secondary();
      if (!this.interaction.source() && ratio > 0) this.lastExpandedRatio = ratio;
      if (this.secondaryHidden() && secondary) {
        untracked(() => focusBeforeHiding(secondary.nativeElement, this.handle()?.nativeElement ?? null));
      }
      if (this.primaryHidden() && primary) {
        untracked(() => focusBeforeHiding(primary.nativeElement, this.handle()?.nativeElement ?? null));
      }
    });
  }

  private canResize(): boolean { return !this.disabled() && this.resizable() && !this.folded(); }

  private rtl(): boolean {
    const panes = this.panes()?.nativeElement;
    return this.orientation() === 'horizontal' && !!panes &&
      panes.ownerDocument.defaultView?.getComputedStyle(panes).direction === 'rtl';
  }

  private roundoff(delta: number): number {
    // Allow for accumulated error across many percentage additions. Never
    // absorb a real key/pointer step or a significant part of a tiny interval.
    return Math.min(1e-9, Math.abs(delta) / 2, (this.maxRatio() - this.minRatio()) / 4);
  }

  private shifted(value: number, delta: number): number {
    const min = this.minRatio(), max = this.maxRatio();
    const bounded = splitterBounds(min, max, value + delta);
    // Only normalize movement toward an endpoint. Keep explicit parent values
    // and cancelled snapshots exact. A zero-size pane must leave the tab order.
    const tolerance = this.roundoff(delta);
    if (delta < 0 && bounded - min <= tolerance) return min;
    if (delta > 0 && max - bounded <= tolerance) return max;
    return bounded;
  }

  private setRatio(value: number): void {
    const next = splitterBounds(this.minRatio(), this.maxRatio(), value);
    this.internal.set(next);
    this.ratioChange.emit(next);
  }

  protected adjust(delta: number): void {
    if (this.canResize()) this.interaction.adjust('button', value => this.shifted(value, delta));
  }

  protected toggle(source: 'keyboard' | 'button' = 'button'): void {
    if (this.interaction.emitting || this.disabled() || !this.collapsible() || this.interaction.source()) return;
    if (this.primaryHidden()) {
      if (this.value() === 0) {
        const restore = this.lastExpandedRatio ?? (this.initialRatio() > 0 ? this.initialRatio() :
          (this.minRatio() + this.maxRatio()) / 2);
        this.interaction.direct(source, 0, splitterBounds(this.minRatio(), this.maxRatio(), restore));
        if (this.lifetime.destroyed) return;
      }
      this.folded.set(false);
    } else {
      this.folded.set(true);
    }
    this.collapsedChange.emit(this.folded());
  }

  protected key(event: KeyboardEvent): void {
    if (!this.interaction.acceptsKey(event) || this.disabled()) return;
    if (event.key === 'Enter' && this.collapsible()) {
      event.preventDefault();
      if (!event.repeat) this.toggle('keyboard');
      return;
    }
    if (!this.canResize()) return;
    const horizontal = this.orientation() === 'horizontal';
    let next: (value: number, context: SplitContext) => number;
    switch (event.key) {
      case 'Home': next = (_, context) => context.min; break;
      case 'End': next = (_, context) => context.max; break;
      case 'ArrowLeft':
      case 'ArrowRight':
        if (!horizontal) return;
        next = (value, context) => {
          const direction = event.key === 'ArrowLeft' ? -1 : 1;
          return this.shifted(value, this.step() * direction * (context.rtl ? -1 : 1));
        };
        break;
      case 'ArrowUp':
      case 'ArrowDown':
        if (horizontal) return;
        next = value => this.shifted(value, this.step() * (event.key === 'ArrowUp' ? -1 : 1));
        break;
      default: return;
    }
    event.preventDefault();
    this.interaction.adjust('keyboard', (value, context) => {
      const adjusted = next(value, context);
      // Only normalize a round trip in an active preview. Exact endpoints win.
      if (value === context.initial || adjusted === context.min || adjusted === context.max) return adjusted;
      return Math.abs(adjusted - context.initial) <= this.roundoff(this.step()) ? context.initial : adjusted;
    });
  }

  protected start(event: PointerEvent): void {
    if (this.canResize()) this.interaction.start(event);
  }
}

interface SplitContext {
  initial: number;
  horizontal: boolean;
  rtl: boolean;
  extent: number;
  key: string;
  min: number;
  max: number;
}
