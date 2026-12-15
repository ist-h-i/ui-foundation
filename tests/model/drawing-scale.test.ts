import {test} from 'node:test';
import assert from 'node:assert/strict';
import {drawingExample} from '../fixture-app/drawing-examples.ts';
import {applyDrawingIntent,currentPage,worldPoint,parseDrawing,serializeDrawing,type DrawingIntent,type DrawingState} from '../../.ui/generated/angular/drawing-model.ts';
import {DrawingSceneCache} from '../../.ui/generated/angular/drawing-render.ts';

function edit(state:DrawingState,intent:DrawingIntent){
  const result=applyDrawingIntent(state,intent);
  assert.ok(result.accepted,result.reason??'Edit rejected');
  return result.state;
}

for(const size of [100,1000,10000])for(const mixed of [false,true]){
  test('the complete '+(mixed?'mixed':'rectangle')+' scene stays editable at '+size+' objects',()=>{
    const original=drawingExample('network',size,mixed);
    const cache=new DrawingSceneCache();
    const page=currentPage(original);
    const scene=cache.get(page);
    assert.equal(scene.items.length,size+(mixed?size/10:0));
    if(mixed){
      const labels=scene.items.filter(item=>item.route).map(item=>item.route!.label);
      assert.ok(labels.every(label=>label.y+label.height<=page.height+200),
        'crowded labels must not grow a second scene below the sheet');
      const visible=scene.visible({width:740,height:560},{zoom:.25,x:370-page.width/8,y:280-page.height/8},[]);
      assert.ok(visible.filter(item=>item.object).length>=3);
    }
    for(const item of scene.items){
      assert.ok(item.ink.path.length&&!/NaN|Infinity/.test(item.ink.path));
      if(item.edge){
        assert.ok(scene.byId.get(item.edge.from)?.object);
        assert.ok(scene.byId.get(item.edge.to)?.object);
      }
    }
    const sample=[page.objects[0],page.objects[size/2],page.objects[size-1]];
    for(const o of sample){
      const p=worldPoint(o,{x:.5,y:.5});
      assert.equal(scene.pick(p,0)?.id,o.id);
      assert.ok(scene.visible({width:200,height:200},{x:100-p.x,y:100-p.y,zoom:1},[]).some(item=>item.id===o.id));
    }
    // The neighbourhood lookup must resolve front-to-back ordering, including overlaps.
    if(mixed){
      const lower=page.objects[1],upper=page.objects[2];
      assert.equal(scene.pick({x:upper.x+5,y:upper.y+upper.height/2},0)?.id,upper.id);
      assert.ok(lower.x+lower.width>upper.x);
    }
    const selected=edit(original,{type:'select',ids:sample.map(o=>o.id)});
    const moved=edit(selected,{type:'move',dx:8,dy:9});
    const delta=moved.history.past.at(-1)!;
    assert.equal(delta.before.objects!.length,3);
    assert.equal(delta.after.objects!.length,3);
    assert.ok(delta.bytes<5000);
    const ids=new Set(selected.selection.ids);
    currentPage(moved).objects.forEach((o,i)=>{
      const prior=page.objects[i];
      if(ids.has(o.id))assert.deepEqual(o,{...prior,x:prior.x+8,y:prior.y+9});
      else assert.equal(o,prior);
    });
    const batch=edit(moved,{type:'update',changes:page.objects.map(o=>({id:o.id,changes:{opacity:.35}}))});
    assert.ok(currentPage(batch).objects.every(o=>o.opacity===.35));
    const restored=edit(edit(batch,{type:'undo'}),{type:'undo'});
    assert.deepEqual(restored.document,original.document);
    const redo=edit(edit(restored,{type:'redo'}),{type:'redo'});
    assert.deepEqual(parseDrawing(serializeDrawing(redo.document)),batch.document);
    const deleted=edit(redo,{type:'delete'});
    assert.equal(currentPage(deleted).objects.length,size-3);
    assert.equal(currentPage(deleted).connections.length,mixed?size/10-2:0);
    assert.deepEqual(edit(deleted,{type:'undo'}).document,batch.document);
  });
}
