import {interpolate} from './motion-model';
import type {PlaybackDocument, PlaybackScene, PlaybackTrack, PlaybackFrame, PlaybackValue, PlaybackState} from './playback-types';
export type * from './playback-types';

function check(ok: unknown, message = 'invalid-playback'): asserts ok {
  if (!ok) throw new RangeError(message);
}
function fields(value: unknown, names: string) {
  check(value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).every(k => names.split(' ').includes(k)));
}
function name(value: unknown): asserts value is string {
  check(typeof value === 'string' && value.trim() && value.length <= 256 && !/[\u0000-\u001f]/.test(value));
}
const valid = new WeakMap<PlaybackDocument, readonly number[]>();
const curves = new Set(['linear', 'step', 'ease', 'inertia', 'spring']);
function validValue(track: PlaybackTrack, value: unknown) {
  switch (track.kind) {
    case 'color': return typeof value === 'string' && /^#[a-f\d]{6}([a-f\d]{2})?$/i.test(value);
    case 'text': return typeof value === 'string';
    case 'number': return typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= Number.MAX_SAFE_INTEGER;
    case 'boolean': return typeof value === 'boolean';
    default: return false;
  }
}

/** Validate plain JSON and freeze the accepted version. Do not mutate earlier snapshots. */
export function validatePlayback(input: unknown): PlaybackDocument {
  const doc = input as PlaybackDocument;
  if (valid.has(doc)) return doc;
  fields(doc, 'version scenes');
  check(doc.version === 1 && Array.isArray(doc.scenes) && doc.scenes.length);
  const ids = new Set<string>(), starts = [0];
  for (const scene of doc.scenes) {
    fields(scene, 'id name durationMs tracks');
    name(scene.id); name(scene.name);
    check(!ids.has(scene.id), 'duplicate-scene');
    ids.add(scene.id);
    const end = starts[starts.length - 1] + scene.durationMs;
    check(Number.isSafeInteger(scene.durationMs) && scene.durationMs > 0 && Number.isSafeInteger(end), 'duration');
    starts.push(end);
    check(Array.isArray(scene.tracks));
    const trackIds = new Set<string>(), targets = new Set<string>();
    for (const track of scene.tracks) {
      fields(track, 'id name pageId target property kind locked hidden keys seriesId');
      name(track.id); name(track.name); name(track.target); name(track.property);
      if (track.pageId !== undefined) name(track.pageId);
      if (track.seriesId !== undefined) {
        name(track.seriesId);
        check(track.kind === 'number', 'series-type');
      }
      for (const flag of [track.locked, track.hidden]) check(flag === undefined || typeof flag === 'boolean');
      const target = JSON.stringify([track.pageId, track.target, track.property]);
      check(!targets.has(target) && !trackIds.has(track.id), 'duplicate-track');
      targets.add(target); trackIds.add(track.id);
      check(Array.isArray(track.keys) && track.keys.length);
      let last = -1;
      for (const key of track.keys) {
        fields(key, 'timeMs value curve');
        check(Number.isSafeInteger(key.timeMs) && key.timeMs > last && key.timeMs <= scene.durationMs, 'key-time');
        check(validValue(track, key.value), 'key-value');
        check(key.curve === undefined || curves.has(key.curve), 'curve');
        last = key.timeMs;
      }
    }
  }
  for (const scene of doc.scenes) {
    for (const track of scene.tracks) {
      track.keys.forEach(Object.freeze);
      Object.freeze(track.keys); Object.freeze(track);
    }
    Object.freeze(scene.tracks); Object.freeze(scene);
  }
  Object.freeze(doc.scenes);
  valid.set(Object.freeze(doc), starts);
  return doc;
}
function offsets(doc: PlaybackDocument) { return valid.get(validatePlayback(doc))!; }
export function playbackDuration(doc: PlaybackDocument): number { return offsets(doc).at(-1)!; }
export function sceneStart(doc: PlaybackDocument, id: string): number {
  const starts = offsets(doc);
  const index = doc.scenes.findIndex(scene => scene.id === id);
  check(index >= 0, 'unknown-scene');
  return starts[index];
}

// Last timestamp at or before the requested position. Scene boundaries are right-continuous.
function find(length: number, at: (i: number) => number, t: number) {
  let lo = 0, hi = length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (at(mid) <= t) lo = mid + 1; else hi = mid;
  }
  return lo - 1;
}
function color(a: string, b: string, progress: number) {
  let value = '#';
  for (let i = 1; i < Math.max(a.length,b.length); i += 2) {
    const x = parseInt(a.slice(i,i+2) || 'ff',16), y = parseInt(b.slice(i,i+2) || 'ff',16);
    value += Math.max(0, Math.min(255, Math.round(x + (y - x) * progress))).toString(16).padStart(2,'0');
  }
  return value;
}
export function evaluateTrack(track: PlaybackTrack, localMs: number): PlaybackValue {
  check(Number.isFinite(localMs));
  const keys = track.keys, i = find(keys.length, n => keys[n].timeMs, localMs);
  if (i < 0) return keys[0].value;
  const a = keys[i], b = keys[i+1];
  if (!b || a.timeMs === localMs || a.curve === 'step' || track.kind === 'boolean' || track.kind === 'text') return a.value;
  const dt = localMs - a.timeMs, length = b.timeMs - a.timeMs, t = dt / length;
  const p = a.curve === 'spring' || a.curve === 'inertia' ? interpolate(a.curve, dt, length)
    : a.curve === 'ease' ? t * t * (3 - 2 * t) : t;
  return track.kind === 'color' ? color(String(a.value), String(b.value), p)
    : Number(a.value) + (Number(b.value) - Number(a.value)) * p;
}

