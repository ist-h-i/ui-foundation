import assert from 'node:assert/strict';
import {test} from 'node:test';
import {
  applyDrawingIntent, createDrawingState, currentPage, drawingPoints, makeDrawingConnection,
  makeDrawingObject, newDrawingPage, parseDrawing, serializeDrawing, worldPoint,
} from '../../templates/angular/drawing-model';
import {routeDrawingConnections} from '../../templates/angular/drawing-connections';
import {layoutDrawing} from '../../templates/angular/drawing-layout';
import {DrawingGesture} from '../../templates/angular/drawing-surface-gesture';
import {DrawingSceneCache,toScreen} from '../../templates/angular/drawing-render';
import {addedObject, adjustedObjects, handlesFor} from '../../templates/angular/drawing-surface-geometry';

const page=newDrawingPage('Paths'),layer=page.layers[0].id;
const box={x:0,y:0,width:100,height:100};
const a=makeDrawingObject('node',layer,box);
const b=makeDrawingObject('node',layer,{...box,x:50000,y:50000});

for(const clockwise of [true,false]){
  test(`dragging the filled center moves only the ${clockwise?'clockwise':'counterclockwise'} pentagram`,()=>{
    const area={x:0,y:0,width:400,height:400},center={x:200,y:200};
    const points=[0,2,4,1,3].map(i=>{
      const angle=(clockwise?1:-1)*i*2*Math.PI/5;
      return {x:.5+.5*Math.sin(angle),y:.5-.5*Math.cos(angle)};
    });
    const back=makeDrawingObject('rect',layer,area);
    const star=makeDrawingObject('polygon',layer,area,{points});
    const state=createDrawingState({version:1,pages:[{...page,objects:[back,star]}]});
    const scene=new DrawingSceneCache().get(currentPage(state));
    assert.equal(scene.pick({x:40,y:200},5)?.id,back.id);
    const open=makeDrawingObject('polyline',layer,area,{points});
    assert.equal(new DrawingSceneCache().get({...page,objects:[back,open]}).pick(center,5)?.id,back.id);

    const event={pointerId:1,pointerType:'mouse',button:0,timeStamp:0} as PointerEvent;
    const gesture=new DrawingGesture(state,scene,event,center,[],undefined,undefined,false,44);
    gesture.sample(event,{x:250,y:200});
    const selected=applyDrawingIntent(state,gesture.selection!);
    const moved=applyDrawingIntent(selected.state,gesture.preview(true).intent!);
    assert.ok(moved.accepted,moved.reason ?? 'Unexpected rejection of star drag');
    assert.deepEqual(currentPage(moved.state).objects,[back,{...star,x:50}]);
  });
}

test('joining coincident ports on a displaced line retains a visible loop, arrows and label',()=>{
  const line=makeDrawingObject('line',layer,{...box,x:200},{points:[{x:-1,y:.5},{x:-1,y:1.5}]});
  for (const route of ['line','curve','orthogonal'] as const) {
    const edge=makeDrawingConnection(a.id,line.id,layer,{route,label:'Return',startMarker:'dot'});
    const doc=parseDrawing(serializeDrawing({version:1,pages:[{...page,objects:[a,line],connections:[edge]}]}));
    const path=new DrawingSceneCache().get(doc.pages[0]).byId.get(edge.id)!.route!;
    assert.ok(path.points.length>2 && path.points.every(p=>Number.isFinite(p.x+p.y)));
    assert.ok(path.endMarker.length && path.startMarker.length && path.label.width);
    assert.notDeepEqual(path.points[1],path.points[0]);
  }
});

