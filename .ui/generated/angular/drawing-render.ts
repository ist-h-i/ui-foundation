import {boxCenter, rotatePoint, drawingBounds, drawingHit, drawingPoints, drawingRadius, worldPoint} from './drawing-geometry';
import {DrawingLabelCache, routeDrawingConnections, wrapDrawingText, type DrawingRoute, type MeasureText} from './drawing-connections';
import type {DrawingBox, DrawingConnection, DrawingObject, DrawingPage, DrawingPoint, DrawingViewport} from './drawing-types';

export type DrawingSize = Pick<DrawingBox,'width'|'height'>;
export interface DrawingInk {
  readonly path: string;
  readonly markers: string;
  readonly lines: readonly string[];
  readonly textOrigin: DrawingPoint;
  readonly align: DrawingObject['align'];
  readonly fontSize: number;
  readonly fill: string;
  readonly stroke: string;
  readonly strokeWidth: number;
  readonly opacity: number;
}
export interface DrawingItem {
  readonly id: string;
  readonly object?: DrawingObject;
  readonly pathLabel?: DrawingBox;
  readonly edge?: DrawingConnection;
  readonly route?: DrawingRoute;
  readonly ink: DrawingInk;
  readonly bounds: DrawingBox;
}
export interface DrawingFrame extends DrawingSize {
  readonly viewport: DrawingViewport;
  readonly items: readonly DrawingItem[];
  readonly font: string;
  readonly paper: string;
  readonly text: string;
}
export interface DrawingPainter {
  paint(frame: DrawingFrame): void;
  destroy(): void;
}
/** The SVG entry has no runtime or type reference to the optional Canvas entry. */
export type DrawingCanvasFactory = (canvas: HTMLCanvasElement) => DrawingPainter;

export function toWorld(p: DrawingPoint, v: DrawingViewport): DrawingPoint {
  return {x:(p.x-v.x)/v.zoom, y:(p.y-v.y)/v.zoom};
}
export function toScreen(p: DrawingPoint, v: DrawingViewport): DrawingPoint {
  return {x:p.x*v.zoom+v.x, y:p.y*v.zoom+v.y};
}
export function unionBox(a: DrawingBox, b: DrawingBox): DrawingBox {
  const x=Math.min(a.x,b.x), y=Math.min(a.y,b.y);
  return {x,y,width:Math.max(a.x+a.width,b.x+b.width)-x,height:Math.max(a.y+a.height,b.y+b.height)-y};
}
export function enclose(points: readonly DrawingPoint[]): DrawingBox {
  let x=Infinity,y=Infinity,r=-Infinity,b=-Infinity;
  for (const p of points) { x=Math.min(x,p.x); y=Math.min(y,p.y); r=Math.max(r,p.x); b=Math.max(b,p.y); }
  return {x,y,width:r-x,height:b-y};
}
export function pad(b: DrawingBox, by: number): DrawingBox {
  return {x:b.x-by,y:b.y-by,width:b.width+2*by,height:b.height+2*by};
}
export function overlaps(a: DrawingBox,b: DrawingBox): boolean {
  return a.x<=b.x+b.width && a.x+a.width>=b.x && a.y<=b.y+b.height && a.y+a.height>=b.y;
}
export function linePath(points: readonly DrawingPoint[], close=false): string {
  return points.length ? 'M'+points.map(p=>p.x+' '+p.y).join('L')+(close?'Z':'') : '';
}

function caption(text: string, b: DrawingBox, fontSize: number, align: DrawingObject['align'], measure?: MeasureText) {
  const padding=Math.min(4,b.width/4),width=b.width-2*padding;
  const lines=text ? wrapDrawingText(text,width,fontSize,measure) : [];
  // Wrapping keeps graphemes intact. Even one glyph can be wider than a narrow text frame.
  if(lines.length){
    let longest=0;
    for(const line of lines)longest=Math.max(longest,measure?.(line,fontSize)??line.length*fontSize);
    fontSize=Math.min(fontSize,b.height/(1.25*lines.length),longest?fontSize*width/longest:fontSize);
  }
  const x=align==='left'? b.x+padding : align==='right'? b.x+b.width-padding : b.x+b.width/2;
  // Explicit baselines keep both engines aligned, including blank lines.
  const y=b.y+b.height/2-(lines.length-1)*fontSize*1.25/2+fontSize*.35;
  return {lines,fontSize,align,textOrigin:{x,y}};
}

