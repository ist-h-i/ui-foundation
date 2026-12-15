import assert from 'node:assert/strict';
import {test} from 'node:test';
import {durationMs, interpolate, revealHeights, samples} from '../../templates/angular/motion-model.ts';

test('motion accepts finite token durations in seconds or milliseconds and skips zero',()=>{
  for(const [raw,ms] of [['180ms',180],[' 0.18s ',180],['.5s',500],['0s',0],['10.5ms',10.5]] as const){
    assert.equal(durationMs(raw),ms);
  }
  for(const raw of ['', '100', '-1ms', '12ms;', 'auto', '0x10s', 'Infinityms', 'NaNs', '9'.repeat(400)+'s']){
    assert.equal(durationMs(raw),null);
  }
});
test('a fixed normalized spring overshoots, damps and reaches the target without a deadline jump',()=>{
  const p=(ms:number)=>interpolate('spring',ms,1000);
  const values=Array.from({length:1001},(_,i)=>p(i));
  assert.equal(p(0),0);
  assert.equal(p(1000),1);
  assert.ok(Math.max(...values)>1.01&&Math.max(...values)<1.1);
  assert.ok(values.every(n=>Number.isFinite(n)&&n>=0));
  assert.ok(Math.abs(p(999)-1)<0.00002);
  assert.ok(Math.abs(p(850)-1)<Math.abs(p(350)-1));
});
test('inertia travels between the supplied positions and slows down in either direction',()=>{
  for (const [start,end] of [[3,505],[450,-20]]){
    const at=(time:number)=>start+(end-start)*interpolate('inertia',time,100);
    const positions=Array.from({length:11},(_,i)=>at(i*10));
    const velocities=positions.slice(1).map((n,i)=>Math.sign(end-start)*(n-positions[i]));
    assert.equal(positions[0],start);
    assert.equal(positions.at(-1),end);
    assert.ok(velocities.every((v,i)=>v>0&&(i===0||v<velocities[i-1])));
  }
});
test('absolute progress after a long suspension and sampled endpoints are exact',()=>{
  for(const kind of ['spring','spring-close','inertia'] as const){
    assert.equal(interpolate(kind,Number.MAX_SAFE_INTEGER,180),1);
    assert.equal(interpolate(kind,0,0),1);
    assert.equal(interpolate(kind,90,180),interpolate(kind,300,600));
    const frames=samples(kind);
    assert.equal(frames[0],0);
    assert.equal(frames.at(-1),1);
    assert.ok(frames.every((n,i)=>n===interpolate(kind,i,frames.length-1)));
  }
  assert.deepEqual(samples('standard'),[0,1]);
});
test('invalid clocks fail before a motion value can reach the browser',()=>{
  for(const bad of [NaN,Infinity,-Infinity,-1]){
    assert.throws(()=>interpolate('spring',bad,100),RangeError);
    assert.throws(()=>interpolate('inertia',20,bad),RangeError);
  }
});

test('travel beyond a viewport does not magnify the residual bounce or the last sample', () => {
  const positions = samples('spring');
  const small = revealHeights(positions, 0, 240, 844);
  for (const [i, position] of positions.entries()) assert.ok(Math.abs(small[i] - 240 * position) < 1e-9);
  for (const height of [3662, 12000, 100000]) {
    const opening = revealHeights(positions, 0, height, 844);
    assert.ok(Math.max(...opening) > height && Math.max(...opening) < height + 844 * .06);
    assert.equal(opening[0], 0);
    assert.equal(opening.at(-1), height);
    assert.ok(Math.abs(opening.at(-2)! - height) < .05);
    const closing = revealHeights(samples('spring-close'), height, 0, 844);
    assert.equal(closing[0], height);
    assert.equal(closing.at(-1), 0);
    assert.ok(closing.every((v, i) => v >= 0 && (!i || v <= closing[i-1])));
    const reversed = revealHeights(samples('spring-close'), opening[6], 0, 844);
    assert.equal(reversed[0], opening[6]);
    assert.ok(reversed[1] < reversed[0]);
  }
  assert.deepEqual(revealHeights(samples('standard'), 60, 12000, 844), [60, 12000]);
  for (const bad of [NaN, Infinity, -Infinity, -1, Number.MAX_VALUE]) {
    assert.throws(() => revealHeights([bad], 0, 100, 80), RangeError);
    assert.throws(() => revealHeights(positions, bad, 100, 80), RangeError);
    assert.throws(() => revealHeights(positions, 0, bad, 80), RangeError);
    assert.throws(() => revealHeights(positions, 0, 100, bad), RangeError);
  }
});

test('spring closing decelerates to rest while retaining visible travel on a slow frame', () => {
  const steps = samples('spring-close');
  assert.equal(steps.length, 49);
  assert.equal(steps[0], 0);
  assert.ok(steps.every((n, i) => n >= 0 && n <= 1 && (!i || steps[i - 1] <= n)));
  for (const height of [120, 844, 3662, 12000]) {
    const values = revealHeights(steps, height, 0, 844);
    assert.equal(values[0], height);
    assert.ok(values[18] > height * .05 && values[18] < height * .5);
    assert.ok(values[24] > 0);
    assert.ok(values[31] > 0 && values[31] < height * .001);
    assert.ok(values.slice(32).every(value => value === 0));
  }
  assert.equal(interpolate('spring-close', Number.MAX_SAFE_INTEGER, 180), 1);
  assert.equal(interpolate('spring-close', 0, 0), 1);
  assert.throws(() => interpolate('spring-close', NaN, 180), RangeError);
});

test('closing a tall panel sheds excess travel before the visible tail of the spring', () => {
  const steps = samples('spring-close');
  for (const viewport of [320, 844, 1440]) {
    const short = revealHeights(steps, 120, 0, viewport);
    const visible = revealHeights(steps, viewport, 0, viewport);
    for (const [i, progress] of steps.entries()) {
      assert.ok(Math.abs(short[i] - 120 * (1 - progress)) < 1e-9);
    }
    for (const height of [3662.125, 12000, 100000]) {
      const closing = revealHeights(steps, height, 0, viewport);
      assert.equal(closing[0], height);
      assert.ok(closing[23] > visible[23]);
      for (let i = 24; i < steps.length; i++) {
        assert.ok(Math.abs(closing[i] - visible[i]) < 1e-9);
      }
      for (const current of closing) {
        const reversed = revealHeights(samples('spring'), current, height, viewport);
        assert.equal(reversed[0], current);
        assert.equal(reversed.at(-1), height);
      }
    }
  }
});
