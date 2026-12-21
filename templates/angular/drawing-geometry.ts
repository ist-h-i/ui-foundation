import type { DrawingBox, DrawingObject, DrawingPage, DrawingPoint } from './drawing-types';

export function drawingRadius(o: DrawingObject) {
  return o.kind === 'roundRect' || o.kind === 'node' ? Math.min(12, o.width/4, o.height/4) : 0;
}

export function drawingPoints(o: DrawingObject): DrawingPoint[] {
  if (o.points?.length) return o.points.slice();
  switch(o.kind) {
    case 'triangle': return [{x:.5,y:0},{x:1,y:1},{x:0,y:1}];
    case 'polygon': return [{x:0,y:.5},{x:.25,y:0},{x:.75,y:0},{x:1,y:.5},{x:.75,y:1},{x:.25,y:1}];
    case 'bezier': return [{x:0,y:.75},{x:.25,y:-.5},{x:.75,y:1.5},{x:1,y:.25}];
    case 'freehand':
    case 'polyline': return [{x:0,y:1},{x:.35,y:.1},{x:.7,y:.7},{x:1,y:0}];
    case 'line':
    case 'arrow': return [{x:0,y:.5},{x:1,y:.5}];
    default: return [{x:0,y:0},{x:1,y:0},{x:1,y:1},{x:0,y:1}];
  }
}

export function rotatePoint(point: DrawingPoint, centre: DrawingPoint, degrees: number): DrawingPoint {
  const angle=degrees*Math.PI/180, c=Math.cos(angle), s=Math.sin(angle);
  const x=point.x-centre.x, y=point.y-centre.y;
  return {x:centre.x+x*c-y*s,y:centre.y+x*s+y*c};
}

export function boxCenter(box: DrawingBox): DrawingPoint {
  return {x:box.x+box.width/2, y:box.y+box.height/2};
}

export function worldPoint(o: DrawingObject, p: DrawingPoint): DrawingPoint {
  return rotatePoint({x:o.x+p.x*o.width,y:o.y+p.y*o.height},boxCenter(o),o.rotation);
}

export function localPoint(o: DrawingObject, point: DrawingPoint): DrawingPoint {
  const p=rotatePoint(point,boxCenter(o),-o.rotation);
  return {x:(p.x-o.x)/o.width,y:(p.y-o.y)/o.height};
}

export function drawingBounds(objects: readonly DrawingObject[]): DrawingBox {
  if (!objects.length) return {x:0,y:0,width:0,height:0};
  let x=Infinity,y=Infinity,right=-Infinity,bottom=-Infinity;
  for (const o of objects) {
    const a=o.rotation*Math.PI/180, c=Math.abs(Math.cos(a)), s=Math.abs(Math.sin(a));
    const rx=(o.width*c+o.height*s)/2, ry=(o.height*c+o.width*s)/2;
    const cx=o.x+o.width/2,cy=o.y+o.height/2;
    x=Math.min(x,cx-rx);right=Math.max(right,cx+rx);
    y=Math.min(y,cy-ry);bottom=Math.max(bottom,cy+ry);
  }
  return {x,y,width:right-x,height:bottom-y};
}

function distance(p:DrawingPoint, a:DrawingPoint,b:DrawingPoint) {
  const dx=b.x-a.x,dy=b.y-a.y;
  const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));
  return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);
}

/** Iterative simplification keeps both endpoints even for long pen traces. */
export function simplifyDrawing(points: readonly DrawingPoint[], tolerance:number): DrawingPoint[] {
  if(!Number.isFinite(tolerance)||tolerance<0)throw new RangeError('tolerance');
  if(points.length<3)return points.slice();
  const keep=new Set([0,points.length-1]),stack=[[0,points.length-1]];
  while(stack.length){
    const [a,b]=stack.pop()!;
    let furthest=tolerance,index=-1;
    for(let i=a+1;i<b;i++){
      const d=distance(points[i],points[a],points[b]);
      if(d>furthest){furthest=d;index=i;}
    }
    if(index>=0){keep.add(index);stack.push([a,index],[index,b]);}
  }
  return points.filter((_,i)=>keep.has(i));
}

// Use the same chord error for picking paths, attaching ports and drawing markers.
export function drawingCubicPoints(a:DrawingPoint,b:DrawingPoint,c:DrawingPoint,d:DrawingPoint) {
  // The second derivative bounds the chord error by max(|B''|)/(8*n*n).
  // Keep it within a quarter screen pixel at maximum zoom.
  const bend=(p:DrawingPoint,q:DrawingPoint,r:DrawingPoint)=>Math.hypot(p.x-2*q.x+r.x,p.y-2*q.y+r.y);
  const n=Math.max(16,Math.ceil(Math.sqrt(12*Math.max(bend(a,b,c),bend(b,c,d)))));
  return Array.from({length:n+1},(_,i)=>{
    const t=i/n,u=1-t;
    const at=(k:'x'|'y')=>u**3*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t**3*d[k];
    return {x:at('x'),y:at('y')};
  });
}

