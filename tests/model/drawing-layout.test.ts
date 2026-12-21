import assert from 'node:assert/strict';
import {test} from 'node:test';
import {makeDrawingObject, makeDrawingConnection, newDrawingPage, applyDrawingIntent, createDrawingState, currentPage} from '../../templates/angular/drawing-model';
import {drawingBounds} from '../../templates/angular/drawing-geometry';
import {layoutDrawing} from '../../templates/angular/drawing-layout';
import {routeDrawingConnections} from '../../templates/angular/drawing-connections';
import type {DrawingBox, DrawingPage} from '../../templates/angular/drawing-types';

function graph(count: number, edges: [number,number][]): DrawingPage {
  const p = newDrawingPage('Layout'), layer = p.layers[0].id;
  return {...p,
    objects: Array.from({length: count}, (_, i) => makeDrawingObject('node', layer,
      {x: i, y: i, width: 100, height: 50}, {id: 'n' + i})),
    connections: edges.map(([a,b], i) => makeDrawingConnection('n'+a, 'n'+b, layer, {id:'e'+i})),
  };
}
function arrange(p: DrawingPage, direction: 'LR' | 'TB' = 'LR') {
  const state = createDrawingState({version:1,pages:[p]});
  const intent = layoutDrawing(state, direction, (text, font) => text.length * font);
  assert.equal(intent.type, 'update');
  const updates = new Map(intent.changes.map(c => [c.id,c.changes]));
  return {...p, objects: p.objects.map(o => ({...o, ...updates.get(o.id)}))};
}

function separate(a: DrawingBox, b: DrawingBox) {
  return a.x >= b.x + b.width || b.x >= a.x + a.width || a.y >= b.y + b.height || b.y >= a.y + a.height;
}

test('branch, crossing, merge, cycle, disconnected and self edges lay out stably in LR and TB', () => {
  const p = graph(10, [[0,1],[0,2],[1,4],[2,3],[3,5],[4,5],[5,6],[6,7],[7,5],[7,8],[8,8]]);
  const original = structuredClone(p);
  for (const dir of ['LR','TB'] as const) {
    const layout = arrange(p,dir), n = layout.objects;
    const axis = dir === 'LR' ? 'x' : 'y', cross = dir === 'LR' ? 'y' : 'x';
    assert.ok(n[0][axis] < n[1][axis] && n[1][axis] < n[4][axis] && n[4][axis] < n[5][axis]);
    assert.ok(n[5][axis] < n[6][axis] && n[6][axis] < n[7][axis] && n[7][axis] < n[8][axis]);
    assert.ok((n[1][cross]-n[2][cross]) * (n[4][cross]-n[3][cross]) > 0, 'straighten crossed adjacent branches');
    for (const a of n) for (const b of n) if (a !== b) assert.ok(separate(a,b));
    assert.deepEqual(arrange(layout,dir), layout);
    assert.deepEqual(p,original);
  }
});

test('rank separation accounts for measured long captions, rotated bounds and wrapped node content', () => {
  const p = graph(2, [[0,1]]);
  const custom = {...p,
    objects: [{...p.objects[0], text: '確認'.repeat(12), rotation: 25}, p.objects[1]],
    connections: [{...p.connections[0], label: '承認'.repeat(25)}]};
  for (const dir of ['LR','TB'] as const) {
    const layout = arrange(custom,dir);
    const box = drawingBounds([layout.objects[0]]), b = layout.objects[1];
    assert.ok(layout.objects[0].height > 100);
    const {label} = routeDrawingConnections(layout, (text,font) => text.length * font)[0];
    assert.ok(dir === 'LR' ? b.x - box.x - box.width > label.width : b.y - box.y - box.height > label.height);
    assert.ok(separate(box,label) && separate(b,label));
    assert.deepEqual(arrange(layout,dir),layout);
  }
});

test('nested groups remain rigid and locked, hidden, and unrelated annotations keep their positions', () => {
  const p = graph(7, [[0,2],[2,3]]);
  const [a,b,c,d,e,f,g] = p.objects;
  const custom = {...p, groups:[{id:'a'}, {id:'b', parentId:'a'}, {id:'c'}],
    layers:[...p.layers,{id:'hidden',name:'Hidden',locked:false,visible:false}],
    objects: [{...a,groupId:'b'}, {...b,groupId:'a',y:100}, c, {...d,groupId:'c'}, {...e,groupId:'c',locked:true},
              {...f,layerId:'hidden'}, {...g,kind:'note' as const}]};
  const layout = arrange(custom);
  const n = layout.objects;
  assert.deepEqual(n.slice(3), custom.objects.slice(3));
  assert.equal(n[0].x+1,n[1].x);
  assert.equal(n[0].y+100,n[1].y);
  assert.ok(n[2].x > n[1].x);
  assert.ok(separate(n[0],d) && separate(n[0],g));
});