function silhouette(o: DrawingObject, points: readonly DrawingPoint[]) {
  const {x,y,width:w,height:h}=o;
  switch (o.kind) {
    case 'circle':
    case 'ellipse': {
      const arc='a'+w/2+' '+h/2+' 0 1 0 ';
      return 'M'+x+' '+(y+h/2)+arc+w+' 0'+arc+(-w)+' 0Z';
    }
    case 'bezier': {
      const [a,b,c,d]=points;
      return 'M'+a.x+' '+a.y+'C'+b.x+' '+b.y+' '+c.x+' '+c.y+' '+d.x+' '+d.y;
    }
    case 'line': case 'arrow': case 'freehand': case 'polyline': return linePath(points);
    case 'triangle': case 'polygon': return linePath(points,true);
    default: {
      const r=drawingRadius(o);
      if (!r) return 'M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'Z';
      const arc='a'+r+' '+r+' 0 0 1 ';
      return 'M'+(x+r)+' '+y+'h'+(w-2*r)+arc+r+' '+r+'v'+(h-2*r)+arc+(-r)+' '+r
        +'h'+(2*r-w)+arc+(-r)+' '+(-r)+'v'+(2*r-h)+arc+r+' '+(-r)+'Z';
    }
  }
}

function objectItem(o: DrawingObject, measure?: MeasureText): DrawingItem {
  const open=['line','arrow','bezier','polyline','freehand'].includes(o.kind);
  const points=open || o.kind==='triangle' || o.kind==='polygon' ? drawingPoints(o) : [];
  const local=points.map(p=>({x:o.x+p.x*o.width,y:o.y+p.y*o.height}));
  let arrow: DrawingPoint[]=[];
  const head=Math.max(8,o.strokeWidth*4);
  if (o.kind==='arrow') {
    const tip=local[local.length-1], back=local[local.length-2];
    const angle=Math.atan2(back.y-tip.y,back.x-tip.x);
    const dx=Math.cos(angle)*head,dy=Math.sin(angle)*head;
    arrow=[tip,{x:tip.x+dx+dy/2,y:tip.y+dy-dx/2},{x:tip.x+dx-dy/2,y:tip.y+dy+dx/2}];
  }
  let bounds=drawingBounds([o]);
  if (points.length) bounds=unionBox(bounds,enclose(points.map(p=>worldPoint(o,p))));
  // A horizontal or vertical stroke can have a one-pixel frame. Give its
  // caption a separate box in unrotated document space, next to the stroke.
  let pathLabel:DrawingBox|undefined;
  if(open && o.text){
    const width=Math.max(4*o.fontSize+8,Math.min(20*o.fontSize+8,o.width));
    const height=Math.ceil(wrapDrawingText(o.text,width-8,o.fontSize,measure).length*1.25*o.fontSize)+4;
    const c=boxCenter(o),gap=o.strokeWidth/2+4;
    const x=o.width>=o.height?c.x-width/2:o.x+o.width+gap;
    const y=o.width>=o.height?o.y-height-gap:c.y-height/2;
    pathLabel={x,y,width,height};
    bounds=unionBox(bounds,enclose([{x,y},{x:x+width,y},{x,y:y+height},{x:x+width,y:y+height}]
      .map(p=>rotatePoint(p,c,o.rotation))));
  }
  return {id:o.id,object:o,pathLabel,bounds:pad(bounds,Math.max(arrow.length?head*1.2:0,o.strokeWidth/2)),ink:{
    path:silhouette(o,local),markers:linePath(arrow,true),fill:open?'none':o.fill,
    stroke:o.stroke,strokeWidth:o.strokeWidth,opacity:o.opacity,
    ...caption(o.text,pathLabel??o,o.fontSize,o.align,measure),
  }};
}

function edgeItem(edge: DrawingConnection, route: DrawingRoute, measure?: MeasureText): DrawingItem {
  const {path,points,leader,startMarker,endMarker,label}=route;
  let bounds=pad(enclose([...points,...leader,...startMarker,...endMarker]),edge.strokeWidth/2);
  if (edge.label) bounds=unionBox(bounds,label);
  return {id:edge.id,edge,route,bounds,ink:{
    path:path+linePath(leader),markers:linePath(startMarker,true)+linePath(endMarker,true),
    fill:'none',stroke:edge.stroke,strokeWidth:edge.strokeWidth,opacity:1,
    ...caption(edge.label,label,14,'center',measure),
  }};
}

