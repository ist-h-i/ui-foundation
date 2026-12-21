import {computed, signal} from '@angular/core';
import {
  beginExecution, executionActions, receiveExecution, requestExecution, stopExecutionObservation,
  type ExecutionAction, type ExecutionIntent, type ExecutionState,
} from '../../../.ui/generated/angular/execution';

export function fixtureActor() {
  const supplied = new URLSearchParams(location.search).get('actor');
  if (supplied && /^[a-f0-9-]{36}$/.test(supplied)) return supplied;
  const key = 'integration-actor';
  const id = sessionStorage.getItem(key) ?? crypto.randomUUID();
  sessionStorage.setItem(key,id);
  return id;
}

type Line = readonly [string,string];
export interface Identity {
  key:string;
  operation:ExecutionState['operation'];
  operationId:number;
  expected:number;
  digest:string;
}
export function matchesAttempt(a?:Identity|null,b?:Identity|null) {
  return !!a && !!b && a.key===b.key && a.operationId===b.operationId && a.operation===b.operation &&
    a.expected===b.expected && a.digest===b.digest;
}
interface Receipt extends Identity {
  latest?: Receipt;
  requestId:number;
  version:number;
  phase:'succeeded'|'failed'|'partial'|'review'|'returned'|'conflict';
  done:readonly string[];
  lines:readonly Line[];
}
interface Metadata {
  key:string;
  version:number;
  permitted:boolean;
  authority:number;
  pending:Identity|null;
}

const validNumber = (value:number) => Number.isSafeInteger(value) && value>=0;
const validLine = (value:unknown):value is Line => Array.isArray(value) && value.length===2 &&
  value.every(text=>typeof text==='string' && text.length>0);

function check(condition:unknown): asserts condition {
  if (!condition) throw new Error('Unconfirmed operation');
}

function checkIdentity(key:string, id:Identity) {
  check(id.key===key && validNumber(id.operationId) && id.operationId>0 && validNumber(id.expected) &&
    ['run','approve','return','retry'].includes(id.operation) && /^[a-f0-9]{64}$/.test(id.digest));
}

function checkReceipt(value:Receipt, id:Identity, requestId:number) {
  checkIdentity(id.key,value);
  check(value.requestId===requestId && value.operationId===id.operationId && value.operation===id.operation &&
    value.digest===id.digest && value.expected===id.expected && validNumber(value.version) &&
    Array.isArray(value.lines) && value.lines.every(validLine) && Array.isArray(value.done));
  const phase=value.phase;
  const failed=phase==='failed'||(phase==='review'&&['approve','return'].includes(value.operation));
  check(phase==='conflict'?value.version!==id.expected:value.version===id.expected+(failed?0:1));
  if (phase==='conflict') return;
  const done=value.done.join(',');
  if (phase==='failed') check(!done || (id.key==='evidence' && done==='rail,hotel'));
  else if (id.key==='brief') {
    check(['review','succeeded','returned'].includes(phase) && done==='dates,policy' && value.lines.length===4);
  } else if (id.key==='evidence') {
    check((phase==='partial' && done==='rail,hotel' && value.lines.length===4) ||
      (phase==='succeeded' && done==='rail,hotel,taxi' && value.lines.length===5));
  } else check(phase==='succeeded' && done==='saved' && !value.lines.length);
}

async function hash(raw:string) {
  const data=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
  return Array.from(new Uint8Array(data), n=>n.toString(16).padStart(2,'0')).join('');
}

function request(url:string, signal:AbortSignal, data?:unknown) {
  return fetch(url,{signal,method:data===undefined?'GET':'PUT',body:JSON.stringify(data)});
}
async function json(response:Response) {
  check(response.ok);
  return response.json();
}

/** A screen-owned HTTP adapter. Every key has its own lock, request and observation lifetime. */
export class ExecutionChannel {
  readonly job=signal<ExecutionState|null>(null);
  readonly version=signal(0);
  readonly remoteVersion=signal(0);
  readonly conflict=signal(false);
  readonly blockedReason=signal<'permission'|'offline'|null>(null);
  readonly busy=signal(false);
  readonly pending=computed(()=>this.busy() || this.job()?.phase==='unknown');
  readonly allowed=computed<readonly ExecutionAction[]>(()=>{
    const job=this.job();
    return !job || this.busy() || this.blockedReason() || (this.conflict() && job.phase!=='unknown') ? [] :
      executionActions(job,['inspect','approve','return','retry']);
  });
  readonly lines=signal<readonly Line[]>([]);
  readonly done=signal<readonly string[]>([]);
  readonly gap=signal(false);
  readonly base:string;
  private authority=0;
  private identity?:Identity;
  private observer?:AbortController;
  private permission?:AbortController;
  private stopped=false;

