import {boxCenter as center, drawingBounds, drawingCubicPoints, drawingOutline, drawingPoints, drawingRadius, rotatePoint} from './drawing-geometry';
import type {
  DrawingBox, DrawingConnection, DrawingMarker, DrawingObject, DrawingPage, DrawingPoint, DrawingPort,
} from './drawing-types';

export type MeasureText = (text: string, fontSize: number) => number;
export interface DrawingRoute {
  readonly id: string;
  readonly path: string;
  readonly points: readonly DrawingPoint[];
  readonly startMarker: readonly DrawingPoint[];
  readonly endMarker: readonly DrawingPoint[];
  readonly label: DrawingBox;
  readonly leader: readonly DrawingPoint[];
}

type Size = Pick<DrawingBox, 'width' | 'height'>;
const padding = 4, labelFont = 14, clearance = 8;
const measuredObjects = new WeakMap<MeasureText, WeakMap<DrawingObject, DrawingObject>>();
let graphemes: Intl.Segmenter | undefined;

// Deterministic fallback for pure model calls. The editor passes its canvas font metrics.
function approximate(text: string, fontSize: number): number {
  let length = 0;
  for (const char of text) length += char.codePointAt(0)! < 256 ? 0.6 : 1;
  return length * fontSize;
}

function measuredWidth(text: string, fontSize: number, measure: MeasureText) {
  const width = measure(text,fontSize);
  if (!Number.isFinite(width) || width < 0) throw new RangeError('measurement');
  return width;
}

/** width excludes padding. Preserve explicit blank lines and never split a grapheme cluster. */
export function wrapDrawingText(text: string, width: number, fontSize: number, measure: MeasureText = approximate): string[] {
  const lines: string[] = [];
  for (const line of text.split(/\r\n?|\n/)) {
    if (!line || measuredWidth(line, fontSize, measure) <= width) {
      lines.push(line);
      continue;
    }
    graphemes ??= new Intl.Segmenter(undefined, {granularity: 'grapheme'});
    const breaks = [0];
    for (const item of graphemes.segment(line)) breaks.push(item.index + item.segment.length);
    for (let i = 0; i < breaks.length - 1;) {
      const fits = (end: number) => measuredWidth(line.slice(breaks[i], breaks[end]), fontSize, measure) <= width;
      // Bound each search by the size of the next line, including on very narrow shapes.
      let low = i + 1, high = i + 2;
      while (high < breaks.length && fits(high)) {
        low = high;
        high += high - i;
      }
      high = Math.min(high, breaks.length);
      while (high > low + 1) {
        const middle = Math.floor((low + high) / 2);
        if (fits(middle)) low = middle;
        else high = middle;
      }
      if (low < breaks.length - 1) {
        for (let j = low; j > i; j--) {
          if (/\s/.test(line[breaks[j] - 1]!)) { low = j; break; }
        }
      }
      lines.push(line.slice(breaks[i], breaks[low]));
      i = low;
    }
  }
  return lines;
}

function textHeight(lines: number, fontSize: number): number {
  return lines * fontSize * 1.25 + padding * 2;
}

/** A measurement view never mutates a document, and can be used for drawing and hit testing. */
export function measuredDrawingPage(page: DrawingPage, measure: MeasureText = approximate): DrawingPage {
  let cache = measuredObjects.get(measure);
  if (!cache) measuredObjects.set(measure, cache = new WeakMap());
  let objects: DrawingObject[] | undefined;
  page.objects.forEach((o, i) => {
    // Only text containers grow. A label must not stretch a circle, a path or its control points.
    if (!o.text || !['node','note','text'].includes(o.kind)) return;
    let item = cache.get(o);
    if (!item) {
      const rows = wrapDrawingText(o.text, o.width - padding * 2, o.fontSize, measure).length;
      const height = textHeight(rows, o.fontSize);
      item = height > o.height ? Object.freeze({...o, height}) : o;
      if (Object.isFrozen(o)) cache.set(o, item);
    }
    if (item !== o) {
      objects ??= [...page.objects];
      objects[i] = item;
    }
  });
  return objects ? {...page, objects} : page;
}

