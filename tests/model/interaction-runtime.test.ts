/// <reference lib="dom" />

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createEnvironmentInjector, type EnvironmentInjector, Injector, runInInjectionContext } from '@angular/core';
import { HandleInteraction } from '../../templates/angular/interaction-runtime.ts';

test('synchronous preview and commit handlers cannot turn one input into a second edit', () => {
  const injector = createEnvironmentInjector([], Injector.NULL as EnvironmentInjector);
  const changes: number[] = [], commits: number[] = [];
  const handle = Object.assign(new EventTarget(), {ownerDocument: new EventTarget()});
  const key = (key: string) => ({key, currentTarget: handle, preventDefault() {}, stopPropagation() {}} as unknown as KeyboardEvent);
  const control: HandleInteraction<number, object> = runInInjectionContext(injector, () =>
    new HandleInteraction<number, object>({
      snapshot: () => ({initial: 1, context: {}}),
      invalidated: () => null,
      offset: value => value,
      change(value) {
        changes.push(value);
        control.acceptsKey(key('Enter'));
        control.adjust('keyboard', () => 3);
      },
      commit(change) {
        commits.push(change.value);
        control.direct('button', 2, 4);
        control.adjust('keyboard', () => 5);
      },
    }));
  try {
    control.acceptsKey(key(' '));
    control.adjust('keyboard', value => value + 1);
    assert.deepEqual(changes, [2]);
    assert.equal(control.previewValue(), 2);
    assert.deepEqual(commits, []);
    control.acceptsKey(key('Enter'));
    assert.deepEqual(commits, [2]);
    assert.equal(control.previewValue(), null);
    control.direct('button', 2, 3);
    assert.deepEqual(changes, [2, 3]);
    assert.deepEqual(commits, [2, 3]);
    control.acceptsKey(key(' '));
    control.adjust('keyboard', () => 4);
  } finally {
    injector.destroy();
  }
  assert.equal(control.previewValue(), null);
  assert.equal(control.source(), null);
  control.direct('button', 4, 5);
  assert.deepEqual(changes, [2, 3, 4]);
  assert.deepEqual(commits, [2, 3]);
});