function hitsEdge(item: DrawingItem,p: DrawingPoint,r: number) {
  const {points,label,leader}=item.route!;
  if (item.edge!.label && overlaps(label,{...p,width:0,height:0})) return true;
  return [points,leader].some(line=>line.some((a,i)=>{
    if (!i) return false;
    const b=line[i-1],dx=b.x-a.x,dy=b.y-a.y;
    const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));
    return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)<=r+item.ink.strokeWidth/2;
  }));
}

/** Keep enormous freehand strokes and zoomed-out queries from exploding the cell count. */
class SpatialIndex {
  private cells=new Map<string,number[]>();
  private wide: number[]=[];
  constructor(private items: readonly DrawingItem[]) {
    items.forEach((item,i)=>{
      if (!this.visit(item.bounds,key=>{
        const cell=this.cells.get(key);
        if (cell) cell.push(i);
        else this.cells.set(key,[i]);
      })) this.wide.push(i);
    });
  }
  private visit(b: DrawingBox, run: (key:string)=>void): boolean {
    const x=Math.floor(b.x/256),y=Math.floor(b.y/256);
    const right=Math.floor((b.x+b.width)/256),bottom=Math.floor((b.y+b.height)/256);
    if (![x,y,right,bottom].every(Number.isSafeInteger) || (right-x+1)*(bottom-y+1)>256) return false;
    for(let i=x;i<=right;i++) for(let j=y;j<=bottom;j++) run(i+','+j);
    return true;
  }
  query(b: DrawingBox): DrawingItem[] {
    const found=new Set(this.wide);
    if (!this.visit(b,key=>this.cells.get(key)?.forEach(i=>found.add(i)))) {
      return this.items.filter(item=>overlaps(item.bounds,b));
    }
    return [...found].sort((a,b)=>a-b).map(i=>this.items[i]).filter(item=>overlaps(item.bounds,b));
  }
}

/** Ordered, measured, immutable view of the committed page. Overrides only live for one preview frame. */
export class DrawingScene {
  readonly items: DrawingItem[];
  readonly byId: Map<string,DrawingItem>;
  readonly locked: Set<string>;
  private readonly order: Map<string,number>;
  private readonly index: SpatialIndex;
  constructor(readonly page: DrawingPage, items: DrawingItem[], private measure?: MeasureText) {
    this.items=items;
    this.byId=new Map(items.map(item=>[item.id,item]));
    this.order=new Map(items.map((item,i)=>[item.id,i]));
    this.index=new SpatialIndex(items);
    const layers=new Set(page.layers.filter(layer=>layer.locked).map(layer=>layer.id));
    this.locked=new Set(items.filter(item=>item.object?.locked ||
      layers.has((item.object??item.edge!).layerId)).map(item=>item.id));
  }
  pick(p: DrawingPoint, tolerance: number, objectsOnly=false) {
    const found=this.index.query(pad({...p,width:0,height:0},tolerance));
    for (let i=found.length-1;i>=0;i--) {
      const item=found[i];
      if (this.locked.has(item.id)) continue;
      if(item.object && item.pathLabel){
        const point=rotatePoint(p,boxCenter(item.object),-item.object.rotation);
        if(overlaps(item.pathLabel,pad({...point,width:0,height:0},tolerance)))return item;
      }
      if (item.object?drawingHit(item.object,p,tolerance):!objectsOnly&&hitsEdge(item,p,tolerance)) return item;
    }
    return undefined;
  }
  within(box: DrawingBox) {
    return this.index.query(box).filter(item=>item.object && !this.locked.has(item.id)).map(item=>item.id);
  }
  visible(size: DrawingSize,v: DrawingViewport,overrides: readonly DrawingObject[]): DrawingItem[] {
    const region=pad({...toWorld({x:0,y:0},v),width:size.width/v.zoom,height:size.height/v.zoom},2/v.zoom);
    const visible=this.index.query(region);
    if (!overrides.length) return visible;
    const page=this.page;
    const changed=new Map(overrides.map(o=>[o.id,objectItem(o,this.measure)]));
    // Re-route affected edges for feedback, then settle all labels on commit.
    const connections=this.page.connections.filter(e=>changed.has(e.from)||changed.has(e.to));
    if (connections.length) {
      const objects=this.page.objects.map(o=>changed.get(o.id)?.object??o);
      const reserved:DrawingBox[]=[];
      for (const {edge,route} of visible) {
        if (edge?.label && route && !changed.has(edge.from) && !changed.has(edge.to)) reserved.push(route.label);
      }
      for (const route of routeDrawingConnections({...page,objects,connections},this.measure,undefined,reserved)) {
        changed.set(route.id,edgeItem(this.byId.get(route.id)!.edge!,route,this.measure));
      }
    }
    const items=visible.filter(item=>!changed.has(item.id));
    for (const item of changed.values()) if (overlaps(item.bounds,region)) items.push(item);
    const z=(item: DrawingItem)=>this.order.get(item.id)??this.items.length;
    return items.sort((a,b)=>z(a)-z(b));
  }
}

