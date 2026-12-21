import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyPlaybackProjectIntent,createPlaybackWorkspace,parsePlaybackProject,playbackProject,markPlaybackSaved,
 type PlaybackProjectIntent,type PlaybackWorkspace} from '../../templates/angular/playback-project.ts';
import {newDrawingPage,makeDrawingObject} from '../../templates/angular/drawing-model.ts';
import {evaluatePlayback} from '../../templates/angular/playback-model.ts';
function initial(limit=50) {
  const page=newDrawingPage('page');
  const object=makeDrawingObject('rect',page.layers[0].id,{x:10,y:0,width:10,height:10},{id:'r'});
  return createPlaybackWorkspace({version:1,drawing:{version:1,pages:[{...page,objects:[object]}]},
    playback:{version:1,scenes:[{id:'a',name:'A',durationMs:1000,tracks:[{
      id:'move',name:'Motion',target:'r',property:'x',kind:'number',pageId:page.id,
      keys:[{timeMs:0,value:10},{timeMs:1000,value:110}]}]}]}},{limit});
}
function apply(state:PlaybackWorkspace,intent:PlaybackProjectIntent) {
  const result=applyPlaybackProjectIntent(state,intent);
  assert.ok(result.accepted,result.reason??'unexpected rejection');
  return result.state;
}
function selected(limit?:number){return apply(initial(limit),{type:'drawing',action:{type:'select',ids:['r']}});}

test('only Redo restores a key draft target when an edit is reused on a new branch', async t=>{
  const base=initial();
  const scene=base.playback.scenes[0], track=scene.tracks[0];
  const ids={sceneId:scene.id,trackId:track.id};
  const cases=[
    {type:'add-key',...ids,key:{timeMs:500,value:35}},
    {type:'update-key',...ids,timeMs:1000,key:{timeMs:1000,value:80}},
    {type:'add-track',sceneId:scene.id,track:{...track,id:'vertical',property:'y'}},
    {type:'add-scene',sceneId:scene.id,scene:{...scene,id:'new'}},
    {type:'duplicate-scene',sceneId:scene.id,id:'copy',name:'Copy'}
  ] as const;
  for (const edit of cases) await t.test(edit.type,()=>{
    const command={type:'edit',edit} as const;
    const target=(state:PlaybackWorkspace)=>state.playback.scenes.at(-1)!.tracks.at(-1)!.keys[1];
    const created=apply(base,command);
    const undo=apply(created,{type:'undo'});
    assert.equal(target(apply(undo,{type:'redo'})),target(created));
    const branch=apply(undo,command);
    assert.equal(branch.future.length,0);
    assert.deepEqual(target(branch),target(created));
    assert.notEqual(target(branch),target(created));
    assert.equal(branch.playback.scenes[0].tracks[0].keys[0],track.keys[0]);
  });
});