export function connectionLabelSize(label: string, measure: MeasureText = approximate): Size {
  if (!label) return {width: 0, height: 0};
  const width = labelFont * 12;
  const lines = wrapDrawingText(label, width, labelFont, measure);
  const measured = lines.reduce((w, line) => Math.max(w, measuredWidth(line, labelFont, measure)), 1);
  return {width: Math.ceil(measured) + padding * 2, height: textHeight(lines.length, labelFont)};
}

const distance = (a: DrawingPoint, b: DrawingPoint) => Math.hypot(b.x - a.x, b.y - a.y);
const between = (a: DrawingPoint, b: DrawingPoint, t: number) => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t});
const offset = (p: DrawingPoint, direction: DrawingPoint, scale: number) => ({x: p.x + direction.x * scale, y: p.y + direction.y * scale});
const unit = (x: number, y: number) => {
  const length = Math.hypot(x, y);
  return length ? {x: x / length, y: y / length} : {x: 1, y: 0};
};
const rotate = (p: DrawingPoint, angle: number) => rotatePoint(p, {x: 0, y: 0}, angle);
const sides = {top: {x: 0, y: -1}, bottom: {x: 0, y: 1}, left: {x: -1, y: 0}, right: {x: 1, y: 0}};
function cardinal(p: DrawingPoint): DrawingPoint {
  return Math.abs(p.x) > Math.abs(p.y) ? (p.x > 0 ? sides.right : sides.left) : (p.y > 0 ? sides.bottom : sides.top);
}

function nearestOnPath(o: DrawingObject, target: DrawingPoint, closed=false) {
  const points=drawingOutline(o);
  let best=points[0], gap=distance(target,best);
  for(let i=closed?0:1;i<points.length;i++){
    const a=points[i===0?points.length-1:i-1],b=points[i];
    const dx=b.x-a.x,dy=b.y-a.y;
    const t=((target.x-a.x)*dx+(target.y-a.y)*dy)/(dx*dx+dy*dy||1);
    const p=between(a,b,Math.min(1,Math.max(0,t)));
    const d=distance(target,p);
    if(d<gap){best=p;gap=d;}
  }
  return best;
}

// Intersect a centre ray with the local outline, then return it to document space.
function boundary(o: DrawingObject, ray: DrawingPoint): DrawingPoint {
  const a = o.width / 2, b = o.height / 2;
  const {x, y} = rotate(ray, -o.rotation);
  let length = 1 / Math.max(Math.abs(x) / a, Math.abs(y) / b);
  if (['line','arrow','freehand','polyline','bezier'].includes(o.kind)) {
    return nearestOnPath(o,offset(center(o),ray,length));
  }
  if (o.kind === 'circle' || o.kind === 'ellipse') {
    length = 1 / Math.hypot(x / a, y / b);
  } else if (o.kind === 'triangle' || o.kind === 'polygon') {
    const vertices = drawingPoints(o);
    let hit = Infinity;
    for (let i = 0; i < vertices.length; i++) {
      const p = vertices[i]!, q = vertices[(i + 1) % vertices.length]!;
      const ax = (p.x - 0.5) * o.width, ay = (p.y - 0.5) * o.height;
      const dx = (q.x - p.x) * o.width, dy = (q.y - p.y) * o.height;
      const det = x * dy - y * dx;
      if (!det) continue;
      const t = (ax * dy - ay * dx) / det, u = (ax * y - ay * x) / det;
      if (t >= 0 && u >= 0 && u <= 1) hit = Math.min(hit, t);
    }
    if (!Number.isFinite(hit)) return nearestOnPath(o,offset(center(o),ray,length),true);
    length=hit;
  } else {
    const r = drawingRadius(o);
    if (r && Math.abs(x) * length > a - r && Math.abs(y) * length > b - r) {
      const dot = Math.abs(x) * (a - r) + Math.abs(y) * (b - r);
      length = dot + Math.sqrt(Math.max(0, dot * dot - (a - r) ** 2 - (b - r) ** 2 + r * r));
    }
  }
  return offset(center(o), ray, length);
}

interface Port { point: DrawingPoint; direction: DrawingPoint }
function port(o: DrawingObject, side: DrawingPort, auto: DrawingPoint): Port {
  const direction = side === 'auto' ? auto : rotate(sides[side], o.rotation);
  return {direction: cardinal(direction), point: boundary(o, direction)};
}