export function drawingOutline(o:DrawingObject) {
  const pts=drawingPoints(o).map(q=>worldPoint(o,q));
  return o.kind==='bezier'?drawingCubicPoints(pts[0],pts[1],pts[2],pts[3]):pts;
}

export function drawingHit(o:DrawingObject,point:DrawingPoint,tolerance=0):boolean {
  const p=localPoint(o,point), r=Math.max(0,tolerance)+o.strokeWidth/2;
  const dx=(Math.abs(p.x-.5)-.5)*o.width,dy=(Math.abs(p.y-.5)-.5)*o.height;
  if(o.kind==='ellipse'||o.kind==='circle'){
    return Math.hypot((p.x-.5)*o.width/(o.width/2+r),(p.y-.5)*o.height/(o.height/2+r))<=1;
  }
  if(['rect','roundRect','text','note','node'].includes(o.kind)){
    const radius=drawingRadius(o);
    return Math.hypot(Math.max(0,dx+radius),Math.max(0,dy+radius))<=radius+r;
  }
  const pts=drawingOutline(o);
  const closed=o.kind==='triangle'||o.kind==='polygon';
  // Count directed crossings to match the default nonzero fill rule in SVG and Canvas.
  let winding=0;
  for(let i=closed?0:1;i<pts.length;i++){
    const a=pts[i],b=pts[i===0?pts.length-1:i-1];
    if(distance(point,a,b)<=r)return true;
    if(closed&&(a.y>point.y)!==(b.y>point.y)){
      const x=a.x+(b.x-a.x)*(point.y-a.y)/(b.y-a.y);
      if(point.x<x)winding+=a.y>b.y?1:-1;
    }
  }
  return winding!==0;
}

export function snapDrawing(page:DrawingPage,ids:readonly string[],dx:number,dy:number,zoom:number) {
  if(![dx,dy,zoom].every(Number.isFinite)||zoom<=0)throw new RangeError('drag');
  const keys=new Set(ids), objects=page.objects.filter(o=>keys.has(o.id));
  if(!objects.length)return {dx,dy};
  const box=drawingBounds(objects);
  const visible=new Set(page.layers.filter(l=>l.visible).map(l=>l.id));
  const axes={x:[box.x+dx,box.x+dx+box.width/2,box.x+dx+box.width],
    y:[box.y+dy,box.y+dy+box.height/2,box.y+dy+box.height]};
  type Match = {offset:number;guide:number;priority:number;id:string};
  const result:Partial<Record<'x'|'y',Match>>={};
  function offer(axis:'x'|'y',target:number,priority:number,id:string) {
    for(const point of axes[axis]){
      const offset=target-point,d=Math.abs(offset);
      if(d*zoom>6)continue;
      const best=result[axis];
      if(!best||priority<best.priority||priority===best.priority&&(d<Math.abs(best.offset)||
        d===Math.abs(best.offset)&&id<best.id))result[axis]={offset,guide:target,priority,id};
    }
  }
  for(const axis of ['x','y'] as const){
    const size=axis==='x'?page.width:page.height;
    for(const guide of [page.margin,size/2,size-page.margin])offer(axis,guide,1,'');
    for(const n of axes[axis])offer(axis,Math.round(n/page.grid)*page.grid,3,'');
  }
  for(const o of page.objects){
    if(keys.has(o.id)||!visible.has(o.layerId))continue;
    const b=drawingBounds([o]);
    if(o.kind==='node'){
      // Only snap to a port when a corner or centre approaches it in both axes.
      for(const port of [{x:0,y:.5},{x:1,y:.5},{x:.5,y:0},{x:.5,y:1}]){
        const t=worldPoint(o,port);
        if(axes.x.some(x=>Math.abs(x-t.x)*zoom<=6)&&axes.y.some(y=>Math.abs(y-t.y)*zoom<=6)){
          offer('x',t.x,0,o.id); offer('y',t.y,0,o.id);
        }
      }
    }
    for(const x of [b.x,b.x+b.width/2,b.x+b.width])offer('x',x,2,o.id);
    for(const y of [b.y,b.y+b.height/2,b.y+b.height])offer('y',y,2,o.id);
  }
  return {dx:dx+(result.x?.offset??0),dy:dy+(result.y?.offset??0),guideX:result.x?.guide,guideY:result.y?.guide};
}
