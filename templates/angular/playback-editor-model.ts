import {validatePlayback} from './playback-model';
import type {PlaybackDocument, PlaybackKeyframe, PlaybackScene, PlaybackTrack, PlaybackValue} from './playback-types';

/** Candidates supplied by the application. A new track starts with the current property value. */
export interface PlaybackTrackTarget extends Pick<PlaybackTrack, 'name' | 'target' | 'property' | 'kind' | 'pageId'> {
  readonly value: PlaybackValue;
}

/** Times and key selections here are always local to the named scene. */
export type PlaybackEdit = {readonly sceneId: string} & (
  | {type: 'add-scene'; scene: PlaybackScene}
  | {type: 'duplicate-scene'; id: string; name: string}
  | {type: 'update-scene'; name: string; durationMs: number}
  | {type: 'remove-scene'}
  | {type: 'move-scene'; delta: -1 | 1}
  | {type: 'add-track'; track: PlaybackTrack}
  | ({readonly trackId: string} & (
    | {type: 'update-track'; property: 'hidden' | 'locked'; value: boolean}
    | {type: 'remove-track'}
    | {type: 'move-track'; delta: -1 | 1}
    | {type: 'add-key'; key: PlaybackKeyframe}
    | {type: 'update-key'; timeMs: number; key: PlaybackKeyframe}
    | {type: 'move-keys' | 'duplicate-keys'; times: readonly number[]; deltaMs: number}
    | {type: 'remove-keys'; times: readonly number[]}
  ))
);

type KeyEdit = Extract<PlaybackEdit, {type:'add-key'|'update-key'|'move-keys'|'duplicate-keys'|'remove-keys'}>;

/** Check the affected keys, since a different edit can replace the document in the same render. */
export function keyEditApplied(before: PlaybackScene, current: PlaybackScene, edit: KeyEdit) {
  if (before.id !== edit.sceneId || current.id !== edit.sceneId) return false;
  const track = before.tracks.find(t => t.id === edit.trackId);
  const next = current.tracks.find(t => t.id === edit.trackId);
  if (!track || !next || next === track) return false;
  const keys = new Map(next.keys.map(k => [k.timeMs,k]));
  const matches = (key: PlaybackKeyframe, time = key.timeMs) => {
    const actual = keys.get(time);
    return actual?.value === key.value && actual.curve === key.curve;
  };
  switch (edit.type) {
    case 'add-key': return matches(edit.key);
    case 'update-key':
      return matches(edit.key) && (edit.key.timeMs === edit.timeMs || !keys.has(edit.timeMs));
    case 'remove-keys': return edit.times.every(t => !keys.has(t));
    case 'move-keys': case 'duplicate-keys': {
      const selected = new Set(edit.times);
      const originals = track.keys.filter(k => selected.has(k.timeMs));
      return originals.length === selected.size && !!edit.deltaMs && originals.every(k =>
        matches(k,k.timeMs + edit.deltaMs) && (edit.type === 'duplicate-keys' ? matches(k) :
          // Another selected key can move into the position this one vacated.
          !keys.has(k.timeMs) || selected.has(k.timeMs - edit.deltaMs)));
    }
  }
}

function requireEdit(ok: boolean, code: string): asserts ok {
  if (!ok) throw new RangeError(code);
}

function shift<T>(values: T[], index: number, delta: number) {
  const next = index + delta;
  requireEdit(Math.abs(delta) === 1 && next >= 0 && next < values.length, 'position');
  [values[next], values[index]] = [values[index], values[next]];
}

// Drafts follow key identity. A repeated command creates new keys, whereas
// Undo and Redo restore the stored instances without applying the edit again.
function copyTrack(track: PlaybackTrack): PlaybackTrack {
  requireEdit(Array.isArray(track?.keys), 'invalid-playback');
  return {...track, keys: track.keys.map(key => ({...key}))};
}