function sameOutline(a:DrawingObject,b:DrawingObject) {
  return a===b || a.id===b.id && a.kind===b.kind && a.layerId===b.layerId && a.x===b.x && a.y===b.y &&
    a.width===b.width && a.height===b.height && a.rotation===b.rotation && a.points===b.points;
}

function sameRouting(a:DrawingPage,b:DrawingPage){
  return a.margin===b.margin && a.layers.length===b.layers.length && a.layers.every((l,i)=>l===b.layers[i]) &&
    a.connections.length===b.connections.length && a.connections.every((e,i)=>e===b.connections[i]) &&
    a.objects.length===b.objects.length && a.objects.every((o,i)=>sameOutline(o,b.objects[i]));
}

export class DrawingSceneCache {
  private labels=new DrawingLabelCache();
  private routes:DrawingRoute[]=[];
  private objects=new WeakMap<DrawingObject,DrawingItem>();
  private edges=new WeakMap<DrawingConnection,DrawingItem>();
  private source?: DrawingPage;
  private scene?: DrawingScene;

  constructor(private measure?: MeasureText) {}

  get(source: DrawingPage): DrawingScene {
    if (source===this.source && this.scene) return this.scene;
    const page=source;
    const layers=new Map(page.layers.filter(l=>l.visible).map(l=>[l.id,[] as DrawingItem[]]));
    const edges=new Map(page.connections.map(edge=>[edge.id,edge]));
    if(!this.source||!sameRouting(page,this.source))this.routes=routeDrawingConnections(page,this.measure,this.labels);
    for (const route of this.routes) {
      const edge=edges.get(route.id)!;
      let item=this.edges.get(edge);
      const prev=item?.route;
      if (!item || !prev || prev.path!==route.path || prev.label.x!==route.label.x || prev.label.y!==route.label.y
        || linePath(prev.leader)!==linePath(route.leader)) {
        item=edgeItem(edge,route,this.measure);
        this.edges.set(edge,item);
      }
      layers.get(edge.layerId)?.push(item);
    }
    for (const o of page.objects) {
      const layer=layers.get(o.layerId);
      if (!layer) continue;
      let item=this.objects.get(o);
      if (!item) {
        const prior=this.scene?.byId.get(o.id),old=prior?.object;
        if(prior && old && sameOutline(o,old) && o.fontSize===old.fontSize && o.text===old.text &&
           o.align===old.align && o.fill===old.fill && o.stroke===old.stroke && o.strokeWidth===old.strokeWidth){
          item={...prior,object:o,ink:{...prior.ink,opacity:o.opacity}};
        }else item=objectItem(o,this.measure);
        this.objects.set(o,item);
      }
      layer.push(item);
    }
    this.source=source;
    return this.scene=new DrawingScene(page,[...layers.values()].flat(),this.measure);
  }
}

/** All measurements are scoped to the selected document font. Avoid retaining old documents. */
export function drawingTextMetrics(owner: Document, family: string): MeasureText|undefined {
  let context: CanvasRenderingContext2D|null;
  try { context=owner.createElement('canvas').getContext('2d'); } catch { return undefined; }
  if (!context) return undefined;
  const cache=new Map<string,number>();
  let size=0;
  return (text,fontSize)=>{
    const key=fontSize+' '+text;
    const hit=cache.get(key);
    if (hit!==undefined) return hit;
    if (size!==fontSize) { size=fontSize; context.font=fontSize+'px '+family; }
    const width=context.measureText(text).width;
    if (cache.size>=16384) cache.clear();
    cache.set(key,width);
    return width;
  };
}
