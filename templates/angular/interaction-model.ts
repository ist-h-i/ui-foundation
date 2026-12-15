/** Local input sequence, never a persistence key or a backend request ID. */
export type InteractionId = number;
export type InteractionSource = 'pointer' | 'keyboard' | 'button';
export type InteractionCancelReason = 'escape' | 'pointercancel' | 'capture-lost' | 'blur'
  | 'disabled' | 'replaced' | 'disposed';

export interface InteractionState<T> {
  readonly id: InteractionId;
  readonly source: InteractionSource;
  readonly initial: T;
  readonly value: T;
}

export interface InteractionCommit<T> extends InteractionState<T> {
  readonly phase: 'commit';
}

export interface InteractionCancel<T> extends InteractionState<T> {
  readonly phase: 'cancel';
  readonly reason: InteractionCancelReason;
}

// Never reuse an ID across concurrently mounted controls or their replacements.
let nextId = 0;

/**
 * One editor, one provisional value and at most one changed commit.
 * Supply immutable snapshots. Equality defaults to Object.is. The session
 * deliberately has no DOM, history, storage or business side effects.
 */
export class InteractionSession<T> {
  private current: InteractionState<T> | null = null;
  private disposed = false;

  constructor(private readonly equal: (a: T, b: T) => boolean = Object.is) {}

  get active(): InteractionState<T> | null { return this.current; }

  begin(source: InteractionSource, initial: T): InteractionId | null {
    if (this.disposed || this.current) return null;
    if (nextId >= Number.MAX_SAFE_INTEGER) throw new RangeError('Interaction IDs exhausted.');
    const id = ++nextId;
    this.current = Object.freeze({id, source, initial, value: initial});
    return id;
  }

  /** False for stale events and unchanged previews. */
  preview(id: InteractionId, value: T): boolean {
    const state = this.current;
    if (!state || state.id !== id || this.equal(state.value, value) || state !== this.current) return false;
    this.current = Object.freeze({...state, value});
    return true;
  }

  /** A matching finish always ends the session, even at the original value. */
  commit(id: InteractionId): InteractionCommit<T> | null {
    const state = this.current;
    if (!state || state.id !== id) return null;
    this.current = null;
    if (this.equal(state.initial, state.value) || this.disposed || this.current) return null;
    return {...state, phase: 'commit'};
  }

  /** initial is the restoration point, value the discarded preview. */
  cancel(id: InteractionId, reason: InteractionCancelReason): InteractionCancel<T> | null {
    const state = this.current;
    if (!state || state.id !== id) return null;
    this.current = null;
    if (reason === 'disposed') this.disposed = true;
    return {...state, phase: 'cancel', reason};
  }

  dispose(): InteractionCancel<T> | null {
    this.disposed = true;
    return this.current ? this.cancel(this.current.id, 'disposed') : null;
  }
}
