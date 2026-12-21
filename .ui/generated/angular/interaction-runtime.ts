import { DestroyRef, inject, signal } from '@angular/core';
import {
  InteractionSession, type InteractionCancelReason, type InteractionCommit,
  type InteractionId, type InteractionSource,
} from './interaction-model';

interface HandleOptions<T, C> {
  snapshot(): { initial: T; context: C } | null;
  /** A replacement already has a new owner. Never write the old snapshot over it. */
  invalidated(context: C, value: T): 'disabled' | 'replaced' | null;
  offset(initial: T, context: C, x: number, y: number): T;
  equal?: (a: T, b: T) => boolean;
  change(value: T): void;
  commit(change: InteractionCommit<T>): void;
}

interface Capture<C> {
  readonly context: C;
  readonly handle: HTMLElement;
  readonly pointer?: PointerEvent;
  release(): void;
}

/** The native pointer ID routes events. The session ID also guards reentrant
 * outputs and delayed callbacks after the browser has recycled a pointer ID. */
export class HandleInteraction<T, C> {
  private readonly lifetime = inject(DestroyRef);
  private readonly session: InteractionSession<T>;
  private capture: Capture<C> | null = null;
  private notifying = false;
  private readonly provisional = signal<T | null>(null);
  readonly previewValue = this.provisional.asReadonly();
  readonly source = signal<InteractionSource | null>(null);

  get emitting(): boolean { return this.notifying; }

  constructor(private readonly options: HandleOptions<T, C>) {
    this.session = new InteractionSession(options.equal);
    this.lifetime.onDestroy(() => {
      this.session.dispose();
      this.release();
    });
  }

  /** Called when inputs change, including while a pointer is stationary. */
  check(): void {
    const state = this.session.active;
    if (!state || !this.capture) return;
    const reason = this.options.invalidated(this.capture.context, state.value);
    if (reason) this.end(state.id, reason);
  }

  start(event: PointerEvent): void {
    if (this.notifying || event.defaultPrevented || event.button !== 0 || !event.isPrimary || this.lifetime.destroyed) return;
    const handle = event.currentTarget as HTMLElement;
    if (this.session.active) {
      event.preventDefault();
      return;
    }
    handle.focus({preventScroll: true});
    if (!handle.matches(':focus') || this.lifetime.destroyed) return;
    if (this.begin(handle, 'pointer', event) !== null) event.preventDefault();
  }

  track(event: PointerEvent): void {
    const state = this.session.active, capture = this.capture;
    const start = capture?.pointer;
    if (!state || !capture || !start || start.pointerId !== event.pointerId || event.timeStamp < start.timeStamp) return;
    if (event.type === 'lostpointercapture') {
      // A touch on a child can transfer its implicit capture to the handle.
      if (event.target === capture.handle) this.end(state.id, 'capture-lost');
      return;
    }
    if (event.type === 'pointercancel') return this.end(state.id, 'pointercancel');
    if (this.notifying) return;
    this.check();
    if (this.session.active?.id !== state.id) return;
    const x = event.clientX - start.clientX, y = event.clientY - start.clientY;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return this.end(state.id, 'pointercancel');
    const value = x || y ? this.options.offset(state.initial, capture.context, x, y) : state.initial;
    this.preview(state.id, value);
    if (event.type === 'pointerup') this.end(state.id);
  }

  /** Return true only for an unconsumed, non-composing component key. */
  acceptsKey(event: KeyboardEvent): boolean {
    if (this.notifying || this.lifetime.destroyed || event.defaultPrevented || event.isComposing || event.keyCode === 229) return false;
    const state = this.session.active;
    if (state && !this.capture) return false; // A direct action is already notifying the app.
    if (event.key === 'Escape' && state) {
      event.preventDefault();
      event.stopPropagation();
      this.end(state.id, 'escape');
      return false;
    }
    if (event.key === ' ') {
      if (state || (!event.repeat && this.begin(event.currentTarget as HTMLElement, 'keyboard') !== null)) {
        event.preventDefault();
        event.stopPropagation();
      }
      return false;
    }
    if (event.key === 'Enter' && state) {
      event.preventDefault();
      event.stopPropagation();
      if (state.source === 'keyboard' && !event.repeat) this.end(state.id);
      return false;
    }
    if (state?.source === 'pointer') {
      if (event.key.startsWith('Arrow') || event.key === 'Home' || event.key === 'End') event.preventDefault();
      return false;
    }
    return true;
  }

