import assert from 'node:assert/strict';
import {test} from 'node:test';
import {validatePlayback, evaluatePlayback, type PlaybackDocument, type PlaybackTrack} from '../../templates/angular/playback-model.ts';
import {applyPlaybackEdit, keyEditApplied, type PlaybackEdit} from '../../templates/angular/playback-editor-model.ts';

const motion: PlaybackTrack = {
  id: 't', name: 'Move', property: 'x', target: 'node', pageId: 'a', kind: 'number',
  keys: [{timeMs: 0, value: 3}, {timeMs: 5, value: 4}, {timeMs: 8, value: 9}],
};
const ids = {sceneId: 's', trackId: 't'};
const documentOf = (track = motion) => validatePlayback({
  version: 1, scenes: [{id: 's', name: 'Origin', durationMs: 10, tracks: [track]}]
});
const times = (doc: PlaybackDocument) => doc.scenes[0].tracks[0].keys.map(k => k.timeMs);

test('scene edits keep the original immutable and avoid truncation or losing the last scene', () => {
  const doc = documentOf();
  assert.throws(() => applyPlaybackEdit(doc, {...ids, type:'remove-scene'}), /last-scene/);
  assert.throws(() => applyPlaybackEdit(doc, {...ids, type:'update-scene', name:'New', durationMs:7}), /shortened/);
  assert.throws(() => applyPlaybackEdit(doc, {...ids, type:'move-scene', delta:-1}), /position/);
  const second = applyPlaybackEdit(doc, {...ids, type:'duplicate-scene', name:'Two', id:'s2'});
  const longer = applyPlaybackEdit(second, {sceneId:'s2', type:'update-scene', name:'Other', durationMs:25});
  const first = applyPlaybackEdit(longer, {sceneId:'s2', type:'move-scene', delta:-1});
  assert.equal(evaluatePlayback(first,24).scene.name, 'Other');
  assert.equal(evaluatePlayback(first,25).scene.name, 'Origin');
  assert.equal(second.scenes[1].durationMs,10);
  assert.deepEqual(applyPlaybackEdit(first, {sceneId:'s2', type:'remove-scene'}), doc);
  const added = applyPlaybackEdit(doc,{...ids,type:'add-scene',scene:{id:'new',name:'Empty',durationMs:10,tracks:[]}});
  assert.equal(added.scenes[1].tracks.length,0);
  assert.equal(doc.scenes.length,1);
});

test('track identity includes the drawing page, hiding is reversible, and locked keys cannot be moved', () => {
  const doc = documentOf();
  const command:PlaybackEdit = {...ids, type:'add-track', track: {...motion, id:'second'}};
  assert.throws(() => applyPlaybackEdit(doc,command), /duplicate-track/);
  const added = applyPlaybackEdit(doc, {...command, track: {...command.track, pageId:'b'}});
  const shifted = applyPlaybackEdit(added,{...ids,type:'move-track',delta:1});
  assert.equal(shifted.scenes[0].tracks[0].pageId, 'b');
  const hidden = applyPlaybackEdit(shifted,{...ids,type:'update-track',property:'hidden',value:true});
  assert.equal(evaluatePlayback(hidden,0).samples.length,1);
  const locked = applyPlaybackEdit(hidden,{...ids,type:'update-track',property:'locked',value:true});
  for (const edit of [
    {type:'remove-track'}, {type:'move-keys',times:[0],deltaMs:1}, {type:'remove-keys',times:[0,5]},
    {type:'update-key',timeMs:5,key:{timeMs:3,value:4}}
  ] as const) assert.throws(() => applyPlaybackEdit(locked,{...ids,...edit}), /locked/);
  const unlocked = applyPlaybackEdit(locked,{...ids,type:'update-track',property:'locked',value:false});
  assert.equal(applyPlaybackEdit(unlocked,{...ids,type:'remove-track'}).scenes[0].tracks.length,1);
  assert.throws(() => applyPlaybackEdit(documentOf({...motion, seriesId:'incoming'}),
    {...ids,type:'remove-keys',times:[5]}), /read-only/);
});

