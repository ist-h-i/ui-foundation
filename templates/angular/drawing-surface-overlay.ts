import {drawingPoints, worldPoint} from './drawing-geometry';
import {linePath, toScreen, type DrawingFrame, type DrawingScene} from './drawing-render';
import {svgElement} from './drawing-svg';
import {handlesFor, type Handle, type Adjustment} from './drawing-surface-geometry';
import type {DrawingObject, DrawingPoint} from './drawing-types';

const ink='var(--ui-color-focus)', contrast='var(--ui-color-on-action)';
const thin='var(--ui-border-control)', emphasis='var(--ui-border-focus)';
const shape={fill:'none',stroke:ink,'stroke-width':thin};

// Both painters already drew the text. Keep the selection outline off every
// visible label, including labels belonging to other routes that it crosses.
function connectionOverlay(layer: SVGGElement, frame: DrawingFrame, clipId: string) {
  const v=frame.viewport;
  const holes:string[]=[];
  for (const {route,ink} of frame.items) {
    if (!route || !ink.lines.length) continue;
    const {x,y}=toScreen(route.label,v);
    const w=route.label.width*v.zoom, h=route.label.height*v.zoom;
    holes.push('M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'Z');
  }
  if (!holes.length) return layer;
  const clip=svgElement(svgElement(layer,'defs'),'clipPath',{id:clipId});
  svgElement(clip,'path',{'clip-rule':'evenodd',d:'M0 0H'+frame.width+'V'+frame.height+'H0Z'+holes.join('')});
  return svgElement(layer,'g',{'clip-path':'url(#'+clipId+')'});
}

export function drawOverlay(layer: SVGGElement, frame: DrawingFrame, scene: DrawingScene, ids: readonly string[],
  draft: Adjustment|null, editable: boolean, controlSize: number, clipId: string): Handle[] {
  layer.replaceChildren();
  const v=frame.viewport;
  const at=(p: DrawingPoint)=>toScreen(p,v);
  const objects: DrawingObject[]=[];
  let connections: SVGGElement|undefined;
  function mark(d: string) {
    svgElement(layer,'path',{d,fill:'none',stroke:contrast,'stroke-width':emphasis});
    svgElement(layer,'path',{d,...shape});
  }
  if (draft?.objects) objects.push(...draft.objects);
  // The current frame includes the rerouted connections of dragged objects.
  // Avoid indexing the visible list on ordinary object-only drags.
  const preview=draft?.objects && ids.some(id=>scene.byId.get(id)?.route)
    ? new Map(frame.items.map(item=>[item.id,item])) : undefined;
  for(const id of ids) {
    const item=preview ? preview.get(id) : scene.byId.get(id);
    if (item?.route) {
      connections??=connectionOverlay(layer,frame,clipId);
      const path=linePath(item.route.points.map(at));
      svgElement(connections,'path',{d:path,fill:'none',stroke:ink,'stroke-width':item.ink.strokeWidth*v.zoom+4});
      svgElement(connections,'path',{d:path,fill:'none',stroke:item.ink.stroke,'stroke-width':item.ink.strokeWidth*v.zoom});
      if (item.ink.lines.length) {
        const label=item.route.label;
        svgElement(layer,'rect',{...shape,...at(label),width:label.width*v.zoom,height:label.height*v.zoom});
      }
    }
    if (item?.object && !draft?.objects) objects.push(item.object);
  }
  const handles=handlesFor(objects,v,controlSize*.8);
  if (handles.length) {
    if (objects.length>1) {
      const outline=objects.map(o=>linePath([{x:0,y:0},{x:1,y:0},{x:1,y:1},{x:0,y:1}].map(p=>at(worldPoint(o,p))),true));
      svgElement(layer,'path',{...shape,d:outline.join('')});
    }
    mark(linePath([handles[0],handles[2],handles[4],handles[6]],true));
    if (editable) {
      mark(linePath([handles[1],handles[8]]));
      if (objects.length===1 && objects[0].kind==='bezier') {
        const points=drawingPoints(objects[0]).map(p=>at(worldPoint(objects[0],p)));
        mark(linePath(points.slice(0,2))+linePath(points.slice(2)));
      }
      for (const h of handles) {
        const attrs={...shape,'data-handle':h.key,fill:contrast,'stroke-width':emphasis};
        const r=controlSize/10;
        if (h.key==='rotate'||h.key.startsWith('point-')) svgElement(layer,'circle',{...attrs,cx:h.x,cy:h.y,r});
        else svgElement(layer,'rect',{...attrs,x:h.x-r,y:h.y-r,width:r*2,height:r*2});
      }
    }
  }
  if (draft?.marquee) {
    const b=draft.marquee;
    const {x,y}=at(b);
    svgElement(layer,'rect',{...shape,x,y,width:b.width*v.zoom,height:b.height*v.zoom,fill:ink,'fill-opacity':.1});
  }
  if (draft?.wire) mark(linePath(draft.wire.map(at)));
  if (draft?.guideX!==undefined) {
    const x=at({x:draft.guideX,y:0}).x;
    svgElement(layer,'line',{...shape,x1:x,x2:x,y1:0,y2:frame.height});
  }
  if (draft?.guideY!==undefined) {
    const y=at({x:0,y:draft.guideY}).y;
    svgElement(layer,'line',{...shape,x1:0,x2:frame.width,y1:y,y2:y});
  }
  return editable ? handles : [];
}
