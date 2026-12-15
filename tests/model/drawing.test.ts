import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createDrawingState, applyDrawingIntent, currentPage, makeDrawingObject, makeDrawingConnection,
  drawingBounds, drawingHit, localPoint, worldPoint, snapDrawing, simplifyDrawing, markDrawingSaved,
  parseDrawing, serializeDrawing, type DrawingIntent, type DrawingState,
} from '../../templates/angular/drawing-model.ts';

function apply(state: DrawingState, ...intents: DrawingIntent[]) {
  for (const intent of intents) {
    const r = applyDrawingIntent(state, intent);
    assert.ok(r.accepted, JSON.stringify([intent.type,r.reason]));
    state = r.state;
  }
  return state;
}
const undo = {type:'undo'} as const, redo = {type:'redo'} as const;
const select = (...ids:string[]): DrawingIntent => ({type:'select',ids});
function graph() {
  const state=createDrawingState();
  const objects=['a','b','c'].map((id,i)=>makeDrawingObject('node',state.layerId,
    {x:i*100,y:10,width:50,height:30},{id,text:id,name:id}));
  const connections=[makeDrawingConnection('a','b',state.layerId,{id:'d',label:'→'}),
    makeDrawingConnection('b','c',state.layerId,{id:'e'})];
  return createDrawingState({version:1,pages:[{...currentPage(state),objects,connections}]});
}

test('one multi-selection edit rotates around the shared centre and records only affected items',()=>{
  const s=apply(graph(),select('a','b')), r=apply(s,{type:'rotate',degrees:90});
  const [a,b,c]=currentPage(r).objects;
  assert.ok(Math.abs(a.x-50)<1e-7 && Math.abs(b.x-50)<1e-7);
  assert.deepEqual([a.y,b.y,a.rotation,b.rotation],[-40,60,90,90]);
  assert.equal(c,currentPage(s).objects[2]);
  assert.equal(r.history.past[0].before.objects?.length,2);
  assert.deepEqual(apply(r,undo).document,s.document);
  assert.deepEqual(apply(r,undo,redo).document,r.document);
  assert.equal(apply(r,undo,{type:'move',dx:3,dy:4}).history.future.length,0);
});

test('grouping, copying and deletion preserve related ids, layer order and nested membership',()=>{
  const s=apply(graph(),select('a','b'),{type:'group'},select('a'));
  assert.deepEqual(s.selection.ids,['a','b']);
  const grouped=apply(s,select('a','c'),{type:'group'},select('c'));
  assert.equal(grouped.selection.ids.length,3);
  const shifted=apply(grouped,{type:'move',dx:9,dy:-13});
  const flat=apply(shifted,{type:'ungroup'});
  assert.deepEqual(drawingBounds(currentPage(flat).objects),drawingBounds(currentPage(shifted).objects));
  const p=apply(s,{type:'copy'},{type:'paste'});
  assert.equal(currentPage(p).objects.length,5);
  assert.equal(currentPage(p).connections.length,3);
  assert.ok(p.selection.ids.includes(currentPage(p).connections[2].from));
  assert.ok(!p.selection.ids.includes('a'));
  assert.deepEqual(apply(p,undo).document,s.document);
  const d=apply(s,{type:'delete'});
  assert.equal(currentPage(d).connections.length,0);
  assert.deepEqual(apply(d,undo).document,s.document);
  const z=apply(s,{type:'order',mode:'front'});
  assert.deepEqual(currentPage(z).objects.map(o=>o.id),['c','a','b']);
  assert.deepEqual(apply(z,undo).document,s.document);
});

test('locked, invisible and invalid targets cannot be changed, including through stale patches',()=>{
  const s=apply(graph(),select('a'));
  for(const changes of [{locked:true},{visible:false}]) {
    const guarded=apply(s,{type:'layer',id:s.layerId,changes});
    assert.deepEqual(guarded.selection.ids,[]);
    for (const intent of [select('a'),{type:'update',changes:[{id:'a',changes:{x:42}}]},
      {type:'edge',id:'d',changes:{from:'b'}}] as DrawingIntent[]) {
      const result=applyDrawingIntent(guarded,intent);
      assert.equal(result.state,guarded);
    }
  }
  for (const changes of [{x:Infinity},{width:0},{fill:'url(https://invalid.example)'},{opacity:2}]) {
    assert.equal(applyDrawingIntent(s,{type:'update',changes:[{id:'a',changes:{y:11}},{id:'b',changes}]}).state,s);
  }
  assert.equal(applyDrawingIntent(s,{type:'move',dx:0,dy:0}).state,s);
});

