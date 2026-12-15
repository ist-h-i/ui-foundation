import {computed, signal} from '@angular/core';
import {
  beginExecution, receiveExecution, requestExecution, stopExecutionObservation, type ExecutionAction, type ExecutionIntent,
  type ExecutionState, type ExecutionUpdate,
} from '../../.ui/generated/angular/execution';

type Key = 'travel' | 'receipts';
type Snapshot = ExecutionUpdate & {readonly operationId: number; readonly permitted?: boolean; readonly rejected: boolean};
const decisions: readonly ExecutionAction[] = ['approve', 'return', 'inspect'];
const recovery: readonly ExecutionAction[] = ['retry', 'inspect'];

// This application checks two fare legs and three receipts. An incomplete
// or contradictory result must remain recoverable by a read-only lookup.
function consistent(request: ExecutionState, event: Snapshot, status: number): boolean {
  const {phase, completed} = event;
  const travel = request.key === 'travel';
  const total = travel ? 2 : 3;
  if (event.operationId !== request.operationId || completed < 0 || completed > total) return false;
  if (event.rejected && phase !== 'review') return false;
  switch (phase) {
    // Only the final confirmation can add the hotel receipt.
    case 'running': case 'unknown': return completed <= 2;
    case 'review':
      if (!travel || completed !== total) return false;
      if (request.operation === 'run') return !event.rejected;
      // A decision cannot reopen from a progress line or HTTP success.
      // Only this endpoint's explicit denial or its stored rejection can do so.
      return event.rejected && (status === 403 || request.phase === 'checking');
    case 'returned': return travel && request.operation === 'return' && completed === total;
    case 'succeeded': return request.operation === (travel ? 'approve' : 'retry') && completed === total;
    // This service reports missing receipts on the initial check only.
    case 'partial': return !travel && request.operation === 'run' && completed === 2;
    case 'failed': return !travel && request.operation === 'run' && completed === 0;
  }
}

function snapshot(line: string): Snapshot {
  const data: unknown = JSON.parse(line);
  if (!data || typeof data !== 'object' || !('key' in data) || typeof data.key !== 'string' ||
      !('requestId' in data) || typeof data.requestId !== 'number' || !Number.isSafeInteger(data.requestId) ||
      !('operationId' in data) || typeof data.operationId !== 'number' || !Number.isSafeInteger(data.operationId) ||
      !('sequence' in data) || typeof data.sequence !== 'number' || !Number.isSafeInteger(data.sequence) ||
      !('completed' in data) || typeof data.completed !== 'number' || !Number.isSafeInteger(data.completed) ||
      !('phase' in data)) throw new Error('Invalid execution response');
  const {key, requestId, operationId, sequence, completed, phase} = data;
  switch (phase) {
    case 'running': case 'review': case 'partial': case 'unknown': case 'failed': case 'succeeded': case 'returned':
      return {key, requestId, operationId, sequence, completed, phase, rejected: 'rejected' in data && data.rejected === true,
        permitted: 'permitted' in data && typeof data.permitted === 'boolean' ? data.permitted : undefined};
    default: throw new Error('Invalid phase');
  }
}

async function readSnapshots(response: Response, request: ExecutionState, signal: AbortSignal, apply: (event: Snapshot) => void) {
  if (!response.ok || !response.body) return;
  const reader = response.body.pipeThrough(new TextDecoderStream(), {signal}).getReader();
  try {
    let buffer = '';
    let {sequence, completed} = request;
    while (true) {
      const {value, done} = await reader.read();
      if (done) break;
      buffer += value;
      const lines = buffer.split('\n');
      buffer = lines.pop()!;
      for (const line of lines) {
        const event = snapshot(line);
        if (event.key !== request.key || event.requestId !== request.requestId || event.sequence <= sequence) continue;
        // A contradiction in a new snapshot ends observation. A subsequent older
        // failure must never restore retry for an operation that may have succeeded.
        if (!consistent(request, event, response.status) || event.completed < completed) throw new Error('Inconsistent execution response');
        sequence = event.sequence;
        completed = event.completed;
        apply(event);
      }
    }
  } finally {
    await reader.cancel();
    reader.releaseLock();
  }
}

