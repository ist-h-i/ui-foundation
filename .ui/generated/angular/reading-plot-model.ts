/** Each point describes one equally-spaced sample. Labels are localized by the owner. */
export interface ReadingPoint {
  readonly value: number;
  readonly label: string;
  readonly tick: string;
  readonly description: string;
}

export function plotTicks(maximum: number, steps: 2 | 5): number[] {
  return Array.from({ length: steps + 1 }, (_, i) => maximum * ((steps - i) / steps));
}

// Round only the printed axis. The plotted values, endpoints and owner-supplied
// descriptions retain their full precision.
export function formatPlotTicks(maximum: number, steps: 2 | 5, locale: string): string[] {
  const format = new Intl.NumberFormat(locale, {
    maximumSignificantDigits: 5,
    useGrouping: false,
    notation: maximum >= 100000 || maximum < 0.01 ? 'scientific' : 'standard',
  });
  const zero = new Intl.NumberFormat(locale).format(0);
  return plotTicks(maximum, steps).map(tick => tick === 0 ? zero : format.format(tick));
}

/** A zero-based scale. Missing data must be described by the caller, not interpolated. */
export function plotGeometry(points: readonly ReadingPoint[], maximum: number) {
  if (!Number.isFinite(maximum) || maximum <= 0 || !Array.isArray(points) || points.length < 2) return null;
  const percent: number[] = [];
  for (const point of points) {
    if (!point || !Number.isFinite(point.value) || point.value < 0 || point.value > maximum ||
        [point.label, point.tick, point.description].some(text => typeof text !== 'string' || !text.trim())) return null;
    percent.push(point.value / maximum * 100);
  }
  const y = percent.map(p => 100 - p);
  // The controls on both ends stay inside the measured interval. A horizontal
  // tangent at every change of direction prevents false local extrema.
  const tangent = y.map((v,i) => {
    if (!i || i === y.length - 1) return 0;
    const before = v - y[i-1], after = y[i+1] - v;
    if (before * after <= 0) return 0;
    return Math.sign(before) * Math.min((Math.abs(before) + Math.abs(after)) * 0.19,
      Math.abs(before) / 2, Math.abs(after) / 2);
  });
  const end = (points.length - 1) * 100;
  let path = 'M0 ' + y[0];
  for (let i = 1; i < y.length; i++) {
    const x = i * 100;
    path += ` C${x-62} ${y[i-1]+tangent[i-1]} ${x-38} ${y[i]-tangent[i]} ${x} ${y[i]}`;
  }
  return { percent, path, area: path + ' V100 H0 Z', viewBox: '0 0 ' + end + ' 100',
    span: 100 * (points.length - 1) / points.length };
}
