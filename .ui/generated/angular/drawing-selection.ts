import type {DrawingObject, DrawingPage, DrawingSelection} from './drawing-types';
import {requireDrawing} from './drawing-document';

function indexPage(page:DrawingPage){
  const layers=new Map(page.layers.map(l=>[l.id,l]));
  const objects=new Map(page.objects.map(o=>[o.id,o]));
  const connections=new Map(page.connections.map(e=>[e.id,e]));
  const parents=new Map(page.groups.map(g=>[g.id,g.parentId]));
  const roots=new Map<string,string>();
  function root(id:string){
    const path:string[]=[];
    while(parents.get(id)&&!roots.has(id)){
      path.push(id);
      id=parents.get(id)!;
    }
    const value=roots.get(id)??id;
    for(const k of path)roots.set(k,value);
    return value;
  }
  const members=new Map<string,string[]>();
  for(const o of page.objects)if(o.groupId){
    const key=root(o.groupId);
    if(!members.has(key))members.set(key,[]);
    members.get(key)!.push(o.id);
  }
  function enabled(id:string) {
    const layer=layers.get(id);
    return Boolean(layer?.visible&&!layer.locked);
  }
  function visible(id:string){
    const edge=connections.get(id);
    return edge ? Boolean(layers.get(edge.layerId)?.visible && layers.get(objects.get(edge.from)!.layerId)?.visible &&
      layers.get(objects.get(edge.to)!.layerId)?.visible) : Boolean(layers.get(objects.get(id)?.layerId??id)?.visible);
  }
  function selectable(id:string){
    const entity=objects.get(id)??connections.get(id);
    return !!entity&&enabled(entity.layerId)&&visible(id);
  }
  return {objects,connections,layers,members,root,enabled,visible,selectable};
}
const indices=new WeakMap<DrawingPage,ReturnType<typeof indexPage>>();
export function drawingIndex(page:DrawingPage) {
  const index=indices.get(page)??indexPage(page);
  indices.set(page,index);
  return index;
}
export function drawingLocked(page:DrawingPage,id:string) {
  const {objects,layers,selectable}=drawingIndex(page);
  if(layers.has(id))return layers.get(id)!.locked;
  return !selectable(id)||!!objects.get(id)?.locked;
}
export function drawingVisible(page:DrawingPage,id:string){return drawingIndex(page).visible(id);}

export function selectionOf(ids:readonly string[]=[]):DrawingSelection {
  return {ids,primary:ids.at(-1)??null};
}
export function selectDrawing(page:DrawingPage,ids:readonly string[],prior?:DrawingSelection) {
  const {objects,root,members,selectable}=drawingIndex(page);
  const keys=new Set(prior?.ids),processed=new Set<string>();
  for(const id of ids) {
    requireDrawing(selectable(id),'selection');
    const groupId=objects.get(id)?.groupId;
    const key=groupId?root(groupId):id;
    if(processed.has(key))continue;
    processed.add(key);
    const toggleOff=keys.has(id);
    for(const child of members.get(key)??[id]) {
      if(toggleOff)keys.delete(child);
      else keys.add(child);
    }
  }
  return selectionOf([...keys]);
}
export function selectedGroups(page:DrawingPage,objects:readonly DrawingObject[]){
  const {root}=drawingIndex(page);
  const roots=new Set(objects.flatMap(o=>o.groupId?[root(o.groupId)]:[]));
  return page.groups.filter(g=>roots.has(root(g.id)));
}