test('input and saved versions are independent from bounded undo history',()=>{
  let s=apply(graph(),select('b'));
  const pending=apply(s,{type:'move',dx:1,dy:0});
  s=apply(pending,{type:'move',dx:1,dy:0});
  s=markDrawingSaved(s,pending.contentId);
  assert.notEqual(s.contentId,s.savedId);
  assert.equal(apply(s,undo).contentId,s.savedId);
  for(let i=0;i<54;i++)s=apply(s,{type:'move',dx:1,dy:0});
  assert.equal(s.history.past.length,50);
  for(let i=0;i<50;i++)s=apply(s,undo);
  assert.equal(currentPage(s).objects[1].x,106);
  const tiny=apply(createDrawingState(graph().document,{maxBytes:1}),select('a'));
  assert.equal(applyDrawingIntent(tiny,{type:'delete'}).state,tiny);
});

test('JSON round trip validates connections, colors, document versions, and group cycles',()=>{
  const s=graph(), p=currentPage(s), serialized=serializeDrawing(s.document);
  assert.deepEqual(parseDrawing(serialized),s.document);
  for(const bad of [{version:2,pages:[p]}, {version:1,pages:[]}, ...[
    {objects:[...p.objects,p.objects[0]]},{connections:[{...p.connections[0],from:'absent'}]},
    {groups:[{id:'z',parentId:'z'}]},{margin:-1},{grid:0},
    {objects:p.objects.map(o=>({...o,fill:'var(--unsafe)'}))},
    {objects:p.objects.map(o=>({...o,strokeWidth:'2'}))},
    {objects:p.objects.map(o=>({...o,onclick:'ignore'}))},
  ].map(fields=>({version:1,pages:[{...p,...fields}]}))])assert.throws(()=>parseDrawing(JSON.stringify(bad)));
  assert.equal(serializeDrawing(s.document),serialized);
});

test('world and local coordinates round trip, snap distance is in screen pixels',()=>{
  const page=currentPage(graph()), o={...page.objects[0],rotation:52};
  const point={x:.2,y:.7}, back=localPoint(o,worldPoint(o,point));
  assert.ok(Math.hypot(point.x-back.x,point.y-back.y)<1e-8);
  assert.ok(drawingHit(o,worldPoint(o,point)));
  assert.ok(!drawingHit(o,worldPoint(o,{x:1.2,y:.5})));
  const free={...page,grid:1000,margin:200,connections:[]};
  assert.equal(snapDrawing(free,['a'],48,0,2).dx,50);
  assert.equal(snapDrawing(free,['a'],48,0,4).dx,48);
  assert.deepEqual(simplifyDrawing([{x:1,y:0},{x:2,y:0},{x:3,y:0}],.25),[{x:1,y:0},{x:3,y:0}]);
});

test('page insertion, layer reorder and edits on another page preserve history and reset the viewport',()=>{
  const s=apply(graph(),select('a'),{type:'viewport',viewport:{x:-5,y:80,zoom:3}});
  const created=apply(s,{type:'addPage',name:'B'},{type:'page',changes:{grid:4,margin:12}});
  const layered=apply(created,{type:'addLayer',name:'Review'});
  const z=apply(layered,{type:'orderLayer',id:layered.layerId,delta:-1});
  assert.equal(currentPage(z).layers[0].name,'Review');
  assert.equal(z.viewport.zoom,1);
  const other=apply(z,{type:'selectPage',id:s.pageId},undo);
  assert.equal(other.pageId,z.pageId);
  assert.deepEqual(other.document,layered.document);
  const original=apply(other,undo,undo,undo);
  assert.deepEqual(original.document,s.document);
  assert.deepEqual(original.selection,s.selection);
  assert.deepEqual(apply(original,redo,redo,redo,redo).document,z.document);
});
test('invalid ports, unsupported data and attempts to mutate identity leave the document untouched',()=>{
  const s=graph();
  for(const action of [
    {type:'connect',connection:currentPage(s).objects[0]},
    {type:'edge',id:'d',changes:{start:'middle'}},
    {type:'update',changes:[{id:'b',changes:{kind:'note'}}]},
    {type:'update',changes:[{id:'a',changes:{id:'unrelated'}}]},
    {type:'page',changes:{connections:[]}},
    {type:'viewport',viewport:{zoom:5,x:0,y:0}},
  ] as unknown as DrawingIntent[]){
    const result=applyDrawingIntent(s,action);
    assert.equal(result.accepted,false);assert.equal(result.state,s);
  }
});

