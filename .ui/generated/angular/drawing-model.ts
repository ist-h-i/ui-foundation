import {checkedDocument,checkedPage,checkedObject,checkedConnection,drawingId,drawingKinds,newDrawingPage,requireDrawing,withOpacity} from './drawing-document';
import {commitDrawing,replayDrawing} from './drawing-history';
import {drawingIndex,drawingLocked,selectDrawing,selectedGroups,selectionOf} from './drawing-selection';
import {orderDrawing,transformDrawing} from './drawing-transform';
import type {DrawingDocument,DrawingIntent,DrawingPage,DrawingState,DrawingObjectChange,DrawingObject} from './drawing-types';

export type * from './drawing-types';
export * from './drawing-geometry';
export {drawingLocked,drawingVisible} from './drawing-selection';
export {drawingKinds,makeDrawingConnection,makeDrawingObject,newDrawingPage,parseDrawing,serializeDrawing} from './drawing-document';

export function createDrawingState(document:DrawingDocument={version:1,pages:[newDrawingPage('1')]},
  {limit=50,maxBytes=16*1024*1024}={}):DrawingState{
  requireDrawing(Number.isSafeInteger(limit)&&limit>0&&Number.isSafeInteger(maxBytes)&&maxBytes>0,'history-capacity');
  const doc=checkedDocument(document),page=doc.pages[0];
  return {session:Object.freeze({}),document:doc,pageId:page.id,layerId:page.layers[0].id,selection:selectionOf(),viewport:{x:0,y:0,zoom:1},
    revision:0,savedId:0,contentId:0,tool:'select',snap:false,history:{past:[],future:[],limit,maxBytes},clipboard:null};
}
export function currentPage(state:DrawingState):DrawingPage {
  return state.document.pages.find(p=>p.id===state.pageId)!;
}
/** Pass the sent content id only after the owner has matched the document and successful request. */
export function markDrawingSaved(state:DrawingState,contentId:number):DrawingState {
  requireDrawing(Number.isSafeInteger(contentId)&&contentId>=0&&contentId<=state.revision,'version');
  return {...state,savedId:contentId};
}

function merge<T extends object>(item:T,changes:Partial<NoInfer<T>>,protectedKeys:string[]=['id']):T {
  requireDrawing(changes&&typeof changes==='object'&&!Array.isArray(changes)&&
    Object.keys(changes).every(k=>!protectedKeys.includes(k)));
  return Object.keys(changes).every(k=>item[k as keyof T]===changes[k as keyof T])?item:{...item,...changes};
}

function updateObjects(page:DrawingPage,changes:readonly DrawingObjectChange[]){
  const {objects,enabled}=drawingIndex(page);
  const replacements=new Map<string,DrawingObject>();
  for(const change of changes){
    const o=objects.get(change.id);
    requireDrawing(o&&!replacements.has(o.id),'object');
    const unlocking=change.changes.locked===false&&Object.keys(change.changes).length===1;
    requireDrawing(enabled(o.layerId)&&(!o.locked||unlocking),'locked');
    const next=Object.keys(change.changes).length===1 && Object.hasOwn(change.changes,'opacity')
      ? withOpacity(o,change.changes.opacity!)
      : checkedObject(merge<DrawingObject>(o,change.changes,['id','groupId','kind']));
    requireDrawing(enabled(next.layerId),'layer');
    replacements.set(o.id,next);
  }
  return page.objects.map(o=>replacements.get(o.id)??o);
}

