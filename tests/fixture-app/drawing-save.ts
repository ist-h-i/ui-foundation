import {computed,signal,type WritableSignal} from '@angular/core';
import {beginExecution,requestExecution,receiveExecution,stopExecutionObservation,type ExecutionState} from '../../.ui/generated/angular/execution';
import {createDrawingState,markDrawingSaved,parseDrawing,serializeDrawing,type DrawingState} from '../../.ui/generated/angular/drawing-model';

// A document and its save attempts stay together when the user switches tabs.
export class DocumentSession<S extends {contentId:number; savedId:number}> {
  constructor(initial:S, private readonly payload:(s:S)=>unknown,
              private readonly saved:(s:S, id:number)=>S){this.state=signal(initial);}
  readonly state:WritableSignal<S>;
  readonly job=signal<ExecutionState|null>(null);
  readonly conflict=signal(false);
  readonly dirty=computed(()=>this.state().contentId!==this.state().savedId);
  readonly pending=computed(()=>['running','retrying','checking','unknown'].includes(this.job()?.phase??''));
  private readonly key=crypto.randomUUID();
  private version=0;
  private sentId=0;
  private request=0;
  private observer?:AbortController;
  private conflictVersion=0;

  stop(){
    this.observer?.abort();
    const job=this.job();
    if(job)this.job.set(stopExecutionObservation(job,job));
  }
  async save(mode='ok',resolveConflict=false) {
    const old=this.job(),checking=old?.phase==='unknown';
    if((!checking&&this.pending())||this.conflict()&&!resolveConflict)return;
    const retry=old?.phase==='failed'&&this.sentId===this.state().contentId;
    const action=checking?'inspect':'retry';
    const job=checking||retry?requestExecution(old!,{...old!,action},[action],++this.request):beginExecution(this.key,++this.request);
    if(job===old)return;
    if(!checking)this.sentId=this.state().contentId;
    if(resolveConflict)this.version=this.conflictVersion;
    this.conflict.set(false);
    this.job.set(job);
    const observer=this.observer=new AbortController();
    const timer=setTimeout(()=>observer.abort(),12000);
    try {
      const url='/fixture/drawing/'+this.key+'/'+job.operationId;
      const response=await fetch(checking?url:url+'?mode='+mode,{signal:observer.signal,
        method:checking?'GET':'POST',headers:{'Content-Type':'application/json'},
        body:checking?undefined:JSON.stringify({version:this.version,document:this.payload(this.state())})});
      const value=await response.json();
      if(this.job()!==job)return;
      if(!response.ok||value.key!==job.key||value.operationId!==job.operationId||
        !Number.isSafeInteger(value.version)||!['succeeded','failed','conflict'].includes(value.phase)||
        value.phase==='succeeded'&&value.version!==this.version+1)throw new Error('unknown');
      const conflict=value.phase==='conflict';
      const outcome=receiveExecution(job,{...job,sequence:1,completed:value.phase==='succeeded'?1:0,
        phase:conflict?'failed':value.phase});
      this.job.set(outcome);
      if(conflict){this.conflictVersion=value.version;this.conflict.set(true);}
      if(outcome.phase==='succeeded'){
        this.version=value.version;
        this.state.update(state=>this.saved(state,this.sentId));
      }
    } catch {
      if(this.job()===job)this.job.set(stopExecutionObservation(job,job));
    } finally { clearTimeout(timer); }
  }

  async load() {
    const response=await fetch('/fixture/drawing/'+this.key+'/0');
    if(!response.ok)throw new Error('load');
    const value=await response.json();
    if(value.version!==this.version||!value.document)throw new Error('version');
    return value.document as unknown;
  }
}

export class DrawingSession extends DocumentSession<DrawingState> {
  constructor(initial:DrawingState){super(initial,s=>s.document,markDrawingSaved);}
  export(){return serializeDrawing(this.state().document);}
  import(value:string) {
    if(this.pending())return false;
    try {
      const doc=parseDrawing(value);
      const initial=createDrawingState(doc);
      this.state.set({...initial,savedId:-1});
      this.job.set(null);
      return true;
    }catch{return false;}
  }
}