test('long curved connectors are selectable on the actual cubic at 400% zoom',()=>{
  const edge=makeDrawingConnection(a.id,b.id,layer,{route:'curve'});
  const scene=new DrawingSceneCache().get({...page,objects:[a,b],connections:[edge]});
  const curve=scene.byId.get(edge.id)!.route!.path;
  const [p,q,r,s]=curve.slice(1).replace('C','').split(' ').map(pair=>pair.split(',').map(Number));
  for(let i=1;i<256;i+=2){
    const t=i/256,u=1-t;
    const at=(k:number)=>u**3*p[k]+3*u*u*t*q[k]+3*u*t*t*r[k]+t**3*s[k];
    assert.equal(scene.pick({x:at(0),y:at(1)},5/4)?.id,edge.id);
  }
});

test('extending a horizontal path preserves the other endpoint and the layout reserves its full width',()=>{
  const start={x:50,y:50},end={x:170,y:50};
  const seed=makeDrawingObject('line',layer,box);
  for(const rotation of [0,45]){
    const line={...addedObject(seed,start,end,[],1,false,true,true)!,rotation};
    const node={...b,x:500,y:0};
    const edge=makeDrawingConnection(line.id,node.id,layer);
    const state=createDrawingState({version:1,pages:[{...page,objects:[line,node],connections:[edge]}]});
    for(const goal of [{x:170,y:200},{x:390,y:50}]){
      const edit=adjustedObjects(page,[line],{key:'point-1',cursor:'crosshair',...end},end,goal,false);
      const next=applyDrawingIntent(state,edit.intent!);
      assert.ok(next.accepted,next.reason??'Edit rejected');
      const updated=currentPage(next.state).objects[0];
      const points=drawingPoints(updated).map(p=>worldPoint(updated,p));
      const original=worldPoint(line,drawingPoints(line)[0]);
      assert.ok(Math.hypot(points[0].x-original.x,points[0].y-original.y)<1e-6);
      assert.ok(Math.hypot(points[1].x-goal.x,points[1].y-goal.y)<1e-6);
      if (!rotation && goal.x===390){
        const arranged=applyDrawingIntent(next.state,layoutDrawing(next.state,'LR'));
        assert.ok(arranged.accepted);
        const p=currentPage(arranged.state),[l,n]=p.objects;
        assert.ok(l.x+340<n.x);
        assert.equal(routeDrawingConnections(p)[0].points[0].x,l.x+340);
      }
    }
  }
});

test('a short label on a horizontal or vertical arrow stays readable and participates in picking',()=>{
  for(const kind of ['line','arrow'] as const)for(const end of [{x:170,y:50},{x:50,y:170}]){
    const line=addedObject(makeDrawingObject(kind,layer,box,{fontSize:20,text:'承認'}),{x:50,y:50},end,[],1,false,true,true)!;
    const scene=new DrawingSceneCache().get({...page,objects:[line]});
    const ink=scene.byId.get(line.id)!.ink;
    assert.equal(ink.fontSize,20);
    assert.equal(scene.pick({...ink.textOrigin,y:ink.textOrigin.y-7},1)?.id,line.id);
  }
});

test('a loop at touching explicit ports remains selectable outside the opaque nodes',()=>{
  for(const vertical of [false,true])for(const strokeWidth of [2,100])for(const route of ['line','orthogonal','curve'] as const){
    const left={...a,width:148,height:112,strokeWidth},right={...b,x:vertical?0:148,y:vertical?112:0,width:148,height:112,strokeWidth};
    const edge=makeDrawingConnection(left.id,right.id,layer,{route,start:vertical?'bottom':'right',end:vertical?'top':'left'});
    const doc={...page,objects:[left,right],connections:[edge]};
    const scene=new DrawingSceneCache().get(doc);
    const path=scene.byId.get(edge.id)!.route!;
    const viewport={x:0,y:0,zoom:.25};
    const base=createDrawingState({version:1,pages:[doc]});
    for(const selected of [left,right]){
      const state={...base,viewport,selection:{ids:[selected.id],primary:selected.id}};
      const handles=handlesFor([selected],viewport,44*.8);
      const touch=(p:{x:number,y:number})=>new DrawingGesture(state,scene,
        {pointerId:1,pointerType:'touch',button:0,timeStamp:0} as PointerEvent,toScreen(p,viewport),
        handles,undefined,undefined,false,44);
      assert.ok(path.points.some(p=>touch(p).selection?.ids[0]===edge.id),route+' with selected node');
    }
    for(const range of [1,44/3/.25]){
      assert.ok(path.points.some(p=>scene.pick(p,range)?.id===edge.id),route+' width '+strokeWidth+' range '+range);
    }
  }
});

