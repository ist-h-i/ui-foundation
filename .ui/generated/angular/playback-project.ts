import {applyDrawingIntent, createDrawingState, currentPage, type DrawingState,
  type DrawingDocument, type DrawingIntent} from './drawing-model';
import {validatePlaybackDrawing,keyframeDrawing} from './playback-drawing-model';
import {applyPlaybackEdit, type PlaybackEdit} from './playback-editor-model';
import {appendPlaybackData, validatePlayback, type PlaybackData, type PlaybackDocument,
  type PlaybackFrame, type PlaybackTrack} from './playback-model';

/** Only content is serialized. Cursor, selection, undo, active requests and controllers stay local. */
export interface PlaybackProject {
  readonly version: 1;
  readonly drawing: DrawingDocument;
  readonly playback: PlaybackDocument;
  readonly data?: PlaybackData;
}
interface Content {
  readonly drawing: DrawingState;
  readonly playback: PlaybackDocument;
  readonly data?: PlaybackData;
  readonly contentId: number;
}
interface Operation { before: Content; after: Content; bytes: number }
export interface PlaybackWorkspace extends Content {
  readonly revision: number;
  readonly savedId: number;
  readonly past: readonly Operation[];
  readonly future: readonly Operation[];
  readonly limit: number;
  readonly maxBytes: number;
}
export type PlaybackProjectIntent =
  | {type:'drawing'; action:DrawingIntent; removeTracks?:boolean}
  | {type:'keyframe'; action:DrawingIntent; frame:PlaybackFrame}
  | {type:'edit'; edit:PlaybackEdit}
  | {type:'capture'; data:PlaybackData}
  | {type:'undo'|'redo'};

function requireProject(test: unknown, reason = 'project'): asserts test {
  if (!test) throw new RangeError(reason);
}
function checkedData(data:PlaybackData):PlaybackData {
  requireProject(data && Number.isSafeInteger(data.version) && data.version > 0 && data.series &&
    !Array.isArray(data.series) && typeof data.series === 'object' &&
    Object.keys(data).every(k => k==='version' || k==='series'));
  const entries = Object.entries(data.series);
  for (const [id,rows] of entries) {
    requireProject(Array.isArray(rows) && rows.length>0);
    for (let i=0;i<rows.length;i++) {
      const p=rows[i];
      requireProject(!!p && p.seriesId===id && Number.isSafeInteger(p.timeMs) && (!i || rows[i-1].timeMs < p.timeMs));
    }
  }
  const all = entries.flatMap(([,values]) => values);
  const result = appendPlaybackData(null,all,Math.max(1,all.length));
  return Object.freeze({...result,version:data.version});
}
export function createPlaybackWorkspace(project:PlaybackProject,
  {limit=50,maxBytes=16*1024*1024}={}):PlaybackWorkspace {
  requireProject(project?.version === 1 && !!project.drawing &&
    Object.keys(project).every(k => ['version','drawing','playback','data'].includes(k)));
  const drawing = createDrawingState(project.drawing,{limit,maxBytes});
  const playback = validatePlayback(project.playback);
  validatePlaybackDrawing(playback,drawing.document);
  const data = project.data === undefined ? undefined : checkedData(project.data);
  return {drawing,playback,data,contentId:0,savedId:0,revision:0,past:[],future:[],limit,maxBytes};
}
export function playbackProject(state: PlaybackWorkspace):PlaybackProject {
  return {version:1,drawing:state.drawing.document,playback:state.playback,...(state.data ? {data:state.data} : {})};
}
export function parsePlaybackProject(source:string):PlaybackWorkspace {
  return createPlaybackWorkspace(JSON.parse(source));
}
export function markPlaybackSaved(state: PlaybackWorkspace, sentId:number): PlaybackWorkspace {
  requireProject(Number.isSafeInteger(sentId) && sentId>=0 && sentId<=state.revision,'version');
  return {...state,savedId:sentId};
}

