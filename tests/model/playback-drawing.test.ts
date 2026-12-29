import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyDrawingIntent, createDrawingState, currentPage, makeDrawingConnection,
  makeDrawingObject, newDrawingPage, serializeDrawing} from '../../templates/angular/drawing-model.ts';
import {DrawingGesture} from '../../templates/angular/drawing-surface-gesture.ts';
import {adjustedObjects} from '../../templates/angular/drawing-surface-geometry.ts';
import {DrawingSceneCache} from '../../templates/angular/drawing-render.ts';
import {validatePlayback, evaluatePlayback, type PlaybackTrack} from '../../templates/angular/playback-model.ts';
import {projectDrawing, keyframeDrawing, validatePlaybackDrawing} from '../../templates/angular/playback-drawing-model.ts';

function source() {
  const base=newDrawingPage('1'), layer=base.layers[0].id;
  const a=makeDrawingObject('circle',layer,{x:20,y:20,width:40,height:40},{id:'a',name:'Client'});
  const b=makeDrawingObject('node',layer,{x:450,y:140,width:110,height:70},{id:'b',text:'Hub'});
  const edge=makeDrawingConnection('a','b',layer,{id:'ab',label:'1 Gbps'});
  const page={...base,id:'one',objects:[a,b],connections:[edge]};
  const start=createDrawingState({version:1,pages:[page,{...page,id:'two'}]});
  const selected=applyDrawingIntent(start,{type:'select',ids:['a','ab']});
  assert.ok(selected.accepted);
  return selected.state;
}
function track(change:Partial<PlaybackTrack>={}):PlaybackTrack {
  return {id:'transfer',name:'Signal',pageId:'one',target:'a',property:'x',kind:'number',
    keys:[{timeMs:0,value:20},{timeMs:2000,value:220}],...change};
}
const timeline=(...tracks:PlaybackTrack[])=>validatePlayback({version:1,
  scenes:[{id:'s',name:'Transfer',durationMs:2000,tracks}]});

test('Playback projects a complete page for re-routing, hit testing and handles, without touching other pages or edits',()=>{
  const state=source(), bytes=serializeDrawing(state.document);
  const doc=timeline(track(),track({id:'other',pageId:'two'}),track({id:'value',pageId:undefined,target:'count'}));
  validatePlaybackDrawing(doc,state.document);
  const frame=evaluatePlayback(doc,1000), next=projectDrawing(state,frame);
  const before=currentPage(state), page=currentPage(next);
  assert.equal(page.objects[0].x,120);
  assert.equal(page.objects[1],before.objects[1]);
  assert.equal(next.document.pages[1],state.document.pages[1]);
  assert.equal(next.history,state.history);
  assert.equal(next.selection,state.selection);
  assert.equal(next.session,state.session);
  assert.equal(next.contentId,state.contentId);
  assert.equal(next.revision,state.revision);
  assert.equal(projectDrawing({...state},frame).document,next.document);
  const cache=new DrawingSceneCache();
  const first=cache.get(before);
  const moved=cache.get(page);
  assert.equal(moved.pick({x:40,y:40},1,true),undefined);
  assert.equal(moved.pick({x:140,y:40},1,true)?.id,'a');
  assert.deepEqual(moved.within({x:110,y:10,width:60,height:60}),['a']);
  assert.notEqual(first.byId.get('ab')!.route!.path,moved.byId.get('ab')!.route!.path);
  const again=cache.get(currentPage(projectDrawing(state,evaluatePlayback(doc,0))));
  assert.deepEqual(again.items,first.items);
  assert.equal(serializeDrawing(state.document),bytes);
});

test('Missing data and invisible targets leave no selectable paths, without clearing stored selection',()=>{
  const state=source();
  const doc=timeline(track({kind:'boolean',property:'visible',keys:[{timeMs:0,value:false,curve:'step'}]}));
  const frame=evaluatePlayback(doc,500);
  for(const value of [false,null]){
    const view=projectDrawing(state,{...frame,samples:[{track:frame.scene.tracks[0],value}]});
    assert.deepEqual(currentPage(view).objects.map(o=>o.id),['b']);
    assert.equal(currentPage(view).connections.length,0);
    assert.deepEqual(view.selection,{ids:[],primary:null});
    assert.deepEqual(state.selection.ids,['a','ab']);
    serializeDrawing(view.document);
  }
  const muted=timeline(track({hidden:true}));
  assert.equal(projectDrawing(state,evaluatePlayback(muted,2000)),state);
});

