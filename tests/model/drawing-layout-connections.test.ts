import assert from 'node:assert/strict';
import {test} from 'node:test';
import {DrawingLabelCache, measuredDrawingPage, routeDrawingConnections, wrapDrawingText} from '../../templates/angular/drawing-connections';
import type {DrawingBox, DrawingConnection, DrawingObject, DrawingPage, DrawingPoint} from '../../templates/angular/drawing-types';

function node(id: string, x: number, props: Partial<DrawingObject> = {}): DrawingObject {
  return {
    id, name: id, layerId: 'base', x, y: 20, width: 100, height: 60, kind: 'node', text: '',
    fontSize: 16, align: 'center', fill: '#ffffff', stroke: '#000000', strokeWidth: 1, opacity: 1, rotation: 0, ...props,
  };
}

function page(objects: DrawingObject[], ...edges: Partial<DrawingConnection>[]): DrawingPage {
  return {
    id: 'p', name: 'p', width: 1200, height: 900, margin: 12, grid: 10, groups: [], objects,
    layers: [{id: 'base', name: '', visible: true, locked: false}, {id: 'hidden', name: '', visible: false, locked: false}],
    connections: edges.map((overrides, i) => ({
      id: 'e' + i, layerId: 'base', from: 'a', to: 'b', start: 'auto', end: 'auto', route: 'orthogonal',
      startMarker: 'none', endMarker: 'arrow', stroke: '#000000', strokeWidth: 2, label: '', ...overrides,
    })),
  };
}

const textWidth = (text: string, size: number) => Array.from(text).length * size;
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, a + ' ≠ ' + b);
function point(a: DrawingPoint, x: number, y: number) { close(a.x, x); close(a.y, y); }
function touches(a: DrawingBox, b: DrawingBox) {
  return a.x <= b.x + b.width && a.x + a.width >= b.x && a.y <= b.y + b.height && a.y + a.height >= b.y;
}

test('measurement preserves line breaks, graphemes, input objects, and uses the supplied font widths', () => {
  assert.deepEqual(wrapDrawingText('承認中\r\n\n完了', 32, 16, textWidth), ['承認', '中', '', '完了']);
  assert.deepEqual(wrapDrawingText('👩🏾‍🔧e\u0301b', 1, 16, textWidth), ['👩🏾‍🔧', 'e\u0301', 'b']);
  assert.deepEqual(wrapDrawingText('AA BB', 30, 10, textWidth), ['AA ', 'BB']);
  assert.throws(()=>wrapDrawingText('x',10,10,()=>NaN),/measurement/);
  const p = page([node('a', 16, {width: 40, text: '1234567'}), node('b', 400)], {});
  const measured = measuredDrawingPage(p, textWidth);
  assert.equal(p.objects[0].height, 60);
  assert.equal(measured.objects[0].height, 88);
  assert.equal(measured.objects[1], p.objects[1]);
  assert.equal(measuredDrawingPage(measured, textWidth), measured);
  point(routeDrawingConnections(measured, textWidth)[0].points[0], 56, 64);
});

test('ports follow the rotated local box, ellipses and polygons clip straight lines on the true outline', () => {
  const rotated = node('a', 20, {rotation: 90}), target = node('b', 300);
  const [explicit] = routeDrawingConnections(page([rotated, target], {start: 'right', end: 'top'}));
  point(explicit.points[0], 70, 100);
  point(explicit.points.at(-1)!, 350, 20);
  const [auto] = routeDrawingConnections(page([rotated, target], {}));
  point(auto.points[0], 100, 50);
  const [sloped] = routeDrawingConnections(page([node('a', 20, {kind: 'ellipse'}), {...target, y: 110}], {route: 'line'}));
  const {x,y} = sloped.points[0];
  close(((x - 70) / 50) ** 2 + ((y - 50) / 30) ** 2, 1);
  const [triangle] = routeDrawingConnections(page([node('a', 20, {kind: 'triangle'}), target], {route: 'line'}));
  point(triangle.points[0], 95, 50);
});

test('forward, reverse, parallel, touching and self routes retain visible segments and inward arrow tips', () => {
  const p = page([node('a', 16), node('b', 116)], {}, {from: 'b', to: 'a'}, {}, {to: 'a'}, {to: 'a'});
  const original = structuredClone(p), routes = routeDrawingConnections(p);
  for (const {points, endMarker, startMarker, path} of routes) {
    assert.match(path, /^M/);
    assert.ok(points.some(({y}) => y > 80));
    assert.deepEqual(startMarker, []);
    assert.deepEqual(endMarker[0], points.at(-1));
    assert.equal(endMarker.length, 3);
    const [tip, a, b] = endMarker, last = points.at(-2)!;
    const dx = tip.x - last.x, dy = tip.y - last.y;
    assert.ok(dx * (tip.x - (a.x + b.x) / 2) + dy * (tip.y - (a.y + b.y) / 2) > 0);
    for (let i = 1; i < points.length; i++) {
      assert.notDeepEqual(points[i], points[i-1]);
      assert.ok(points[i].x === points[i-1].x || points[i].y === points[i-1].y);
    }
  }
  assert.deepEqual(p, original);
  assert.equal(new Set(routes.map(r => r.path)).size, 5);
  const regular = routeDrawingConnections(page([node('a', 16), node('b', 350)], {}, {from: 'b', to: 'a'}, {}));
  assert.equal(new Set(regular.map(r => r.points.map(p => p.y).join(','))).size, 3);
});

