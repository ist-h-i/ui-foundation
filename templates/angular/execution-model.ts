/** One independent unit of work. IDs increase within a key, including across remounts. */
export type ExecutionAction = 'approve' | 'return' | 'retry' | 'inspect';
export type ExecutionPhase = 'running' | 'review' | 'approving' | 'returning' | 'returned'
  | 'failed' | 'partial' | 'retrying' | 'unknown' | 'checking' | 'succeeded';

interface ExecutionVersion {
  readonly key: string;
  readonly requestId: number;
  readonly sequence: number;
}

export interface ExecutionState extends ExecutionVersion {
  readonly phase: ExecutionPhase;
  /** Counts completed units across retries, not bytes in a single response. */
  readonly completed: number;
  /** The last operation with side effects. Checking its result must not replace it. */
  readonly operationId: number;
  readonly operation: 'run' | 'approve' | 'return' | 'retry';
}

export interface ExecutionIntent extends ExecutionVersion {
  readonly action: ExecutionAction;
}

/** A validated application snapshot, never a delta or a raw transport payload. */
export interface ExecutionUpdate extends ExecutionVersion {
  readonly phase: Exclude<ExecutionPhase, 'approving' | 'returning' | 'retrying' | 'checking'>;
  readonly completed: number;
}

export function beginExecution(key: string, requestId: number): ExecutionState {
  if (!key.trim() || !Number.isSafeInteger(requestId) || requestId < 0) {
    throw new Error('Execution requires a key and a non-negative safe integer request ID.');
  }
  return {key, requestId, sequence: 0, operationId: requestId, operation: 'run', phase: 'running', completed: 0};
}

/** Intersect workflow possibilities with current app permissions. No implicit permission. */
export function executionActions(state: ExecutionState, allowed: readonly ExecutionAction[]): readonly ExecutionAction[] {
  let possible: ExecutionAction[];
  switch (state.phase) {
    case 'review': possible = ['approve', 'return']; break;
    case 'failed':
    case 'partial': possible = ['retry']; break;
    case 'unknown': possible = ['inspect']; break;
    default: return [];
  }
  return possible.filter(action => allowed.includes(action));
}

const pending = {
  approve: 'approving', return: 'returning', retry: 'retrying', inspect: 'checking',
} as const;

/** Publish the next state synchronously before doing I/O. Same reference means do not send. */
export function requestExecution(state: ExecutionState, intent: ExecutionIntent,
    allowed: readonly ExecutionAction[], requestId: number): ExecutionState {
  const {action} = intent;
  if (intent.key !== state.key || intent.requestId !== state.requestId || intent.sequence !== state.sequence ||
      !Number.isSafeInteger(requestId) || requestId <= state.requestId ||
      !executionActions(state, allowed).includes(action)) return state;
  return {
    ...state, requestId, sequence: 0, phase: pending[action],
    operation: action === 'inspect' ? state.operation : action,
    operationId: action === 'inspect' ? state.operationId : requestId,
  };
}

function accepts(state: ExecutionState, phase: ExecutionUpdate['phase']): boolean {
  switch (state.phase) {
    case 'running':
    case 'retrying':
    case 'approving':
    case 'returning':
    case 'checking': break;
    default: return false;
  }
  // A confirmed rejection of a decision returns to review. Neither a timeout nor
  // a failed status lookup authorizes re-executing the underlying operation.
  if (phase === 'unknown' || phase === 'review') return true;
  if (state.operation === 'approve') return phase === 'succeeded';
  if (state.operation === 'return') return phase === 'returned';
  return phase === 'succeeded' || phase === 'failed' || phase === 'partial' ||
    (phase === 'running' && state.phase !== 'checking');
}

/**
 * Local observation ended without confirmation. Do not invent a server sequence
 * number, cancel the operation or open a retry. A settled outcome always wins.
 */
export function stopExecutionObservation(state: ExecutionState,
    request: Pick<ExecutionVersion, 'key' | 'requestId'>): ExecutionState {
  if (request.key !== state.key || request.requestId !== state.requestId || !accepts(state, 'unknown')) return state;
  return {...state, phase: 'unknown'};
}

/** Accept increasing snapshots only. A new request is required to leave a settled state. */
export function receiveExecution(state: ExecutionState, update: ExecutionUpdate): ExecutionState {
  const {key, requestId, sequence, completed, phase} = update;
  if (key !== state.key || requestId !== state.requestId ||
      !Number.isSafeInteger(sequence) || sequence <= state.sequence ||
      !Number.isSafeInteger(completed) || completed < state.completed ||
      !accepts(state, phase)) return state;
  return {...state, sequence, completed, phase: phase === 'running' ? state.phase : phase};
}
