import {afterNextRender, computed, effect, inject, Injector, signal, untracked, type Signal} from '@angular/core';

/** A snapshot for a single field. The text stays in its owner. Do not persist this token. */
export interface PendingDraft {
  readonly session: object | string;
  readonly target: string;
  readonly label: string;
  readonly availability: 'attached' | 'detached';
  readonly phase: 'editing' | 'composing' | 'invalid' | 'submitting';
  readonly version: number;
}

export interface DraftOwner {
  readonly pendingDrafts: Signal<readonly PendingDraft[]>;
  readonly draftRevision: Signal<number>;
  revealDraft(expected: PendingDraft): boolean;
  discardDraft(expected: PendingDraft): boolean;
}

type Entry<C> = {
  readonly context: C;
  readonly group: string;
  readonly field: string;
  readonly text: string;
  readonly phase: PendingDraft['phase'];
  readonly version: number;
  readonly rejected?: boolean;
  readonly caret?: readonly [number, number];
};

class Bucket<C> {
  readonly entries = new Map<string, Entry<C>>();
  readonly deferred: (() => void)[] = [];
}

let ownerId = 0;
export function canDiscard({phase}: Pick<PendingDraft,'phase'>) {
  return phase !== 'composing' && phase !== 'submitting';
}

/** Internal field storage shared by the two Angular editor families. Keep object
 * sessions weak so replacing a project releases its fields with its history. */
export class DraftStore<C> {
  private readonly injector = inject(Injector);
  private readonly owner = ++ownerId;
  private readonly objects = new WeakMap<object, Bucket<C>>();
  private readonly ids = new Map<string, Bucket<C>>();
  private readonly revision = signal(0);
  readonly draftRevision = this.revision.asReadonly();
  private readonly bucket = computed(() => {
    const session = this.session();
    if (typeof session === 'string') {
      if (!this.ids.has(session)) this.ids.set(session, new Bucket());
      return this.ids.get(session)!;
    }
    if (!this.objects.has(session)) this.objects.set(session, new Bucket());
    return this.objects.get(session)!;
  });
  readonly entries = computed(() => {
    this.revision();
    return Array.from(this.bucket().entries.values());
  });
  readonly pendingDrafts = computed<readonly PendingDraft[]>(() => this.entries().map(entry => ({
    session: this.session(), target: this.key(entry.group, entry.field), label: this.label(entry.context, entry.field),
    availability: this.attached(entry.context) ? 'attached' : 'detached', phase: entry.phase, version: entry.version,
  })));
  private readonly opened = signal<PendingDraft|null>(null);
  readonly recovered = computed(() => {
    const token = this.opened();
    const entry = token && this.resolve(token);
    return entry ? {label: this.label(entry.context,entry.field), text: entry.text} : null;
  });

  constructor(private readonly session: () => object|string,
              private readonly label: (context: C, field: string) => string,
              private readonly attached: (context: C) => boolean) {
    effect(() => {
      const bucket = this.bucket();
      untracked(() => {
        for (const resolve of bucket.deferred.splice(0)) resolve();
      });
    });
  }

