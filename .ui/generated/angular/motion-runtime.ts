import { durationMs, samples } from './motion-model';

type MotionMode = 'none' | 'standard' | 'spring' | 'inertia';
type Stop = 'finished' | 'replaced' | 'cancelled' | 'reduced' | 'hidden' | 'disposed' | 'skipped';
type Effect = { element: HTMLElement; frames: Keyframe[] };

function motionPreference(host: HTMLElement): MediaQueryList | null {
  const doc = host.ownerDocument;
  const view = doc.defaultView;
  if (!view?.matchMedia || doc.hidden || !host.isConnected || typeof host.animate !== 'function') return null;
  const preference = view.matchMedia('(prefers-reduced-motion: reduce)');
  return typeof preference?.addEventListener === 'function' && typeof preference.removeEventListener === 'function'
    ? preference : null;
}

// Keep the pressed control under the pointer through click dispatch. Starting
// a real CDK drag or keyboard draft cancels this batch at the list boundary.
function holdOnPress(host: HTMLElement, animations: ReadonlySet<Animation>): () => void {
  const doc = host.ownerDocument;
  const paused = new Set<Animation>();
  let pointer: number | undefined;
  const press = (event: PointerEvent) => {
    if (pointer !== undefined || !event.isPrimary || event.button !== 0) return;
    pointer = event.pointerId;
    for (const animation of animations) {
      if (animation.playState !== 'running') continue;
      // pause() alone may advance to the next frame and move a button
      // out from under the pointer before the matching pointerup.
      const contact = animation.currentTime;
      animation.pause();
      if (contact !== null) animation.currentTime = contact;
      paused.add(animation);
    }
  };
  const resume = () => {
    pointer = undefined;
    for (const animation of paused) if (animation.playState === 'paused') animation.play();
    paused.clear();
  };
  const release = (event: PointerEvent) => { if (event.pointerId === pointer) resume(); };
  host.addEventListener('pointerdown', press, true);
  doc.addEventListener('pointerup', release, true);
  doc.addEventListener('pointercancel', release, true);
  doc.defaultView?.addEventListener('blur', resume);
  return () => {
    host.removeEventListener('pointerdown', press, true);
    doc.removeEventListener('pointerup', release, true);
    doc.removeEventListener('pointercancel', release, true);
    doc.defaultView?.removeEventListener('blur', resume);
    paused.clear();
  };
}

/**
 * One owner for a set of effects. Native inputs and application state already
 * have their final values. Completion only removes our presentation effects.
 */
export class MotionRun {
  private release: ((reason: Stop) => void) | undefined;

  constructor(private readonly options: {pauseOnPress?: boolean} = {}) {}

  get active(): boolean { return !!this.release; }

  stop(reason: Stop): void { this.release?.(reason); }

  canMeasure(host: HTMLElement): boolean {
    return motionPreference(host)?.matches === false;
  }

  play(host: HTMLElement, mode: MotionMode, effects: (progress: readonly number[]) => Effect[],
       cleanup: (reason: Stop) => void = () => {}): void {
    this.stop('replaced');
    const doc = host.ownerDocument;
    const view = doc.defaultView;
    const reduced = motionPreference(host);
    if (!view || !reduced || mode === 'none') {
      cleanup('skipped');
      return;
    }
    if (reduced.matches) {
      cleanup('reduced');
      return;
    }
    const style = view.getComputedStyle(host);
    const duration = durationMs(style.getPropertyValue('--ui-motion-duration'));
    const easing = style.getPropertyValue('--ui-motion-easing').trim();
    if (!duration || !easing) {
      cleanup('skipped');
      return;
    }

    const animations = new Set<Animation>();
    let releasePress: (() => void) | undefined;
    const preference = () => { if (reduced.matches) end('reduced'); };
    const visibility = () => { if (doc.hidden) end('hidden'); };
    const leave = () => end('hidden');
    const end = (reason: Stop) => {
      if (this.release !== end) return;
      this.release = undefined;
      releasePress?.();
      reduced.removeEventListener('change', preference);
      doc.removeEventListener('visibilitychange', visibility);
      view.removeEventListener('pagehide', leave);
      for (const animation of animations) {
        animation.onfinish = animation.oncancel = null;
        animation.cancel();
      }
      animations.clear();
      cleanup(reason);
    };
    this.release = end;
    reduced.addEventListener('change', preference);
    doc.addEventListener('visibilitychange', visibility);
    view.addEventListener('pagehide', leave);
    // A sampled curve already encodes the easing. The ordinary two-frame
    // transition consumes both semantic tokens without rescaling the curve.
    const timing: KeyframeAnimationOptions = mode === 'standard'
      ? { duration, easing, fill: 'both' }
      : { duration, fill: 'both' };
    try {
      const batch = effects(samples(mode));
      if (!batch.length) return end('skipped');
      let remaining = batch.length;
      for (const {element, frames} of batch) {
        const animation = element.animate(frames, timing);
        animations.add(animation);
        animation.onfinish = () => { if (--remaining === 0) end('finished'); };
        animation.oncancel = () => end('cancelled');
      }
      if (this.options.pauseOnPress) releasePress = holdOnPress(host, animations);
    } catch {
      // Missing or partially supported Web Animations must also release any
      // effects already started on other rows in this update.
      end('skipped');
    }
  }
}
