import {setTimeout as delay} from 'node:timers/promises';

// Loopback catalog only. Each page gets two independent operations and an
// authoritative record that survives a dropped response or a detached view.
const sessions = new Map();
const barriers = new WeakMap();

// Tests can hold a response after the server has committed. The HTTP request
// remains the browser's own request, even when the view aborts observation.
async function waitForDelivery(session, action, response) {
  const gate = barriers.get(session);
  if (gate?.action !== action) return;
  await new Promise(resolve => {
    const release = () => {
      clearTimeout(timeout);
      response.off('close', release);
      barriers.delete(session);
      resolve();
    };
    const timeout = setTimeout(release, 20_000);
    gate.release = release;
    response.on('close', release);
  });
}

export async function serveExecution(request, response) {
  const url = new URL(request.url, 'http://127.0.0.1');
  const route = /^\/fixture\/execution\/([a-f0-9-]{36})\/(summary|hold|release|grant|revoke|travel|receipts)$/.exec(url.pathname);
  if (!route) return response.writeHead(404).end();
  const [, id, key] = route;
  const action = url.searchParams.get('action');
  const requestId = Number(url.searchParams.get('request'));
  const operation = Number(url.searchParams.get('operation'));
  response.setHeader('Cache-Control', 'no-store');
  const json = (code, value) => {
    response.writeHead(code, {'Content-Type': 'application/json'}).end(JSON.stringify(value));
  };
  if (request.method === 'POST' && action === 'run' && !sessions.has(id)) {
    if (sessions.size >= 128) sessions.delete(sessions.keys().next().value);
    sessions.set(id, {permitted: true, decisions: 0, retries: 0, inspections: 0, travel: null, receipts: null});
  }
  const session = sessions.get(id);
  const inspecting = (key === 'travel' || key === 'receipts') && action === 'inspect' && request.method === 'GET';
  // The lookup can arrive before the command. No result yet implies no safe retry.
  if (!session && inspecting) return response.writeHead(204).end();
  if (!session) return json(404, {});
  const gate = barriers.get(session);
  if (key === 'summary' && request.method === 'GET') {
    return json(200, {...session, waiting: gate?.release ? gate.action : null});
  }
  if (key === 'hold' || key === 'release') {
    if (request.method !== 'PUT') return json(405, {});
    if (key === 'release') gate?.release?.();
    else if (!gate && ['approve', 'return', 'inspect'].includes(action)) barriers.set(session, {action});
    else return json(409, {});
    return json(200, {});
  }
  if (key === 'grant' || key === 'revoke') {
    if (request.method !== 'PUT') return json(405, {});
    session.permitted = key === 'grant';
    return json(200, {permitted: session.permitted});
  }
  if (key === 'summary' || !Number.isSafeInteger(requestId) || requestId < 1 ||
      !Number.isSafeInteger(operation) || operation < 1) return json(400, {});

  const current = session[key];
  const send = (sequence, completed, phase) => {
    const permitted = key === 'travel' && phase === 'review' ? session.permitted : undefined;
    const rejected = phase === 'review' ? current?.rejected : undefined;
    if (!response.destroyed) response.write(JSON.stringify({
      key, requestId, operationId: operation, sequence, completed, phase, permitted, rejected,
    }) + '\n');
  };
  if (inspecting) {
    session.inspections++;
    if (current?.operation !== operation || current.phase === 'running') return response.writeHead(204).end();
    await waitForDelivery(session, action, response);
    // The stream also carries an old result from the preceding request.
    response.write(JSON.stringify({key, requestId: requestId - 1, operationId: operation, sequence: 99, completed: 999, phase: 'succeeded'}) + '\n');
    send(1, current.completed, current.phase);
    return response.end();
  }
  if (request.method !== 'POST' || requestId !== operation) return json(400, {});
  if (current && operation <= current.operation) return json(409, {});
  if (action === 'run' && !current) {
    const travel = key === 'travel';
    session[key] = {operation, completed: 0, phase: 'running'};
    response.writeHead(200, {'Content-Type': 'application/x-ndjson'});
    send(1, 1, 'running');
    await delay(40);
    send(3, 2, 'running');
    send(2, 1, 'running'); // Out of order, then duplicate.
    send(3, 2, 'running');
    await delay(40);
    const phase = travel ? 'review' : 'partial';
    session[key] = {operation, completed: 2, phase};
    send(4, 2, phase);
    return response.end();
  }
  if (key === 'travel' && current?.phase === 'review' && (action === 'approve' || action === 'return')) {
    if (!session.permitted) {
      session[key] = {...current, operation, rejected: true};
      return json(403, {
        key, requestId, operationId: operation, sequence: 1, completed: current.completed,
        phase: 'review', permitted: false, rejected: true,
      });
    }
    session.decisions++;
    session[key] = {operation, completed: 2, phase: action === 'approve' ? 'succeeded' : 'returned'};
    const phase = session[key].phase;
    await waitForDelivery(session, action, response);
    send(1, 2, phase);
    return response.end();
  }
  if (key === 'receipts' && current?.phase === 'partial' && action === 'retry') {
    // Only the missing receipt is processed. The final response is lost.
    session.retries++;
    session[key] = {operation, completed: current.completed + 1, phase: 'succeeded'};
    return response.writeHead(204).end();
  }
  return json(409, {});
}
