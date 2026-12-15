import {boxCenter} from './drawing-geometry';
import type {DrawingFrame, DrawingItem, DrawingPainter} from './drawing-render';

export function svgElement<K extends keyof SVGElementTagNameMap>(
  parent: SVGElement, tag: K, attributes: Record<string,string|number> = {},
) {
  const el=parent.ownerDocument.createElementNS('http://www.w3.org/2000/svg',tag);
  for (const [key,value] of Object.entries(attributes)) el.setAttribute(key,String(value));
  parent.append(el);
  return el;
}

function draw(group: SVGGElement, item: DrawingItem, frame: DrawingFrame) {
  const {ink,object,route}=item;
  group.replaceChildren();
  if (object?.rotation) {
    const c=boxCenter(object);
    group.setAttribute('transform','rotate('+object.rotation+' '+c.x+' '+c.y+')');
  } else group.removeAttribute('transform');
  svgElement(group,'path',{
    d:ink.path,fill:ink.fill,stroke:ink.stroke,'stroke-width':ink.strokeWidth,
    'stroke-linecap':'round','stroke-linejoin':'round','fill-opacity':ink.opacity,'stroke-opacity':ink.opacity,
  });
  if (ink.markers) svgElement(group,'path',{d:ink.markers,fill:ink.stroke,opacity:ink.opacity});
  if (!ink.lines.length) return;
  if (route) {
    const {x,y,width,height}=route.label;
    svgElement(group,'rect',{x,y,width,height,fill:frame.paper});
  }
  const text=svgElement(group,'text',{
    fill:frame.text,'font-family':frame.font,'font-size':ink.fontSize,opacity:ink.opacity,direction:'ltr',
    'text-anchor':ink.align==='left'?'start':ink.align==='right'?'end':'middle',
  });
  text.setAttribute('xml:space','preserve');
  ink.lines.forEach((line,i)=>{
    const span=svgElement(text,'tspan',{x:ink.textOrigin.x,y:ink.textOrigin.y+i*ink.fontSize*1.25});
    span.textContent=line;
  });
}

/** Retain nodes by document id. Unchanged items keep all descendants during another item's drag. */
export function drawingSvg(layer: SVGGElement): DrawingPainter {
  const previous=new Map<string,{item: DrawingItem; group: SVGGElement}>();
  let last: DrawingFrame|undefined;
  return {
    paint(frame) {
      const v=frame.viewport;
      if (!last || last.viewport!==v) {
        layer.setAttribute('transform','translate('+v.x+' '+v.y+') scale('+v.zoom+')');
      }
      const theme=!last || last.font!==frame.font || last.paper!==frame.paper || last.text!==frame.text;
      const ids=new Set(frame.items.map(item=>item.id));
      for (const [id,entry] of previous) if (!ids.has(id)) {
        entry.group.remove();
        previous.delete(id);
      }
      let cursor=layer.firstElementChild;
      for (const item of frame.items) {
        const entry=previous.get(item.id);
        const group=entry?.group??svgElement(layer,'g');
        if (theme || entry?.item!==item) {
          group.removeAttribute(item.object?'data-edge':'data-object');
          group.setAttribute(item.object?'data-object':'data-edge',item.id);
          if(!theme && entry && item.object && entry.item.ink.lines===item.ink.lines) {
            // An opacity-only update reuses the measured text and path geometry.
            const alpha=String(item.ink.opacity);
            group.firstElementChild!.setAttribute('fill-opacity',alpha);
            group.firstElementChild!.setAttribute('stroke-opacity',alpha);
            for(let i=1;i<group.children.length;i++)group.children[i].setAttribute('opacity',alpha);
          }else draw(group,item,frame);
          previous.set(item.id,{item,group});
        }
        if (group!==cursor && cursor) layer.insertBefore(group,cursor);
        cursor=group.nextElementSibling;
      }
      last=frame;
    },
    destroy() { layer.replaceChildren(); previous.clear(); last=undefined; },
  };
}