function marker(kind: DrawingMarker, size: number, tip: DrawingPoint, adjacent: DrawingPoint): DrawingPoint[] {
  if (kind === 'none') return [];
  const back = unit(adjacent.x - tip.x, adjacent.y - tip.y);
  if (kind === 'dot') {
    const origin = offset(tip, back, size / 2);
    return Array.from({length: 16}, (_, i) => i ? offset(origin, rotate(back, 180 + i * 22.5), size / 2) : tip);
  }
  const base = offset(tip, back, size), normal = {x: -back.y, y: back.x};
  return [tip, offset(base, normal, size / 2), offset(base, normal, -size / 2)];
}

function middle(points: readonly DrawingPoint[]): DrawingPoint {
  let half = points.reduce((total, p, i) => i ? total + distance(points[i - 1]!, p) / 2 : total, 0);
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!, b = points[i]!, length = distance(a,b);
    if (half <= length) return between(a, b, half / length);
    half -= length;
  }
  return points.at(-1)!;
}

interface Endpoint extends Port { bounds: DrawingBox }
function lead({point, direction, bounds}: Endpoint, length: number) {
  const end = direction.x
    ? (direction.x < 0 ? bounds.x : bounds.x + bounds.width)
    : (direction.y < 0 ? bounds.y : bounds.y + bounds.height);
  return offset(point, direction, length + Math.abs(end - (direction.x ? point.x : point.y)));
}

function orthogonal(a: Endpoint, b: Endpoint, lane: number, ordinal: number): DrawingPoint[] {
  const xAxis = !!a.direction.x;
  const dir = a.direction.x || a.direction.y;
  const h = (p: DrawingPoint) => xAxis ? p.x : p.y;
  const v = (p: DrawingPoint) => xAxis ? p.y : p.x;
  const at = (u: number, w: number) => xAxis ? {x: u, y: w} : {x: w, y: u};
  const outside = 24 + ordinal * 16;
  const p = lead(a, 0), q = lead(b, 0);
  const bottom = (box: DrawingBox) => xAxis ? box.y + box.height : box.x + box.width;
  const top = (box: DrawingBox) => xAxis ? box.y : box.x;
  if (h(b.direction) === dir) {
    const overlap = Math.min(bottom(a.bounds),bottom(b.bounds)) - Math.max(top(a.bounds),top(b.bounds));
    if (h(p) !== h(q) && overlap > 0) {
      const extent = (box: DrawingBox) => xAxis ? box.width : box.height;
      const gap = Math.abs(h(p)-h(q)) - (dir*(h(p)-h(q)) > 0 ? extent(a.bounds) : extent(b.bounds));
      const length = gap > 0 ? Math.min(gap / 2, outside) : outside;
      const s = lead(a,length), t = lead(b,length);
      const around = Math.max(bottom(a.bounds),bottom(b.bounds)) + outside;
      return [s,at(h(s),around),at(h(t),around),t];
    }
    const track = (dir > 0 ? Math.max(h(p), h(q)) : Math.min(h(p), h(q))) + dir * outside;
    if (v(p) === v(q)) {
      const u = h(p) + dir * outside / 2, w = v(p) + outside;
      return [at(track, v(p)), at(track, w), at(u, w), at(u, v(q))];
    }
    return [at(track, v(p)), at(track, v(q))];
  }
  if (!h(b.direction)) {
    const elbow = at(h(q), v(p));
    if ((h(q) - h(p)) * dir > 0 && (v(p) - v(q)) * v(b.direction) > 0 && !lane) return [elbow];
    const s = lead(a, outside), t = lead(b, outside);
    return [s, at(h(s), v(t)), t];
  }
  const gap = (h(q) - h(p)) * dir;
  if (gap > 0 && !lane) {
    const midway = (h(p) + h(q)) / 2;
    return [at(midway, v(p)), at(midway, v(q))];
  }
  const s = lead(a, gap > 0 ? Math.min(gap / 4, 16) : outside);
  const t = lead(b, gap > 0 ? Math.min(gap / 4, 16) : outside);
  const track = gap > 0 ? (v(s) + v(t)) / 2 + lane : Math.max(bottom(a.bounds), bottom(b.bounds)) + outside;
  return [s, at(h(s), track), at(h(t), track), t];
}

