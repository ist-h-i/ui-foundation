import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {test} from 'node:test';
import {attachPageLifecycle, runWithLifecycleCleanup, type LifecycleSnapshot} from '../ui/runtime-lifecycle.ts';

test('a cleanup error preserves the original failure and concurrent flush writes one journal', async () => {
  const page = Object.assign(new EventEmitter(), {isClosed: () => false});
  const browser = Object.assign(new EventEmitter(), {isConnected: () => true});
  const lifecycle = attachPageLifecycle(page, new EventEmitter(), browser);
  const primary = new Error('original wheel predicate failure');
  const cleanup = new Error('later probe cleanup failure');
  try {
    await assert.rejects(
      runWithLifecycleCleanup(lifecycle, async () => {throw primary;}, async () => {throw cleanup;}),
      error => error === primary,
    );
    const snapshot = await lifecycle.snapshot();
    assert.equal(snapshot.classification, 'open');
    assert.deepEqual(snapshot.errors.map(entry => [entry.kind, entry.phase, entry.message]), [
      ['primary', 'test-active', primary.message], ['cleanup', 'cleanup', cleanup.message],
    ]);
    for (const [index, error] of [primary, cleanup].entries()) {
      const entry = snapshot.errors[index]!;
      assert.ok(entry.raw.includes(error.message));
      assert.equal(entry.stack, error.stack);
    }
    const attachments: LifecycleSnapshot[] = [];
    const attach = async (_name: string, options: {body: string}) => {
      attachments.push(JSON.parse(options.body) as LifecycleSnapshot);
    };
    await Promise.all([lifecycle.flush(attach), lifecycle.flush(attach)]);
    assert.equal(attachments.length, 1);
    assert.deepEqual(attachments[0]!.errors, snapshot.errors);
  } finally {
    lifecycle.dispose();
  }
});
