import {makeDrawingConnection} from './drawing-document';
import {boxCenter,drawingBounds} from './drawing-geometry';
import {selectDrawing} from './drawing-selection';
import {enclose, toWorld, type DrawingScene} from './drawing-render';
import {addedObject, adjustedObjects, hitHandle, movedObjects, nearestPort, rotationStep, zoomAbout,
  type Adjustment, type Handle} from './drawing-surface-geometry';
import type {DrawingIntent, DrawingObject, DrawingPoint, DrawingPort, DrawingState} from './drawing-types';

/** A save acknowledgement changes savedId only. Keep the immutable editing snapshot in that case. */
export function sameEditingState(a: DrawingState,b: DrawingState) {
  return a===b || (a.document===b.document && a.pageId===b.pageId && a.layerId===b.layerId &&
    a.selection===b.selection && a.viewport===b.viewport && a.tool===b.tool && a.snap===b.snap &&
    a.revision===b.revision && a.contentId===b.contentId && a.history===b.history && a.clipboard===b.clipboard);
}

/** A blur commit must be the next local edit of the same selection, never a replacement document. */
export function isFieldCommit(before: DrawingState,after: DrawingState) {
  const patch=after.history.past.at(-1);
  return patch?.beforeSelection===before.selection && patch.beforeId===before.contentId &&
    patch.afterId===after.contentId && after.revision===before.revision+1 &&
    after.pageId===before.pageId && after.layerId===before.layerId && after.viewport===before.viewport &&
    after.tool===before.tool && after.snap===before.snap && after.selection.ids.length===before.selection.ids.length &&
    after.selection.ids.every((id,i)=>id===before.selection.ids[i]);
}

export interface ConnectionStart {
  id: string;
  point: DrawingPoint;
  port: DrawingPort;
}

interface Contact {
  id: number;
  screen: DrawingPoint;
  started: number;
}
function midpoint(a: DrawingPoint,b: DrawingPoint) { return {x:(a.x+b.x)/2,y:(a.y+b.y)/2}; }
function distance(a: DrawingPoint,b: DrawingPoint) { return Math.hypot(a.x-b.x,a.y-b.y); }

/** A single captured gesture. It never writes to the document or to the parent's selection. */
export class DrawingGesture {
  readonly first: Contact;
  readonly touch: boolean;
  readonly start: DrawingPoint;
  readonly selection?: Extract<DrawingIntent,{type:'select'}>;
  readonly targets: DrawingObject[];
  readonly world: DrawingPoint;
  private pinch?: {second:Contact;mid:DrawingPoint;distance:number};
  private readonly trace: DrawingPoint[];
  private readonly range: number;
  private readonly mode: 'move'|'pan'|'adjust'|'marquee'|'draw'|'wire'|'pick';
  private readonly from?: ConnectionStart;
  private readonly handle?: Handle;
  private moved=false;
  private readonly pivot?: DrawingPoint;
  private turn=0;
  private shift: boolean;
  private alt: boolean;
  pending?: ConnectionStart;

  constructor(readonly state: DrawingState, private scene: DrawingScene, event: PointerEvent, start: DrawingPoint,
    handles: readonly Handle[], private seed: DrawingObject|undefined, private prior: ConnectionStart|undefined,
    readOnly: boolean, controlSize: number) {
    this.first={id:event.pointerId,screen:start,started:event.timeStamp};
    this.start=start;
    this.shift=event.shiftKey;
    this.alt=event.altKey;
    this.touch=event.pointerType==='touch';
    this.range=(this.touch?controlSize/3:5)/state.viewport.zoom;
    this.world=toWorld(start,state.viewport);
    this.trace=[this.world];
    this.targets=[];
    const tool=readOnly && state.tool!=='pan'?'select':state.tool;
    if (tool==='pan' || event.button===1) { this.mode='pan';return; }
    if (tool==='connect') {
      this.mode='wire';
      this.from=prior??this.endpoint(this.world);
      return;
    }
    if (tool!=='select') { this.mode='draw';return; }
    const handle=hitHandle(handles,start,controlSize/(this.touch?2:4));
    // A rotated handle's extended touch target can cover an entire connector
    // at low zoom. Preserve the visible handle and favour a direct line hit
    // over the extra touch padding around it.
    const onHandle=handle && Math.max(Math.abs(handle.x-start.x),Math.abs(handle.y-start.y))<=controlSize/6;
    const nearLine=this.touch && handle && !onHandle ? scene.pick(this.world,3/state.viewport.zoom) : undefined;
    this.handle=nearLine?.edge ? undefined : handle;
    const item=this.handle ? undefined : nearLine?.edge ? nearLine : scene.pick(this.world,this.range);
    const toggle=event.shiftKey || event.ctrlKey || event.metaKey;
    const current=state.selection.ids;
    // A read-only diagram may use a repeated pick to seek to the marked
    // instant. Keep edit drags and existing multi-selections untouched.
    if (!this.handle && (!item || toggle || !current.includes(item.id) || (readOnly && current.length===1))) {
      this.selection={type:'select',ids:item?[item.id]:[],toggle};
    }
    if (!this.handle && !item) { this.mode='marquee';return; }
    if (readOnly || (!this.handle && (toggle || !item?.object))) { this.mode='pick';return; }
    const ids=this.selection?selectDrawing(scene.page,this.selection.ids).ids:current;
    this.targets=ids.flatMap(id=>scene.byId.get(id)?.object??[]);
    this.mode=ids.some(id=>scene.locked.has(id)) || !this.targets.length?'pick':this.handle?'adjust':'move';
    if(this.mode==='adjust' && this.handle?.key==='rotate') {
      this.pivot=boxCenter(this.targets.length===1?this.targets[0]:drawingBounds(this.targets));
    }
  }