const coordinates = (p: DrawingPoint) => p.x + ',' + p.y;

/** Both renderers, the hit test and the arrow tangents use samples of the same cubic. */
function cubic(a: DrawingPoint, b: DrawingPoint, c: DrawingPoint, d: DrawingPoint) {
  const points = drawingCubicPoints(a,b,c,d);
  return {path: 'M' + coordinates(a) + ' C' + [b,c,d].map(coordinates).join(' '), points};
}

interface Alignment { x: number | null; y: number | null }
interface Target { object: DrawingObject; bounds: DrawingBox; inputs?: Alignment; outputs?: Alignment }

// Aligned siblings and merges reveal rank direction without storing router state in the document.
function alignment(previous: Alignment | undefined, bounds: DrawingBox): Alignment {
  const {x,y} = center(bounds);
  return {x: !previous || previous.x === x ? x : null, y: !previous || previous.y === y ? y : null};
}
function horizontalRank(aligned?: Alignment) {
  if (!aligned || (aligned.x === null) === (aligned.y === null)) return undefined;
  return aligned.x !== null;
}
// Try short outside tracks before allowing an orthogonal feedback edge to run through a node.
// Explicitly selected ports are never replaced. This is a bounded local search, not a global router.
function avoidObjects(points: DrawingPoint[], from: Target, to: Target, horizontal: boolean, ordinal: number, lane: number, occupied: Occupied) {
  function blocker(path: DrawingPoint[]) {
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1]!, b = path[i]!;
      const hit = occupied.conflict({x:Math.min(a.x,b.x), y:Math.min(a.y,b.y),
        width:Math.abs(a.x-b.x), height:Math.abs(a.y-b.y)}, from.bounds, to.bounds);
      if (hit) return hit;
    }
    return undefined;
  }
  const first = blocker(points);
  if (!first) return points;
  // When ranks are farther apart across the flow than along it, try the other
  // pair of facing ports first (notably on large trees with uneven branches).
  const a = center(from.bounds), b = center(to.bounds);
  const other = horizontal ? (a.y < b.y ? sides.bottom : sides.top) : (a.x < b.x ? sides.right : sides.left);
  const opposed = {x: -other.x, y: -other.y};
  const source = {bounds:from.bounds, point:boundary(from.object,other), direction:other};
  const target = {bounds:to.bounds, point:boundary(to.object,opposed), direction:opposed};
  const gap = horizontal ? Math.abs(b.y-a.y)-(from.bounds.height+to.bounds.height)/2
                         : Math.abs(b.x-a.x)-(from.bounds.width+to.bounds.width)/2;
  if (gap > clearance) {
    const alternative = [source.point, ...orthogonal(source,target,lane,ordinal), target.point]
      .filter((p,i,list) => !i || distance(p,list[i-1]!) > 1e-7);
    if (!blocker(alternative)) return alternative;
  }
  let shortest = Infinity, best = points;
  // On equal length routes, use opposite sides of the rank for forward and return paths.
  const directions = horizontal ? [sides.top, sides.bottom] : [sides.left, sides.right];
  if (horizontal ? a.x>b.x : a.y>b.y) directions.reverse();
  for (const direction of directions) {
    const p = boundary(from.object, direction), q = boundary(to.object, direction);
    const axis = horizontal ? 'y' : 'x', sign = direction[axis];
    const outer = (box: DrawingBox) => sign * box[axis] + (sign > 0 ? horizontal ? box.height : box.width : 0);
    let limit = Math.max(outer(from.bounds), outer(to.bounds), outer(first));
    for (let i = 0; i < 4; i++) {
      const track = sign * (limit + 24 + ordinal * 16);
      const path = [p, {...p, [axis]:track}, {...q, [axis]:track}, q];
      const hit = blocker(path);
      if (!hit) {
        const len = Math.abs(track-p[axis]) + Math.abs(track-q[axis]);
        if (len < shortest) { shortest = len; best = path; }
        break;
      }
      if (outer(hit) <= limit) break;
      limit = outer(hit);
    }
  }
  return best;
}

