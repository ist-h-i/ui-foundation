import {boxCenter, drawingBounds, drawingPoints, localPoint, rotatePoint, simplifyDrawing, snapDrawing, worldPoint} from './drawing-geometry';
import {transformDrawing} from './drawing-transform';
import {enclose, toScreen, toWorld} from './drawing-render';
import type {DrawingBox, DrawingIntent, DrawingObject, DrawingObjectChange, DrawingPage, DrawingPoint, DrawingPort, DrawingViewport} from './drawing-types';

export interface Adjustment {
  intent: DrawingIntent|null;
  objects?: readonly DrawingObject[];
  guideX?: number;
  guideY?: number;
  marquee?: DrawingBox;
  wire?: readonly DrawingPoint[];
}

export interface Handle extends DrawingPoint {
  key: string;
  cursor: string;
}

const anchors = {
  nw:{x:0,y:0}, n:{x:.5,y:0}, ne:{x:1,y:0}, e:{x:1,y:.5},
  se:{x:1,y:1}, s:{x:.5,y:1}, sw:{x:0,y:1}, w:{x:0,y:.5},
};

export function handlesFor(objects: readonly DrawingObject[],v: DrawingViewport,offset: number): Handle[] {
  if (!objects.length) return [];
  const single=objects.length===1?objects[0]:undefined;
  const b=single??drawingBounds(objects);
  const at=(p: DrawingPoint)=>toScreen(single?worldPoint(single,p):{x:b.x+p.x*b.width,y:b.y+p.y*b.height},v);
  const corners=Object.entries(anchors).map(([key,p])=>({...at(p),key,cursor:key+'-resize'}));
  const top=corners[1];
  const rotate=rotatePoint({x:top.x,y:top.y-offset},top,single?.rotation??0);
  const handles=[...corners,{...rotate,key:'rotate',cursor:'grab'}];
  if (single && ['bezier','triangle','polygon','polyline','line','arrow'].includes(single.kind)) {
    drawingPoints(single).forEach((p,i)=>handles.push({...at(p),key:'point-'+i,cursor:'crosshair'}));
  }
  return handles;
}

export function hitHandle(handles: readonly Handle[], point: DrawingPoint, range: number) {
  let nearest: Handle|undefined;
  for (const h of handles) {
    const distance=Math.hypot(point.x-h.x,point.y-h.y);
    if (distance<=range) { nearest=h; range=distance; }
  }
  return nearest;
}

export function zoomAbout(v: DrawingViewport, zoom: number, screen: DrawingPoint): DrawingViewport {
  const world=toWorld(screen,v);
  zoom=Math.min(4,Math.max(.25,zoom));
  return {zoom,x:screen.x-world.x*zoom,y:screen.y-world.y*zoom};
}

export function nearestPort(o: DrawingObject, p: DrawingPoint, radius: number): DrawingPort {
  let nearest: DrawingPort='auto';
  for (const [side,at] of [['left',anchors.w],['right',anchors.e],['top',anchors.n],['bottom',anchors.s]] as const) {
    const point=worldPoint(o,at);
    const distance=Math.hypot(p.x-point.x,p.y-point.y);
    if (distance<radius) { nearest=side;radius=distance; }
  }
  return nearest;
}

export function addedObject(seed: DrawingObject, start: DrawingPoint, end: DrawingPoint,
  trace: readonly DrawingPoint[], zoom: number, fixedRatio: boolean, moved: boolean, final: boolean): DrawingObject|null {
  if (!moved) {
    if (seed.kind==='freehand') return null;
    return {...seed,x:start.x-seed.width/2,y:start.y-seed.height/2};
  }
  if (fixedRatio || seed.kind==='circle') {
    const side=Math.max(Math.abs(end.x-start.x),Math.abs(end.y-start.y));
    end={x:start.x+(end.x<start.x?-side:side),y:start.y+(end.y<start.y?-side:side)};
  }
  const stroke=seed.kind==='freehand';
  const points=stroke?(final?simplifyDrawing(trace,.8/zoom):trace):[start,end];
  const box=enclose(points);
  // Keep horizontal and vertical strokes representable in normalized coordinates.
  const width=Math.max(box.width,1),height=Math.max(box.height,1);
  const shape={...seed,...box,width,height};
  if (stroke || seed.kind==='line' || seed.kind==='arrow') {
    if (points.length<2) return null;
    return {...shape,points:points.map(p=>({x:(p.x-box.x)/width,y:(p.y-box.y)/height}))};
  }
  return shape;
}