/** The example app owns its requests and drafts. The generated view never sends a request. */
export class ExecutionReview {
  private readonly url = '/fixture/execution/' + crypto.randomUUID() + '/';
  private readonly observers = new Set<AbortController>();
  private readonly permitted = signal<boolean | undefined>(undefined);
  readonly canDecide = computed(() => this.permitted() === true);
  readonly accessUnknown = computed(() => this.permitted() === undefined);
  readonly allowed = computed(() => this.canDecide() ? decisions : ['inspect'] as const);
  readonly recovery = recovery;
  private readonly jobs = {
    travel: signal(beginExecution('travel', 1)), receipts: signal(beginExecution('receipts', 1)),
  };
  readonly travel = this.jobs.travel.asReadonly();
  readonly receipts = this.jobs.receipts.asReadonly();
  private readonly events = signal<readonly ExecutionState[]>([]);
  readonly history = this.events.asReadonly();
  private readonly watching = signal(true);
  readonly visible = this.watching.asReadonly();
  private readonly refreshing = signal(false);
  readonly busy = this.refreshing.asReadonly();

  constructor() {
    void this.observe('travel', this.travel(), 'run');
    void this.observe('receipts', this.receipts(), 'run');
  }

  act(intent: ExecutionIntent): void {
    const key = intent.key;
    if (!this.visible() || (key !== 'travel' && key !== 'receipts')) return;
    const job = this.jobs[key], current = job();
    const next = requestExecution(current, intent, key === 'travel' ? this.allowed() : recovery, current.requestId + 1);
    if (next === current) return;
    job.set(next);
    this.record(next);
    void this.observe(key, next, intent.action);
  }

  private record(state: ExecutionState): void {
    this.events.update(events => [...events.slice(-19), state]);
  }

  private apply(key: Key, update: Snapshot): void {
    const current = this.jobs[key]();
    const next = receiveExecution(current, update);
    if (current === next) return;
    // A fresh review needs its own grant. Ignore permissions from stale snapshots.
    if (key === 'travel' && next.phase === 'review') this.permitted.set(update.permitted);
    this.jobs[key].set(next);
    this.record(next);
  }

  // EOF, malformed data and navigation cannot confirm the outcome.
  private disconnect(key: Key, requestId: number): void {
    const current = this.jobs[key]();
    const next = stopExecutionObservation(current, {key, requestId});
    if (next === current) return;
    this.jobs[key].set(next);
    this.record(next);
  }

  private async observe(key: Key, state: ExecutionState, action: ExecutionAction | 'run'): Promise<void> {
    const controller = new AbortController();
    this.observers.add(controller);
    const {requestId, operationId} = state;
    const query = new URLSearchParams({action, request: String(requestId), operation: String(operationId)});
    try {
      // A view owns its reads and stream subscription. Closing it must not
      // withdraw a submitted command before the service has received it.
      const response = await fetch(this.url + key + '?' + query,
        action === 'inspect' ? {signal: controller.signal} : {method: 'POST'});
      if (controller.signal.aborted || this.jobs[key]().requestId !== requestId) {
        await response.body?.cancel();
        return;
      }
      if (response.status === 403 && (action === 'approve' || action === 'return')) {
        // Only a matching, explicit denial confirms no write. Preserve its
        // version so the model can reject stale or duplicate responses.
        const result = snapshot(await response.text());
        if (!controller.signal.aborted && result.key === key && result.requestId === requestId &&
            result.phase === 'review' && result.permitted === false && consistent(state, result, response.status)) {
          this.apply(key, result);
        }
        return;
      }
      await readSnapshots(response, state, controller.signal, event => {
        if (!controller.signal.aborted) this.apply(key, event);
      });
    } catch {
      // Same recovery path as an incomplete stream.
    } finally {
      this.observers.delete(controller);
      if (!controller.signal.aborted) this.disconnect(key, requestId);
    }
  }

  async refreshAccess(): Promise<void> {
    if (!this.visible() || this.travel().phase !== 'review' || this.busy() || this.canDecide()) return;
    const controller = new AbortController();
    this.observers.add(controller);
    this.refreshing.set(true);
    try {
      const response = await fetch(this.url + 'summary', {signal: controller.signal});
      const result: unknown = await response.json();
      if (!response.ok || !result || typeof result !== 'object' || !('permitted' in result) ||
          typeof result.permitted !== 'boolean') throw new Error('Missing permissions');
      if (!controller.signal.aborted) this.permitted.set(result.permitted);
    } catch {
      if (!controller.signal.aborted) this.permitted.set(undefined);
    } finally {
      this.observers.delete(controller);
      if (!controller.signal.aborted) this.refreshing.set(false);
    }
  }

  leave(): void {
    this.watching.set(false);
    this.permitted.set(undefined);
    for (const controller of this.observers) controller.abort();
    this.observers.clear();
    this.refreshing.set(false);
    this.disconnect('travel', this.travel().requestId);
    this.disconnect('receipts', this.receipts().requestId);
  }

  resume(): void {
    this.watching.set(true);
    if (this.travel().phase === 'review') void this.refreshAccess();
  }
}
