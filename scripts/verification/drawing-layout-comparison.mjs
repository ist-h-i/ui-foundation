// node --import tsx scripts/verification/drawing-layout-comparison.mjs --output <new.json> [--dagre <directory>]
// Placement only. Both arms receive the same text metrics and use the editor's routing and caption placement.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';
import {arch, cpus, loadavg, platform, release} from 'node:os';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';

const sha = data => createHash('sha256').update(data).digest('hex');
const epsilon = 1e-6;
const overlap = (a,b) => Math.min(a.x+a.width, b.x+b.width) - Math.max(a.x,b.x) > epsilon &&
  Math.min(a.y+a.height, b.y+b.height) - Math.max(a.y,b.y) > epsilon;
const cross = (a,b,c) => (b.x-a.x)*(c.y-a.y) - (b.y-a.y)*(c.x-a.x);
const interval = (a,b,c,d) => Math.min(Math.max(a,b),Math.max(c,d)) - Math.max(Math.min(a,b),Math.min(c,d));

function segments(points) {
  assert.ok(points.length > 1);
  const path = [];
  for (const p of points) {
    assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y));
    const a = path.at(-2), b = path.at(-1);
    if (a && Math.abs(cross(a,b,p)) <= epsilon && (b.x-a.x)*(p.x-b.x)+(b.y-a.y)*(p.y-b.y) >= 0) path.pop();
    path.push(p);
  }
  return path.slice(1).map((p,i) => {
    assert.ok(Math.hypot(p.x-path[i].x,p.y-path[i].y)>epsilon);
    return [path[i],p];
  });
}

// Edges that share a node are excluded. Count an edge pair once per defect, not once per segment.
export function layoutQuality(nodes, edges) {
  let nodeOverlaps = 0, labelOverlaps = 0, edgeCrossings = 0, sharedTracks = 0, throughNodes = 0;
  for (const node of nodes) {
    assert.ok([node.x,node.y,node.width,node.height].every(Number.isFinite) && node.width>0 && node.height>0);
  }
  for (const [i,a] of nodes.entries()) for (const b of nodes.slice(i+1)) if (overlap(a,b)) nodeOverlaps++;
  const occupied = [...nodes];
  const paths = edges.map(e => segments(e.points));
  for (const [i,edge] of edges.entries()) {
    if (edge.label) {
      const label = edge.label;
      assert.ok([label.x,label.y,label.width,label.height].every(Number.isFinite) && label.width>0 && label.height>0);
      for (const box of occupied) if (overlap(box,label)) labelOverlaps++;
      occupied.push(label);
    }
    // The fixed cases use orthogonal connections, so segment/box interior checks are exact.
    for (const node of nodes) {
      if (node.id === edge.from || node.id === edge.to) continue;
      if (paths[i].some(([a,b]) => {
        assert.ok(Math.abs(a.x-b.x)<epsilon || Math.abs(a.y-b.y)<epsilon);
        return Math.abs(a.x-b.x)<epsilon ?
          a.x>node.x+epsilon && a.x<node.x+node.width-epsilon && interval(a.y,b.y,node.y,node.y+node.height)>epsilon :
          a.y>node.y+epsilon && a.y<node.y+node.height-epsilon && interval(a.x,b.x,node.x,node.x+node.width)>epsilon;
      })) throughNodes++;
    }
    for (let j=i+1;j<edges.length;j++) {
      const next = edges[j];
      if ([edge.from,edge.to].some(id => id===next.from || id===next.to)) continue;
      let crosses = false, shares = false;
      for (const [a,b] of paths[i]) for (const [c,d] of paths[j]) {
        const c1 = cross(a,b,c), c2 = cross(a,b,d), c3 = cross(c,d,a), c4 = cross(c,d,b);
        if (c1*c2 < -epsilon && c3*c4 < -epsilon) crosses = true;
        if ([c1,c2,c3,c4].every(v=>Math.abs(v)<epsilon) &&
          Math.max(interval(a.x,b.x,c.x,d.x),interval(a.y,b.y,c.y,d.y))>epsilon) shares = true;
      }
      if (crosses) edgeCrossings++;
      if (shares) sharedTracks++;
    }
  }
  return {nodeOverlaps,labelOverlaps,edgeCrossings,sharedTracks,throughNodes};
}

