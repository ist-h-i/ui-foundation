import assert from 'node:assert/strict';
import {test} from 'node:test';
import {layoutQuality,movement,summarize} from '../../scripts/verification/drawing-layout-comparison.mjs';

const point = (x,y)=>({x,y});
const box = (id,x,y)=>({id,x,y,width:4,height:4});

test('layout quality counts crossing pairs once, including split collinear segments, and separates shared tracks', () => {
  const edges = [
    {from:'a',to:'b',points:[point(0,5),point(5,5),point(10,5)]},
    {from:'c',to:'d',points:[point(5,0),point(5,10),point(6,10),point(6,0)]},
    {from:'e',to:'f',points:[point(1,5),point(4,5)]},
    {from:'g',to:'a',points:[point(9,0),point(9,5)]},
  ];
  assert.deepEqual(layoutQuality([],edges),{nodeOverlaps:0,labelOverlaps:0,edgeCrossings:1,sharedTracks:1,throughNodes:0});
  assert.equal(layoutQuality([],edges.map(e=>({...e,from:'s'}))).edgeCrossings,0);
});

test('layout quality rejects invalid coordinates and counts labels versus labels and nodes, excluding edge endpoints', () => {
  const nodes = [box('a',0,0),box('b',1,1),box('c',5,3)];
  const edges = [
    {from:'a',to:'c',points:[point(-1,2),point(10,2)],label:box('label1',7,3)},
    {from:'a',to:'b',points:[point(-1,3),point(10,3)],label:box('label2',10,3)},
  ];
  assert.deepEqual(layoutQuality(nodes,edges),{nodeOverlaps:1,labelOverlaps:2,edgeCrossings:0,sharedTracks:0,throughNodes:1});
  assert.throws(()=>layoutQuality([box('bad',NaN,0)],[]));
  assert.throws(()=>layoutQuality([],[{points:[point(0,0),point(1,Infinity)]}]));
});

test('movement matches stable IDs, and timing statistics require five finite samples, excluding the warm-up', () => {
  const nodes = [box('a',0,0),box('b',1,1)];
  assert.deepEqual(movement(nodes,[nodes[1],box('a',3,4)]),{moved:1,max:5});
  assert.throws(()=>movement(nodes,[nodes[0]]));
  const samples = [6,2,7,1,3];
  assert.deepEqual(summarize(samples),{samples,p50:3,p95:7});
  assert.throws(()=>summarize([...samples,100]));
  assert.throws(()=>summarize([1,2,3,4,Infinity]));
});