function route(e: DrawingConnection, from: Target, to: Target, ordinal: number, count: number, occupied: Occupied) {
  const a = center(from.bounds), b = center(to.bounds), dx = b.x - a.x, dy = b.y - a.y;
  const gapX = Math.abs(dx) - (from.bounds.width + to.bounds.width) / 2;
  const gapY = Math.abs(dy) - (from.bounds.height + to.bounds.height) / 2;
  const flow = horizontalRank(from.outputs) ?? horizontalRank(to.inputs) ?? Math.abs(dx) >= Math.abs(dy);
  const horizontal = gapX > clearance && (gapY <= clearance || flow);
  const loop = from === to || (!dx && !dy);
  const close = Math.max(gapX, gapY) <= clearance;
  // Always offset parallel and reverse edges in the same document coordinate system.
  const lane = (ordinal - (count - 1) / 2) * 16;
  const across = horizontal ? sides.bottom : sides.right;
  const via = offset(between(a, b, 0.5), across, lane);
  let exit: DrawingPoint, entry: DrawingPoint;
  if (loop) {
    exit = sides.right;
    entry = sides.bottom;
  } else if (close) {
    exit = entry = Math.abs(dx) >= Math.abs(dy) ? sides.bottom : sides.right;
  } else if (e.route === 'line') {
    exit = unit(via.x - a.x, via.y - a.y);
    entry = unit(via.x - b.x, via.y - b.y);
  } else {
    exit = horizontal ? (dx > 0 ? sides.right : sides.left) : (dy > 0 ? sides.bottom : sides.top);
    entry = {x: -exit.x, y: -exit.y};
  }
  const start = {...port(from.object, e.start, exit), bounds: from.bounds};
  const end = {...port(to.object, e.end, entry), bounds: to.bounds};
  const p = start.point, q = end.point;
  // Actual anchors can coincide even when the original frames do not overlap,
  // for example after editing a normalized endpoint beyond its original frame.
  if (distance(p,q)<=1e-7) {
    const radius=40+ordinal*16;
    // Place the outer segment beyond both opaque endpoints, including when
    // adjacent nodes share a vertical or horizontal boundary.
    const along=start.direction, normal=along.x?sides.bottom:sides.right;
    const far=(box:DrawingBox)=>along.x?box.y+box.height-p.y:box.x+box.width-p.x;
    // At 25% zoom the touch area of a 48px resize handle reaches 96 document
    // units beyond the node. Leave space for that handle and both node strokes.
    const outside=(node:Target)=>far(node.bounds)+node.object.strokeWidth/2;
    const reach=Math.max(0,outside(from),outside(to))+100+ordinal*16;
    const first=offset(p,along,radius),last=offset(q,along,-radius);
    // The cubic reaches 3/4 of the control offset at t=1/2.
    if(e.route==='curve')return cubic(p,offset(first,normal,reach*4/3),offset(last,normal,reach*4/3),q);
    const points=[p,first,offset(first,normal,reach),offset(last,normal,reach),last,q];
    return {path:'M'+points.map(coordinates).join(' L'),points};
  }
  if (e.route === 'curve' && !close) {
    const len = Math.max(16, distance(p, q) / 2);
    return cubic(p, offset(offset(p, start.direction, len), across, lane), offset(offset(q, end.direction, len), across, lane), q);
  }
  const bends = e.route === 'line' && !close ? (lane ? [via] : []) : orthogonal(start, end, lane, ordinal);
  if (e.route === 'curve') {
    const span = loop ? Math.max(from.bounds.width, from.bounds.height) : 36;
    return cubic(p, offset(bends[0]!, start.direction, span), offset(bends.at(-1)!, end.direction, span), q);
  }
  let points = [p, ...bends, q].filter((point, i, list) => !i || distance(point, list[i - 1]!) > 1e-7);
  if (!close && e.route === 'orthogonal' && e.start === 'auto' && e.end === 'auto') {
    points = avoidObjects(points, from, to, horizontal, ordinal, lane, occupied);
  }
  return {path: 'M' + points.map(coordinates).join(' L'), points};
}

type Placement = {
  x:number; y:number; width:number; height:number; margin:number;
  left:number; top:number; right:number; bottom:number;
  result:DrawingBox; count:number; fallback?:number;
};

/** Compare probes with the previous scene only. Insertions, removals and
 * reordered obstacles invalidate every affected search, including prior labels. */