export function movement(before, after) {
  const byId = new Map(after.map(v => [v.id,v]));
  assert.equal(byId.size, after.length);
  const deltas = before.map(v => {
    const w = byId.get(v.id);
    assert.ok(w);
    const delta = Math.hypot(v.x-w.x,v.y-w.y);
    assert.ok(Number.isFinite(delta));
    return delta;
  });
  return {moved:deltas.filter(x=>x>epsilon).length, max:Math.max(...deltas)};
}

export function summarize(samples) {
  assert.equal(samples.length,5);
  assert.ok(samples.every(n => Number.isFinite(n) && n>=0));
  const sorted = [...samples].sort((a,b)=>a-b);
  return {samples,p50:sorted[2],p95:sorted[4]};
}

function fixtures(model) {
  const make = (name, count, pairs, long=false) => ({
    id: 'page',name,width:1600,height:1000,grid:10,margin:24,groups:[],
    layers:[{id:'base',name:'Base',visible:true,locked:false}],
    objects:Array.from({length:count},(_,i)=>model.makeDrawingObject('node','base',
      {x:i*2,y:i,width:112+(i%3)*16,height:52+(i%2)*12},
      {id:'n'+i, name:'Node '+i, text:long && i%2===0 ? '承認内容と次の担当者を確認'.repeat(3) : '手順'+i})),
    connections:pairs.map(([a,b],i)=>model.makeDrawingConnection('n'+a,'n'+b,'base',
      {id:'e'+i,label:long ? '追加の確認手順を表示'.repeat(3) : i%3===0 ? '確認'+i : ''})),
  });
  return [
    make('branch-merge',8,[[0,1],[0,2],[0,3],[1,6],[2,5],[3,4],[4,7],[5,7],[6,7]]),
    make('cycle',6,[[0,1],[1,2],[2,3],[3,1],[3,4],[4,5]]),
    make('parallel-reverse-self',5,[[0,1],[1,2],[1,2],[2,1],[2,2],[2,3],[3,4]]),
    make('disconnected',9,[[0,1],[0,2],[3,4],[4,5],[6,7]]),
    make('long-captions',5,[[0,1],[0,2],[1,3],[2,3],[3,4]],true),
    make('tree-100',100,Array.from({length:99},(_,i)=>[Math.floor(i/3),i+1])),
  ];
}

async function loadDagre(directory) {
  const file = name => resolve(directory, name);
  const pkg = JSON.parse(await readFile(file('package.json'),'utf8'));
  assert.equal(pkg.name,'@dagrejs/dagre');
  assert.equal(pkg.version,'3.1.1');
  const entry = file('dist/dagre.esm.js');
  const {default: dagre} = await import(pathToFileURL(entry).href);
  return {dagre, manifest:{name:pkg.name,version:pkg.version,sha256:sha(await readFile(entry)),dependencies:pkg.dependencies}};
}