test('Drawing tracks reject unknown targets, geometry and incompatible values before opening a project',()=>{
  for(const change of [
    {target:'absent'},{pageId:'missing'},{property:'locked'},{property:'__proto__'},
    {property:'stroke'},{property:'opacity'},{property:'text'},{property:'visible'},
    {property:'width',keys:[{timeMs:0,value:0}]},
  ])assert.throws(()=>validatePlaybackDrawing(timeline(track(change)),source().document),RangeError);
  const width=track({property:'width'});
  assert.throws(()=>validatePlaybackDrawing(timeline(width,track({id:'h',property:'height',keys:[{timeMs:0,value:40}]})),
    source().document),RangeError);
  const state=source();
  const doc=timeline(width,track({id:'opacity',property:'opacity',keys:[{timeMs:0,value:1,curve:'spring'},{timeMs:1000,value:0}]}));
  const view=projectDrawing(state,evaluatePlayback(doc,500));
  const a=currentPage(view).objects[0];
  assert.equal(a.width,a.height);
  assert.ok(a.opacity>=0 && a.opacity<=1);
});

test('Editing a frame computes deltas from evaluated coordinates, adds a baseline and replaces only the exact key',()=>{
  const state=source();
  const doc=timeline(track());
  const edit=keyframeDrawing(doc,state,evaluatePlayback(doc,1000),{type:'move',targets:['a'],dx:30,dy:-5});
  const tracks=edit.scenes[0].tracks;
  assert.deepEqual(tracks[0].keys.map(k=>k.value),[20,150,220]);
  assert.equal(tracks[1].property,'y');
  assert.deepEqual(tracks[1].keys.map(k=>[k.timeMs,k.value]),[[0,20],[1000,15]]);
  const atStart=keyframeDrawing(doc,state,evaluatePlayback(doc,0),{type:'move',targets:['a'],dx:0,dy:-5});
  assert.deepEqual(atStart.scenes[0].tracks.find(t=>t.property==='y')?.keys,[{timeMs:0,value:15}]);
  assert.deepEqual(tracks.map(t=>t.target),['a','a']);
  const updated=keyframeDrawing(edit,state,evaluatePlayback(edit,1000),{type:'move',dx:1,dy:0});
  assert.deepEqual(updated.scenes[0].tracks[0].keys.map(k=>k.value),[20,151,220]);
  assert.equal(updated.scenes[0].tracks.length,2);
  assert.equal(currentPage(state).objects[0].x,20);
  assert.equal(doc.scenes[0].tracks[0].keys.length,2);
  assert.throws(()=>keyframeDrawing(updated,state,evaluatePlayback(doc,1000),{type:'move',dx:1,dy:1}),RangeError);
});

test('Keyframe edits keep circle size, style, opacity, label and turn coherent; locked or stale edits fail atomically',()=>{
  const state=source(), doc=timeline(track());
  let next=keyframeDrawing(doc,state,evaluatePlayback(doc,1000),{type:'scale',factor:2});
  next=keyframeDrawing(next,state,evaluatePlayback(next,1000),{type:'rotate',degrees:45});
  next=keyframeDrawing(next,state,evaluatePlayback(next,1000),{type:'update',changes:[{id:'a',changes:{
    opacity:.4,fill:'#009988',stroke:'#ff000000',strokeWidth:4,text:'Hi',fontSize:14}}]});
  const view=projectDrawing(state,evaluatePlayback(next,1000));
  const a=currentPage(view).objects[0];
  assert.deepEqual([a.width,a.height,a.rotation,a.opacity,a.fill,a.stroke,a.strokeWidth,a.text,a.fontSize],
    [80,80,45,.4,'#009988','#ff000000',4,'Hi',14]);
  assert.throws(()=>keyframeDrawing(doc,state,evaluatePlayback(doc,1000),{type:'move',dx:1,dy:1,targets:['b']}),RangeError);
  assert.throws(()=>keyframeDrawing(doc,state,evaluatePlayback(doc,1000),{type:'update',changes:[{id:'a',changes:{name:'Other'}}]}),RangeError);
  for(const t of [track({locked:true}),track({hidden:true})]){
    const blocked=timeline(t);
    assert.throws(()=>keyframeDrawing(blocked,state,evaluatePlayback(blocked,500),{type:'move',dx:10,dy:5}),RangeError);
  }
});

