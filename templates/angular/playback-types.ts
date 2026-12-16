/** Time offsets are milliseconds relative to the beginning of each scene. */
export type PlaybackValue = number | string | boolean;
export type PlaybackCurve = 'step' | 'linear' | 'ease' | 'spring' | 'inertia';
export interface PlaybackKeyframe {
  readonly timeMs: number;
  readonly value: PlaybackValue;
  readonly curve?: PlaybackCurve;
}
export interface PlaybackTrack {
  readonly id: string;
  readonly name: string;
  readonly target: string;
  readonly property: string;
  readonly pageId?: string;
  readonly kind: 'number' | 'color' | 'text' | 'boolean';
  readonly keys: readonly PlaybackKeyframe[];
  readonly locked?: boolean;
  readonly hidden?: boolean;
  readonly seriesId?: string;
}
export interface PlaybackScene {
  readonly id: string;
  readonly name: string;
  readonly durationMs: number;
  readonly tracks: readonly PlaybackTrack[];
}
export interface PlaybackDocument {
  readonly version: 1;
  readonly scenes: readonly PlaybackScene[];
}
export interface PlaybackSample {
  readonly track: PlaybackTrack;
  readonly value: PlaybackValue | null;
}
export interface PlaybackFrame {
  readonly timeMs: number;
  readonly localMs: number;
  readonly scene: PlaybackScene;
  readonly samples: readonly PlaybackSample[];
  readonly dataVersion: number | null;
}
export interface PlaybackState {
  readonly timeMs: number;
  readonly direction: 1 | -1;
  readonly speed: number;
  readonly playing: boolean;
  readonly generation: number;
  readonly loop: { readonly startMs: number; readonly endMs: number } | null;
}
