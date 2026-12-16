import {applyDrawingIntent, currentPage, type DrawingDocument, type DrawingIntent, type DrawingObject,
  type DrawingPage, type DrawingState} from './drawing-model';
import {checkedObject, requireDrawing} from './drawing-document';
import {drawingIndex, selectionOf} from './drawing-selection';
import {validatePlayback, type PlaybackDocument, type PlaybackFrame, type PlaybackTrack,
  type PlaybackValue} from './playback-model';

const properties = {
  x:'number', y:'number', width:'number', height:'number', rotation:'number', opacity:'number',
  fill:'color', stroke:'color', strokeWidth:'number', text:'text', fontSize:'number', visible:'boolean',
} as const;
type Property = keyof typeof properties;
type Attribute = Exclude<Property,'visible'>;
const attributes = Object.keys(properties).filter(k => k !== 'visible') as Attribute[];
const diameter = (property:string) => property === 'width' || property === 'height';

function drawingProperty(track:PlaybackTrack):Property {
  const property = track.property as Property;
  requireDrawing(Object.hasOwn(properties,property) && properties[property] === track.kind,'drawing-property');
  return property;
}

// Keyframes must be in range. A spring may briefly exceed those bounds between keys.
function bounded(property:Property, value:PlaybackValue):PlaybackValue {
  if (typeof value !== 'number') return value;
  const min = diameter(property) || property === 'fontSize' ? .001
    : property === 'opacity' || property === 'strokeWidth' ? 0 : -1e6;
  return Math.max(min,Math.min(property === 'opacity' ? 1 : 1e6,value));
}

/** Validate time data against the exact drawing version, including muted tracks and inactive pages. */
export function validatePlaybackDrawing(document:PlaybackDocument,drawing:DrawingDocument):void {
  const pages = new Map(drawing.pages.map(page => [page.id,page]));
  for (const scene of validatePlayback(document).scenes) {
    const diameters = new Set<DrawingObject>();
    for (const track of scene.tracks) {
      if (track.pageId === undefined) continue;
      const page = pages.get(track.pageId);
      const object = page && drawingIndex(page).objects.get(track.target);
      requireDrawing(object,'drawing-target');
      const property = drawingProperty(track);
      for (const key of track.keys) requireDrawing(bounded(property,key.value) === key.value,'drawing-range');
      // A circle has one degree of freedom for its size. Allow either dimension as the driver.
      if (object.kind === 'circle' && diameter(property)) {
        requireDrawing(!diameters.has(object),'circle');
        diameters.add(object);
      }
    }
  }
}

function projectPage(page:DrawingPage,frame:PlaybackFrame):DrawingPage {
  const changes = new Map<string,Partial<DrawingObject>>();
  const hidden = new Set<string>();
  for (const {track,value} of frame.samples) {
    if (track.pageId !== page.id || track.hidden) continue;
    const target = track.target, property = drawingProperty(track);
    const object = drawingIndex(page).objects.get(target);
    requireDrawing(object,'drawing-target');
    // Do not present a missing observation as a zero value or an unchanged drawing.
    if (value === null || (property === 'visible' && value === false)) hidden.add(target);
    if (property === 'visible' || hidden.has(target) || value === null) continue;
    const next = bounded(property,value);
    if (object[property] === next) continue;
    const patch = changes.get(target) ?? {};
    if (object.kind === 'circle' && diameter(property)) Object.assign(patch,{width:next,height:next});
    else Object.assign(patch,{[property]:next});
    changes.set(target,patch);
  }
  if (!changes.size && !hidden.size) return page;
  const visible = hidden.size ? page.objects.filter(o => !hidden.has(o.id)) : page.objects;
  const objects = visible.map(o => {
    const patch = changes.get(o.id);
    return patch ? checkedObject({...o,...patch}) : o;
  });
  const connections = hidden.size
    ? Object.freeze(page.connections.filter(c => !hidden.has(c.from) && !hidden.has(c.to))) : page.connections;
  return Object.freeze({...page,objects:Object.freeze(objects),connections});
}

// Re-reading a frame during a save acknowledgement must not replace the gesture's document.
// Both keys are weak. Scrubbing an hour of animation must not retain an hour of geometry.
const projections = new WeakMap<PlaybackFrame,WeakMap<DrawingDocument,Map<string,DrawingDocument>>>();

/** Ephemeral input for DrawingSurface. Never save this projection or use it as the next base. */
export function projectDrawing(state:DrawingState,frame:PlaybackFrame):DrawingState {
  const source = state.document;
  let versions = projections.get(frame);
  if (!versions) projections.set(frame,versions = new WeakMap());
  let pages = versions.get(source);
  if (!pages) versions.set(source,pages = new Map());
  let document = pages.get(state.pageId);
  if (!document) {
    const base = currentPage(state), page = projectPage(base,frame);
    document = base === page ? source : Object.freeze({
      version:1 as const,pages:Object.freeze(source.pages.map(p => p === base ? page : p)),
    });
    pages.set(state.pageId,document);
  }
  if (document === source) return state;
  const projected = {...state,document};
  const ids = state.selection.ids;
  if (ids.length) {
    const visible = ids.filter(drawingIndex(currentPage(projected)).visible);
    if (visible.length !== ids.length) projected.selection = selectionOf(visible);
  }
  return projected;
}