function copySelection(page:DrawingPage,objects:DrawingObject[]) {
  requireDrawing(objects.length,'selection');
  const ids=new Set(objects.map(o=>o.id));
  return {objects,groups:selectedGroups(page,objects),
    connections:page.connections.filter(e=>ids.has(e.from)&&ids.has(e.to)&&!drawingLocked(page,e.id))};
}
function paste(page:DrawingPage,clipboard:DrawingState['clipboard'],layerId:string){
  requireDrawing(clipboard,'clipboard');
  const ids=new Map([...clipboard.objects,...clipboard.groups].map(o=>[o.id,drawingId()]));
  const {enabled}=drawingIndex(page);
  function layer(id:string){
    const dest=enabled(id)?id:layerId;
    requireDrawing(enabled(dest),'layer');
    return dest;
  }
  const objects=clipboard.objects.map(o=>({...o,x:o.x+page.grid,y:o.y+page.grid,id:ids.get(o.id)!,
    groupId:o.groupId?ids.get(o.groupId):undefined,layerId:layer(o.layerId)}));
  const connections=clipboard.connections.map(e=>({...e,id:drawingId(),layerId:layer(e.layerId),
    from:ids.get(e.from)!,to:ids.get(e.to)!}));
  const groups=clipboard.groups.map(g=>({id:ids.get(g.id)!,parentId:g.parentId?ids.get(g.parentId):undefined}));
  return {changes:{objects:page.objects.concat(objects),connections:page.connections.concat(connections),groups:page.groups.concat(groups)},
    ids:objects.map(o=>o.id)};
}