test('deep graphs keep finite document coordinates without recursive traversal', () => {
  const p = graph(10_000, Array.from({length:9_999}, (_,i) => [i,i+1]));
  const nodes = arrange(p).objects;
  assert.ok(nodes.every(n => Math.abs(n.x) <= 1e6 && Math.abs(n.y) <= 1e6));
  assert.equal(new Set(nodes.map(n => n.x + '/' + n.y)).size, 10_000);
});

test('layout is one reversible change on the active page, retaining selection, links and other pages', () => {
  const p = graph(5, [[0,1],[0,2],[1,2],[2,1],[1,3],[2,4]]);
  const start = createDrawingState({version:1,pages:[graph(2,[]),p]});
  const switched = applyDrawingIntent(start,{type:'selectPage',id:p.id}).state;
  const selected = applyDrawingIntent(switched,{type:'select',ids:['n0','n1']}).state;
  const result = applyDrawingIntent(selected,layoutDrawing(selected,'LR'));
  assert.ok(result.accepted,result.reason ?? 'layout rejected');
  const laidOut = result.state;
  const {objects,connections} = currentPage(laidOut);
  assert.equal(laidOut.history.past.length,1);
  assert.ok(objects[1].x > objects[0].x && objects[2].x > objects[0].x);
  assert.ok(objects[3].x > Math.max(objects[1].x,objects[2].x) && objects[4].x > Math.max(objects[1].x,objects[2].x));
  assert.deepEqual(laidOut.selection,selected.selection);
  assert.deepEqual(connections,currentPage(selected).connections);
  assert.equal(laidOut.document.pages[0],start.document.pages[0]);
  const repeated = applyDrawingIntent(laidOut,layoutDrawing(laidOut,'LR'));
  assert.equal(repeated.state.history.past.length,1);
  const undo = applyDrawingIntent(laidOut,{type:'undo'});
  assert.ok(undo.accepted);
  assert.deepEqual(undo.state.document,selected.document);
  const redo = applyDrawingIntent(undo.state,{type:'redo'});
  assert.ok(redo.accepted);
  assert.deepEqual(redo.state.document,laidOut.document);
});

test('unbalanced trees reserve a whole subtree and retain facing ports on distant branches', () => {
  const p = graph(100,Array.from({length:99},(_,i)=>[Math.floor(i/3),i+1]));
  for (const dir of ['LR','TB'] as const) {
    const axis = dir === 'LR' ? 'x' : 'y', cross = dir === 'LR' ? 'y' : 'x';
    const size = dir === 'LR' ? 'width' : 'height';
    const layout = arrange(p,dir);
    const routes = routeDrawingConnections(layout);
    for (const [i, route] of routes.entries()) {
      const a = layout.objects[Math.floor(i/3)], b = layout.objects[i+1];
      assert.equal(route.points[0][axis],a[axis]+a[size]);
      assert.equal(route.points.at(-1)![axis],b[axis]);
    }
    const middle = (i: number) => layout.objects[i][cross];
    assert.equal(middle(1),middle(5));
    assert.equal(middle(2),middle(8));
  }
});

test('ten thousand disconnected nodes can be laid out on a narrow page and undone',()=>{
  const p=graph(10000,[]);
  const state=createDrawingState({version:1,pages:[{...p,objects:p.objects.map(o=>({...o,width:450,height:78}))}]});
  for(const dir of ['LR','TB'] as const){
    const after=applyDrawingIntent(state,layoutDrawing(state,dir));
    assert.ok(after.accepted,after.reason??'Edit rejected');
    const nodes=currentPage(after.state).objects;
    assert.equal(new Set(nodes.map(o=>o.x+'/'+o.y)).size,10000);
    assert.ok(nodes.every(o=>o.x>=p.margin&&o.x<1e6&&o.y>=p.margin&&o.y<1e6));
    const undo=applyDrawingIntent(after.state,{type:'undo'});
    assert.ok(undo.accepted);
    assert.deepEqual(undo.state.document,state.document);
  }
});