export interface PlaybackPoint {
  readonly seriesId: string;
  readonly timeMs: number;
  readonly sequence: number;
  /** null denotes an explicit gap, never zero. */
  readonly value: number | null;
}
export interface PlaybackData {
  readonly version: number;
  readonly series: Readonly<Record<string, readonly PlaybackPoint[]>>;
}
export function appendPlaybackData(previous: PlaybackData | null, points: readonly PlaybackPoint[],
                                   limit = 10000): PlaybackData {
  check(Number.isSafeInteger(limit) && limit > 0);
  const updates = new Map<string,Map<number,PlaybackPoint>>();
  const series: Record<string, readonly PlaybackPoint[]> = Object.assign(Object.create(null), previous?.series);
  for (const p of points) {
    fields(p, 'seriesId timeMs sequence value');
    name(p.seriesId);
    check(Number.isSafeInteger(p.timeMs) && p.timeMs >= 0 && Number.isSafeInteger(p.sequence) && p.sequence >= 0);
    check(p.value === null || Number.isFinite(p.value));
    const id = p.seriesId;
    const rows = updates.get(id) ?? new Map((series[id] ?? []).map(row => [row.timeMs,row]));
    const old = rows.get(p.timeMs);
    if (old && old.sequence >= p.sequence) continue;
    rows.set(p.timeMs, Object.freeze({...p}));
    updates.set(id, rows);
  }
  if (!updates.size && previous) return previous;
  for (const [id,rows] of updates) {
    series[id] = Object.freeze([...rows.values()].sort((a,b) => a.timeMs - b.timeMs).slice(-limit));
  }
  return Object.freeze({version:(previous?.version ?? 0) + 1, series: Object.freeze(series)});
}
function readSeries(data: PlaybackData | null, id: string, timeMs: number) {
  if (!data || !Object.hasOwn(data.series,id)) return null;
  const rows = data.series[id];
  return rows[find(rows.length,i => rows[i].timeMs,timeMs)]?.value ?? null;
}
export function evaluatePlayback(doc: PlaybackDocument, timeMs: number, data: PlaybackData | null = null): PlaybackFrame {
  check(Number.isFinite(timeMs), 'time');
  const starts = offsets(doc);
  const time = Math.max(0,Math.min(playbackDuration(doc),timeMs));
  const i = find(doc.scenes.length,n => starts[n],time);
  const scene: PlaybackScene = doc.scenes[i], localMs = time - starts[i];
  const samples = scene.tracks.filter(track => !track.hidden).map(track => ({track,
    value: track.seriesId ? readSeries(data, track.seriesId, time) : evaluateTrack(track,localMs)}));
  return {timeMs:time,localMs,scene,samples,dataVersion:data?.version ?? null};
}

export type PlaybackIntent =
  | {type:'play'; direction?:1|-1} | {type:'pause'|'stop'}
  | {type:'seek'; timeMs:number} | {type:'speed'; speed:number}
  | {type:'loop'; loop:PlaybackState['loop']};
export function initialPlayback(): PlaybackState {
  return {timeMs:0,playing:false,direction:1,speed:1,generation:0,loop:null};
}
export function applyPlaybackIntent(state:PlaybackState, intent:PlaybackIntent, duration:number):PlaybackState {
  check(Number.isFinite(duration) && duration > 0);
  const next = {...state,generation:state.generation + 1};
  switch (intent.type) {
    case 'seek':
      check(Number.isFinite(intent.timeMs),'time');
      return {...next,timeMs:Math.max(0, Math.min(duration,intent.timeMs)),playing:false};
    case 'pause': return {...next,playing:false};
    case 'stop': return {...next,timeMs:0,playing:false};
    case 'speed':
      check(Number.isFinite(intent.speed) && intent.speed >= 0.25 && intent.speed <= 2,'speed');
      return {...next,speed:intent.speed};
    case 'loop': {
      const v = intent.loop;
      check(!v || (Number.isSafeInteger(v.startMs) && Number.isSafeInteger(v.endMs) &&
        v.startMs >= 0 && v.startMs < v.endMs && v.endMs <= duration),'loop');
      const outside = v && (state.timeMs < v.startMs || state.timeMs > v.endMs);
      return {...next,loop:v && Object.freeze({...v}),
        timeMs:outside && state.playing ? (state.direction===1 ? v.startMs : v.endMs) : state.timeMs};
    }
    case 'play': {
      const direction = intent.direction ?? 1;
      check(direction === 1 || direction === -1);
      const start = state.loop?.startMs ?? 0, end = state.loop?.endMs ?? duration;
      const restart = state.timeMs < start || state.timeMs > end || state.timeMs === (direction === 1 ? end : start);
      return {...next,playing:true,direction,timeMs:restart ? (direction === 1 ? start : end) : state.timeMs};
    }
  }
}
/** elapsedMs is measured from the last command, never from the previous frame. */
export function samplePlayback(anchor: PlaybackState, elapsedMs: number, duration: number): PlaybackState {
  if (!anchor.playing) return anchor;
  check(Number.isFinite(elapsedMs) && elapsedMs >= 0 && Number.isFinite(duration) && duration > 0);
  const time = anchor.timeMs + elapsedMs * anchor.speed * anchor.direction;
  check(Number.isFinite(time));
  if (anchor.loop) {
    const {startMs:a,endMs:b} = anchor.loop, length = b-a;
    const delta = anchor.direction === 1 ? time-a : b-time;
    const offset = ((delta % length) + length) % length;
    return {...anchor,timeMs:anchor.direction === 1 ? a+offset : b-offset};
  }
  return {...anchor,timeMs:Math.max(0,Math.min(time,duration)),playing:time > 0 && time < duration || !elapsedMs};
}
