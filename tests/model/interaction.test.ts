import assert from 'node:assert/strict';
import { test } from 'node:test';
import { InteractionSession, type InteractionCancelReason } from '../../templates/angular/interaction-model.ts';

test('each input source commits the last preview only once and preserves prior snapshots', () => {
  for (const source of ['pointer', 'keyboard', 'button'] as const) {
    const session = new InteractionSession<number>();
    const id = session.begin(source, 40)!;
    assert.ok(Number.isSafeInteger(id));
    const first = session.active;
    assert.equal(session.begin('pointer', 99), null);
    assert.equal(session.preview(id, 50), true);
    assert.equal(session.preview(id, 50), false);
    assert.equal(session.preview(id, 60), true);
    assert.deepEqual(first, {id, source, initial: 40, value: 40});
    assert.deepEqual(session.commit(id), {id, source, initial: 40, value: 60, phase: 'commit'});
    assert.equal(session.active, null);
    assert.equal(session.preview(id, 75), false);
    assert.equal(session.commit(id), null);
    assert.equal(session.cancel(id, 'capture-lost'), null);
  }
});

test('events cannot cross control, generation or teardown boundaries', () => {
  const old = new InteractionSession<string>();
  const current = new InteractionSession<string>();
  const other = old.begin('pointer', 'old')!;
  const previous = current.begin('keyboard', 'first')!;
  current.cancel(previous, 'escape');
  const id = current.begin('pointer', 'new')!;
  assert.equal(new Set([other, previous, id]).size, 3);
  for (const stale of [other, previous, 0, -1, NaN, Infinity, id + 1]) {
    assert.equal(current.preview(stale, 'overwritten'), false);
    assert.equal(current.commit(stale), null);
    assert.equal(current.cancel(stale, 'blur'), null);
  }
  assert.equal(current.preview(id, 'pending'), true);
  assert.deepEqual(current.dispose(), {
    id, source: 'pointer', initial: 'new', value: 'pending', phase: 'cancel', reason: 'disposed',
  });
  assert.equal(current.commit(id), null);
  assert.equal(current.dispose(), null);
  assert.equal(current.begin('button', 'ignored'), null);
  assert.equal(old.active?.id, other);
});

test('cancellation reports both the rollback point and the discarded value, never a commit', () => {
  const reasons: InteractionCancelReason[] = ['escape', 'pointercancel', 'capture-lost', 'blur', 'disabled', 'replaced'];
  const session = new InteractionSession<number>();
  for (const reason of reasons) {
    const id = session.begin('pointer', 10)!;
    session.preview(id, 15);
    assert.deepEqual(session.cancel(id, reason), {
      id, source: 'pointer', initial: 10, value: 15, phase: 'cancel', reason,
    });
    assert.equal(session.active, null);
    assert.equal(session.cancel(id, reason), null);
    assert.equal(session.commit(id), null);
  }
});

test('bounds, click without movement and returning to the initial geometry are not history entries', () => {
  type Point = Readonly<{x: number; y: number}>;
  const session = new InteractionSession<Point>((a, b) => a.x === b.x && a.y === b.y);
  const origin = Object.freeze({x: 1, y: 2});
  const click = session.begin('pointer', origin)!;
  assert.equal(session.commit(click), null);
  const id = session.begin('keyboard', origin)!;
  assert.equal(session.preview(id, {...origin}), false);
  assert.equal(session.preview(id, {x: 3, y: 2}), true);
  assert.equal(session.preview(id, {...origin}), true);
  assert.equal(session.commit(id), null);
  assert.equal(session.active, null);
});

test('a comparison cannot revive a discarded session during teardown', () => {
  const session: InteractionSession<string> = new InteractionSession<string>((a, b) => {
    session.dispose();
    return a === b;
  });
  const id = session.begin('keyboard', 'start')!;
  assert.equal(session.preview(id, 'late'), false);
  assert.equal(session.active, null);
  assert.equal(session.commit(id), null);
  assert.equal(session.begin('keyboard', 'next'), null);

  let calls = 0;
  const committing: InteractionSession<number> = new InteractionSession<number>((a, b) => {
    if (++calls === 2) committing.dispose();
    return a === b;
  });
  const active = committing.begin('pointer', 0)!;
  assert.equal(committing.preview(active, 1), true);
  assert.equal(committing.commit(active), null);
  assert.equal(committing.begin('keyboard', 0), null);

  const removed = new InteractionSession<number>();
  const pointer = removed.begin('pointer', 1)!;
  assert.equal(removed.cancel(pointer, 'disposed')?.reason, 'disposed');
  assert.equal(removed.begin('pointer', 2), null);
});
