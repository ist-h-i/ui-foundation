import {serveIntegration} from './integration-fixture.mjs';

export async function serveDrawing(request,response) {
  const url = new URL(request.url,'http://localhost');
  const match = /^\/fixture\/drawing\/([a-f0-9-]{36})_(drawing|playback-[a-z]+)\/(\d+)$/.exec(url.pathname);
  if (!match) return response.writeHead(400).end();
  const [,actor,key,id] = match;
  const operationId = Number(id);
  const step = operationId===0 ? 'state' : request.method==='POST' ? 'command' : 'inspect';
  return serveIntegration(request,response,{actor,key,operationId,step});
}
