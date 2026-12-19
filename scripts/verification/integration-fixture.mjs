// Synthetic data only. Each test uses a different actor. To restart the loopback
// server, give both processes the same private UI_INTEGRATION_DIR in turn.
import {createHash} from 'node:crypto';
import {mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const root = process.env.UI_INTEGRATION_DIR ?? mkdtempSync(join(tmpdir(), 'ui-integration-'));
if (!process.env.UI_INTEGRATION_DIR) process.once('exit', () => rmSync(root, {recursive:true, force:true}));
const gates = new Map();
const route = /^\/fixture\/integration\/([a-f0-9-]{36})\/(business|brief|evidence|drawing|playback-[a-z]+)\/([a-z]+)$/;
const business = {ratio:55, order:['A','B','C']};

function read(file) {
  try { return JSON.parse(readFileSync(file, 'utf8')); }
  catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return {maximum:0, permitted:true, authority:0, version:0, journal:{}, pending:null, document:null, current:null,
      issued:null, fault:null, posts:0, effects:0, inspections:0, snapshots:0, decisions:0, runs:[], deliveries:[]};
  }
}

// Read, check, update and publish synchronously on this single server. There is
// no yield between checking the expected version and recording the effect.
function store(file, state) {
  writeFileSync(file+'.tmp', JSON.stringify(state), {mode:0o600});
  renameSync(file+'.tmp',file);
}

function meta(key, state) {
  const {permitted, authority, version, pending} = state;
  return {key, permitted, authority, version, pending};
}

async function hold(file, stage, response) {
  const gate = gates.get(file);
  if (!gate || gate.stage !== stage) return;
  await new Promise(resolve => {
    const release = () => {
      clearTimeout(timeout);
      response.off('close',release);
      gates.delete(file);
      resolve();
    };
    const timeout = setTimeout(release, 20_000);
    gate.release = release;
    response.once('close',release);
  });
}

function validLayout(value) {
  return Number.isFinite(value?.ratio) && value.ratio >= 30 && value.ratio <= 75 &&
    Array.isArray(value.order) && value.order.length === 3 && [...value.order].sort().join(',') === 'A,B,C';
}

const scripts = {
  brief:[
    ['申請書を受け取りました。','Request received.'],
    ['出張日程を確認しました。','Travel dates verified.'],
    ['社内規程と照合しました。','Policy checked.'],
    ['審査の準備ができました。','Ready for review.'],
  ],
  evidence:[
    ['領収書を3件受け取りました。','Three receipts received.'],
    ['鉄道の領収書を確認しました。','Rail receipt verified.'],
    ['宿泊の領収書を確認しました。','Hotel receipt verified.'],
    ['タクシーの画像を読み取れません。','Taxi receipt could not be read.'],
  ],
};

function execute(key,state,input,mode) {
  const {action,document} = input;
  const agent = Object.hasOwn(scripts,key);
  if (mode === 'conflict' && !agent) {
    state.version++;
    if (key === 'business') state.document = {...business, ratio:40};
    else if (!agent) state.document = document.playback ? document :
      {...document, pages:document.pages.map(page => ({...page, name:'共有版'}))};
  }
  const previous = state.current;
  const done = agent ? previous?.done ?? [] : [];
  const lines = previous?.lines ?? [];
  if (input.version !== state.version) return {phase:'conflict', done, lines};
  if (mode === 'fail') return {phase:action==='approve'||action==='return'?'review':'failed', done, lines};
  if (!agent) {
    if (!['run','retry'].includes(action) || !(key==='business' ? validLayout(document) : document && typeof document==='object')) return null;
    state.document = document;
    return {phase:'succeeded',done:['saved'],lines:[]};
  }
  if ((action==='run' && !previous) || (action==='retry' && previous?.phase==='failed' && !done.length)) {
    const review = key === 'brief';
    const completed = review ? ['dates','policy'] : ['rail','hotel'];
    state.runs.push(...completed);
    return {phase:review?'review':'partial', done:completed, lines:scripts[key]};
  }
  if (key==='evidence' && action==='retry' && (previous?.phase==='partial'||previous?.phase==='failed') &&
      done.join(',')==='rail,hotel' && document?.only==='taxi') {
    state.runs.push('taxi');
    return {phase:'succeeded',done:[...done,'taxi'],lines:[...lines,['タクシーの領収書を確認しました。','Taxi receipt verified.']]};
  }
  if (key==='brief' && previous?.phase==='review' && (action==='approve'||action==='return')) {
    state.decisions++;
    return {phase:action==='approve'?'succeeded':'returned',done,lines};
  }
  return null;
}

async function body(request) {
  let raw='';
  request.setEncoding('utf8');
  for await (const chunk of request) {
    raw+=chunk;
    if (raw.length>32*1024*1024) throw new Error('Too large');
  }
  return {raw,input:JSON.parse(raw)};
}

