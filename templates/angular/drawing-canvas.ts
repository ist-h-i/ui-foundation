import {boxCenter} from './drawing-geometry';
import {overlaps, pad, unionBox, type DrawingCanvasFactory, type DrawingFrame, type DrawingItem} from './drawing-render';
import type {DrawingBox} from './drawing-types';
export type {DrawingCanvasFactory} from './drawing-render';

function damage(last: DrawingFrame, frame: DrawingFrame): DrawingBox|undefined {
  const old=new Map(last.items.map((item,i)=>[item.id,{item,i}]));
  let dirty: DrawingBox|undefined;
  function add(rect: DrawingBox) { dirty=dirty?unionBox(dirty,rect):rect; }
  for (let i=0;i<frame.items.length;i++) {
    const item=frame.items[i];
    const before=old.get(item.id);
    if (!before || before.item!==item || before.i!==i) {
      if (before) add(before.item.bounds);
      add(item.bounds);
    }
    old.delete(item.id);
  }
  for (const entry of old.values()) add(entry.item.bounds);
  return dirty;
}

/** Optional raster painter. The surface owns input, focus, labels, overlay and recovery. */
export const drawingCanvas: DrawingCanvasFactory = canvas=>{
  const context=canvas.getContext('2d');
  if (!context) throw new Error('Drawing canvas unavailable');
  const ctx=context;
  const paths=new WeakMap<DrawingItem,{body:Path2D;markers?:Path2D}>();
  let last: DrawingFrame|undefined, ratio=0;
  function draw(item: DrawingItem,frame: DrawingFrame) {
    const {ink,object,route}=item;
    let geometry=paths.get(item);
    if (!geometry) {
      geometry={body:new Path2D(ink.path),markers:ink.markers?new Path2D(ink.markers):undefined};
      paths.set(item,geometry);
    }
    ctx.save();
    if (object?.rotation) {
      const {x,y}=boxCenter(object);
      ctx.translate(x,y);
      ctx.rotate(object.rotation*Math.PI/180);
      ctx.translate(-x,-y);
    }
    ctx.globalAlpha=ink.opacity;
    if (ink.fill!=='none') {
      ctx.fillStyle=ink.fill;
      ctx.fill(geometry.body);
    }
    if (ink.strokeWidth>0) {
      ctx.strokeStyle=ink.stroke;
      ctx.lineWidth=ink.strokeWidth;
      ctx.stroke(geometry.body);
    }
    if (geometry.markers) {
      ctx.fillStyle=ink.stroke;
      ctx.fill(geometry.markers);
    }
    if (ink.lines.length) {
      if (route) {
        ctx.fillStyle=frame.paper;
        const {x,y,width,height}=route.label;
        ctx.fillRect(x,y,width,height);
      }
      ctx.font=ink.fontSize+'px '+frame.font;
      ctx.textAlign=ink.align;
      ctx.direction='ltr';
      ctx.fillStyle=frame.text;
      ink.lines.forEach((line,i)=>ctx.fillText(line,ink.textOrigin.x,ink.textOrigin.y+i*ink.fontSize*1.25));
    }
    ctx.restore();
  }

  return {
    paint(frame) {
      if (ctx.isContextLost?.()) throw new Error('Drawing context lost');
      const dpr=canvas.ownerDocument.defaultView?.devicePixelRatio||1;
      const v=frame.viewport;
      const width=Math.max(1,Math.ceil(frame.width*dpr)),height=Math.max(1,Math.ceil(frame.height*dpr));
      let left=0,top=0,right=width,bottom=height;
      let items=frame.items;
      if (canvas.width!==width || canvas.height!==height) {
        canvas.width=width;
        canvas.height=height;
      } else if (last && dpr===ratio && last.font===frame.font && last.paper===frame.paper && last.text===frame.text &&
        last.viewport.zoom===v.zoom && last.viewport.x===v.x && last.viewport.y===v.y) {
        const area=damage(last,frame);
        if (!area) return;
        // Round outwards in backing pixels. Repaint everything beneath and above translucent edits.
        const rect=pad(area,3/v.zoom);
        left=Math.max(0,Math.floor((v.x+rect.x*v.zoom)*dpr));
        top=Math.max(0,Math.floor((v.y+rect.y*v.zoom)*dpr));
        right=Math.min(width,Math.ceil((v.x+(rect.x+rect.width)*v.zoom)*dpr));
        bottom=Math.min(height,Math.ceil((v.y+(rect.y+rect.height)*v.zoom)*dpr));
        const clip=pad(rect,1/(v.zoom*dpr));
        items=items.filter(item=>overlaps(item.bounds,clip));
      }
      ctx.save();
      ctx.setTransform(1,0,0,1,0,0);
      ctx.beginPath();
      ctx.rect(left,top,right-left,bottom-top);
      ctx.clip();
      ctx.clearRect(left,top,right-left,bottom-top);
      ctx.setTransform(v.zoom*dpr,0,0,v.zoom*dpr,v.x*dpr,v.y*dpr);
      ctx.lineJoin='round';
      ctx.lineCap='round';
      for (const item of items) draw(item,frame);
      ctx.restore();
      ratio=dpr;
      last=frame;
    },
    destroy() {
      canvas.width=0;
      canvas.height=0;
      last=undefined;
    },
  };
};