test('curves have matching samples, endpoint markers and no hidden or dangling endpoints', () => {
  const nodes = [node('a', 10), node('b', 400, {y: 120}), node('c', 600, {layerId: 'hidden'})];
  const routes = routeDrawingConnections(page(nodes,
    {route: 'curve', startMarker: 'arrow', endMarker: 'dot'}, {to: 'c'}, {layerId: 'hidden'}, {to: 'missing'}));
  assert.equal(routes.length, 1);
  const route = routes[0];
  assert.ok(route.points.length > 8);
  assert.match(route.path, /C/);
  assert.equal(route.startMarker.length, 3);
  assert.deepEqual(route.startMarker[0], route.points[0]);
  assert.ok(route.endMarker.length > 6);
  assert.ok(route.points.every(p => Number.isFinite(p.x + p.y)));
});

test('measured captions stay clear of tall nodes and each other, with leaders for displaced captions', () => {
  const objects = [node('a', 15), node('b', 220, {height: 130}), node('c', 145, {width: 30, height: 1700})];
  const label = '経理の承認'.repeat(8);
  const routes = routeDrawingConnections(page(objects, {route:'line',label}, {route:'line',label}, {route:'line',label}, {to: 'a', label}), textWidth);
  const occupied: DrawingBox[] = [...objects];
  for (const route of routes) {
    const box = route.label;
    assert.ok(box.width > 0 && box.height > 35);
    assert.ok(occupied.every(other => !touches(other, box)));
    occupied.push(box);
    assert.equal(route.leader.length, 2);
  }
});

test('orthogonal automatic ports turn past intervening objects, and explicitly chosen sides are preserved', () => {
  const objects = [node('a',30),node('b',470),node('c',250)];
  const [detour] = routeDrawingConnections(page(objects,{from:'b',to:'a'}));
  assert.ok(detour.points.some(p => p.y<20 || p.y>80));
  for (let i=1;i<detour.points.length;i++) {
    const a=detour.points[i-1],b=detour.points[i];
    assert.ok(Math.max(a.x,b.x)<250 || Math.min(a.x,b.x)>350 || Math.max(a.y,b.y)<20 || Math.min(a.y,b.y)>80);
  }
  const [explicit] = routeDrawingConnections(page(objects,{start:'right',end:'left'}));
  point(explicit.points[0],130,50);
  point(explicit.points.at(-1)!,470,50);
});

test('coincident endpoints, identical ports and mixed routes stay finite and retain visible markers', () => {
  const objects = [node('a',20),node('b',20)];
  for (const route of ['line','curve','orthogonal'] as const) {
    const routes = routeDrawingConnections(page(objects,{route}, {route,start:'right',end:'right',to:'a'},
      {route, startMarker:'dot',endMarker:'none'}));
    assert.ok(routes.every(r=>r.points.length>2 && r.points.every(p=>Number.isFinite(p.x+p.y))));
    assert.equal(routes[2].startMarker.length,16);
    assert.equal(routes[2].endMarker.length,0);
    assert.ok(routes[1].points.some(p=>p.x>120));
    if (route === 'curve') for (const r of routes) assert.match(r.path,/C/);
  }
});

test('same-side ports retain an exterior route on both ends', () => {
  const objects = [node('a',20),node('b',300)];
  const [r] = routeDrawingConnections(page(objects,{start:'right',end:'right'}));
  point(r.points[0],120,50);
  point(r.points.at(-1)!,400,50);
  assert.ok(r.points[1].x>120 && r.points[1].x<300);
  assert.ok(r.points.at(-2)!.x>400);
  assert.ok(r.points.some(p=>p.y>80));
});

test('long captions do not reshape circles and open paths, whose ports touch the path',()=>{
  const b=node('b',0,{y:320});
  for(const kind of ['circle','line','arrow','polyline','freehand','bezier'] as const){
    const a=node('a',0,{kind,height:100,text:'あ'.repeat(50)});
    const measured=measuredDrawingPage(page([a,b],{start:'bottom'}));
    assert.equal(measured.objects[0].height,100);
    const {points}=routeDrawingConnections(measured)[0];
    if(kind==='line'||kind==='arrow')assert.deepEqual(points[0],{x:50,y:70});
    if(kind==='circle')assert.deepEqual(points[0],{x:50,y:120});
  }
});

test('moving obstacles invalidate the exact label search, including previous labels and crowded fallbacks',()=>{
  const cache=new DrawingLabelCache();
  for(let step=0;step<70;step++){
    const objects=[node('a',20),node('b',700),node('c',355,{y:step%5===0?310:step*3})];
    if(step%4)objects.push(node('d',210,{height:210}));
    for(let i=0;i<40;i++)objects.push(node('o'+i,110+i*10,{y:step%6===1?step*12:90}));
    const sheet=page(objects,...Array.from({length:12},(_,i)=>({
      label:'Label '+(i===0?step:i),to:i%4?'b':'c',layerId:step%7===0 && i===1?'hidden':'base'
    })));
    const input={...sheet,margin:step%6<3?12:8};
    assert.deepEqual(routeDrawingConnections(input,undefined,cache),routeDrawingConnections(input),'step '+step);
  }
});

test('forward and feedback tracks can clear the same obstacle on opposite sides',()=>{
  const p=page([node('a',16),node('b',212),node('c',646),node('d',436)],
    {from:'b',to:'c',label:'Approved'},{from:'d',to:'a',label:'Return'});
  const [forward,feedback]=routeDrawingConnections(p);
  assert.ok(forward.label.y+forward.label.height < 20);
  assert.ok(feedback.label.y > 80);
});
