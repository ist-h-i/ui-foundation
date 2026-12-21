// Separate browser bundle for B and D only. No synthetic backend code here.
import {PlaybackManager,PlaybackStatus,startPlayback,endPlayback,threads,tween} from '@motion-canvas/core';
import {createTimeline} from 'animejs';
import {animate} from 'motion';
import Konva from 'konva';
import {createElement} from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {ToolCallCard} from './vendor/affectui/components/tool-call-card';

function scene(){
  const manager=new PlaybackManager();
  manager.frame=0;
  manager.fps=60;
  const points=[];
  const scope=new PlaybackStatus(manager);
  startPlayback(scope);
  try{
    const track=threads(function*(){
      yield* tween(4,p=>{points[Math.round(240*p)]=20+400*p;});
    });
    for(const _ of track)if(++manager.frame>241)throw Error('Unexpected scene length');
  }finally{endPlayback(scope);}
  if(points.length!==241)throw Error('Incomplete scene');
  // The adapter performs subframe interpolation and reverse lookup.
  return ms=>{
    const f=ms*.06,a=Math.floor(f),b=Math.ceil(f);
    return points[a]+(points[b]-points[a])*(f-a);
  };
}

function mount(host){
  const stage=new Konva.Stage({container:host,width:480,height:100});
  const layer=new Konva.Layer();
  const dot=new Konva.Circle({x:20,y:50,radius:8,fill:'currentColor'});
  layer.add(dot);
  stage.add(layer);
  const at=scene(),values={x:20};
  const line=createTimeline({autoplay:false}).add(values,{x:420,duration:4000,ease:'linear'});
  const label=document.createElement('span');
  host.after(label);
  const transition=animate(label,{opacity:[0,1]},{duration:4,ease:'linear',autoplay:false});
  return {
    show(ms){
      line.seek(ms);
      transition.time=ms/1000;
      dot.x(values.x);
      layer.draw();
      return {canvas:dot.x(),scene:at(ms),progress:transition.time*1000};
    },
    destroy(){transition.cancel();line.cancel();stage.destroy();label.remove();}
  };
}

function receipt(node,outcome){
  const root=createRoot(node);
  flushSync(()=>root.render(createElement(ToolCallCard,{
    name:outcome.key,status:'success',summary:outcome.phase,result:outcome.done,
  })));
  return ()=>root.unmount();
}

function emptyHost(node){
  const root=createRoot(node);
  flushSync(()=>root.render(null));
  root.unmount();
}
Object.assign(window,{engine:{mount,receipt,emptyHost}});