test('raising the first of ten thousand items and lowering the last are single-item patches',()=>{
  const p=currentPage(graph());
  const objects=Array.from({length:10000},(_,i)=>({...p.objects[0],id:'s'+i,name:'名'.repeat(200)}));
  const initial=createDrawingState({version:1,pages:[{...p,objects,connections:[]}]});
  for(const mode of ['front','back'] as const){
    const id=mode==='front'?'s0':'s9999';
    const s=apply(initial,select(id),{type:'order',mode});
    const patch=s.history.past[0];
    assert.equal(patch.before.objects?.length,1);
    assert.equal(patch.after.objects?.length,1);
    assert.equal(currentPage(s).objects.at(mode==='front'?-1:0)?.id,id);
    assert.deepEqual(apply(s,undo).document,initial.document);
    assert.deepEqual(apply(s,undo,redo).document,s.document);
  }
});

test('circle dimensions stay equal across imports, transforms and property edits',()=>{
  const s=graph();
  const circle=makeDrawingObject('circle',s.layerId,{x:230,y:180,width:70,height:70});
  const added=apply(s,{type:'add',object:circle},{type:'scale',factor:1.125});
  const invalid=applyDrawingIntent(added,{type:'update',changes:[{id:circle.id,changes:{height:80}}]});
  assert.equal(invalid.state,added);
  assert.throws(()=>parseDrawing(JSON.stringify({version:1,pages:[{...currentPage(s),connections:[],objects:[{...circle,width:1}]}]})));
});

test('a locked endpoint does not prevent editing an independent link layer',()=>{
  const s=graph(),withLayer=apply(s,{type:'addLayer',name:'Links'});
  const locked=apply(withLayer,{type:'edge',id:'d',changes:{layerId:withLayer.layerId}},
    {type:'layer',id:s.layerId,changes:{locked:true}});
  const edited=apply(locked,{type:'edge',id:'d',changes:{label:'Info',route:'curve'}});
  assert.equal(currentPage(edited).connections[0].label,'Info');
  assert.equal(applyDrawingIntent(edited,{type:'edge',id:'d',changes:{from:'c'}}).accepted,false);
  assert.deepEqual(apply(edited,undo).document,locked.document);
});

test('picking a large cubic at maximum zoom uses the curve between the original samples',()=>{
  const o=makeDrawingObject('bezier','base',{x:0,y:0,width:5000,height:5000});
  for(let i=0;i<48;i++){
    const t=(i+.5)/48,u=1-t;
    assert.ok(drawingHit(o,{x:5000*(3*u*u*t*.25+3*u*t*t*.75+t**3),
      y:5000*(.75*u**3-1.5*u*u*t+4.5*u*t*t+.25*t**3)},5/4));
  }
});

test('a drag cannot move unrelated objects if the owner declined or replaced its selection',()=>{
  const selected=apply(graph(),select('a','b'));
  const drag:DrawingIntent={type:'move',targets:['b','a'],dx:10,dy:20};
  for(const ids of [['b'],['a','c'],['a','b','c']]){
    const original=apply(selected,select(...ids));
    const result=applyDrawingIntent(original,drag);
    assert.equal(result.accepted,false);
    assert.equal(result.state,original);
  }
  assert.deepEqual(currentPage(apply(selected,drag)).objects.map(o=>o.x),[10,110,200]);
});

test('the local drawing session survives history eviction and is distinct on reimport',()=>{
  const initial=createDrawingState(graph().document,{limit:1});
  const moved=apply(initial,select('a'),{type:'move',dx:1,dy:0},select('b'),{type:'move',dx:2,dy:0});
  assert.equal(moved.session,initial.session);
  assert.equal(apply(moved,undo,redo).session,initial.session);
  assert.notEqual(createDrawingState(moved.document).session,moved.session);
  assert.ok(!Object.hasOwn(JSON.parse(serializeDrawing(moved.document)),'session'));
});
