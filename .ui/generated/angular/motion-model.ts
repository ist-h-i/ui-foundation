/** Endpoint-relative curves for panel height and bounded list movement only. */
type Curve = 'spring' | 'spring-close' | 'inertia';

export function durationMs(text: string): number | null {
  const match = /^(\d*\.?\d+)(ms|s)$/.exec(text.trim());
  if (!match) return null;
  const ms = Number(match[1]) * (match[2] === 's' ? 1000 : 1);
  return Number.isFinite(ms) && ms <= Number.MAX_SAFE_INTEGER ? ms : null;
}

// Unit step response with zero initial velocity. Constants describe the shape,
// not a second duration. The profile supplies the entire time scale.
const frequency = 9;
const peak = Math.PI / frequency;

function spring(t: number): number {
  const decay = 8.5;
  const phase = frequency * t;
  return 1 - Math.exp(-decay * t) * (Math.cos(phase) + decay / frequency * Math.sin(phase));
}

// The first half-wave ends at a stationary point, without a rebound.
function closeProgress(time: number): number {
  return time >= 1 ? 1 : spring(time * peak) / spring(peak);
}

export function interpolate(curve: Curve, elapsed: number, duration: number): number {
  if (!Number.isFinite(elapsed) || !Number.isFinite(duration) || elapsed < 0 || duration < 0) {
    throw new RangeError('Motion time must be finite and nonnegative');
  }
  if (elapsed >= duration) return 1;
  const t = elapsed / duration;
  if (curve === 'spring-close') {
    // Clipping the opening curve at zero cuts visible motion to a quarter of
    // the duration. Stretch the first monotone half-wave over two thirds and
    // stop at its stationary point. A closed panel has no room to rebound.
    return closeProgress(t * 1.5);
  }
  // Normalize at the actual endpoint, avoiding a snap at the last sample.
  return curve === 'spring' ? spring(t) / spring(1) : Math.expm1(-5 * t) / Math.expm1(-5);
}

export function samples(mode: Curve | 'standard'): readonly number[] {
  if (mode === 'standard') return [0, 1];
  const intervals = 48;
  return Array.from({length: intervals + 1}, (_, i) => interpolate(mode, i, intervals));
}

/**
 * Follow the full travel to the target, then scale residual oscillations
 * to at most one visible screen. On close the travel beyond one screen
 * settles halfway through the profile, leaving only the visible tail.
 */
export function revealHeights(progress: readonly number[], from: number, to: number, viewport: number): number[] {
  if (![from, to, viewport].every(value => Number.isFinite(value) && value >= 0 && value <= Number.MAX_SAFE_INTEGER)) {
    throw new RangeError('Motion geometry must be finite, nonnegative and within the safe range');
  }
  const travel = to - from;
  const remaining = Math.sign(travel) * Math.min(Math.abs(travel), viewport);
  let reached = false;
  return progress.map((t, index) => {
    // A damped unit step from rest cannot travel more than twice its span.
    if (!Number.isFinite(t) || t < 0 || t > 2) throw new RangeError('Invalid reveal progress');
    reached ||= t >= 1;
    if (!reached && to === 0 && from > viewport && index > 0) {
      // Only sampled closes have intermediate frames. Leave the two-frame
      // CSS easing alone. At slow frame rates, scaling the last visible step
      // by a tall document can move the button below by more than its height.
      const excess = from - viewport;
      const early = closeProgress(2 * index / (progress.length - 1));
      return viewport * (1 - t) + excess * (1 - early);
    }
    if (!reached) return from + travel * t;
    return to === 0 ? 0 : Math.max(0, to + remaining * (t - 1));
  });
}