  private key(group: string, field: string) { return JSON.stringify([this.owner, group, field]); }
  get(group: string, field: string) {
    this.revision();
    return this.bucket().entries.get(this.key(group,field));
  }
  write(entry: Omit<Entry<C>, 'version'>) {
    const next = {...entry, version: this.revision()+1};
    this.bucket().entries.set(this.key(entry.group,entry.field), next);
    this.revision.set(next.version);
    return next;
  }
  private clear(entry: Entry<C>) {
    if (this.get(entry.group, entry.field) !== entry) return;
    this.bucket().entries.delete(this.key(entry.group,entry.field));
    this.revision.update(n => n+1);
  }
  resolve(expected: PendingDraft) {
    if (expected.session !== this.session()) return;
    const entry = this.pendingDrafts().find(d => d.target === expected.target);
    if (entry?.version !== expected.version || entry.availability !== expected.availability) return;
    return this.bucket().entries.get(expected.target);
  }
  // The DOM can be rebound or removed before compositionend. Unlock the
  // original text only. A stale event must never be applied to the new field.
  interruptComposition(session: object|string, group: string, field: string) {
    const bucket = typeof session === 'string' ? this.ids.get(session) : this.objects.get(session);
    const key = this.key(group,field);
    const entry = bucket?.entries.get(key);
    if (!bucket || entry?.phase !== 'composing') return;
    const version = this.revision()+1;
    bucket.entries.set(key,{...entry,phase:'editing',version});
    this.revision.set(version);
  }
  discardDraft(expected: PendingDraft) {
    const entry = this.resolve(expected);
    if (!entry || !canDiscard(entry)) return false;
    this.clear(entry);
    return true;
  }
  discard(group: string, field?: string) {
    const entries = this.entries().filter(e => e.group === group && (!field || e.field === field));
    if (!entries.every(canDiscard)) return false;
    for (const entry of entries) this.clear(entry);
    return true;
  }

  /** A blur can be followed by a switch in the same render. Reconcile only the
   * exact submitted fields, and only against the document that emitted them. */
  submit(group: string, test: () => boolean, rejected?: () => void) {
    const bucket = this.bucket(), edits = this.entries().filter(e => e.group === group);
    if (!edits.length || !edits.every(canDiscard)) return false;
    const sent = edits.map(entry => this.write({...entry, phase:'submitting'}));
    const settle = () => {
      const accepted = test();
      let failed = false;
      for (const entry of sent) {
        if (this.get(group,entry.field) !== entry) continue;
        if (accepted) this.clear(entry);
        else {
          this.write({...entry,phase:'invalid',rejected:true});
          failed = true;
        }
      }
      if (failed) rejected?.();
    };
    afterNextRender(() => {
      if (this.bucket() === bucket) settle();
      else bucket.deferred.push(settle);
    }, {injector: this.injector});
    return true;
  }

  reveal(expected: PendingDraft, host: HTMLElement, restore: (context: C, field: string) => void,
         control: (context: C, field: string) => HTMLElement|null) {
    const entry = this.resolve(expected);
    if (!entry || entry.phase === 'submitting') return false;
    const detached = expected.availability === 'detached';
    this.opened.set(detached ? expected : null);
    if (!detached) restore(entry.context,entry.field);
    afterNextRender(() => {
      if (!this.resolve(expected)) return;
      const field = detached ? host.querySelector<HTMLTextAreaElement>('[data-recovered-draft]')
        : control(entry.context,entry.field);
      if (!field) return;
      const details = field.closest('details');
      if (details && host.contains(details)) details.open = true;
      field.focus();
      if (detached && field instanceof HTMLTextAreaElement) field.select();
      else if (entry.caret && (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement)) {
        field.setSelectionRange(...entry.caret);
      }
    },{injector:this.injector});
    return true;
  }
}

// A stale compositionend can be followed by a separate final input.
// Chromium can omit inputType. Match the payload when the old IME
// supplied one, and consume the hint on the next edit or composition.
export class CompositionGuard {
  private readonly interrupted = new WeakMap<EventTarget, string>();
  discard(event: Event, owned: boolean) {
    const target = event.target;
    const prior = target ? this.interrupted.get(target) : undefined;
    if (target) this.interrupted.delete(target);
    if (owned) return false;
    if (event.type === 'compositionend') {
      if (target) this.interrupted.set(target, (event as CompositionEvent).data ?? '');
      return true;
    }
    const input = event as InputEvent;
    const replay = !input.inputType && input.data != null && (prior === '' || prior === input.data);
    return input.isComposing || input.inputType === 'insertFromComposition' ||
      input.inputType === 'insertCompositionText' || replay;
  }
}

export function caretOf(input: HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement) {
  if (input instanceof HTMLSelectElement || input.selectionStart === null || input.selectionEnd === null) return;
  return [input.selectionStart, input.selectionEnd] as const;
}
