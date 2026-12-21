import {boxCenter,drawingBounds,rotatePoint} from './drawing-geometry';
import {requireDrawing} from './drawing-document';
import {drawingIndex} from './drawing-selection';
import type {DrawingIntent,DrawingObject,DrawingPage} from './drawing-types';

type Transform=Extract<DrawingIntent,{type:'move'|'rotate'|'scale'|'align'}>;
export function transformDrawing(page:DrawingPage,objects:readonly DrawingObject[],intent:Transform){
  const bounds=drawingBounds(objects),centre=boxCenter(bounds);
  if(intent.type==='move'){
    requireDrawing(Number.isFinite(intent.dx)&&Number.isFinite(intent.dy),'range');
    return objects.map(o=>({id:o.id,changes:{x:o.x+intent.dx,y:o.y+intent.dy}}));
  }
  if(intent.type==='rotate'||intent.type==='scale'){
    const factor=intent.type==='scale'?intent.factor:1;
    const degrees=intent.type==='rotate'?intent.degrees:0;
    requireDrawing(factor>0&&Number.isFinite(factor)&&Number.isFinite(degrees),'range');
    return objects.map(o=>{
      // A rotation about the object's own centre or a whole number of turns cannot
      // translate it. Avoid creating tiny x/y edits on locked animation channels.
      if(intent.type==='rotate' && (objects.length===1 || Math.abs(degrees-360*Math.round(degrees/360))<1e-9)){
        return {id:o.id,changes:{rotation:o.rotation+degrees}};
      }
      const p=rotatePoint(boxCenter(o),centre,degrees);
      const width=o.width*factor,height=o.height*factor;
      return {id:o.id,changes:{width,height,rotation:o.rotation+degrees,
        x:centre.x+(p.x-centre.x)*factor-width/2,y:centre.y+(p.y-centre.y)*factor-height/2}};
    });
  }
  const {root}=drawingIndex(page);
  const units=new Map<string,DrawingObject[]>();
  for(const o of objects){
    const key=o.groupId?root(o.groupId):o.id;
    if(!units.has(key))units.set(key,[]);
    units.get(key)!.push(o);
  }
  const items=Array.from(units.values(),group=>({group,box:drawingBounds(group)}));
  const mode=intent.mode;
  const axis=mode==='top'||mode==='bottom'||mode==='centerY'||mode==='distributeY'?'y':'x';
  const size=axis==='x'?'width':'height';
  const distribute=mode==='distributeX'||mode==='distributeY';
  requireDrawing(items.length>=(distribute?3:2),'selection');
  items.sort((a,b)=>a.box[axis]-b.box[axis]);
  let cursor=bounds[axis];
  const gap=(bounds[size]-items.reduce((n,item)=>n+item.box[size],0))/(items.length-1);
  return items.flatMap(({group,box})=>{
    const ratio=mode==='right'||mode==='bottom'?1:mode==='centerX'||mode==='centerY'?.5:0;
    const offset=cursor-box[axis]+ratio*(bounds[size]-box[size]);
    if(distribute)cursor+=box[size]+gap;
    return group.map(o=>({id:o.id,changes:{[axis]:o[axis]+offset}}));
  });
}

export function orderDrawing<T extends {id:string;layerId:string}>(items:readonly T[],ids:Set<string>,
  mode:Extract<DrawingIntent,{type:'order'}>['mode']){
  const byLayer=new Map<string,number[]>();
  const output=items.slice();
  items.forEach((item,i)=>{
    if(!byLayer.has(item.layerId))byLayer.set(item.layerId,[]);
    byLayer.get(item.layerId)!.push(i);
  });
  for(const slots of byLayer.values()){
    if(mode==='back'||mode==='backward')slots.reverse();
    if(mode==='front'||mode==='back'){
      const sorted=slots.map(i=>items[i]).sort((a,b)=>Number(ids.has(a.id))-Number(ids.has(b.id)));
      slots.forEach((i,j)=>output[i]=sorted[j]);
    }else for(let i=slots.length-1;i>0;i--){
      const a=slots[i-1],b=slots[i];
      if(ids.has(output[a].id)&&!ids.has(output[b].id))[output[a],output[b]]=[output[b],output[a]];
    }
  }
  return output;
}
