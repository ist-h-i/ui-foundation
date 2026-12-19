import {computed,signal,type WritableSignal} from '@angular/core';
import {createDrawingState,markDrawingSaved,parseDrawing,serializeDrawing,type DrawingState} from '../../.ui/generated/angular/drawing-model';
import {ExecutionChannel,fixtureActor,matchesAttempt,type Identity} from './integration/transport';

interface RestoreDocument<S> {
  id:string;
  session:(s:S)=>object;
  parse:(raw:string)=>S;
  onRestore?:(s:S)=>void;
  canRestore?:()=>boolean;
}

// A document and its save attempts stay together when the user switches tabs.
export class DocumentSession<S extends {contentId:number; savedId:number; revision:number}> {
  readonly state:WritableSignal<S>;
  private readonly channel:ExecutionChannel;
  readonly job;
  readonly conflict;
  readonly version;
  readonly remoteVersion;
  readonly blockedReason;
  readonly pending;
  readonly dirty=computed(()=>this.state().contentId!==this.state().savedId);
  private attempt?:Identity;
  private sent?:{session:object;id:number};
  private loadedVersion?:number;
  private readonly localKey:string;
  private readonly initial:S;
  private restored=false;
  private discarded=false;

  constructor(initial:S, private readonly payload:(s:S)=>unknown,
              private readonly saved:(s:S, id:number)=>S, private readonly recovery?:RestoreDocument<S>){
    const channel=this.channel=new ExecutionChannel(recovery?.id??'drawing',recovery?fixtureActor():crypto.randomUUID(),true);
    this.job=channel.job;
    this.conflict=channel.conflict;
    this.version=channel.version;
    this.remoteVersion=channel.remoteVersion;
    this.blockedReason=channel.blockedReason;
    this.pending=channel.pending;
    this.localKey=channel.base+'/pending-edits';
    const cache=recovery && sessionStorage.getItem(this.localKey);
    if (cache) {
      try {
        const copy=JSON.parse(cache);
        initial={...recovery.parse(copy.document),savedId:-1};
        this.restored=true;
      } catch { this.blockedReason.set('offline'); }
    }
    this.initial=initial;
    this.state=signal(initial);
    if (recovery) {
      window.addEventListener('pagehide',this.remember);
      void this.resume();
    }
  }

  private session(s:S) {
    return this.recovery ? this.recovery.session(s) : (s as S & {session:object}).session;
  }

  // Only submitted/confirmed project content is serialized. Field drafts are owned by the editors.
  private readonly remember=()=>{
    if (!this.recovery || this.discarded) return;
    const state=this.state();
    if (this.dirty() || this.pending() || this.conflict()) {
      sessionStorage.setItem(this.localKey,JSON.stringify({
        document:JSON.stringify(this.payload(state)),version:this.version(),attempt:this.attempt,conflict:this.conflict(),
        same:this.sent?.session===this.session(state) && this.sent.id===state.contentId,
      }));
    } else sessionStorage.removeItem(this.localKey);
  };

  async resume() {
    if (this.job() || !this.recovery) {
      await this.channel.refreshPermission();
      return;
    }
    const recovery=this.recovery;
    const start=this.state();
    const initial=this.initial;
    const cache=this.restored?JSON.parse(sessionStorage.getItem(this.localKey)!):null;
    await this.channel.restore((remote,pending,confirmed)=>{
      if (cache) {
        this.attempt=cache.attempt;
        if (cache.conflict) {
          this.conflict.set(true);
          this.version.set(cache.version);
        } else if (pending && cache.same && matchesAttempt(cache.attempt,pending)) {
          this.sent={session:this.session(initial),id:initial.contentId};
        } else if (confirmed?.phase==='succeeded') {
          // The acknowledgement may have reached the server before the tab
          // closed. Only the exact submitted content becomes clean.
          if (pending || confirmed.version!==this.remoteVersion()) {
            this.conflict.set(true);
            this.version.set(confirmed.version);
          } else if (cache.same && this.session(initial)===this.session(this.state())) {
            this.state.set(this.saved(this.state(),initial.contentId));
          }
          this.attempt=undefined;
          this.remember();
        } else if (pending ? !matchesAttempt(cache.attempt,pending) : cache.version!==this.version()) {
          this.conflict.set(true);
          this.version.set(cache.version);
        }
        return;
      }
      if (!remote) return;
      if (this.initial.revision!==start.revision || this.session(this.initial)!==this.session(start) ||
          this.session(this.state())!==this.session(start) || this.state().revision!==start.revision ||
          this.state().contentId!==start.contentId || recovery.canRestore?.()===false) {
        this.conflict.set(true);
        return;
      }
      const next=recovery.parse(JSON.stringify(remote));
      this.state.set(pending?{...next,savedId:-1}:next);
      if (pending) this.sent={session:this.session(next),id:next.contentId};
      recovery.onRestore?.(this.state());
    },cache?.attempt);
  }

  discardLocal() {
    if (this.pending()) return false;
    this.discarded=true;
    window.removeEventListener('pagehide',this.remember);
    sessionStorage.removeItem(this.localKey);
    return true;
  }

  stop() {
    this.remember();
    window.removeEventListener('pagehide',this.remember);
    this.channel.stop();
  }

  async save(mode='ok',resolveConflict=false) {
    if (this.channel.busy() || this.blockedReason() || this.conflict()&&!resolveConflict) return;
    const old=this.job(), checking=old?.phase==='unknown';
    const state=this.state(), session=this.session(state);
    if (!checking && !resolveConflict && !this.dirty()) return;
    const retry=!resolveConflict && old?.phase==='failed' && this.sent?.session===session && this.sent.id===state.contentId;
    const intent=checking?{...old,action:'inspect' as const}:retry?{...old,action:'retry' as const}:undefined;
    if (!checking) {this.sent={session,id:state.contentId};this.attempt=undefined;}
    const preserveConflict=checking && this.conflict();
    const value=await this.channel.submit(checking?undefined:this.payload(state),intent,{
      mode,overwrite:resolveConflict,current:()=>this.session(this.state())===session,
      issued:attempt=>{this.attempt=attempt;},
    });
    if (preserveConflict) {
      this.conflict.set(true);
      this.version.set(value?.expected??this.version());
    } else if (!this.conflict() && value?.phase==='succeeded' && this.sent?.session===this.session(this.state())) {
      this.state.set(this.saved(this.state(),this.sent.id));
    }
    this.remember();
  }

  async load() {
    const response=await fetch(this.channel.operationPath+'0');
    if (!response.ok) throw new Error('load');
    const value=await response.json();
    if (value.key!==this.channel.key || value.pending || !value.document ||
        value.version!==(this.conflict()?this.remoteVersion():this.version())) throw new Error('version');
    this.loadedVersion=value.version;
    return value.document as unknown;
  }

  acceptLoaded() {
    if (this.loadedVersion===undefined) return;
    this.version.set(this.loadedVersion);
    this.conflict.set(false);
    this.loadedVersion=undefined;
    this.remember();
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