  /** A direct key or button is a single edit. Space starts a longer preview. */
  adjust(source: 'keyboard' | 'button', next: (value: T, context: C) => T): void {
    if (this.notifying) return;
    const state = this.session.active;
    if (state) {
      const capture = this.capture;
      if (!capture || source !== 'keyboard' || state.source !== 'keyboard') return;
      this.check();
      if (this.session.active?.id === state.id) this.preview(state.id, next(state.value, capture.context));
      return;
    }
    if (this.lifetime.destroyed) return;
    const snapshot = this.options.snapshot();
    if (snapshot) this.direct(source, snapshot.initial, next(snapshot.initial, snapshot.context), snapshot.context);
  }

  direct(source: 'keyboard' | 'button', initial: T, value: T, context?: C): void {
    if (this.notifying || this.lifetime.destroyed) return;
    const id = this.session.begin(source, initial);
    if (id === null) return;
    this.preview(id, value);
    this.end(id, undefined, context);
  }

  private begin(handle: HTMLElement, source: 'keyboard' | 'pointer', pointer?: PointerEvent): InteractionId | null {
    if (this.session.active) return null;
    const snapshot = this.options.snapshot();
    if (!snapshot) return null;
    const id = this.session.begin(source, snapshot.initial);
    if (id === null) return null;
    if (pointer) {
      try {
        handle.setPointerCapture(pointer.pointerId);
        if (!handle.hasPointerCapture(pointer.pointerId)) {
          this.session.cancel(id, 'capture-lost');
          return null;
        }
      } catch {
        this.session.cancel(id, 'capture-lost');
        return null;
      }
    }
    const doc = handle.ownerDocument, view = doc.defaultView;
    const blur = () => this.end(id, 'blur');
    const visibility = () => { if (doc.hidden) blur(); };
    handle.addEventListener('blur', blur);
    view?.addEventListener('blur', blur);
    view?.addEventListener('pagehide', blur);
    doc.addEventListener('visibilitychange', visibility);
    this.capture = {
      handle, pointer, context: snapshot.context,
      release: () => {
        handle.removeEventListener('blur', blur);
        view?.removeEventListener('blur', blur);
        view?.removeEventListener('pagehide', blur);
        doc.removeEventListener('visibilitychange', visibility);
        if (pointer && handle.hasPointerCapture(pointer.pointerId)) handle.releasePointerCapture(pointer.pointerId);
      },
    };
    this.source.set(source);
    return id;
  }

  private preview(id: InteractionId, value: T): void {
    if (!this.session.preview(id, value)) return;
    if (this.capture) this.provisional.set(value);
    this.notify(() => this.options.change(value));
  }

  /** Synchronous output handlers may release or destroy the handle, but cannot
   * start another edit or confirm the current preview on the same stack. */
  private notify(emit: () => void): void {
    const previous = this.notifying;
    this.notifying = true;
    try { emit(); } finally { this.notifying = previous; }
  }

  private end(id: InteractionId, reason?: InteractionCancelReason, context = this.capture?.context): void {
    const state = this.session.active;
    if (!state || state.id !== id) return;
    if (context !== undefined) reason = this.options.invalidated(context, state.value) ?? reason;
    const result = reason ? this.session.cancel(id, reason) : this.session.commit(id);
    this.release();
    if (!result || this.lifetime.destroyed) return;
    if (result.phase === 'commit') this.notify(() => this.options.commit(result));
    else if (result.reason !== 'replaced' && !(this.options.equal ?? Object.is)(result.initial, result.value)) {
      this.notify(() => this.options.change(result.initial));
    }
  }

  private release(): void {
    const capture = this.capture;
    this.capture = null;
    this.provisional.set(null);
    this.source.set(null);
    capture?.release();
  }
}