export class DrawingLabelCache {
  boxes:DrawingBox[]=[];
  labels=new Map<string,Placement>();
}

/** Bucket ordinary bounds; cap work on very large labels and atypical page sizes. */
class Occupied {
  private readonly cells = new Map<number, DrawingBox[]>();
  private readonly large: DrawingBox[] = [];
  private readonly all: DrawingBox[] = [];
  private bottom = 0;
  private readonly changed:DrawingBox[]=[];
  private readonly priorBoxes:DrawingBox[];
  private readonly priorLabels:Map<string,Placement>;

  constructor(private cache?:DrawingLabelCache){
    this.priorBoxes=cache?.boxes??[];
    this.priorLabels=cache?.labels??new Map();
    if(cache){
      cache.boxes=this.all;
      cache.labels=new Map();
    }
  }

  // Pack signed cell coordinates into a single safe integer. Keep very large
  // bounds on the fallback path without allocating arrays for every probe.
  private keyRange(left:number,top:number,right:number,bottom:number) {
    return left>=-33554432 && right<33554432 && top>=-33554432 && bottom<33554432 &&
      (right-left+1)*(bottom-top+1)<=64;
  }

  add(box: DrawingBox) {
    this.bottom = Math.max(this.bottom, box.y + box.height);
    const prior=this.priorBoxes[this.all.length];
    if(prior && this.changed.length<=32 && (prior.x!==box.x || prior.y!==box.y ||
        prior.width!==box.width || prior.height!==box.height))this.changed.push(prior,box);
    this.all.push(box);
    const left=Math.floor(box.x/128), right=Math.floor((box.x+box.width)/128);
    const top=Math.floor(box.y/128), bottom=Math.floor((box.y+box.height)/128);
    if (!this.keyRange(left,top,right,bottom)) {
      this.large.push(box);
      return;
    }
    for(let i=left;i<=right;i++)for(let j=top;j<=bottom;j++){
      const key=i*67108864+j;
      let list = this.cells.get(key);
      if (!list) this.cells.set(key, list = []);
      list.push(box);
    }
  }

  conflict(box: DrawingBox, from?: DrawingBox, to?: DrawingBox, gap=clearance) {
    const x = box.x - gap, y = box.y - gap;
    const r=x+box.width+2*gap, b=y+box.height+2*gap;
    const left=Math.floor(x/128), right=Math.floor(r/128), top=Math.floor(y/128), bottom=Math.floor(b/128);
    const overlaps = (o: DrawingBox) => o!==from && o!==to && x<o.x+o.width && r>o.x && y<o.y+o.height && b>o.y;
    if(!this.keyRange(left,top,right,bottom))return this.all.find(overlaps);
    for(let i=left;i<=right;i++)for(let j=top;j<=bottom;j++){
      const candidates=this.cells.get(i*67108864+j);
      if (candidates) for(const candidate of candidates)if(overlaps(candidate))return candidate;
    }
    return this.large.find(overlaps);
  }

