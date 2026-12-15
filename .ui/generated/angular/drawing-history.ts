import type {DrawingPage, DrawingPageDelta, DrawingPatch, DrawingSelection, DrawingSlot, DrawingState} from './drawing-types';
import {requireDrawing} from './drawing-document';

function settings({id,name,width,height,margin,grid}: DrawingPage) {
  return {id,name,width,height,margin,grid};
}

// Keep only deleted, replaced and reordered entries. A splice must not copy the entire tail.
function slots<T>(first:readonly T[],second:readonly T[]):[DrawingSlot<T>[],DrawingSlot<T>[]] {
  const before:DrawingSlot<T>[]=[],after:DrawingSlot<T>[]=[];
  if(first===second)return [before,after];
  // Common object references are unique within one collection. A longest increasing
  // subsequence of their new positions gives the largest unchanged subsequence.
  const indices=new Map(second.map((value,i)=>[value,i]));
  const previous=new Int32Array(first.length);
  const tails:number[]=[],ends:number[]=[];
  first.forEach((value,i)=>{
    const pos=indices.get(value);
    if(pos===undefined)return;
    let lo=0,hi=tails.length;
    if(!hi||pos>tails[hi-1])lo=hi;
    while(lo<hi){
      const mid=(lo+hi)>>>1;
      if(tails[mid]<pos)lo=mid+1;else hi=mid;
    }
    previous[i]=lo?ends[lo-1]:-1;
    tails[lo]=pos;
    ends[lo]=i;
  });
  const retained=new Set<T>();
  for(let i=ends.at(-1)??-1;i>=0;i=previous[i])retained.add(first[i]);
  first.forEach((value,index)=>{if(!retained.has(value))before.push({index,value});});
  second.forEach((value,index)=>{if(!retained.has(value))after.push({index,value});});
  return [before,after];
}

function restore<T>(list:readonly T[],removed:readonly DrawingSlot<T>[]=[],added:readonly DrawingSlot<T>[]=[]): readonly T[] {
  if(!removed.length&&!added.length)return list;
  const values:T[]=[];
  let i=0,j=0,k=0;
  while(i<list.length||k<added.length){
    if(k<added.length&&added[k].index===values.length)values.push(added[k++].value);
    else if(j<removed.length&&removed[j].index===i){i++;j++;}
    else values.push(list[i++]);
  }
  return Object.freeze(values);
}

function diff(first:DrawingPage|undefined,second:DrawingPage):[DrawingPageDelta,DrawingPageDelta] {
  const before:DrawingPageDelta={},after:DrawingPageDelta={};
  if(!first||JSON.stringify(settings(first))!==JSON.stringify(settings(second))){
    if(first)Object.assign(before,{settings:settings(first)});
    Object.assign(after,{settings:settings(second)});
  }
  for(const key of ['objects','groups','connections','layers'] as const) {
    const [a,b]=slots<{id:string}>(first?.[key]??[],second[key]);
    if(a.length)Object.assign(before,{[key]:a});
    if(b.length)Object.assign(after,{[key]:b});
  }
  return [before,after];
}

function documentWith(state:DrawingState,page:DrawingPage|undefined,index:number) {
  const pages=state.document.pages.slice();
  if(page)pages[index]=page;
  else pages.splice(index,1);
  return Object.freeze({version:1 as const,pages:Object.freeze(pages)});
}

export function commitDrawing(state:DrawingState,page:DrawingPage,selection:DrawingSelection,layerId:string):DrawingState {
  const pages=state.document.pages,index=pages.findIndex(p=>p.id===page.id);
  const [before,after]=diff(pages[index],page);
  if(!Object.keys(before).length&&!Object.keys(after).length)return state;
  const {history}=state,revision=state.revision+1;
  const payload={before,after,beforePage:state.pageId,pageId:page.id,beforeLayer:state.layerId,afterLayer:layerId,
    beforeSelection:state.selection,afterSelection:selection,beforeId:state.contentId,afterId:revision,
    ...(index<0?{index:pages.length}:{})};
  const bytes=new TextEncoder().encode(JSON.stringify(payload)).length;
  requireDrawing(bytes<=history.maxBytes,'history-capacity');
  const past:DrawingPatch[]=[...history.past,{...payload,bytes}];
  let total=past.reduce((n,p)=>n+p.bytes,0);
  while(past.length>history.limit||total>history.maxBytes)total-=past.shift()!.bytes;
  return {...state,document:documentWith(state,page,index<0?pages.length:index),pageId:page.id,layerId,selection,
    history:{...history,past,future:[]},revision,contentId:revision,
    viewport:index<0?{x:0,y:0,zoom:1}:state.viewport};
}

export function replayDrawing(state:DrawingState,undo:boolean):DrawingState {
  const {past,future}=state.history;
  const patch=(undo?past:future).at(-1);
  requireDrawing(patch,'history-empty');
  const {pageId,index}=patch;
  const location=index??state.document.pages.findIndex(p=>p.id===pageId);
  const page=state.document.pages[location];
  const removed=undo?patch.after:patch.before,added=undo?patch.before:patch.after;
  const restored=undo&&index!==undefined?undefined:Object.freeze({...page,...added.settings,
    objects:restore(page?.objects??[],removed.objects,added.objects),
    groups:restore(page?.groups??[],removed.groups,added.groups),
    connections:restore(page?.connections??[],removed.connections,added.connections),
    layers:restore(page?.layers??[],removed.layers,added.layers)});
  const active=undo?patch.beforePage:pageId;
  return {...state,document:documentWith(state,restored,location),pageId:active,
    selection:undo?patch.beforeSelection:patch.afterSelection,layerId:undo?patch.beforeLayer:patch.afterLayer,
    viewport:state.pageId===active?state.viewport:{x:0,y:0,zoom:1},
    revision:state.revision+1,contentId:undo?patch.beforeId:patch.afterId,
    history:{...state.history,past:undo?past.slice(0,-1):[...past,patch],future:undo?[...future,patch]:future.slice(0,-1)}};
}
