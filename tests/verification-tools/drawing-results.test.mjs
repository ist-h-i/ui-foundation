import assert from 'node:assert/strict';
import test from 'node:test';
import {meetsDrawingBudget,drawingResults} from '../../scripts/verification/drawing-results.mjs';

test('the native performance budget covers both smaller scenes and excludes the reference and scale probe',()=>{
  for(const renderer of ['svg','canvas','konva'])for(const count of [100,1000,10000]){
    const check=(frame,response)=>meetsDrawingBudget({renderer,count,summary:{frame:{p95:frame},response:{p95:response}}});
    const required=renderer!=='konva' && count!==10000;
    assert.equal(check(34,100),required?true:null);
    assert.equal(check(34.01,40),required?false:null);
    assert.equal(check(30,101),required?false:null);
  }
});

test('partial and rehearsal runs cannot satisfy the full comparison',()=>{
  const partial={complete:true,kind:'comparison',external:{name:'konva'},runs:[]};
  assert.throws(()=>drawingResults(partial));
  assert.throws(()=>drawingResults({...partial,kind:'quick',runs:Array(18).fill({})}));
  assert.throws(()=>drawingResults({...partial,runs:Array(18).fill({renderer:'canvas'})}),/Missing/);
});
