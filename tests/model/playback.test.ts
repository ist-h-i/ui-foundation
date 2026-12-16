import {test} from 'node:test';
import assert from 'node:assert/strict';
import {appendPlaybackData, applyPlaybackIntent, evaluatePlayback, initialPlayback,
  playbackDuration, samplePlayback, sceneStart, validatePlayback, type PlaybackTrack} from '../../templates/angular/playback-model.ts';

const linear:PlaybackTrack = {id:'level',target:'item',property:'x',name:'level',kind:'number',
  keys:[{timeMs:0,value:20},{timeMs:4000,value:420}]};
function fixture(...tracks:PlaybackTrack[]) {
  return validatePlayback({version:1,scenes:[
    {id:'first',name:'First',durationMs:4000,tracks},
    {id:'last',name:'Last',durationMs:2000,tracks:[{...linear,id:'other',keys:[{timeMs:0,value:0},{timeMs:2000,value:1}]}]},
  ]});
}

test('absolute sample, reverse, seek and scene endpoints converge without a step accumulator',()=>{
  const doc=fixture(linear);
  const at=(t:number)=>evaluatePlayback(doc,t);
  const play=applyPlaybackIntent(initialPlayback(),{type:'play'},6000);
  const back=applyPlaybackIntent(play,{type:'play',direction:-1},6000);
  assert.equal(playbackDuration(doc),6000);
  assert.equal(sceneStart(doc,'last'),4000);
  assert.deepEqual(at(samplePlayback(play,2000,6000).timeMs),at(samplePlayback(back,4000,6000).timeMs));
  assert.equal(at(2000).samples[0].value,220);
  assert.equal(at(4000).scene.id,'last');
  assert.equal(at(8000).samples[0].value,1);
  assert.deepEqual(at(-4),at(0));
  assert.throws(()=>at(Infinity));
  assert.equal(samplePlayback(play,6000,6000).playing,false);
  const loop=applyPlaybackIntent(play,{type:'loop',loop:{startMs:1000,endMs:3000}},6000);
  assert.equal(loop.timeMs,1000);
  assert.equal(samplePlayback(loop,6300,6000).timeMs,1300);
  assert.equal(samplePlayback({...loop,direction:-1,timeMs:1300},800,6000).timeMs,2500);
  assert.throws(()=>applyPlaybackIntent(play,{type:'loop',loop:{startMs:0,endMs:0}},6000));
  assert.throws(()=>applyPlaybackIntent(play,{type:'speed',speed:NaN},6000));
});
test('60 minutes, 100,000 keys, 10,000 non-sequential seeks preserve absolute position',()=>{
  const keys=Array.from({length:100000},(_,i)=>({timeMs:i*36,value:i*36}));
  const doc=validatePlayback({version:1,scenes:[{id:'s',name:'s',durationMs:3600000,tracks:[{...linear,keys}]}]});
  for(let i=1;i<=10000;i++){
    const t=i*78541%3600000;
    assert.equal(evaluatePlayback(doc,t).samples[0].value,Math.min(t,3599964));
  }
  assert.ok(Object.isFrozen(keys[385]));
});
test('reject conflicting channels, invalid values, duplicate timestamps and unsupported data',()=>{
  assert.throws(()=>fixture(linear,{...linear,id:'other'}));
  for(const keys of [[{timeMs:0,value:Infinity}],[{timeMs:4001,value:1}],[{timeMs:0,value:1},{timeMs:0,value:2}]]){
    assert.throws(()=>fixture({...linear,keys}));
  }
  assert.throws(()=>fixture({...linear,...{code:'return 42'}}));
  assert.throws(()=>fixture({...linear,kind:'color'}));
  assert.throws(()=>validatePlayback({version:1,scenes:[]}));
});
test('interpolation is deterministic for color, numeric curves and discrete states',()=>{
  const color=fixture({...linear,kind:'color',keys:[{timeMs:0,value:'#00000000'},{timeMs:2,value:'#ffffff'}]});
  assert.equal(evaluatePlayback(color,1).samples[0].value,'#80808080');
  for(const curve of ['step','linear','ease','inertia','spring'] as const) {
    const doc=fixture({...linear,keys:[{timeMs:400,value:0,curve},{timeMs:1200,value:10}]});
    const value=(time:number)=>evaluatePlayback(doc,time).samples[0].value;
    assert.equal(value(100),0);assert.equal(value(1200),10);
    const first=value(600);value(1100);assert.equal(value(600),first);
    if(curve==='step')assert.equal(first,0);else assert.ok(Number(first)>0);
  }
  const text=fixture({...linear,kind:'text',keys:[{timeMs:0,value:'review'},{timeMs:100,value:'approved'}]});
  assert.equal(evaluatePlayback(text,99).samples[0].value,'review');
});
test('versioned series keep gaps, older versions and latest corrections without prototype collisions',()=>{
  const point={timeMs:10,sequence:1,seriesId:'__proto__',value:5};
  const doc=fixture({...linear,seriesId:point.seriesId});
  const original=appendPlaybackData(null,[point,{...point,timeMs:20,value:null}]);
  const changed=appendPlaybackData(original,[{...point,sequence:2,value:7},{...point,timeMs:5,value:1}]);
  assert.equal(appendPlaybackData(changed,[point]),changed);
  assert.equal(evaluatePlayback(doc,12,original).samples[0].value,5);
  assert.equal(evaluatePlayback(doc,12,changed).samples[0].value,7);
  assert.equal(evaluatePlayback(doc,22,changed).samples[0].value,null);
  assert.equal(evaluatePlayback(doc,3,changed).samples[0].value,null);
  assert.equal(appendPlaybackData(changed,[{...point,timeMs:60}],2).series[point.seriesId].length,2);
});
