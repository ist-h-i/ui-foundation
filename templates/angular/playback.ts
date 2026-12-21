import {computed, signal} from '@angular/core';
import {
  applyPlaybackIntent, evaluatePlayback, initialPlayback, playbackDuration, samplePlayback, validatePlayback,
  type PlaybackData, type PlaybackDocument, type PlaybackIntent, type PlaybackState,
} from './playback-model';
export * from './playback-model';
export {PlaybackControls, PlaybackScroll} from './playback-controls';

export interface PlaybackMediaPort {
  play():void;
  pause():void;
  seek(timeMs:number):void;
  setSpeed(speed:number):void;
  disconnected?():void;
}
export interface PlaybackMediaConnection {
  sample(timeMs:number, playing:boolean, speed:number):void;
  detach():void;
}

/** One clock for a mounted player. The creator calls destroy when replacing the session. */
export class PlaybackController {
  private readonly position = signal(initialPlayback());
  private readonly source;
  private readonly preference = signal(false);
  private readonly attached = signal(false);
  private readonly input = signal<PlaybackData|null>(null);
  private readonly snapshot = signal<PlaybackData|null>(null);
  private readonly follow = signal(false);
  private readonly time = computed(() => this.position().timeMs);
  readonly state = this.position.asReadonly();
  readonly document;
  readonly duration;
  readonly frame;
  readonly reduced = this.preference.asReadonly();
  readonly media = this.attached.asReadonly();
  readonly live = this.follow.asReadonly();
  readonly hasUpdates = computed(() => this.input() !== this.snapshot());
  private readonly listeners = new AbortController();
  private animation: number | null = null;
  private closed = false;
  private binding?: {port: PlaybackMediaPort};
  private scrollOwner?: object;
  private readonly view: Window|null;

  constructor(document: PlaybackDocument, view: Window|null = typeof window === 'undefined' ? null : window) {
    this.view = view;
    this.source = signal(validatePlayback(document));
    this.document = this.source.asReadonly();
    this.duration = computed(() => playbackDuration(this.document()));
    this.frame = computed(() => evaluatePlayback(this.document(), this.time(), this.snapshot()));
    const motion = view?.matchMedia?.('(prefers-reduced-motion: reduce)');
    const options = {signal:this.listeners.signal};
    this.preference.set(motion?.matches ?? false);
    motion?.addEventListener('change', () => {
      this.preference.set(motion.matches);
      if (motion.matches) this.pause();
    }, options);
    view?.document.addEventListener('visibilitychange', () => {
      if (view.document.hidden) this.pause();
    }, options);
    view?.addEventListener('pagehide', () => this.pause(), options);
  }

  private cancel() {
    if (this.animation !== null) this.view?.cancelAnimationFrame(this.animation);
    this.animation = null;
    this.scrollOwner = undefined;
    this.follow.set(false);
  }
  private command(intent:PlaybackIntent) {
    if (this.closed) return;
    const view = this.view;
    const anchor = applyPlaybackIntent(this.position(),intent,this.duration());
    this.cancel();
    this.position.set(anchor);
    if (!anchor.playing || this.binding) return;
    if (!view || view.document.hidden || this.reduced()) {
      this.position.set({...anchor,playing:false});
      return;
    }
    const start = view.performance.now();
    let last = start;
    const tick = (now:number) => {
      if (this.closed || this.position().generation !== anchor.generation) return;
      this.animation = null;
      // A suspended app must not jump over the user's last visible explanation.
      if (view.document.hidden || now - last > 1000) { this.pause(); return; }
      last = Math.max(last,now);
      const frame = samplePlayback(anchor,last - start,this.duration());
      this.position.set(frame);
      if (frame.playing) this.animation = view.requestAnimationFrame(tick);
    };
    this.animation = view.requestAnimationFrame(tick);
  }
  play(direction: 1|-1 = 1) {
    if (this.closed || this.reduced() || this.view?.document.hidden) return;
    if (this.binding) {
      if (direction === 1) { this.cancel(); this.binding.port.play(); }
      return;
    }
    this.command({type:'play',direction});
  }
  pause() {
    if (this.closed) return;
    this.command({type:'pause'});
    this.binding?.port.pause();
  }
  stop() { this.seek(0); }
  seek(timeMs:number) {
    if (this.closed) return;
    if (!this.binding) { this.command({type:'seek',timeMs}); return; }
    const next = applyPlaybackIntent(this.position(), {type:'seek',timeMs}, this.duration());
    const binding = this.binding;
    this.pause();
    if (binding === this.binding) binding.port.seek(next.timeMs);
  }
  setSpeed(speed:number) {
    if (this.closed) return;
    if (this.binding) {
      const next = applyPlaybackIntent(this.position(),{type:'speed',speed},this.duration());
      this.cancel();
      this.binding.port.setSpeed(next.speed);
    } else this.command({type:'speed',speed});
  }
  setLoop(loop: PlaybackState['loop']) {
    if (this.closed || this.binding) return;
    this.command({type:'loop',loop});
  }
  /** Position on explicit user scroll only. A direct command revokes in-flight scroll inertia. */
  beginScroll(owner: object) {
    if (this.closed) return;
    this.pause();
    this.scrollOwner = owner;
  }
  scroll(owner: object, fraction:number) {
    if (this.closed || owner !== this.scrollOwner || !Number.isFinite(fraction)) return;
    this.seek(this.duration() * Math.max(0,Math.min(1,fraction)));
    this.scrollOwner = owner;
  }
  endScroll(owner: object) { if (this.scrollOwner === owner) this.scrollOwner = undefined; }

