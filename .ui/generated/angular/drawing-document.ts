import {formatColor, parseColor} from './choice-model';
import type {DrawingBox, DrawingConnection, DrawingDocument, DrawingKind, DrawingObject, DrawingPage} from './drawing-types';

export const drawingKinds: readonly DrawingKind[] = ['rect','roundRect','ellipse','circle','triangle','polygon','line',
  'polyline','freehand','bezier','arrow','text','note','node'];
export function drawingId():string {
  const crypto=globalThis.crypto;
  if(crypto.randomUUID)return crypto.randomUUID();
  return Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
}

export function makeDrawingObject(kind:DrawingKind,layerId:string,box:DrawingBox,overrides:Partial<DrawingObject>={}):DrawingObject {
  return {id:drawingId(),kind,layerId,...box,name:kind,rotation:0,fill:kind==='note'?'#fff1ac':kind==='text'?'#ffffff00':'#dbeafe',
    stroke:kind==='text'?'#ffffff00':'#284668',strokeWidth:kind==='text'?0:2,opacity:1,text:'',fontSize:16,align:'center',...overrides};
}

export function makeDrawingConnection(from:string,to:string,layerId:string,overrides:Partial<DrawingConnection>={}):DrawingConnection {
  return {id:drawingId(),from,to,layerId,start:'auto',end:'auto',route:'orthogonal',startMarker:'none',endMarker:'arrow',
    stroke:'#415778',strokeWidth:2,label:'',...overrides};
}
export function newDrawingPage(name:string):DrawingPage {
  return {id:drawingId(),name,width:1000,height:600,margin:24,grid:10,
    layers:[{id:drawingId(),name:'1',visible:true,locked:false}],groups:[],objects:[],connections:[]};
}

/** No markup, CSS expressions, URLs or renderer state pass through this boundary. */
export function requireDrawing(condition:unknown,code='invalid'):asserts condition {
  if(!condition)throw new RangeError(code);
}
function record(value:unknown,keys:readonly string[]) {
  requireDrawing(value!==null && typeof value==='object' && !Array.isArray(value) &&
    Object.keys(value).every(k=>keys.includes(k)));
}
function num(value:number,min=-1e6,max=1e6) {
  requireDrawing(Number.isFinite(value)&&value>=min&&value<=max,'range');
}
function label(text:string){
  requireDrawing(typeof text==='string'&&text.trim().length>0,'name');
}
function id(value:string) {
  requireDrawing(typeof value==='string'&&value.length<=256&&/^[^\s\u0000-\u001f]+$/u.test(value),'id');
}
function color(text:string) {
  const parsed=typeof text==='string' && parseColor(text);
  requireDrawing(parsed,'color');
  return formatColor(parsed,'hex');
}
const objectKeys=['id','name','kind','layerId','x','y','width','height','rotation','fill','stroke','strokeWidth','opacity',
  'text','fontSize','align','points','groupId','locked'];
const validated=new WeakSet<object>();
export function checkedObject(o:DrawingObject):DrawingObject {
  if(validated.has(o))return o;
  record(o,objectKeys);
  id(o.id);label(o.name);id(o.layerId);
  requireDrawing(drawingKinds.includes(o.kind) && typeof o.text==='string' && ['left','center','right'].includes(o.align));
  requireDrawing(o.locked===undefined||typeof o.locked==='boolean');
  if(o.groupId!==undefined)id(o.groupId);
  num(o.x);num(o.y);num(o.width,0.001);num(o.height,0.001);num(o.rotation);
  requireDrawing(o.kind!=='circle'||o.width===o.height,'circle');
  num(o.opacity,0,1);num(o.strokeWidth,0);num(o.fontSize,0.001);
  const item={...o,rotation:((o.rotation%360)+360)%360,fill:color(o.fill),stroke:color(o.stroke)};
  if(o.points!==undefined){
    const min=o.kind==='polygon'||o.kind==='triangle'?3:2;
    requireDrawing(['polygon','triangle','line','arrow','polyline','freehand','bezier'].includes(o.kind) &&
      Array.isArray(o.points)&&o.points.length>=min&&(o.kind!=='bezier'||o.points.length===4));
    item.points=Object.freeze(o.points.map(p=>{
      record(p,['x','y']);num(p.x,-100,100);num(p.y,-100,100);
      return Object.freeze({x:p.x,y:p.y});
    }));
  }
  validated.add(item);
  return Object.freeze(item);
}

