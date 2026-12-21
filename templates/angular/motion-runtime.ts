import { durationMs, samples } from './motion-model';

type MotionMode = 'none' | 'standard' | 'spring' | 'spring-close' | 'inertia';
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

/**
 * One owner for a set of effects. Native inputs and application state already
 * have their final values. Completion only removes our presentation effects.
 */
export class MotionRun {
  private release: ((reason: Stop) => void) | undefined;

  private readonly animations = new Set<Animation>();

  /** Only resume effects that this press actually paused. */
  pause(): () => void {
    const paused: Animation[] = [];
    for (const animation of this.animations) {
      if (animation.playState !== 'running') continue;
      // pause() alone may advance to the next frame and move a button
      // out from under the pointer before the matching pointerup.
      const contact = animation.currentTime;
      animation.pause();
      if (contact !== null) animation.currentTime = contact;
      paused.push(animation);
    }
    return () => {
      for (const animation of paused) {
        if (this.animations.has(animation) && animation.playState === 'paused') animation.play();
      }
    };
  }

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

    const animations = this.animations;
    const preference = () => { if (reduced.matches) end('reduced'); };
    const visibility = () => { if (doc.hidden) end('hidden'); };
    const leave = () => end('hidden');
    const end = (reason: Stop) => {
      if (this.release !== end) return;
      this.release = undefined;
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
    } catch {
      // Missing or partially supported Web Animations must also release any
      // effects already started on other rows in this update.
      end('skipped');
    }
  }
}