async function main() {
  const {values} = parseArgs({options:{output:{type:'string'},dagre:{type:'string'}}});
  assert.ok(values.output,'--output <new.json> is required');
  const external = values.dagre ? await loadDagre(values.dagre) : null;
  const {layoutDrawing} = await import('../../templates/angular/drawing-layout.ts');
  const {connectionLabelSize,measuredDrawingPage,routeDrawingConnections} = await import('../../templates/angular/drawing-connections.ts');
  const model = await import('../../templates/angular/drawing-model.ts');
  const pages = fixtures(model);
  const result = {
    generatedAt:new Date().toISOString(), loadAverage:loadavg(), node:process.version, platform:platform(), release:release(), arch:arch(), cpu:cpus()[0].model,
    sources:{}, reference:external?.manifest ?? null, inputs:sha(JSON.stringify(pages)),
    protocol:{warmups:1,samples:5, unit:'ms', measure:'one em per character', renderer:'shared orthogonal routes',
      scope:'text measurement, placement and update production, excluding history, edge routing, comparisons and rendering'},
    cases:[],
  };
  for (const name of ['drawing-layout','drawing-connections','drawing-geometry','drawing-document','drawing-model','drawing-selection']) {
    result.sources[name] = sha(await readFile(new URL('../../templates/angular/'+name+'.ts',import.meta.url)));
  }
  result.sources.script = sha(await readFile(new URL(import.meta.url)));
  const measure = (text,size) => Array.from(text).length*size;
  const methods = {foundation:(state,dir) => layoutDrawing(state,dir,measure)};
  if (external) methods.dagre = (state,dir) => {
    const page = measuredDrawingPage(model.currentPage(state),measure);
    const {dagre} = external;
    const graph = new dagre.graphlib.Graph({directed:true,multigraph:true})
      .setGraph({rankdir:dir,nodesep:40,ranksep:56,marginx:24,marginy:24});
    for (const o of page.objects) graph.setNode(o.id,{width:o.width,height:o.height});
    for (const edge of page.connections) graph.setEdge(edge.from,edge.to,{...connectionLabelSize(edge.label,measure),labelpos:'c'},edge.id);
    dagre.layout(graph);
    return {type:'update',changes:page.objects.map(o=>{
      const p = graph.node(o.id);
      return {id:o.id,changes:{x:p.x-o.width/2,y:p.y-o.height/2,height:o.height}};
    })};
  };
  for (const page of pages) for (const dir of ['LR','TB']) {
    const input = model.createDrawingState({version:1,pages:[page]});
    const modes = Object.keys(methods);
    const records = Object.fromEntries(modes.map(key=>[key,{samples:[]}]));
    // Alternate execution order each round. The warm-up is excluded from quantiles.
    for (let round=0;round<=5;round++) for (const key of round%2 ? [...modes].reverse() : modes) {
      const own = records[key];
      const start = performance.now();
      const intent = methods[key](input,dir);
      const elapsed = performance.now()-start;
      if (round) own.samples.push(elapsed);
      else own.warmup = elapsed;
      if (round) assert.deepEqual(intent,own.intent);
      else own.intent = intent;
    }
    const apply = (state,intent) => {
      const next = model.applyDrawingIntent(state,intent);
      assert.ok(next.accepted,next.reason);
      const out = model.currentPage(next.state);
      assert.deepEqual(out.connections,page.connections);
      assert.deepEqual(out.objects.map(o=>o.id),page.objects.map(o=>o.id));
      return next.state;
    };
    for (const key of modes) {
      const own = records[key];
      const state = apply(input,own.intent), layout = model.currentPage(state);
      const repeated = model.currentPage(apply(state,methods[key](state,dir)));
      const routes = routeDrawingConnections(layout, measure);
      assert.equal(routes.length,page.connections.length);
      const nodes = new Map(layout.objects.map(o=>[o.id,o]));
      function onBoundary(point,id) {
        const o = nodes.get(id);
        const dx = Math.abs(point.x-o.x-o.width/2)-o.width/2, dy = Math.abs(point.y-o.y-o.height/2)-o.height/2;
        assert.ok(Math.abs(Math.max(dx,dy))<=epsilon,'misplaced endpoint on '+id);
      }
      const quality = layoutQuality(layout.objects,routes.map((route,i)=>{
        const e = layout.connections[i];
        assert.equal(route.id,e.id);
        onBoundary(route.points[0],e.from);
        onBoundary(route.points.at(-1),e.to);
        return {from:e.from,to:e.to,points:route.points,label:e.label ? route.label : undefined};
      }));
      result.cases.push({name:page.name,direction:dir,method:key,nodes:page.objects.length,edges:page.connections.length,
        quality, repeat:movement(layout.objects,repeated.objects), warmupMs:own.warmup, ms:summarize(own.samples)});
    }
  }
  assert.equal(result.inputs,sha(JSON.stringify(pages)));
  await writeFile(values.output,JSON.stringify(result,null,2)+'\n',{flag:'wx'});
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) await main();