function editKeys(track: PlaybackTrack, edit: Extract<PlaybackEdit,{trackId: string}>, duration: number) {
  requireEdit(!track.seriesId, 'read-only');
  const keys = track.keys;
  let next: PlaybackKeyframe[];
  switch (edit.type) {
    case 'add-key':
      next = [...keys, {...edit.key}];
      break;
    case 'update-key': {
      const index = keys.findIndex(k => k.timeMs === edit.timeMs);
      requireEdit(index >= 0, 'key');
      const old = keys[index];
      if (old.timeMs === edit.key.timeMs && old.value === edit.key.value && old.curve === edit.key.curve) return track;
      next = keys.slice();
      next[index] = {...edit.key};
      break;
    }
    case 'remove-keys':
    case 'move-keys':
    case 'duplicate-keys': {
      const selected = new Set(edit.times);
      requireEdit(selected.size > 0 && selected.size === edit.times.length, 'key');
      const picked = keys.filter(k => selected.has(k.timeMs));
      requireEdit(picked.length === selected.size, 'key');
      next = keys.filter(k => !selected.has(k.timeMs));
      if (edit.type === 'remove-keys') {
        requireEdit(next.length > 0, 'last-key');
      } else {
        requireEdit(Number.isSafeInteger(edit.deltaMs), 'position');
        if (edit.type === 'move-keys' && !edit.deltaMs) return track;
        if (edit.type === 'duplicate-keys') next = keys.slice();
        for (const key of picked) next.push({...key, timeMs: key.timeMs + edit.deltaMs});
      }
      break;
    }
    default: throw new RangeError('edit');
  }
  next.sort((a, b) => a.timeMs - b.timeMs);
  for (let i = 0; i < next.length; i++) {
    const time = next[i].timeMs;
    requireEdit(Number.isSafeInteger(time) && time >= 0 && time <= duration, 'position');
    requireEdit(!i || next[i - 1].timeMs !== time, 'collision');
  }
  return {...track, keys: next};
}

/**
 * Apply one atomic edit to an already validated document. Invalid commands throw
 * RangeError. A rejected edit never partially changes the document or selection.
 * Keep this result in project history alongside any related drawing changes.
 */
export function applyPlaybackEdit(doc: PlaybackDocument, edit: PlaybackEdit): PlaybackDocument {
  const scenes = doc.scenes.slice();
  const index = scenes.findIndex(s => s.id === edit.sceneId);
  requireEdit(index >= 0, 'scene');
  const scene = scenes[index];
  switch (edit.type) {
    case 'add-scene':
      requireEdit(Array.isArray(edit.scene?.tracks), 'invalid-playback');
      scenes.splice(index + 1, 0, {...edit.scene, tracks: edit.scene.tracks.map(copyTrack)});
      break;
    case 'duplicate-scene':
      scenes.splice(index + 1, 0, {...scene, id: edit.id, name: edit.name,
        tracks: scene.tracks.map(copyTrack)});
      break;
    case 'update-scene':
      if (scene.durationMs === edit.durationMs && scene.name === edit.name) return doc;
      requireEdit(!!edit.name.trim(), 'name');
      requireEdit(Number.isSafeInteger(edit.durationMs) && edit.durationMs > 0, 'duration');
      requireEdit(scene.tracks.every(t => t.keys[t.keys.length - 1].timeMs <= edit.durationMs), 'shortened');
      scenes[index] = {...scene, name: edit.name, durationMs: edit.durationMs};
      break;
    case 'remove-scene':
      requireEdit(scenes.length > 1, 'last-scene');
      requireEdit(!scene.tracks.some(t => t.locked), 'locked');
      scenes.splice(index, 1);
      break;
    case 'move-scene':
      shift(scenes, index, edit.delta);
      break;
    default: {
      const tracks = scene.tracks.slice();
      if (edit.type === 'add-track') {
        requireEdit(!tracks.some(t => t.target === edit.track.target && t.property === edit.track.property &&
          t.pageId === edit.track.pageId), 'duplicate-track');
        tracks.push(copyTrack(edit.track));
      } else {
        const i = tracks.findIndex(t => t.id === edit.trackId);
        requireEdit(i >= 0, 'track');
        const track = tracks[i];
        requireEdit(!track.locked || edit.type === 'update-track', 'locked');
        if (edit.type === 'update-track') {
          requireEdit(edit.property === 'locked' || edit.property === 'hidden', 'track');
          if (!!track[edit.property] === edit.value) return doc;
          tracks[i] = {...track, [edit.property]: edit.value};
        } else if (edit.type === 'move-track') {
          shift(tracks, i, edit.delta);
        } else if (edit.type === 'remove-track') {
          tracks.splice(i, 1);
        } else {
          tracks[i] = editKeys(track, edit, scene.durationMs);
          if (tracks[i] === track) return doc;
        }
      }
      scenes[index] = {...scene, tracks};
    }
  }
  return validatePlayback({...doc, scenes});
}
