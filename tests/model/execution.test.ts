import assert from 'node:assert/strict';
import {test} from 'node:test';
import {
  beginExecution, executionActions, receiveExecution, requestExecution, stopExecutionObservation,
  type ExecutionAction, type ExecutionState, type ExecutionUpdate,
} from '../../templates/angular/execution-model.ts';

const all: ExecutionAction[] = ['approve', 'return', 'retry', 'inspect'];
const running = beginExecution('expense', 1);
function update(state: ExecutionState, phase: ExecutionUpdate['phase'], completed = state.completed) {
  return receiveExecution(state, {...state, sequence: state.sequence + 1, phase, completed});
}
function request(state: ExecutionState, action: ExecutionAction) {
  return requestExecution(state, {...state, action}, all, state.requestId + 1);
}

test('progress is a per-request snapshot, independent of arrival order and other jobs', () => {
  const first = {...running, sequence: 1, completed: 2, phase: 'running'} as const;
  const latest = {...first, sequence: 3, completed: 4};
  const current = receiveExecution(running, latest);
  assert.equal(current.completed, 4);
  assert.equal(current.sequence, 3);
  for (const stale of [first, latest, {...latest, sequence: 4, completed: 3}, {...latest, sequence: 4, key: 'other'},
    {...latest, sequence: 4, requestId: 0}, {...latest, sequence: 4, requestId: 2}]) {
    assert.equal(receiveExecution(current, stale), current);
  }
  // A late progress message cannot erase a confirmed partial result or reopen a terminal job.
  const partial = update(current, 'partial');
  assert.equal(update(partial, 'running', 5), partial);
  const done = update(current, 'succeeded');
  assert.equal(update(done, 'failed'), done);
  assert.deepEqual(executionActions(done, all), []);
});

// @trace {"kind":"specification","artifact_id":"workflow__execution--specification","item_id":"execution","observed_revision":1,"check_kind":"unit"}
test('the current generation, review revision and permission must all match before sending a decision', () => {
  const review = update(running, 'review', 1);
  assert.deepEqual(executionActions(review, ['return', 'approve', 'return']), ['approve', 'return']);
  assert.deepEqual(executionActions(review, []), []);
  const intent = {...review, action: 'approve'} as const;
  assert.equal(requestExecution(review, intent, ['return'], 2), review);
  for (const stale of [{...intent, key: 'other'}, {...intent, requestId: 0}, {...intent, sequence: 0}]) {
    assert.equal(requestExecution(review, stale, all, 2), review);
  }
  for (const action of ['approve', 'return'] as const) {
    const pending = request(review, action);
    assert.equal(pending.phase, action === 'approve' ? 'approving' : 'returning');
    assert.equal(pending.sequence, 0);
    assert.equal(pending.operationId, 2);
    assert.deepEqual(executionActions(pending, all), []);
    assert.equal(requestExecution(pending, intent, all, 3), pending);
    assert.equal(update(pending, action === 'approve' ? 'returned' : 'succeeded'), pending);
    const next = update(pending, 'review');
    assert.equal(next.phase, 'review');
    assert.equal(requestExecution(next, intent, all, 3), next);
    const phase = action === 'approve' ? 'succeeded' : 'returned';
    assert.equal(update(pending, phase).phase, phase);
    const checking = request(update(pending, 'unknown'), 'inspect');
    assert.equal(update(checking, 'failed'), checking);
    assert.equal(update(checking, action === 'approve' ? 'returned' : 'succeeded'), checking);
    assert.equal(update(checking, phase).phase, phase);
  }
});

test('retry keeps completed work, inspection never replaces the operation being checked', () => {
  for (const failure of ['partial', 'failed'] as const) {
    const failed = update(running, failure, failure === 'partial' ? 2 : 0);
    assert.deepEqual(executionActions(failed, all), ['retry']);
    const retry = request(failed, 'retry');
    assert.equal(retry.phase, 'retrying');
    assert.equal(retry.completed, failed.completed);
    assert.equal(receiveExecution(retry, {...failed, phase: 'succeeded', sequence: 999}), retry);
    const unknown = update(retry, 'unknown');
    assert.deepEqual(executionActions(unknown, all), ['inspect']);
    assert.equal(request(unknown, 'retry'), unknown);
    const checking = request(unknown, 'inspect');
    assert.equal(request(checking, 'inspect'), checking);
    const again = request(update(checking, 'unknown'), 'inspect');
    assert.equal(again.operationId, retry.requestId);
    assert.equal(again.requestId, 4);
    assert.equal(receiveExecution(again, {...checking, phase: 'succeeded', sequence: 99}), again);
    assert.equal(update(again, 'succeeded', 3).phase, 'succeeded');
    assert.equal(update(again, failure).phase, failure);
  }
});

test('ending observation consumes no server sequence and never revives a settled operation', () => {
  const progress = receiveExecution(running, {...running, phase: 'running', sequence: Number.MAX_SAFE_INTEGER, completed: 2});
  const review = update(running, 'review', 2);
  const partial = update(running, 'partial', 2);
  const pending = [progress, request(review, 'approve'), request(review, 'return'), request(partial, 'retry')];
  for (const state of pending) {
    assert.equal(stopExecutionObservation(state, {...state, key: 'other'}), state);
    assert.equal(stopExecutionObservation(state, {...state, requestId: state.requestId - 1}), state);
    const unknown = stopExecutionObservation(state, state);
    assert.deepEqual(unknown, {...state, phase: 'unknown'});
    assert.deepEqual(executionActions(unknown, all), ['inspect']);
    const checking = request(unknown, 'inspect');
    assert.equal(checking.operationId, state.operationId);
    assert.equal(checking.sequence, 0);
    assert.equal(stopExecutionObservation(checking, state), checking);
    assert.deepEqual(stopExecutionObservation(checking, checking), {...checking, phase: 'unknown'});
  }
  for (const settled of [review, partial, update(running, 'failed'), update(running, 'succeeded'),
    update(request(review, 'return'), 'returned'), update(running, 'unknown')]) {
    assert.equal(stopExecutionObservation(settled, settled), settled);
  }
});

test('reject malformed identifiers, impossible counts and unknown events without copying payloads', () => {
  assert.throws(() => beginExecution('  ', 1));
  const review = update(running, 'review');
  for (const invalid of [-1, NaN, Infinity, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => beginExecution('job', invalid));
    assert.equal(requestExecution(review, {...review, action: 'approve'}, all, invalid), review);
    for (const field of ['sequence', 'completed']) {
      assert.equal(receiveExecution(running, {...running, phase: 'succeeded', sequence: 1, [field]: invalid}), running);
    }
  }
  assert.equal(requestExecution(review, {...review, action: 'return'}, all, 1), review);
  const event = {key: 'expense', requestId: 1, phase: 'succeeded', sequence: 1, completed: 1, secret: 'ignored', operationId: 444} as const;
  const result = receiveExecution(running, event);
  assert.equal(result.operationId, 1);
  assert.ok(!('secret' in result));
  assert.equal(receiveExecution(running, {...event, phase: 'bogus' as 'succeeded'}), running);
});