test('movement of a group is atomic even when a destination is the former time of another selected key', () => {
  const doc = documentOf();
  const move:PlaybackEdit = {...ids, type:'move-keys', times:[0,5], deltaMs:5};
  assert.deepEqual(times(applyPlaybackEdit(doc,move)), [5,8,10]);
  assert.equal(applyPlaybackEdit(doc,{...move,deltaMs:0}),doc);
  assert.throws(() => applyPlaybackEdit(doc,{...move,deltaMs:3}), /collision/);
  assert.throws(() => applyPlaybackEdit(doc,{...move,deltaMs:6}), /position/);
  assert.throws(() => applyPlaybackEdit(doc,{...move,deltaMs:0.2}), /position/);
  assert.throws(() => applyPlaybackEdit(doc,{...move,times:[0,1]}), /key/);
  assert.throws(() => applyPlaybackEdit(doc,{...move,times:[5,5]}), /key/);
  assert.throws(() => applyPlaybackEdit(doc,{...ids,type:'remove-keys',times:[0,5,8]}), /last-key/);
  assert.throws(() => applyPlaybackEdit(doc,{...move,type:'duplicate-keys'}), /collision/);
  const duplicated = applyPlaybackEdit(doc,{...move,type:'duplicate-keys',deltaMs:1});
  assert.deepEqual(times(duplicated), [0,1,5,6,8]);
  assert.deepEqual(applyPlaybackEdit(duplicated,{...ids,type:'remove-keys',times:[1,6]}), doc);
  assert.deepEqual(times(doc), [0,5,8]);
});

test('an invalid inspector value or a colliding time cannot overwrite a previous key', () => {
  const doc = documentOf();
  const edit:PlaybackEdit = {...ids,type:'update-key',timeMs:5,key:{timeMs:3,value:42,curve:'step'}};
  assert.throws(() => applyPlaybackEdit(doc,{...edit,key:{timeMs:0,value:1}}), /collision/);
  assert.throws(() => applyPlaybackEdit(doc,{...edit,key:{timeMs:5,value:'42'}}), /key-value/);
  const changed = applyPlaybackEdit(doc,edit);
  assert.equal(evaluatePlayback(changed,7).samples[0].value,42);
  const key={timeMs:6,value:2};
  const inserted=applyPlaybackEdit(changed,{...ids,type:'add-key',key});
  assert.equal(evaluatePlayback(inserted,6).samples[0].value,2);
  assert.throws(() => applyPlaybackEdit(inserted,{...ids,type:'add-key',key}), /collision/);
  assert.deepEqual(times(doc),[0,5,8]);
});

test('selection follows only the affected keys of an adopted edit', () => {
  const doc = documentOf(), original = doc.scenes[0];
  const apply = (command: PlaybackEdit) => applyPlaybackEdit(doc,command).scenes[0];
  const group = {...ids,type:'move-keys',times:[0,5],deltaMs:5} as const;
  assert.equal(keyEditApplied(original,apply(group),group),true);
  const move = {...group,deltaMs:1};
  const copy = {...move,type:'duplicate-keys'} as const;
  const shifted = apply(move), duplicated = apply(copy);
  assert.equal(keyEditApplied(original,duplicated,copy),true);
  assert.equal(keyEditApplied(original,duplicated,move),false);
  assert.equal(keyEditApplied(original,shifted,copy),false);
  assert.equal(keyEditApplied(original,apply({...move,times:[0]}),move),false);
  const key = {timeMs:3,value:4,curve:'step'} as const;
  const add = {...ids,type:'add-key',key} as const;
  const update = {...ids,type:'update-key',timeMs:5,key} as const;
  const remove = {...ids,type:'remove-keys',times:[0,5]} as const;
  assert.equal(keyEditApplied(original,apply(add),add),true);
  assert.equal(keyEditApplied(original,apply(update),update),true);
  assert.equal(keyEditApplied(original,apply(add),update),false);
  assert.equal(keyEditApplied(original,apply({...update,key:{...key,curve:'ease'}}),update),false);
  assert.equal(keyEditApplied(original,apply({...update,key:{...key,value:2}}),update),false);
  assert.equal(keyEditApplied(original,apply(remove),remove),true);
  assert.equal(keyEditApplied(original,apply({...remove,times:[0]}),remove),false);
  assert.equal(keyEditApplied(original,{...shifted,id:'other'},move),false);
  const concurrent = applyPlaybackEdit(applyPlaybackEdit(doc,move),add).scenes[0];
  assert.equal(keyEditApplied(original,concurrent,move),true);
});
