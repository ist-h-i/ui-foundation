import {makeDrawingObject, makeDrawingConnection, newDrawingPage,
  type DrawingObject, type DrawingState, type DrawingKind} from '../../.ui/generated/angular/drawing-model';
import {appendPlaybackData,type PlaybackScene,type PlaybackData,type PlaybackTrack,type PlaybackValue} from '../../.ui/generated/angular/playback-model';
import type {PlaybackProject} from '../../.ui/generated/angular/playback-drawing';

export const useCases = {
  product:['通信のしくみ','Packet flow'],
  lesson:['割合を学ぶ','Percentages'],
  oscillator:['減衰振動','Damped wave'],
  workflow:['処理履歴','Process replay'],
  series:['時系列分析','Time series'],
};
export type Example = keyof typeof useCases;
const primary = '#245aca', line='#93aecf', teal='#007467';
const pageId='network', layerId='drawing';
function shape(id:string,kind:DrawingKind,text:string,x:number,y:number,width:number,height:number,
               fill:string,stroke:string,more:Partial<DrawingObject>={}) {
  return makeDrawingObject(kind,layerId,{x,y,width,height},{name:text||id,id,fill,stroke,text,fontSize:21,...more});
}
function label(id:string,text:string,x:number,y:number,w:number) {
  return shape(id,'text',text,x,y,w,44,'#ffffff00','#ffffff00',{fontSize:24});
}
function track(id:string,name:string,target:string,property:string,points:[number,PlaybackValue][],
               kind:PlaybackTrack['kind']='number',drawing=true,step=false):PlaybackTrack {
  return {id,name,target,property,kind,...(drawing?{pageId}:{}),keys:points.map(([timeMs,value])=>({timeMs,value,curve:step?'step':undefined}))};
}
function scene(id:string,name:string,durationMs:number,tracks:PlaybackTrack[]):PlaybackScene {
  return {id,name,durationMs,tracks};
}
function chart(id:string,name:string,values:number[],offset:number,color:string) {
  return shape(id,'polyline','',70,offset,800,135,'#ffffff00',color,
    {name,strokeWidth:5,points:values.map((v,i)=>({x:i/(values.length-1),y:1-v/100}))});
}
export function playbackExample(example:Example):PlaybackProject {
  const objects:DrawingObject[]=[], scenes:PlaybackScene[]=[];
  const connections:ReturnType<typeof makeDrawingConnection>[]=[];
  let data:PlaybackProject['data'];
  if (example==='product') {
    const nodes=['送信元','中継','受信先'];
    for (const [i,x] of [110,470,830].entries()) {
      const id='node'+i;
      objects.push(shape(id,'roundRect',nodes[i],x-82,103,164,75,
        ['#e2edff','#d8f6ed','#fff0d2'][i],[primary,teal,'#ae6100'][i],{fontSize:24}));
      if (i) connections.push(makeDrawingConnection('node'+(i-1),id,layerId,
        {id:'link'+i,route:'line',label:'LAN '+i,stroke:'#456287',strokeWidth:3}));
    }
    objects.push(shape('path','rect','',110,188,720,4,'#deebfc','#deebfc'),
      shape('packet','circle','',90,170,40,40,primary,'#ffffff',{name:'パケット',strokeWidth:4}),
      label('caption','送信開始',170,243,600));
    scenes.push(scene('intro','パケットの経路',8000,[
      track('transfer','通信位置','packet','x',[[0,90],[4000,450],[8000,810]]),
      track('progress','数量','summary','value',[[0,0],[8000,100]],'number',false),
      track('caption','説明','caption','text',[[0,'送信開始'],[1000,'中継地点に転送中'],[4000,'中継地点から受信先へ'],[8000,'受信完了']],'text'),
      track('color','信号色','packet','fill',[[0,primary],[4000,teal],[8000,'#b85c00']],'color')
    ]));
  } else if(example==='lesson') {
    objects.push(label('question','全体のうち、色のついた部分は何％？',50,40,840));
    for (let i=0;i<10;i++) objects.push(shape('block'+i,'roundRect',String(i+1),70+i*81,126,70,105,'#ffffff',line));
    for (let i=0;i<2;i++) {
      const blocks = objects.slice(1).map((o,j)=>track('b'+j,'区画 '+(j+1),o.id,'fill',
        j>=i*5&&j<(i+1)*5 ? [[0,'#ffffff'],[(j-i*5+1)*800,'#a6ecd5']] :
          [[0,j<i*5?'#a6ecd5':'#ffffff']],'color',true,true));
      scenes.push(scene('part'+i,i?'全体まで':'半分まで',4000,
        [...blocks,track('amount','割合','summary','value',[[0,i*50],[4000,(i+1)*50]],'number',false)]));
    }
  } else if (example==='oscillator') {
    const wave=Array.from({length:201},(_,i)=>50+50*Math.exp(-i/65)*Math.cos(i*Math.PI/18));
    objects.push(chart('wave','減衰波形',wave,104,primary),
      shape('point','circle','',60,94,20,20,teal,teal),
      label('formula','y = A exp(−kt) cos(ωt)',70,20,800));
    scenes.push(scene('swing','減衰と振幅',8000,[
      track('x','経過時間','point','x',[[0,60],[8000,860]]),
      track('y','波形の位置','point','y',wave.map((v,i)=>[i*40,94+135*(1-v/100)])),
      track('signal','振幅','summary','value',wave.map((v,i)=>[i*40,v-50]),'number',false)
    ]));
  } else if(example==='workflow') {
    const jobs=['受付','照合 A','照合 B','承認'];
    for(const [i,text] of jobs.entries()) objects.push(shape('job'+i,'node',text,[60,365,365,670][i],[120,45,213,120][i],210,85,'#e6efff',primary));
    for(const [a,b] of [[0,1],[0,2],[1,3],[2,3]])connections.push(makeDrawingConnection('job'+a,'job'+b,layerId,{id:'e'+a+b}));
    scenes.push(scene('run','結果の記録',8000,[
      track('a','照合 A','job1','text',[[0,'照合 A'],[1200,'A 処理中'],[3000,'A 完了']],'text'),
      track('b','照合 B','job2','text',[[0,'照合 B'],[1200,'B 処理中'],[3500,'B 失敗'],[5200,'B 再試行'],[6300,'B 完了']],'text'),
      track('approval','判断','job3','text',[[0,'確認待ち'],[6300,'確認中'],[7600,'承認済み']],'text'),
      track('progress','完了数','summary','value',[0,1200,3000,6300,7600].map((timeMs,value)=>[timeMs,value]),'number',false,true),
    ]));
  } else {
    const rows=[[22,44,37,61,62,88,69],[13,18,22,21,44,39,44]];
    data=appendPlaybackData(null,rows.flatMap((values,i)=>values.map((value,j)=>({seriesId:i?'B':'A',timeMs:j*1000,value,sequence:1}))));
    objects.push(...rows.map((values,i)=>({...chart('line'+i,i?'B':'A',values,88,i?teal:primary),width:600})),
      shape('cursor','rect','',70,57,2,205,'#384761','#384761'),
      label('begin','0 s',42,263,75),label('end','8 s',824,263,75));
    scenes.push(scene('samples','観測値',8000,[
      track('x','時刻','cursor','x',[[0,70],[8000,870]]),
      ...['A','B'].map(seriesId=>({...track(seriesId,seriesId,'data',seriesId,[[0,0]],'number',false),seriesId}))
    ]));
  }
  return {version:1,playback:{version:1,scenes},data,drawing:{version:1,pages:[
    {...newDrawingPage('図解'),id:pageId,width:940,height:340,margin:16,layers:[{id:layerId,name:'説明',locked:false,visible:true}],objects,connections}
  ]}};
}