test('deletion needs explicit consent for the affected tracks, restored together',()=>{
  const base=selected();
  const request={type:'drawing',action:{type:'delete'}} as const;
  const declined=applyPlaybackProjectIntent(base,request);
  assert.equal(declined.reason,'linked-tracks');
  assert.equal(declined.state,base);
  const removed=apply(base,{...request,removeTracks:true});
  assert.equal(removed.playback.scenes[0].tracks.length,0);
  assert.equal(removed.drawing.document.pages[0].objects.length,0);
  const restored=apply(removed,{type:'undo'});
  assert.deepEqual(playbackProject(restored),playbackProject(base));
  assert.deepEqual(playbackProject(apply(restored,{type:'redo'})),playbackProject(removed));
});
test('duplicating a shape duplicates its track with remapped ids and offset',()=>{
  const next=apply(selected(),{type:'drawing',action:{type:'duplicate'}});
  const page=next.drawing.document.pages[0];
  const tracks=next.playback.scenes[0].tracks;
  assert.equal(tracks.length,2);
  assert.equal(tracks[1].target,page.objects[1].id);
  assert.equal(tracks[1].keys[1].value,110+page.grid);
  assert.equal(next.past.length,1);
  assert.equal(next.drawing.history.past.length,1);
  const another=apply(next,{type:'drawing',action:{type:'duplicate'}});
  assert.equal(another.drawing.history.past.length,1);
  assert.equal(another.past.length,2);
  assert.equal(another.drawing.history.past[0].afterId,another.drawing.revision);
  const persisted=JSON.stringify(playbackProject(next));
  assert.equal(JSON.stringify(playbackProject(parsePlaybackProject(persisted))),persisted);
  assert.throws(()=>parsePlaybackProject(persisted.replace('"target":"r"','"target":"missing"')));
});
test('keyframe edits use projected coordinates and late saves cannot mark new work clean',()=>{
  const base=selected(1);
  const edited=apply(base,{type:'keyframe',frame:evaluatePlayback(base.playback,500),
    action:{type:'move',dx:5,dy:0,targets:['r']}});
  assert.equal(edited.playback.scenes[0].tracks[0].keys[1].value,65);
  assert.equal(edited.drawing.document,base.drawing.document);
  const more=apply(edited,{type:'edit',edit:{type:'update-scene',sceneId:'a',name:'Edited',durationMs:1500}});
  const done=markPlaybackSaved(more,edited.contentId);
  assert.notEqual(done.savedId,done.contentId);
  assert.equal(done.past.length,1);
  const undo=apply(done,{type:'undo'});
  assert.equal(undo.savedId,undo.contentId);
  assert.equal(applyPlaybackProjectIntent(undo,{type:'undo'}).accepted,false);
  const branch=apply(undo,{type:'edit',edit:{type:'update-scene',sceneId:'a',name:'New',durationMs:1500}});
  assert.notEqual(branch.contentId,done.contentId);
  assert.equal(branch.future.length,0);
  assert.equal(applyPlaybackProjectIntent({...base,maxBytes:1},{type:'edit',
    edit:{type:'update-scene',sceneId:'a',name:'This must be rejected',durationMs:1500}}).accepted,false);
});

test('only an explicit snapshot enters project history, subject to validation and the byte limit',()=>{
  const base=initial();
  const data={version:5,series:{A:[{timeMs:0,sequence:2,value:null,seriesId:'A'}]}};
  const captured=apply(base,{type:'capture',data});
  data.series.A[0].sequence=9;
  assert.equal(captured.data?.series.A[0].sequence,2);
  assert.equal(apply(captured,{type:'undo'}).data,undefined);
  assert.deepEqual(parsePlaybackProject(JSON.stringify(playbackProject(captured))).data,captured.data);
  assert.equal(applyPlaybackProjectIntent({...base,maxBytes:1},{type:'capture',data}).reason,'history-capacity');
  const bad=applyPlaybackProjectIntent(base,{type:'capture',data:{...data,version:-1}});
  assert.equal(bad.accepted,false);
  assert.equal(bad.state,base);
});

test('undo restores content without replacing the current tool, snap preference or clipboard',()=>{
  let state=apply(selected(),{type:'drawing',action:{type:'tool',tool:'rect'}});
  state=apply(state,{type:'drawing',action:{type:'duplicate'}});
  state=apply(state,{type:'drawing',action:{type:'copy'}});
  state=apply(state,{type:'drawing',action:{type:'tool',tool:'select'}});
  state=apply(state,{type:'drawing',action:{type:'snap',enabled:true}});
  const copy=state.drawing.clipboard;
  assert.ok(copy);
  for (const type of ['undo','redo'] as const) {
    state=apply(state,{type});
    assert.equal(state.drawing.clipboard,copy);
    assert.equal(state.drawing.snap,true);
    assert.equal(state.drawing.tool,'select');
  }
});
test('reject malformed data and duplicated live positions atomically',()=>{
  const base=selected();
  const point={seriesId:'A',timeMs:0,sequence:1,value:0};
  for (const rows of [[],[null],new Array(2),[point,{...point,timeMs:{toString:null}}]]) {
    const result=applyPlaybackProjectIntent(base,{type:'capture',data:{version:1,series:{A:rows as never[]}}});
    assert.equal(result.accepted,false);
    assert.equal(result.state,base);
  }
  const project=playbackProject(base);
  const live=createPlaybackWorkspace({...project,playback:{version:1,scenes:project.playback.scenes.map(s=>({...s,
    tracks:s.tracks.map(t=>({...t,seriesId:'A'}))}))}});
  const selectedLive=apply(live,{type:'drawing',action:{type:'select',ids:['r']}});
  const result=applyPlaybackProjectIntent(selectedLive,{type:'drawing',action:{type:'duplicate'}});
  assert.equal(result.reason,'series-position');
  assert.equal(result.state,selectedLive);
});