  place(id:string, origin: DrawingPoint, size: Size, page: DrawingPage): DrawingBox {
    // The label already includes padding. A small exterior gap lets a caption
    // occupy the space between two rows without extending a leader off the page.
    const gap=2;
    const {width, height} = size;
    const x = origin.x - width / 2, y = origin.y - height / 2;
    const previous=this.priorLabels.get(id);
    // The same query with identical obstacles in all previously examined regions
    // takes the same decisions in the same order. Keep the comparison bounded.
    if (previous && previous.x===x && previous.y===y && previous.width===width && previous.height===height &&
        previous.margin===page.margin && previous.count===this.all.length &&
        (previous.fallback===undefined || previous.fallback===this.bottom) &&
        this.changed.length<=32 && !this.changed.some(b=>b.x<=previous.right && b.y<=previous.bottom &&
          b.x+b.width>=previous.left && b.y+b.height>=previous.top)){
      this.cache!.labels.set(id,previous);
      return previous.result;
    }
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
    const remember=(result:DrawingBox,fallback?:number)=>{
      this.cache?.labels.set(id,{x,y,width,height,margin:page.margin,count:this.all.length,
        left,top,right,bottom,result,fallback});
      return result;
    };
    // Pop the nearest proposal. The queue is bounded by the twenty trials below.
    // Score positions once instead of sorting the entire queue on each collision.
    const candidates: {box:DrawingBox; cost:number}[] = [];
    const visited: DrawingBox[] = [];
    const propose = (left: number, top: number) => {
      const px = origin.x >= 0 ? Math.max(page.margin, left) : left;
      const py = origin.y >= 0 ? Math.max(page.margin, top) : top;
      for (const p of visited) if(p.x===px && p.y===py)return;
      const box={x:px,y:py,width,height};
      visited.push(box);
      candidates.push({box,cost:(px-x)**2+(py-y)**2});
    };
    propose(x, y);
    for (let trial = 0; trial < 20 && candidates.length; trial++) {
      let nearest=0;
      for(let i=1;i<candidates.length;i++) if(candidates[i].cost<=candidates[nearest].cost)nearest=i;
      const {box}=candidates.splice(nearest,1)[0];
      left=Math.min(left,box.x-gap);
      top=Math.min(top,box.y-gap);
      right=Math.max(right,box.x+width+gap);
      bottom=Math.max(bottom,box.y+height+gap);
      const hit=this.conflict(box,undefined,undefined,gap);
      if (!hit) return remember(box);
      propose(box.x, hit.y - gap - height);
      propose(box.x, hit.y + hit.height + gap);
      propose(hit.x - gap - width, box.y);
      propose(hit.x + hit.width + gap, box.y);
    }
    // A densely occupied neighbourhood must still produce a readable label.
    return remember({x: Math.max(page.margin, x), y: this.bottom + clearance, width, height},this.bottom);
  }
}

/** Route against the exact boxes used by the editor. Only explicit layout can enlarge text containers. */
export function routeDrawingConnections(page: DrawingPage, measure?: MeasureText, cache?:DrawingLabelCache,
  reservedLabels: readonly DrawingBox[] = []): DrawingRoute[] {
  if (!page.connections.length) return [];
  const layers = new Set(page.layers.filter(l => l.visible).map(l => l.id));
  const nodes = new Map<string, Target>();
  const occupied = new Occupied(cache);
  for (const object of page.objects) if (layers.has(object.layerId)) {
    const bounds = drawingBounds([object]);
    nodes.set(object.id, {object, bounds});
    occupied.add(bounds);
  }
  const lanes = new Map<string, {count: number; next: number}>();
  const visible = [];
  for (const edge of page.connections) {
    const from = nodes.get(edge.from), to = nodes.get(edge.to);
    if (!from || !to || !layers.has(edge.layerId)) continue;
    if (from !== to) {
      from.outputs = alignment(from.outputs, to.bounds);
      to.inputs = alignment(to.inputs, from.bounds);
    }
    const key = JSON.stringify(edge.from < edge.to ? [edge.from, edge.to] : [edge.to, edge.from]);
    let lane = lanes.get(key);
    if (!lane) lanes.set(key, lane = {count: 0, next: 0});
    lane.count++;
    visible.push({edge, from, to, lane});
  }
  const paths = visible.map(({edge, from, to, lane}) => route(edge, from, to, lane.next++, lane.count, occupied));
  // In a preview only affected connections are routed. Existing label boxes
  // still occupy space for placement, but are not node obstacles for paths.
  for (const box of reservedLabels) occupied.add(box);
  return visible.map(({edge}, i) => {
    const {points, path} = paths[i]!;
    const size = Math.max(8, edge.strokeWidth * 4);
    const startMarker = marker(edge.startMarker, size, points[0]!, points[1]!);
    const endMarker = marker(edge.endMarker, size, points.at(-1)!, points.at(-2)!);
    const leader: DrawingPoint[] = [];
    let label: DrawingBox = {x: 0, y: 0, width: 0, height: 0};
    if (edge.label) {
      const origin = middle(points);
      label = occupied.place(edge.id, origin, connectionLabelSize(edge.label, measure), page);
      occupied.add(label);
      const x = Math.max(label.x, Math.min(label.x + label.width, origin.x));
      const y = Math.max(label.y, Math.min(label.y + label.height, origin.y));
      if (x !== origin.x || y !== origin.y) leader.push(origin, {x,y});
    }
    return {id: edge.id, path, points, startMarker, endMarker, label, leader};
  });
}