function copyOrRemoveTracks(state:PlaybackWorkspace, drawing:DrawingState, copy:boolean, removeTracks:boolean) {
  const page = currentPage(state.drawing);
  const selected = new Set(state.drawing.selection.ids);
  const originals = page.objects.filter(o => selected.has(o.id));
  const added = currentPage(drawing).objects.slice(page.objects.length);
  const linked = new Map(originals.map((o,i) => [o.id,added[i]?.id]));
  let changed = false;
  const scenes = state.playback.scenes.map(scene => {
    const tracks = scene.tracks.filter(t => t.pageId === page.id && linked.has(t.target));
    if (!tracks.length) return scene;
    changed = true;
    if (!copy) {
      requireProject(!tracks.some(t => t.locked),'locked');
      requireProject(removeTracks,'linked-tracks');
      return {...scene,tracks:scene.tracks.filter(t=>!tracks.includes(t))};
    }
    const ids = new Set(scene.tracks.map(t => t.id));
    const duplicates = tracks.map(t => {
      const target = linked.get(t.target)!;
      let n = ids.size;
      while (ids.has('track-'+n)) n++;
      const id='track-'+n;
      ids.add(id);
      const position = t.property==='x' || t.property==='y';
      // A live position cannot be offset by editing its dormant fallback keys.
      requireProject(!position || !t.seriesId,'series-position');
      // Key identity follows history. Only Redo can reattach a parked draft.
      const keys = t.keys.map(k=>position ? {...k,value:Number(k.value)+page.grid} : {...k});
      return {...t,target,id,keys};
    });
    return {...scene,tracks:[...scene.tracks,...duplicates]};
  });
  return changed ? validatePlayback({...state.playback,scenes}) : state.playback;
}

// Versions share immutable subtrees. Charge only the changed drawing patch and changed scene data.
function cost(a:PlaybackDocument,b:PlaybackDocument) {
  if (a===b) return 0;
  function changes(left:PlaybackDocument,right:PlaybackDocument) {
    const old = new Map(right.scenes.map(s=>[s.id,s]));
    return left.scenes.map(({tracks,...scene})=>{
      const previous = new Map(old.get(scene.id)?.tracks.map(t=>[t.id,t]));
      return {...scene,tracks:tracks.map((t: PlaybackTrack)=>previous.get(t.id)===t?t.id:t)};
    });
  }
  return new TextEncoder().encode(JSON.stringify([changes(a,b),changes(b,a)])).length;
}
function transition(state:PlaybackWorkspace,intent:PlaybackProjectIntent):PlaybackWorkspace {
  const revision = state.revision+1;
  if (intent.type==='undo'||intent.type==='redo') {
    const undo = intent.type==='undo';
    const op = (undo?state.past:state.future).at(-1);
    requireProject(op,'history-empty');
    const target = undo?op.before:op.after;
    const {tool,snap,clipboard}=state.drawing;
    const drawing = {...target.drawing,revision,tool,snap,clipboard,viewport:target.drawing.pageId===state.drawing.pageId ?
      state.drawing.viewport : target.drawing.viewport};
    return {...state,...target,drawing,revision,
      past:undo?state.past.slice(0,-1):[...state.past,op],future:undo?[...state.future,op]:state.future.slice(0,-1)};
  }
  const {playback,drawing,data,contentId} = state;
  let next=playback, base=drawing, bytes=0, recorded=data;
  if (intent.type==='capture' && intent.data!==data) {
    recorded=checkedData(intent.data);
    bytes=new TextEncoder().encode(JSON.stringify([data,recorded])).length;
  }
  if (intent.type==='edit') next=applyPlaybackEdit(playback,intent.edit);
  if (intent.type==='keyframe') next=keyframeDrawing(playback,drawing,intent.frame,intent.action);
  if (intent.type==='drawing') {
    const action=intent.action;
    requireProject(action.type!=='undo' && action.type!=='redo','use-project-history');
    const result=applyDrawingIntent(drawing,action);
    requireProject(result.accepted,result.reason);
    if (result.state.document===drawing.document) return {...state,drawing:result.state};
    bytes=result.state.history.past.at(-1)!.bytes;
    // DrawingValue uses the accepted patch to distinguish a relative edit from a rejected draft.
    // Only the project has a navigable history. Do not retain a second stack per revision.
    const history=result.state.history;
    base={...result.state,history:{...history,past:history.past.slice(-1),future:[]}};
    if (action.type==='delete'||action.type==='duplicate') {
      next=copyOrRemoveTracks(state,base,action.type==='duplicate',!!intent.removeTracks);
    }
  }
  if (base===drawing && next===playback && data===recorded) return state;
  validatePlaybackDrawing(next,base.document);
  bytes+=cost(playback,next);
  requireProject(bytes<=state.maxBytes,'history-capacity');
  const before={drawing,playback,data,contentId};
  const after={drawing:base,playback:next,data:recorded,contentId:revision};
  const past=[...state.past,{before,after,bytes}];
  let total=past.reduce((sum,op)=>sum+op.bytes,0);
  while (past.length>state.limit || total>state.maxBytes) total-=past.shift()!.bytes;
  return {...state,...after,revision,past,future:[]};
}
export function applyPlaybackProjectIntent(state:PlaybackWorkspace,intent: PlaybackProjectIntent):
  {accepted:boolean; state:PlaybackWorkspace; reason?:string} {
  try {return {accepted:true,state:transition(state,intent)};}
  catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return {accepted:false,state,reason:error.message};
  }
}