  /** Edits stop time without creating a new clock or discarding the frozen input. */
  replace(document: PlaybackDocument, timeMs = this.state().timeMs) {
    if (this.closed) return;
    const next = validatePlayback(document);
    const pos = applyPlaybackIntent(this.state(), {type:'seek',timeMs}, playbackDuration(next));
    this.release();
    this.cancel();
    this.source.set(next);
    this.position.set({...pos,loop:null});
  }

  readonly data = this.snapshot.asReadonly();
  resetData(data: PlaybackData|null) {
    if (this.closed) return;
    this.pause();
    this.input.set(data);
    this.snapshot.set(data);
  }
  /** Store the latest immutable version. Playback, edits and explicit seeks pin the observed version. */
  receive(data: PlaybackData) {
    if (this.closed || data.version <= (this.input()?.version ?? 0)) return;
    this.input.set(data);
    if (this.live()) this.goLive();
  }
  goLive() {
    const data = this.input();
    if (!data || this.closed || this.binding) return;
    let latest = 0;
    for (const series of Object.values(data.series)) latest = Math.max(latest,series.at(-1)?.timeMs ?? 0);
    this.seek(latest);
    this.snapshot.set(data);
    this.follow.set(true);
  }

  attachMedia(port: PlaybackMediaPort): PlaybackMediaConnection {
    if (this.closed) throw new Error('disposed');
    this.release();
    this.cancel();
    const binding = this.binding = {port};
    this.attached.set(true);
    const prior = this.state();
    this.position.set({...prior,direction:1,playing:false,loop:null,generation:prior.generation+1});
    return {
      sample:(timeMs,playing,speed) => {
        if (binding !== this.binding || this.closed || !Number.isFinite(timeMs) || !Number.isFinite(speed) || speed <= 0) return;
        if (playing) {
          this.scrollOwner = undefined;
          if (this.view?.document.hidden) { this.pause(); return; }
          // The user may still listen via native media controls. Do not animate the linked scene.
          if (this.reduced()) return;
        }
        this.position.set({...this.position(),playing,timeMs:Math.max(0,Math.min(this.duration(),timeMs)),speed});
      },
      detach:() => { if (binding === this.binding) this.release(); }
    };
  }
  private release() {
    const old = this.binding;
    if (!old) return;
    this.scrollOwner = undefined;
    this.binding = undefined;
    this.attached.set(false);
    this.position.update(s => ({...s,playing:false,generation:s.generation+1}));
    old.port.pause();
    old.port.disconnected?.();
  }
  destroy() {
    if (this.closed) return;
    this.closed = true;
    this.cancel();
    this.listeners.abort();
    this.position.update(s => ({...s,playing:false,generation:s.generation+1}));
    this.release();
  }
}
