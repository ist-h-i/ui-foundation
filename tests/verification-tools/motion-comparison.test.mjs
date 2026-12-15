import assert from 'node:assert/strict';
import test from 'node:test';
import { describeMoves, schedule, verifyMove } from '../../scripts/verification/motion-comparison.mjs';

test('motion probe keeps warmups and smoke out of the five independent samples', () => {
  const tasks = schedule({external: true});
  for (const mode of ['none', 'standard', 'inertia', 'motion']) {
    const selected = tasks.filter(row => row.mode === mode);
    assert.deepEqual(selected.map(row => row.phase), ['warmup', ...Array(5).fill('measure')]);
  }
  assert.equal(tasks.length, 24);
  assert.deepEqual(schedule({smoke: true}).map(row => [row.mode, row.phase]), [
    ['none', 'smoke'], ['standard', 'smoke'], ['inertia', 'smoke'],
  ]);
});

test('motion summary counts each click once and each frame interval once, using nearest rank', () => {
  const moves = Array.from({length: 20}, (_, i) => ({
    frames: [{elapsed: i + 1, delta: 12}, {elapsed: i + 15, delta: 14}],
  }));
  assert.deepEqual(describeMoves(moves), {
    response: {n: 20, p50: 10, p95: 19},
    frame: {n: 40, p50: 12, p95: 14},
  });
  moves[0].frames[0].delta = NaN;
  assert.throws(() => describeMoves(moves));
});

test('a reordered list alone does not prove a visible transition, completion, or retained rows', () => {
  // Coordinates are always in starting key order, even after DOM reordering.
  const end = [300, 100, 200];
  const move = {
    before: ['1', '2', '3'], after: ['2', '3', '1'], order: '2,3,1', retained: true,
    start: [100, 200, 300], effects: [2, 2, 2], duration: [180, 180, 180], completed: true,
    frames: [{top: [200, 150, 250]}, {top: end}],
  };
  verifyMove('standard', move);
  assert.throws(() => verifyMove('inertia', move));
  assert.throws(() => verifyMove('standard', {...move, duration: [100, 180, 180]}));
  assert.throws(() => verifyMove('standard', {...move, retained: false}));
  assert.throws(() => verifyMove('standard', {...move, after: move.before}));
  assert.throws(() => verifyMove('standard', {...move, completed: false}));
  assert.throws(() => verifyMove('standard', {...move, frames: [{top: [200, 150, 250]}]}));
  assert.throws(() => verifyMove('standard', {...move, frames: [{top: [200, 100, 250]}, {top: end}]}));
  const instant = {...move, effects: [0, 0, 0], duration: [0, 0, 0], frames: [{top: end}]};
  verifyMove('none', instant);
  assert.throws(() => verifyMove('motion', instant));
  assert.throws(() => verifyMove('none', {...instant, frames: move.frames}));
});