  constructor(readonly key:string, actor=fixtureActor(), private readonly drawing=false) {
    this.base='/fixture/integration/'+actor+'/'+key;
    this.operationPath=drawing ? '/fixture/drawing/'+actor+'_'+key+'/' : this.base+'/command?operation=';
  }
  readonly operationPath:string;

  private authorize(value:Metadata) {
    check(value.key===this.key && validNumber(value.version) && validNumber(value.authority) &&
      typeof value.permitted==='boolean' && value.authority>=this.authority);
    this.authority=value.authority;
    this.blockedReason.set(value.permitted?null:'permission');
  }

  async refreshPermission() {
    this.permission?.abort();
    const observer=this.permission=new AbortController();
    try {
      const data=await json(await request(this.base+'/permissions',observer.signal));
      if (observer.signal.aborted) return;
      if (data.authority>=this.authority) this.authorize(data);
    } catch {
      if (!observer.signal.aborted) this.blockedReason.set('offline');
    }
  }

  async restore(install:(document:unknown,pending:Identity|null,confirmed:Receipt|null)=>void=()=>{}, attempt?:Identity) {
    if (this.stopped || this.busy()) return;
    this.busy.set(true);
    const observer=this.observer=new AbortController();
    try {
      if (attempt) checkIdentity(this.key,attempt);
      const query=attempt?'?operation='+attempt.operationId:'';
      const value=await json(await request(this.base+'/state'+query,observer.signal));
      if (observer.signal.aborted) return;
      this.authorize(value);
      this.remoteVersion.set(value.version);
      const pending:Identity|null=value.pending;
      const last:Receipt|null=value.current;
      if (pending) {
        checkIdentity(this.key,pending);
        this.version.set(pending.expected);
        this.identity=pending;
        const job={...beginExecution(this.key,pending.operationId),operation:pending.operation};
        this.job.set(stopExecutionObservation(job,job));
      } else if (last) {
        checkIdentity(this.key,last);
        checkReceipt(last,last,last.operationId);
        check(last.version===value.version);
        const job={...beginExecution(this.key,last.operationId),operation:last.operation,phase:'checking' as const};
        this.settle(job,last);
      } else {
        check(value.version===0);
      }
      const confirmed:Receipt|null=value.confirmed;
      if (attempt && confirmed!==null) {
        checkReceipt(confirmed,attempt,attempt.operationId);
        check(confirmed.version<=value.version && !matchesAttempt(attempt,pending));
      }
      install(value.document,pending,confirmed);
    } catch {
      if (!observer.signal.aborted) this.blockedReason.set('offline');
    } finally { this.busy.set(false); }
  }

  private settle(job:ExecutionState, value:Receipt) {
    const conflict=value.phase==='conflict';
    const phase=value.phase==='conflict'?'failed':value.phase;
    const next=receiveExecution(job,{...job,sequence:job.sequence+1,completed:value.done.length,phase});
    check(next!==job);
    this.job.set(next);
    this.done.set(value.done);
    this.lines.set(value.lines);
    this.gap.set(false);
    this.conflict.set(conflict);
    this.remoteVersion.set(value.version);
    this.version.set(conflict?value.expected:value.version);
  }

  /** A broken stream keeps the contiguous prefix. A gap requires a complete, validated snapshot. */
  private async stream(response:Response, job:ExecutionState, signal:AbortSignal) {
    check(response.body);
    const reader=response.body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer='',receipt:Receipt|undefined;
    for (;;) {
      const chunk=await reader.read();
      signal.throwIfAborted();
      if (chunk.done) break;
      buffer+=chunk.value;
      const rows=buffer.split('\n');
      buffer=rows.pop()!;
      for (const row of rows) {
        const part=JSON.parse(row);
        if (part.outcome) {receipt=part.outcome;continue;}
        if (part.key!==this.key || part.operationId!==job.operationId) continue;
        check(Number.isSafeInteger(part.number) && part.number>0 && validLine(part.line));
        if (part.number<=this.lines().length) continue;
        if (part.number!==this.lines().length+1) this.gap.set(true);
        if (!this.gap()) this.lines.update(lines=>[...lines,part.line]);
      }
    }
    check(!buffer && receipt);
    if (!this.gap()) return receipt;
    const url=this.base+'/snapshot?request='+job.requestId+'&operation='+job.operationId;
    return json(await request(url,signal));
  }

