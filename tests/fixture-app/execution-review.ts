import {computed, signal} from '@angular/core';
import {
  beginExecution, receiveExecution, requestExecution, type ExecutionAction, type ExecutionIntent,
  type ExecutionState, type ExecutionUpdate,
} from '../../.ui/generated/angular/execution';

type Key = 'travel' | 'receipts';
const decisions: readonly ExecutionAction[] = ['approve', 'return', 'inspect'];
const recovery: readonly ExecutionAction[] = ['retry', 'inspect'];

function snapshot(line: string, request: ExecutionState): ExecutionUpdate {
  const data: unknown = JSON.parse(line);
  if (!data || typeof data !== 'object' || !('key' in data) || data.key !== request.key ||
      !('requestId' in data) || typeof data.requestId !== 'number' || !Number.isSafeInteger(data.requestId) ||
      !('sequence' in data) || typeof data.sequence !== 'number' || !Number.isSafeInteger(data.sequence) ||
      !('completed' in data) || typeof data.completed !== 'number' || !Number.isSafeInteger(data.completed) ||
      !('phase' in data)) throw new Error('Invalid execution response');
  const {key, requestId, sequence, completed, phase} = data;
  switch (phase) {
    case 'running': case 'review': case 'partial': case 'unknown': case 'failed': case 'succeeded': case 'returned':
      return {key, requestId, sequence, completed, phase};
    default: throw new Error('Invalid phase');
  }
}

async function readSnapshots(response: Response, request: ExecutionState, apply: (event: ExecutionUpdate) => void) {
  if (!response.ok || !response.body) return;
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  try {
    let buffer = '';
    while (true) {
      const {value, done} = await reader.read();
      if (done) break;
      buffer += value;
      const lines = buffer.split('\n');
      buffer = lines.pop()!;
      for (const line of lines) {
        const event = snapshot(line, request);
        if (event.requestId === request.requestId) apply(event);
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
  private readonly requests = new Set<AbortController>();
  private readonly permitted = signal(true);
  readonly canDecide = this.permitted.asReadonly();
  readonly allowed = computed(() => this.permitted() ? decisions : ['inspect'] as const);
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
  private readonly unavailable = signal(false);
  readonly accessUnknown = this.unavailable.asReadonly();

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

  private apply(key: Key, update: ExecutionUpdate): void {
    const current = this.jobs[key]();
    const next = receiveExecution(current, update);
    if (current === next) return;
    this.jobs[key].set(next);
    this.record(next);
  }

  // EOF, malformed data and navigation cannot confirm the outcome.
  private disconnect(key: Key, requestId: number): void {
    const current = this.jobs[key]();
    if (current.requestId === requestId) {
      this.apply(key, {...current, sequence: current.sequence + 1, phase: 'unknown'});
    }
  }

  private async observe(key: Key, state: ExecutionState, action: ExecutionAction | 'run'): Promise<void> {
    const controller = new AbortController();
    this.requests.add(controller);
    const {requestId, operationId} = state;
    const query = new URLSearchParams({action, request: String(requestId), operation: String(operationId)});
    try {
      const response = await fetch(this.url + key + '?' + query, {
        method: action === 'inspect' ? 'GET' : 'POST', signal: controller.signal,
      });
      if (controller.signal.aborted || this.jobs[key]().requestId !== requestId) return;
      if (response.status === 403 && (action === 'approve' || action === 'return')) {
        // Only this endpoint explicitly confirms a rejected decision with no write.
        const result: unknown = await response.json();
        if (!controller.signal.aborted && this.jobs[key]().requestId === requestId &&
            result && typeof result === 'object' && 'phase' in result && result.phase === 'review') {
          this.permitted.set(false);
          this.apply(key, {...state, sequence: 1, phase: 'review'});
        }
        return;
      }
      await readSnapshots(response, state, event => {
        if (!controller.signal.aborted) this.apply(key, event);
      });
    } catch {
      // Same recovery path as an incomplete stream.
    } finally {
      this.requests.delete(controller);
      if (!controller.signal.aborted) this.disconnect(key, requestId);
    }
  }

  async refreshAccess(): Promise<void> {
    if (!this.visible() || this.busy() || this.permitted()) return;
    const controller = new AbortController();
    this.requests.add(controller);
    this.refreshing.set(true);
    try {
      const response = await fetch(this.url + 'summary', {signal: controller.signal});
      const result: unknown = await response.json();
      if (!response.ok || !result || typeof result !== 'object' || !('permitted' in result) ||
          typeof result.permitted !== 'boolean') throw new Error('Missing permissions');
      if (!controller.signal.aborted) {
        this.permitted.set(result.permitted);
        this.unavailable.set(false);
      }
    } catch {
      if (!controller.signal.aborted) this.unavailable.set(true);
    } finally {
      this.requests.delete(controller);
      if (!controller.signal.aborted) this.refreshing.set(false);
    }
  }

  leave(): void {
    this.watching.set(false);
    for (const controller of this.requests) controller.abort();
    this.requests.clear();
    this.refreshing.set(false);
    this.disconnect('travel', this.travel().requestId);
    this.disconnect('receipts', this.receipts().requestId);
  }

  resume(): void { this.watching.set(true); }
}