function putKey(track:PlaybackTrack,timeMs:number,value:PlaybackValue):PlaybackTrack {
  requireDrawing(!track.hidden && !track.locked && !track.seriesId,'locked');
  const keys = track.keys.slice();
  const index = keys.findIndex(k => k.timeMs >= timeMs);
  if (index < 0) keys.push({timeMs,value});
  else if (keys[index].timeMs === timeMs) keys[index] = {...keys[index],value};
  else keys.splice(index,0,{timeMs,value,curve:keys[index-1]?.curve});
  return {...track,keys};
}

/** Apply one gesture at a fixed scene time. Only changed properties become keys, never a drawing commit. */
export function keyframeDrawing(document:PlaybackDocument,state:DrawingState,
  frame:PlaybackFrame,intent:DrawingIntent):PlaybackDocument {
  const scene = frame.scene;
  requireDrawing(document.scenes.includes(scene),'stale-scene');
  requireDrawing(['move','rotate','scale','align','update'].includes(intent.type),'drawing-intent');
  if (intent.type === 'update') for (const {changes} of intent.changes) {
    requireDrawing(Object.keys(changes).every(k => k !== 'visible' && Object.hasOwn(properties,k)),'drawing-property');
  }
  const view = projectDrawing(state,frame);
  // Use the same locks, grouping, anchors, limits and exact target checks as static editing.
  // The temporary drawing history is discarded. Only the project owner commits the timeline.
  const result = applyDrawingIntent(view,intent);
  requireDrawing(result.accepted,result.reason);
  const before = currentPage(view), after = currentPage(result.state);
  const tracks = scene.tracks.slice(), ids = new Set(tracks.map(t => t.id));
  const pageId = before.id, timeMs = Math.round(frame.localMs);
  const lookup = new Map<string,Map<string,number>>();
  tracks.forEach((track,i) => {
    if (track.pageId !== pageId) return;
    let map = lookup.get(track.target);
    if (!map) lookup.set(track.target,map = new Map());
    map.set(track.property,i);
  });
  // DrawingObject stores the visible orientation modulo 360°. A timeline must retain
  // the requested rotations (including complete turns) for interpolation between keys.
  const angles = new Map<string,number>(), rotations = new Map<string,number>();
  for (const {track,value} of frame.samples) {
    if (track.pageId === pageId && track.property === 'rotation' && typeof value === 'number')
      angles.set(track.target,value);
  }
  if (intent.type === 'rotate') {
    for (const id of view.selection.ids) {
      const object = drawingIndex(before).objects.get(id);
      if (object) rotations.set(id,(angles.get(id) ?? object.rotation) + intent.degrees);
    }
  } else if (intent.type === 'update') {
    for (const {id,changes} of intent.changes) {
      if (changes.rotation !== undefined) rotations.set(id,changes.rotation);
    }
  }
  if (before === after && !rotations.size) return document;
  let serial = 0;
  let changed = false;
  after.objects.forEach((object,i) => {
    const prior = before.objects[i];
    if (object === prior && !rotations.has(object.id)) return;
    const target = object.id, indexed = lookup.get(target);
    for (const property of attributes) {
      const value = property === 'rotation' ? rotations.get(target) : object[property];
      const old = property === 'rotation' ? angles.get(target) ?? prior.rotation : prior[property];
      if (value === undefined || value === old) continue;
      const circle = object.kind === 'circle' && diameter(property);
      if (circle && property === 'height') continue;
      const channel = circle && indexed?.has('height') ? 'height' : property;
      const index = indexed?.get(channel);
      changed = true;
      if (index !== undefined) tracks[index] = putKey(tracks[index],timeMs,value);
      else {
        let id:string;
        do id = 'drawing-' + (++serial); while (ids.has(id));
        ids.add(id);
        const name = (object.name + ' ' + channel).replace(/[\u0000-\u001f]/g,' ').trim().slice(0,256);
        const keys = timeMs ? [{timeMs:0,value:prior[channel]},{timeMs,value}] : [{timeMs,value}];
        tracks.push({id,name,pageId,target,property:channel,kind:properties[channel],keys});
      }
    }
  });
  if (!changed) return document;
  const next = validatePlayback({...document,scenes:document.scenes.map(s => s === scene ? {...scene,tracks} : s)});
  validatePlaybackDrawing(next,state.document);
  return next;
}