test('A full turn is retained in the track even though its endpoint looks identical',()=>{
  const state=source();
  const doc=timeline(track());
  const next=keyframeDrawing(doc,state,evaluatePlayback(doc,1000),{type:'rotate',degrees:360});
  const halfway=projectDrawing(state,evaluatePlayback(next,500));
  assert.equal(currentPage(halfway).objects[0].rotation,180);
  assert.equal(currentPage(projectDrawing(state,evaluatePlayback(next,1000))).objects[0].rotation,0);
  const page=currentPage(projectDrawing(state,evaluatePlayback(next,1000)));
  const obj=page.objects[0],x=obj.x+20,y=obj.y+20;
  const drag=adjustedObjects(page,[obj],{key:'rotate',x,y:y-30,cursor:'grab'},{x,y:y-30},{x:x+30,y},false);
  const turned=keyframeDrawing(next,state,evaluatePlayback(next,1000),drag.intent!);
  assert.equal(turned.scenes[0].tracks.find(t=>t.property==='rotation')!.keys.at(-1)!.value,450);
  const twice=keyframeDrawing(next,state,evaluatePlayback(next,2000),{type:'rotate',degrees:360});
  const rotation=twice.scenes[0].tracks.find(t=>t.property==='rotation')!;
  assert.deepEqual(rotation.keys.map(k=>k.value),[0,360,720]);
  const reverse=keyframeDrawing(next,state,evaluatePlayback(next,2000),{type:'rotate',degrees:-360});
  assert.deepEqual(reverse.scenes[0].tracks.find(t=>t.property==='rotation')!.keys.map(k=>k.value),[0,360,0]);
});

test('a rotation handle owns its original targets and tracks a continuous turn',()=>{
  const state={...source(),viewport:{x:0,y:0,zoom:1}};
  const page=currentPage(state);
  const start={x:40,y:10}, event={pointerId:1,pointerType:'mouse',button:0,timeStamp:0} as PointerEvent;
  const gesture=new DrawingGesture(state,new DrawingSceneCache().get(page),event,start,
    [{...start,key:'rotate',cursor:'grab'}],undefined,undefined,false,44);
  for (const [x,y,expected] of [[70,40,90],[40,70,180],[10,40,270],[40,10,360]]) {
    gesture.sample(event,{x,y});
    assert.deepEqual(gesture.preview().intent,{type:'rotate',degrees:expected,targets:['a'],pageId:'one'});
  }
  const edit=gesture.preview(true).intent!;
  const other=applyDrawingIntent(state,{type:'selectPage',id:'two'}).state;
  const sameId=applyDrawingIntent(other,{type:'select',ids:['a']}).state;
  assert.equal(applyDrawingIntent(sameId,edit).reason,'selection');
  const changed=applyDrawingIntent(state,{type:'select',ids:['b']}).state;
  assert.equal(applyDrawingIntent(changed,edit).reason,'selection');
  const doc=timeline(track());
  const next=keyframeDrawing(doc,state,evaluatePlayback(doc,1000),edit);
  assert.equal(next.scenes[0].tracks.find(t=>t.property==='rotation')!.keys.at(-1)!.value,360);
});

test('a group turn adds no phantom coordinates on a locked axis',()=>{
  const state=applyDrawingIntent(source(),{type:'select',ids:['a','b']}).state;
  const doc=timeline(track({id:'fixed',locked:true,property:'y',keys:[{timeMs:0,value:20}]}));
  const edited=keyframeDrawing(doc,state,evaluatePlayback(doc,1000),
    {type:'rotate',pageId:'one',targets:['a','b'],degrees:360});
  assert.deepEqual(edited.scenes[0].tracks.map(t=>t.property),['y','rotation','rotation']);
  assert.equal(edited.scenes[0].tracks[0],doc.scenes[0].tracks[0]);
});

test('a repeat pick can seek on a read-only figure without collapsing an editor or multi-selection',()=>{
  const state={...source(),viewport:{x:0,y:0,zoom:1}};
  const single=applyDrawingIntent(state,{type:'select',ids:['a']}).state;
  const event={pointerId:1,pointerType:'mouse',button:0,timeStamp:0,shiftKey:false,ctrlKey:false,metaKey:false} as PointerEvent;
  const scene=new DrawingSceneCache().get(currentPage(state));
  const gesture=(readOnly:boolean,initial=single)=>new DrawingGesture(initial,scene,event,{x:40,y:40},[],undefined,undefined,readOnly,44);
  assert.equal(gesture(false).preview(true).intent,null);
  assert.equal(gesture(true,state).preview(true).intent,null);
  assert.deepEqual(gesture(true).preview(true).intent,{type:'select',ids:['a'],toggle:false});
});