function edit(objects: readonly DrawingObject[], changes: readonly DrawingObjectChange[]): Adjustment {
  return {
    intent:{type:'update',changes},
    objects:objects.map((o,i)=>({...o,...changes[i].changes})),
  };
}

export function movedObjects(page: DrawingPage,objects: readonly DrawingObject[],dx: number, dy: number,
  snap: boolean, zoom: number): Adjustment {
  const delta=snap ? snapDrawing(page,objects.map(o=>o.id),dx,dy,zoom) : {dx,dy};
  const intent={type:'move' as const,dx:delta.dx,dy:delta.dy,targets:objects.map(o=>o.id),pageId:page.id};
  return {intent,objects:objects.map(o=>({...o,x:o.x+delta.dx,y:o.y+delta.dy})),
    guideX:delta.guideX,guideY:delta.guideY};
}

export function rotationStep(center: DrawingPoint,start: DrawingPoint,end: DrawingPoint) {
  const angle=(p: DrawingPoint)=>Math.atan2(p.y-center.y,p.x-center.x)*180/Math.PI;
  return ((angle(end)-angle(start)+540)%360)-180;
}

export function adjustedObjects(page: DrawingPage,objects: readonly DrawingObject[],handle: Handle,
  start: DrawingPoint,end: DrawingPoint,shift: boolean,rotation?: number): Adjustment {
  const one=objects.length===1?objects[0]:undefined;
  if (one && handle.key.startsWith('point-')) {
    const points=drawingPoints(one);
    points[Number(handle.key.slice(6))]=localPoint(one,end);
    if(one.kind==='line'||one.kind==='arrow'||one.kind==='polyline'){
      // Rebase the local frame around the edited vertices. The old frame may
      // be just one pixel high. Keep the other points fixed in world space.
      const box=enclose(points),middle=boxCenter(box),center=worldPoint(one,middle);
      const width=Math.max(1,box.width*one.width),height=Math.max(1,box.height*one.height);
      const rebased=points.map(p=>({
        x:.5+(p.x-middle.x)*one.width/width,y:.5+(p.y-middle.y)*one.height/height,
      }));
      return edit(objects,[{id:one.id,changes:{points:rebased,width,height,x:center.x-width/2,y:center.y-height/2}}]);
    }
    return edit(objects,[{id:one.id,changes:{points}}]);
  }
  const box=one??drawingBounds(objects), center=boxCenter(box);
  if (handle.key==='rotate') {
    const turn=rotation??rotationStep(center,start,end);
    const degrees=shift?Math.round(turn/15)*15:turn;
    const intent={type:'rotate' as const,degrees,targets:objects.map(o=>o.id),pageId:page.id};
    // Keep the relative turn so animation keys can retain previous revolutions.
    return {...edit(objects,transformDrawing(page,objects,intent)),intent};
  }
  // Work in unrotated coordinates. Reposition the centre to leave the opposite edge fixed.
  const anchor=anchors[handle.key as keyof typeof anchors];
  const x=anchor.x*2-1,y=anchor.y*2-1;
  const delta=rotatePoint({x:end.x-start.x,y:end.y-start.y},{x:0,y:0},-(one?.rotation??0));
  let scaleX=Math.max(1,box.width+x*delta.x)/box.width;
  let scaleY=Math.max(1,box.height+y*delta.y)/box.height;
  if (shift || objects.some(o=>o.kind==='circle') || (!one&&objects.some(o=>o.rotation))) {
    const scale=Math.abs(scaleX-1)>Math.abs(scaleY-1)?scaleX:scaleY;
    scaleX=scaleY=scale;
  }
  const target=rotatePoint({
    x:center.x+x*box.width*(scaleX-1)/2,
    y:center.y+y*box.height*(scaleY-1)/2,
  },center,one?.rotation??0);
  return edit(objects,objects.map(o=>({
    id:o.id,
    changes:{
      x:target.x+(o.x-center.x)*scaleX,y:target.y+(o.y-center.y)*scaleY,
      width:o.width*scaleX,height:o.height*scaleY,
    },
  })));
}