// Drawing keeps its existing document and operation URLs. All three apps use
// the same allocator, pending-operation journal, permission checks and faults.
export async function serveIntegration(request,response,drawing) {
  const url = new URL(request.url,'http://localhost');
  const path = drawing ? '/fixture/integration/'+drawing.actor+'/'+drawing.key+'/'+drawing.step : url.pathname;
  const match = route.exec(path);
  if (!match) return response.writeHead(404).end();
  const [,actor,key,step] = match;
  const file = join(root, actor+'-'+key+'.json');
  response.setHeader('Cache-Control','no-store');
  function reply(code,value) {
    if (!response.destroyed) response.writeHead(code,{'content-type':'application/json'}).end(JSON.stringify(value));
  }
  const {method} = request;
  let raw,input;
  if (method==='POST' || method==='PUT') {
    try { ({raw,input}=await body(request)); }
    catch { return reply(400,{}); }
    if (!input || typeof input!=='object') return reply(400,{});
  }
  const state = read(file);
  const operationId = drawing?.operationId ?? Number(url.searchParams.get('operation'));
  const requestId = Number(url.searchParams.get('request'));
  const gate = gates.get(file);
  if (step==='control' && method==='PUT') {
    if (typeof input.permitted==='boolean' && input.permitted!==state.permitted) {
      state.permitted=input.permitted;
      state.authority++;
    }
    if (input.hold) {
      if (gate || !['issue','delivery','inspect','stream','permissions'].includes(input.hold)) return reply(409,{});
      gates.set(file,{stage:input.hold});
    }
    if (input.release) { gate?.release?.(); gates.delete(file); }
    if ('fault' in input) state.fault=input.fault;
    store(file,state);
    return reply(200,meta(key,state));
  }
  if (step==='summary' && method==='GET') {
    const {maximum,posts,effects,inspections,snapshots,decisions,runs,deliveries,document}=state;
    return reply(200,{...meta(key,state),maximum,posts,effects,inspections,snapshots,decisions,runs,deliveries,document,
      waiting:gate?.release?gate.stage:null});
  }
  if (step==='permissions' && method==='GET') {
    await hold(file,'permissions',response);
    return reply(200,meta(key,read(file)));
  }
  if (step==='state' && method==='GET') {
    // Read the receipt and the latest version atomically. A later writer
    // may have committed after this tab lost its acknowledgement.
    const confirmed=state.pending?.operationId===operationId?null:state.journal[operationId]??null;
    return reply(200,{...meta(key,state),current:state.pending?null:state.current,confirmed,
      document:state.document??(key==='business'?business:null)});
  }
  if (step==='issue' && method==='PUT') {
    if (!['inspect','write'].includes(input.purpose)) return reply(400,{});
    const next=++state.maximum;
    state.issued={purpose:input.purpose,authority:state.authority};
    store(file,state);
    await hold(file,'issue',response);
    return reply(200,{...meta(key,read(file)),requestId:next});
  }
  if (step==='ack' && method==='PUT') {
    const entry=state.journal[input.operationId];
    if (!Number.isSafeInteger(input.operationId) || !entry || entry.digest!==input.digest ||
        state.pending && state.pending.operationId!==input.operationId) return reply(409,{});
    state.pending=null;
    store(file,state);
    return reply(200,{...meta(key,state),operationId:entry.operationId,
      current:Object.hasOwn(scripts,key)?state.current:undefined});
  }
  if (!Number.isSafeInteger(operationId) || operationId<1) return reply(400,{});
  const known=state.journal[operationId];
  if ((step==='inspect'||step==='snapshot') && method==='GET') {
    const snapshot=step==='snapshot';
    if (snapshot) state.snapshots++; else state.inspections++;
    if (!state.permitted || !known || (snapshot ? requestId!==operationId :
         requestId!==state.maximum || state.issued?.purpose!=='inspect' || requestId<=operationId)) {
      store(file,state);
      return reply(200,{...meta(key,state),missing:true});
    }
    const fault=state.fault;
    state.fault=null;
    store(file,state);
    await hold(file,'inspect',response);
    if (fault==='inspect' || fault==='missing' || fault==='processing')
      return reply(200,{...meta(key,state),[fault]:true});
    return reply(200,{...known,requestId});
  }
  if (step!=='command' || method!=='POST') return reply(405,{});
  const digest=createHash('sha256').update(raw).digest('hex');
  state.posts++;
  if (known) {
    store(file,state);
    return known.digest===digest ? reply(200,known) : reply(409,{});
  }
  if (state.maximum!==operationId || state.issued?.purpose!=='write' ||
      state.issued.authority!==state.authority || !state.permitted || state.pending) {
    store(file,state);
    return reply(200,{...meta(key,state),rejected:true,operationId,digest});
  }
  if (!Number.isSafeInteger(input.version)||input.version<0) return reply(400,{});
  const mode=state.fault??url.searchParams.get('mode');
  state.fault=null;
  const result=execute(key,state,input,mode);
  if (!result) return reply(409,{});
  if (!['failed','conflict'].includes(result.phase) && mode!=='fail') {
    state.effects++;
    state.version++;
  }
  const identity={key,operationId,operation:input.action,expected:input.version,digest};
  const outcome={...identity,requestId:operationId,version:state.version,...result};
  state.journal[operationId]=outcome;
  state.pending=identity;
  // A stale decision has its own receipt but never replaces a completed job.
  if (result.phase==='conflict' && Object.hasOwn(scripts,key)) outcome.latest=state.current;
  else state.current=outcome;
  const stream=Object.hasOwn(scripts,key) && input.action==='run' && result.lines.length===4;
  const sequence=stream?[1,2,2,4,3]:[];
  state.deliveries.push({operationId,action:input.action,version:input.version,sequence});
  store(file,state);
  if (stream) {
    response.writeHead(200,{'content-type':'application/x-ndjson'});
    for (const number of sequence) {
      if (!response.destroyed) response.write(JSON.stringify({key,operationId,number,line:result.lines[number-1]})+'\n');
      if (number===4) await hold(file,'stream',response);
    }
  }
  await hold(file,'delivery',response);
  if (mode==='slow') await new Promise(resolve=>setTimeout(resolve,900));
  if (response.destroyed) return;
  if (mode==='disconnect') return response.destroy();
  if (stream) return response.end(mode==='lost'?'':JSON.stringify({outcome})+'\n');
  return reply(200,mode==='lost'?{}:outcome);
}
