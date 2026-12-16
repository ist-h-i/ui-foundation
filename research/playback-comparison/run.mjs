import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {build, version as esbuild} from 'esbuild';

assert(process.argv[2], 'Pass the phase 1 research/dynamic-ui directory');
const lab = resolve(process.argv[2]);
const angular = resolve(import.meta.dirname, '../../templates/angular');
const digest = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const packages = {animejs:'5.0.1', '@motion-canvas/core':'3.17.2', 'chroma-js':'2.4.2'};
for (const [name, version] of Object.entries(packages)) {
  assert.equal(JSON.parse(readFileSync(resolve(lab, 'node_modules', name, 'package.json'))).version, version);
}
const sha256 = {runner:digest(import.meta.filename)};
for (const file of ['package-lock.json', 'src/playback/external.ts', 'src/playback/model.ts']) {
  sha256['phase1/' + file] = digest(resolve(lab, file));
}
for (const file of ['playback-model.ts', 'motion-model.ts', 'playback-types.ts']) {
  sha256[file] = digest(resolve(angular, file));
}

// Match the phase 1 bundler's module resolution without writing a bundle or changing product dependencies.
const bundle = await build({bundle:true, write:false, format:'esm', platform:'node',
  stdin:{resolveDir:lab, contents:`
    export {externalScene} from './src/playback/external.ts';
    export {createTimeline} from 'animejs';
    export {PlaybackManager, PlaybackStatus, startPlayback, endPlayback, threads, all, chain, tween} from '@motion-canvas/core';
    export {validatePlayback, evaluatePlayback} from ${JSON.stringify(resolve(angular, 'playback-model.ts'))};
  `}});
const {externalScene, createTimeline, PlaybackManager, PlaybackStatus, startPlayback, endPlayback,
  threads, all, chain, tween, validatePlayback, evaluatePlayback} =
  await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64'));

// Each entry specifies start time, value and curve to the next point.
const duration = 4000;
const tracks = {
  x: [[0,20], [4000,420]],
  units: [[0,0], [4000,100]],
  lift: [[0,0], [737,150], [1573,150], [1821,-60], [4000,0]],
  level: [[0,10], [503,10,'ease'], [1267,95,'ease'], [3000,20], [4000,20]],
  phase: [[0,0,'step'], [2011,100,'step'], [3513,0,'step'], [4000,0]],
};
// Independent piecewise equations. No key lookup, engine calls or rounding of displayed values.
function reference(t) {
  const smooth = p => 3*p**2 - 2*p**3;
  return {
    x:20+t/10, units:t/40,
    lift:t<737 ? 150*t/737 : t<1573 ? 150 : t<1821 ? 150-210*(t-1573)/248 : -60*(4000-t)/2179,
    level:t<503 ? 10 : t<1267 ? 10+85*smooth((t-503)/764) : t<3000 ? 95-75*smooth((t-1267)/1733) : 20,
    phase:t>=2011 && t<3513 ? 100 : 0,
  };
}
const doc = validatePlayback({version:1, scenes:[{id:'s', name:'s', durationMs:duration,
  tracks:Object.entries(tracks).map(([id, points]) => ({
    id, name:id, target:'object', property:id, kind:'number',
    keys:points.map(([timeMs,value,curve]) => ({timeMs,value,curve})),
  }))}]});
function foundation(t) {
  return Object.fromEntries(evaluatePlayback(doc,t).samples.map(({track,value}) => [track.id,value]));
}

const ease = {linear:p=>p, ease:p=>p*p*(3-2*p), step:p=>Number(p>=1)};
function intervals(points, make) {
  return points.slice(1).map(([end,to],i) => {
    const [start,from,curve='linear'] = points[i];
    return make(end-start,from,to,ease[curve]);
  });
}
function animeScene() {
  const state = {};
  const timeline = createTimeline({autoplay:false});
  for (const [id,points] of Object.entries(tracks)) {
    state[id] = points[0][1];
    timeline.add(state,{[id]:intervals(points,(duration,from,to,ease) => ({duration,from,to,ease}))},0);
  }
  assert.equal(timeline.duration,duration);
  return {timeline,current:()=>state};
}

// Extend the phase 1 frame cache to parallel sequences. Hold discrete channels until the next sample.
function motionCanvas(fps) {
  const manager = new PlaybackManager();
  manager.fps = fps;
  const scope = new PlaybackStatus(manager);
  const frames = [], state = {};
  const last = duration*fps/1000;
  startPlayback(scope);
  try {
    const sequence = threads(function*() {
      yield* all(...Object.entries(tracks).map(([id,points]) =>
        chain(...intervals(points,(ms,from,to,curve) =>
          tween(ms/1000,p => {state[id] = from+(to-from)*curve(p)})))));
    });
    for (const _ of sequence) {
      frames.push({...state});
      assert(++manager.frame <= last+1, 'Unexpected generator duration');
    }
    // A fractional remainder in the engine clock can cause one extra yield at the endpoint.
    assert(manager.frame >= last);
    frames[last] = {...state};
  } finally {
    endPlayback(scope);
  }
  return t => {
    const frame = t*fps/1000, i = Math.floor(frame);
    const a = frames[i], b = frames[Math.min(i+1,last)];
    return Object.fromEntries(Object.keys(tracks).map(id =>
      [id, id==='phase' ? a[id] : a[id]+(b[id]-a[id])*(frame-i)]));
  };
}

const forward = Array.from({length:duration+1},(_,i)=>i);
const samples = {
  forward, reverse:forward.toReversed(),
  turns:[2000,2040,2090,2040,2000,1960,2000,2000,1310,1310,3000,3512,3513,3512,2011,2010,2011,0,4000],
  seek:forward.map(i=>i*137 % forward.length),
};
assert.equal(new Set(samples.seek).size,forward.length);
const tolerance = 1;
function compare(at, channels=Object.keys(tracks)) {
  const first = new Map();
  const errors = Object.fromEntries(channels.map(id => [id,{max:0,over:0,distinctOver:0}]));
  let historyDelta = 0;
  for (const times of Object.values(samples)) {
    for (const t of times) {
      const values = at(t), expected = reference(t);
      const initial = !first.has(t);
      if (initial) first.set(t,{...values});
      for (const id of channels) {
        assert(Number.isFinite(values[id]), 'Missing value for '+id+' at '+t);
        const delta = Math.abs(expected[id]-values[id]), row = errors[id];
        if (delta > tolerance) {
          row.over++;
          if (initial) row.distinctOver++;
        }
        if (delta > row.max) Object.assign(row,{max:delta,atMs:t,expected:expected[id],actual:values[id]});
        historyDelta = Math.max(historyDelta,Math.abs(first.get(t)[id]-values[id]));
      }
    }
  }
  return {historyDelta,errors};
}
function compareTimeline({timeline,current}, channels) {
  try {
    return compare(t => {timeline.seek(t,true); return current()},channels);
  } finally {
    timeline.cancel();
  }
}

const results = {
  phase1Combined:compareTimeline(externalScene(),['x','units']),
  foundation:compare(foundation),
  anime:compareTimeline(animeScene()),
  motionCanvas60:compare(motionCanvas(60)),
  motionCanvas240:compare(motionCanvas(240)),
};
const counts = Object.fromEntries(Object.entries(samples).map(([key,times])=>[key,times.length]));
console.log(JSON.stringify({node:process.version,esbuild,packages,sha256,counts,tolerance,results},null,2));
assert.equal(results.foundation.historyDelta,0);
for (const row of Object.values(results.foundation.errors)) assert.equal(row.over,0);