  async submit(document:unknown, intent?:ExecutionIntent, options:{
    mode?:string; overwrite?:boolean; current?:()=>boolean; issued?:(attempt:Identity)=>void;
  }={}) {
    const previous=this.job();
    const inspecting=intent?.action==='inspect';
    if (this.stopped || this.busy() || this.blockedReason() || (this.conflict() && !inspecting && !options.overwrite) ||
        (!inspecting && previous?.phase==='unknown')) return;
    const allowed=this.allowed();
    if (intent && (!previous || !allowed.includes(intent.action))) return;
    // Capture the payload and claim this key before either hashing or issuing a number.
    const version=options.overwrite ? this.remoteVersion():this.version();
    const action=intent?.action??'run';
    const raw=JSON.stringify({action,version,document});
    const authority=this.authority;
    const observer=this.observer=new AbortController();
    this.busy.set(true);
    const signal=observer.signal;
    const timer=setTimeout(()=>observer.abort(),12000);
    let job:ExecutionState|undefined;
    try {
      const ticket=await json(await request(this.base+'/issue',signal,{purpose:inspecting?'inspect':'write'}));
      signal.throwIfAborted();
      this.authorize(ticket);
      if (!ticket.permitted || this.authority!==authority || (options.current && !options.current())) return;
      const requestId=ticket.requestId;
      check(validNumber(requestId) && requestId>(previous?.requestId??0));
      if (!inspecting && ticket.pending) {this.blockedReason.set('offline');return;}
      if (!inspecting && this.key==='business' && ticket.version!==version) {
        this.remoteVersion.set(ticket.version);
        this.conflict.set(true);
        return;
      }
      const next=intent?requestExecution(previous!,intent,allowed,requestId):beginExecution(this.key,requestId);
      if (next===previous) return;
      const digest=inspecting?this.identity?.digest:await hash(raw);
      signal.throwIfAborted();
      check(digest);
      if (this.blockedReason() || this.authority!==authority || this.job()!==previous ||
          (options.current && !options.current())) return;
      const {operationId,operation}=next;
      if (!inspecting) this.identity={key:this.key,operationId,operation,expected:version,digest};
      check(this.identity && this.identity.operationId===operationId);
      if (!inspecting) options.issued?.(this.identity);
      if (!inspecting) this.conflict.set(false);
      this.job.set(job=next);
      const lookup=this.drawing ? this.operationPath+operationId+'?request='+requestId :
        this.base+'/inspect?operation='+operationId+'&request='+requestId;
      const command=this.operationPath+operationId+(this.drawing?'?mode='+encodeURIComponent(options.mode??'ok'):'');
      const response=inspecting?await request(lookup,signal):await fetch(command,{
        signal,method:'POST',headers:{'Content-Type':'application/json'},body:raw,
      });
      const value=response.headers.get('content-type')?.includes('ndjson') ?
        await this.stream(response,job,signal):await json(response);
      signal.throwIfAborted();
      if (value.rejected && value.operationId===operationId && value.digest===digest && !inspecting) {
        this.authorize(value);
        if (!this.blockedReason()) this.blockedReason.set('offline');
        this.job.set(previous);
        return;
      }
      if (value.missing && value.permitted===false) this.authorize(value);
      checkReceipt(value,this.identity,requestId);
      // Never acknowledge an outcome the workflow model itself cannot accept.
      const superseded=value.phase==='conflict' && (this.key==='brief'||this.key==='evidence');
      const current:Receipt=superseded?value.latest:value;
      if (superseded) {
        check(current && current.key===this.key && current.version===value.version &&
          current.operationId<operationId && current.phase!=='conflict');
        checkReceipt(current,current,current.operationId);
      }
      const accepted=superseded?{...beginExecution(this.key,current.operationId),
        operation:current.operation,phase:'checking' as const}:job;
      const phase=current.phase==='conflict'?'failed':current.phase;
      check(receiveExecution(accepted,{...accepted,sequence:1,completed:current.done.length,phase})!==accepted);
      const ack=await json(await request(this.base+'/ack',signal,{operationId,digest}));
      signal.throwIfAborted();
      check(ack.key===this.key && ack.operationId===operationId && !ack.pending);
      this.authorize(ack);
      check(ack.version>=current.version);
      if (ack.version>current.version && (this.key==='brief'||this.key==='evidence')) {
        const latest:Receipt=ack.current;
        check(latest && latest.key===this.key && latest.version===ack.version &&
          latest.operationId>current.operationId && latest.phase!=='conflict');
        checkReceipt(latest,latest,latest.operationId);
        this.settle({...beginExecution(this.key,latest.operationId),operation:latest.operation,phase:'checking'},latest);
        return latest;
      }
      this.settle(accepted,current);
      // An old operation can be confirmed after a different tab has saved.
      // Its receipt clears that attempt, but cannot advance local edits to
      // the other writer's version.
      if (ack.version>current.version) {
        this.remoteVersion.set(ack.version);
        this.conflict.set(true);
      }
      return current;
    } catch {
      if (job && this.job()===job) this.job.set(stopExecutionObservation(job,job));
      else if (!this.stopped) this.blockedReason.set('offline');
      return;
    } finally {
      clearTimeout(timer);
      this.busy.set(false);
    }
  }

  stop() {
    this.stopped=true;
    this.permission?.abort();
    this.observer?.abort();
    const job=this.job();
    if (job) this.job.set(stopExecutionObservation(job,job));
  }
}