// Unchanged immutable fields (especially long point sequences) do not need a second parse.
export function withOpacity(object:DrawingObject,opacity:number):DrawingObject {
  num(opacity,0,1);
  if(!validated.has(object))return checkedObject({...object,opacity});
  if(object.opacity===opacity)return object;
  const item=Object.freeze({...object,opacity});
  validated.add(item);
  return item;
}

const validatedEdges=new WeakSet<object>();
const ports=['auto','left','right','top','bottom'],markers=['none','dot','arrow'];
export function checkedConnection(e:DrawingConnection):DrawingConnection {
  if(validatedEdges.has(e))return e;
  record(e,['id','layerId','from','to','start','end','route','startMarker','endMarker','stroke','strokeWidth','label']);
  id(e.id);id(e.layerId);id(e.from);id(e.to);
  requireDrawing(ports.includes(e.start)&&ports.includes(e.end)&&markers.includes(e.startMarker)&&markers.includes(e.endMarker)
    &&['line','orthogonal','curve'].includes(e.route)&&typeof e.label==='string');
  num(e.strokeWidth,0.001);
  const edge=Object.freeze({...e,stroke:color(e.stroke)});
  validatedEdges.add(edge);
  return edge;
}

export function checkedPage(p:DrawingPage):DrawingPage {
  record(p,['id','name','width','height','margin','grid','layers','objects','connections','groups']);
  id(p.id);label(p.name);num(p.width,1);num(p.height,1);num(p.margin,0);num(p.grid,0.001);
  requireDrawing(p.margin*2<Math.min(p.width,p.height),'margin');
  requireDrawing(Array.isArray(p.layers)&&p.layers.length&&Array.isArray(p.objects)&&Array.isArray(p.connections)&&Array.isArray(p.groups));
  const keys=new Set([p.id]);
  function register(key:string) {
    id(key);requireDrawing(!keys.has(key),'duplicate');keys.add(key);
  }
  const layers=Object.freeze(p.layers.map(l=>{
    record(l,['id','name','visible','locked']);
    register(l.id);label(l.name);requireDrawing(typeof l.visible==='boolean'&&typeof l.locked==='boolean');
    return Object.isFrozen(l)?l:Object.freeze({...l});
  }));
  const layerIds=new Set(layers.map(l=>l.id));
  const groups=Object.freeze(p.groups.map(g=>{
    record(g,['id','parentId']);register(g.id);
    if(g.parentId!==undefined)id(g.parentId);
    return Object.isFrozen(g)?g:Object.freeze({...g});
  }));
  const parents=new Map(groups.map(g=>[g.id,g.parentId]));
  const roots=new Map<string,string>();
  for(const g of groups){
    let cursor=g.id;
    const chain=new Set<string>();
    while(!roots.has(cursor)){
      requireDrawing(parents.has(cursor)&&!chain.has(cursor),'group');
      chain.add(cursor);
      const next=parents.get(cursor);
      if(!next)break;
      cursor=next;
    }
    const root=roots.get(cursor)??cursor;
    for(const key of chain)roots.set(key,root);
  }
  const groupLayer=new Map<string,string>();
  const objects=Object.freeze(p.objects.map(value=>{
    const o=checkedObject(value);register(o.id);
    requireDrawing(layerIds.has(o.layerId),'layer');
    if(o.groupId){
      const group=roots.get(o.groupId);
      requireDrawing(group&&(!groupLayer.has(group)||groupLayer.get(group)===o.layerId),'group');
      groupLayer.set(group,o.layerId);
    }
    return o;
  }));
  const ids=new Set(objects.map(o=>o.id));
  const connections=Object.freeze(p.connections.map(value=>{
    const e=checkedConnection(value);register(e.id);
    requireDrawing(ids.has(e.from)&&ids.has(e.to)&&layerIds.has(e.layerId),'connection');
    return e;
  }));
  return Object.freeze({...p,objects,connections,layers,groups});
}

export function checkedDocument(doc:DrawingDocument):DrawingDocument {
  record(doc,['version','pages']);
  requireDrawing(doc.version===1&&Array.isArray(doc.pages)&&doc.pages.length>0,'version');
  const pages=doc.pages.map(checkedPage);
  requireDrawing(new Set(pages.map(p=>p.id)).size===pages.length,'duplicate');
  return Object.freeze({version:1,pages:Object.freeze(pages)});
}

export function parseDrawing(json:string):DrawingDocument {return checkedDocument(JSON.parse(json));}
export function serializeDrawing(doc:DrawingDocument):string {return JSON.stringify(checkedDocument(doc));}