test('touch selects a connector beside a rotated handle without stealing direct handle presses',()=>{
  const left={...a,width:40,height:112,rotation:180}, right={...b,x:40,y:0,width:148,height:112};
  const viewport={x:0,y:0,zoom:.25};
  for(const route of ['line','orthogonal','curve'] as const){
    const edge=makeDrawingConnection(left.id,right.id,layer,{route,start:'left',end:'left'});
    const doc={...page,objects:[left,right],connections:[edge]};
    const scene=new DrawingSceneCache().get(doc);
    const state={...createDrawingState({version:1,pages:[doc]}),viewport,selection:{ids:[left.id],primary:left.id}};
    const handles=handlesFor([left],viewport,44*.8);
    const touch=(p:{x:number,y:number})=>new DrawingGesture(state,scene,
      {pointerId:1,pointerType:'touch',button:0,timeStamp:0} as PointerEvent,p,
      handles,undefined,undefined,false,44);
    const points=scene.byId.get(edge.id)!.route!.points;
    const tip=points.reduce((a,b)=>a.y>b.y?a:b);
    assert.equal(touch(toScreen(tip,viewport)).selection?.ids[0],edge.id,route);
    const handle=touch(handles.find(h=>h.key==='rotate')!);
    assert.equal(handle.selection,undefined);
    assert.equal(handle.targets[0].id,left.id);
  }
});

test('a visible resize handle corner takes precedence over a nearby connection',()=>{
  const top={...a,id:'top',x:55,y:-200},bottom={...b,id:'bottom',x:55,y:200};
  const edge=makeDrawingConnection(top.id,bottom.id,layer,{route:'line',start:'bottom',end:'top'});
  const doc={...page,objects:[a,top,bottom],connections:[edge]};
  const viewport={x:0,y:0,zoom:1};
  const state={...createDrawingState({version:1,pages:[doc]}),viewport,selection:{ids:[a.id],primary:a.id}};
  const scene=new DrawingSceneCache().get(doc);
  const point={x:105.5,y:105.5};
  assert.equal(scene.pick(point,3)?.id,edge.id);
  const gesture=new DrawingGesture(state,scene,
    {pointerId:1,pointerType:'touch',button:0,timeStamp:0} as PointerEvent,point,
    handlesFor([a],viewport,44*.8),undefined,undefined,false,44);
  assert.equal(gesture.selection,undefined);
  assert.equal(gesture.targets[0].id,a.id);
});

test('drag previews keep moving labels separate from unchanged connection labels',()=>{
  const objects=[[100,100],[500,100],[200,200],[400,200]].map(([x,y])=>
    makeDrawingObject('node',layer,{x:x-25,y:y-20,width:50,height:40}));
  const connections=[0,2].map(i=>makeDrawingConnection(objects[i].id,objects[i+1].id,layer,
    {route:'orthogonal',label:'abc'}));
  const scene=new DrawingSceneCache().get({...page,objects,connections});
  const items=scene.visible({width:600,height:400},{x:0,y:0,zoom:1},[{...objects[0],y:280}]);
  const [moving,fixed]=connections.map(edge=>items.find(i=>i.id===edge.id)!.route!.label);
  assert.deepEqual(fixed,scene.byId.get(connections[1].id)!.route!.label);
  assert.ok(moving.x+moving.width<=fixed.x || fixed.x+fixed.width<=moving.x ||
    moving.y+moving.height<=fixed.y || fixed.y+fixed.height<=moving.y);
});