/** Split lines exist only in the preview. Reserve even those IDs that a
 * missing reading or a visibility key has temporarily removed from the view. */
export function compareExample(view:DrawingState, base:DrawingState, example:Example, amplitude:number,
  data:PlaybackData|null):DrawingState {
  if (example!=='series' && example!=='oscillator') return view;
  const pages=view.document.pages.map(page=>{
    if(page.id!==pageId)return page;
    const reserved=new Set([page.id]);
    if(example==='series'){
      const original=base.document.pages.find(p=>p.id===page.id)!;
      for(const items of [original.layers,original.groups,original.objects,original.connections])
        for(const item of items)reserved.add(item.id);
    }
    const objects=page.objects.flatMap((o):DrawingObject[]=>{
      if(example==='oscillator'){
        const scale=amplitude/50;
        if(o.id==='wave'&&o.points)return [{...o,points:o.points.map(p=>({x:p.x,y:.5+(p.y-.5)*scale}))}];
        if(o.id==='point')return [{...o,y:161.5+(o.y-161.5)*scale}];
      }
      if(example!=='series'||!['line0','line1'].includes(o.id)||o.kind!=='polyline')return [o];
      const points=data?.series[o.id==='line0'?'A':'B']??[];
      // Split at explicit gaps. A missing observation must never be drawn as a zero or interpolated.
      const runs: {x:number;y:number}[][]=[[]];
      for(const p of points){
        if(p.timeMs>8000)break;
        if(p.value===null)runs.push([]);
        else runs.at(-1)!.push({x:p.timeMs/8000,y:1-Math.max(0,Math.min(100,p.value))/100});
      }
      let serial=0;
      return runs.filter(r=>r.length>1).map((points,i)=>{
        let id=o.id;
        if(i){
          do id=o.id+'-run-'+(++serial); while(reserved.has(id));
          reserved.add(id);
        }
        return {...o,id,width:800,points};
      });
    });
    return {...page,objects};
  });
  return {...view,document:{...view.document,pages}};
}