  private endpoint(p: DrawingPoint): ConnectionStart|undefined {
    const o=this.scene.pick(p,this.range,true)?.object;
    return o ? {id:o.id,point:p,port:nearestPort(o,p,this.range*2)} : undefined;
  }

  pinchWith(event: PointerEvent, screen: DrawingPoint): boolean {
    if (!this.touch || this.pinch || event.pointerType!=='touch' || this.first.id===event.pointerId) return false;
    this.pinch={second:{id:event.pointerId,screen,started:event.timeStamp},mid:midpoint(this.first.screen,screen),
      distance:Math.max(1,distance(this.first.screen,screen))};
    return true;
  }
  get contacts(): Contact[] { return this.pinch ? [this.first,this.pinch.second] : [this.first]; }
  matches(event: PointerEvent) {
    return this.contacts.some(contact=>contact.id===event.pointerId && event.timeStamp>=contact.started);
  }

  sample(event: PointerEvent, screen: DrawingPoint) {
    const contact=this.contacts.find(c=>c.id===event.pointerId);
    if (!contact) return;
    if(!this.pinch && this.pivot) {
      const v=this.state.viewport;
      this.turn+=rotationStep(this.pivot,toWorld(contact.screen,v),toWorld(screen,v));
    }
    contact.screen=screen;
    this.shift=event.shiftKey;
    this.alt=event.altKey;
    if (!this.pinch) {
      this.moved ||= distance(this.start,screen)>=(this.touch?5:2);
      if (this.mode==='draw' && this.seed?.kind==='freehand') {
        const point=toWorld(screen,this.state.viewport);
        if (distance(this.trace[this.trace.length-1],point)*this.state.viewport.zoom>=.5) this.trace.push(point);
      }
    }
  }

  preview(final=false): Adjustment {
    const {viewport:v}=this.state, screen=this.first.screen;
    if (this.pinch) {
      const second=this.pinch.second.screen;
      const mid=midpoint(screen,second);
      const scale=distance(screen,second)/this.pinch.distance;
      const zoom=zoomAbout(v,scale*v.zoom,this.pinch.mid);
      return {intent:{type:'viewport',viewport:{zoom:zoom.zoom,x:zoom.x+mid.x-this.pinch.mid.x,y:zoom.y+mid.y-this.pinch.mid.y}}};
    }
    const end=toWorld(screen,v);
    if (this.mode==='draw' && this.seed) {
      const object=addedObject(this.seed,this.world,end,this.trace,v.zoom,this.shift,this.moved,final);
      return object?{intent:{type:'add',object},objects:[object]}:{intent:null};
    }
    if (this.mode==='wire') {
      if (!this.from) return {intent:null};
      const target=this.endpoint(end);
      if (final && !this.moved && !this.prior) this.pending=this.from;
      if (final && !this.pending && target) {
        const connection=makeDrawingConnection(this.from.id,target.id,this.state.layerId,
          {start:this.from.port,end:target.port});
        return {intent:{type:'connect',connection}};
      }
      return {intent:null,wire:[this.from.point,end]};
    }
    if (!this.moved) return {intent:this.selection??null};
    if (this.mode==='pan') {
      return {intent:{type:'viewport',viewport:{...v,x:v.x+screen.x-this.start.x,y:v.y+screen.y-this.start.y}}};
    }
    if (this.mode==='marquee') {
      const marquee=enclose([this.world,end]);
      return {marquee,intent:{type:'select',ids:this.scene.within(marquee),toggle:this.selection?.toggle}};
    }
    if (this.mode==='adjust') {
      return adjustedObjects(this.scene.page,this.targets,this.handle!,this.world,end,this.shift,this.turn);
    }
    if (this.mode==='move') {
      return movedObjects(this.scene.page,this.targets,end.x-this.world.x,end.y-this.world.y,this.state.snap&&!this.alt,v.zoom);
    }
    return {intent:this.selection??null};
  }
}