function edit(state:DrawingState,intent:DrawingIntent):DrawingState {
  const page=currentPage(state);
  const index=drawingIndex(page);
  const selection=state.selection.ids;
  function commit(changes:Partial<DrawingPage>,ids=selection,layer=state.layerId) {
    const updated=checkedPage({...page,...changes});
    const next=selectionOf(ids.filter(drawingIndex(updated).selectable));
    return commitDrawing(state,updated,next,layer);
  }
  switch(intent.type){
    case 'undo':case 'redo':return replayDrawing(state,intent.type==='undo');
    case 'snap':
      requireDrawing(typeof intent.enabled==='boolean');
      return {...state,snap:intent.enabled};
    case 'tool':
      requireDrawing(intent.tool==='select'||intent.tool==='connect'||intent.tool==='pan'||drawingKinds.includes(intent.tool));
      return {...state,tool:intent.tool};
    case 'viewport': {
      const {x,y,zoom}=intent.viewport;
      requireDrawing([x,y,zoom].every(Number.isFinite)&&zoom>=.25&&zoom<=4,'viewport');
      return {...state,viewport:{x,y,zoom}};
    }
    case 'select': {
      const next=selectDrawing(page,intent.ids,intent.toggle?state.selection:undefined);
      const primary=next.primary??'';
      const item=index.objects.get(primary)??index.connections.get(primary);
      return {...state,selection:next,layerId:item?.layerId??state.layerId};
    }
    case 'selectPage': {
      const target=state.document.pages.find(p=>p.id===intent.id);
      requireDrawing(target,'page');
      return {...state,pageId:target.id,layerId:target.layers[0].id,selection:selectionOf(),viewport:{x:0,y:0,zoom:1}};
    }
    case 'addPage':{
      const target=checkedPage(newDrawingPage(intent.name));
      return commitDrawing(state,target,selectionOf(),target.layers[0].id);
    }
    case 'page':{
      requireDrawing(Object.keys(intent.changes).every(k=>['name','width','height','grid','margin'].includes(k)));
      return commit(intent.changes);
    }
    case 'selectLayer':
      requireDrawing(index.layers.has(intent.id),'layer');
      return {...state,layerId:intent.id,selection:selectionOf()};
    case 'addLayer':{
      const id=drawingId();
      return commit({layers:page.layers.concat({name:intent.name,locked:false,visible:true,id})},[],id);
    }
    case 'orderLayer':{
      const layers=page.layers.slice(),i=layers.findIndex(l=>l.id===intent.id),j=i+intent.delta;
      requireDrawing(layers[i]&&layers[j]&&Math.abs(intent.delta)===1,'layer');
      [layers[i],layers[j]]=[layers[j],layers[i]];
      return commit({layers});
    }
    case 'layer':{
      requireDrawing(index.layers.has(intent.id),'layer');
      return commit({layers:page.layers.map(l=>l.id===intent.id?merge(l,intent.changes):l)});
    }
    case 'add':{
      const o=checkedObject(intent.object);
      requireDrawing(index.enabled(o.layerId)&&!o.groupId,'layer');
      return commit({objects:page.objects.concat(o)},[o.id],o.layerId);
    }
    case 'connect':case 'edge': {
      const old=intent.type==='edge'?index.connections.get(intent.id):undefined;
      requireDrawing(intent.type==='connect'||old&&!drawingLocked(page,old.id),'connection');
      const e=checkedConnection(intent.type==='connect'?intent.connection:merge(old!,intent.changes));
      requireDrawing(index.enabled(e.layerId)&&(old?.from===e.from||index.selectable(e.from))&&
        (old?.to===e.to||index.selectable(e.to)),'connection');
      return old?commit({connections:page.connections.map(c=>c===old?e:c)}):
        commit({connections:page.connections.concat(e)},[e.id],e.layerId);
    }
    case 'update': return commit({objects:updateObjects(page,intent.changes)});
    case 'paste':{
      const result=paste(page,state.clipboard,state.layerId);
      return commit(result.changes,result.ids);
    }
  }
  requireDrawing(selection.length&&selection.every(id=>!drawingLocked(page,id)),'locked');
  const ids=new Set(selection),objects=page.objects.filter(o=>ids.has(o.id));
  switch(intent.type){
    case 'delete':{
      const groups=new Set(selectedGroups(page,objects).map(g=>g.id));
      const connections=page.connections.filter(e=>{
        if(!ids.has(e.id)&&!ids.has(e.from)&&!ids.has(e.to))return true;
        requireDrawing(index.enabled(e.layerId),'locked');
        return false;
      });
      return commit({objects:page.objects.filter(o=>!ids.has(o.id)),connections,
        groups:page.groups.filter(g=>!groups.has(g.id))},[]);
    }
    case 'copy':return {...state,clipboard:copySelection(page,objects)};
    case 'duplicate':{
      const result=paste(page,copySelection(page,objects),state.layerId);
      return commit(result.changes,result.ids);
    }
    case 'order':return commit({objects:orderDrawing(page.objects,ids,intent.mode),
      connections:orderDrawing(page.connections,ids,intent.mode)});
    case 'group':case 'ungroup':{
      const roots=new Set(objects.flatMap(o=>o.groupId?[index.root(o.groupId)]:[]));
      if(intent.type==='group'){
        requireDrawing(roots.size+objects.filter(o=>!o.groupId).length>=2&&objects.length===ids.size,'group');
        const id=drawingId();
        return commit({groups:[...page.groups.map(g=>roots.has(g.id)?{...g,parentId:id}:g),{id}],
          objects:page.objects.map(o=>ids.has(o.id)&&!o.groupId?{...o,groupId:id}:o)});
      }
      requireDrawing(roots.size,'group');
      return commit({groups:page.groups.filter(g=>!roots.has(g.id)).map(g=>g.parentId&&roots.has(g.parentId)?{id:g.id}:g),
        objects:page.objects.map(o=>o.groupId&&roots.has(o.groupId)?{...o,groupId:undefined}:o)});
    }
    case 'move':case 'rotate':case 'scale':case 'align':{
      requireDrawing(objects.length,'selection');
      if(intent.type==='move'||intent.type==='rotate'){
        requireDrawing(intent.pageId===undefined || intent.pageId===page.id,'selection');
      }
      if((intent.type==='move'||intent.type==='rotate') && intent.targets!==undefined){
        // The parent can reject, defer or replace the selection sent at pointer release.
        const targets=new Set(intent.targets);
        requireDrawing(targets.size===objects.length && objects.every(o=>targets.has(o.id)),'selection');
      }
      return commit({objects:updateObjects(page,transformDrawing(page,objects,intent))});
    }
    default:throw new RangeError('intent');
  }
}

export function applyDrawingIntent(state:DrawingState,intent:DrawingIntent):{state:DrawingState;accepted:boolean;reason?:string}{
  try {
    return {state:edit(state,intent),accepted:true};
  }catch(error){
    if(error instanceof RangeError||error instanceof TypeError)
      return {state,accepted:false,reason:error instanceof RangeError?error.message:'invalid'};
    throw error;
  }
}
