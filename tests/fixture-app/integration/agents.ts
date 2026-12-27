import {
  afterNextRender,ChangeDetectionStrategy,Component,computed,DestroyRef,inject,signal,viewChild,
} from '@angular/core';
import {ActionControl,FieldControl,FormField,injectUiLocale} from '../../../.ui/generated/angular/core';
import {ExecutionStatus,type ExecutionIntent} from '../../../.ui/generated/angular/execution';
import {MessageList,type ChatMessage} from '../../../.ui/generated/angular/messaging';
import {
  applyDrawingIntent,createDrawingState,DrawingSurface,makeDrawingConnection,makeDrawingObject,newDrawingPage,
  type DrawingIntent,
} from '../../../.ui/generated/angular/drawing';
import {ExecutionChannel} from './transport';

type JobId='brief'|'evidence';
const graph=()=>signal(createDrawingState({version:1,pages:[{...newDrawingPage('Review'),width:530,height:314,margin:8}]}));

@Component({
  selector:'fixture-agents',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[ActionControl,FieldControl,FormField,ExecutionStatus,MessageList,DrawingSurface],
  template:`
    <section data-agents [attr.data-ready]="ready()" [attr.data-selected]="selected()">
      <header>
        <div>
          <h1>{{t('出張申請の自動審査','Travel request checks')}}</h1>
          <p>{{t('申請内容と領収書を並行して確認します。','Review the request and receipts in parallel.')}}</p>
        </div>
        <button uiAction emphasis="primary" data-run [disabled]="!canRun()" (click)="run()">
          {{t('未開始の審査を実行','Run pending checks')}}
        </button>
      </header>
      <div class="columns">
        @for (job of jobs;track job.key) {
          <section [attr.data-job]="job.key" [attr.data-completed]="job.done().length">
            <h2>
              <button uiAction [attr.data-select]="job.key" [attr.aria-pressed]="job===current()"
                aria-controls="job-details" (click)="select(job)">
                {{name(job)}} · <bdi dir="ltr">{{job.done().length}}/{{job===brief ? 2 : 3}}</bdi>
              </button>
            </h2>
            @if (job.blockedReason(); as reason) {
              <p role="alert" data-blocked>{{reason==='permission'?
                t('権限がありません。審査責任者に確認してください。','Access unavailable. Contact the review lead.') :
                t('処理に接続できません。権限を再確認してください。','Disconnected. Recheck access.')}}</p>
            }
            @if (job.job(); as state) {
              <ui-execution-status (focusin)="revealStatus($event)" [state]="state" [label]="name(job)" [message]="message(job)"
                [allowed]="job.allowed()" (intent)="act(job,$event)"/>
            } @else {
              <p role="status">{{job.busy()?t('接続中','Connecting'):t('未開始','Not started')}}</p>
            }
            <button uiAction data-refresh (click)="refresh(job)">{{t('権限を確認','Check access')}} · {{name(job)}}</button>
          </section>
        }
      </div>

      <section id="job-details">
        <h2>{{name(current())}}</h2>
        <div class="columns">
          <div class="stack">
            <h3>{{t('処理の依存関係','Dependencies')}}</h3>
            <ui-drawing-surface [state]="diagram()" [readonly]="true" (intent)="draw($event)"
              [label]="t('依存関係。下の一覧でも確認できます。','Dependencies, also listed below.')"/>
            <ul data-nodes>
              @for (node of nodes();track node.id) {
                <li>
                  <button uiAction [attr.data-node]="node.id" [attr.aria-pressed]="diagram().selection.ids.includes(node.id)"
                    (click)="draw({type:'select',ids:[node.id]})">{{node.name}}</button>
                  <span>{{node.status}}</span>
                </li>
              }
            </ul>
          </div>
          <div class="stack">
            <h3>{{t('審査記録','Review log')}}</h3>
            <ui-form-field labelPosition="above" [controlId]="'comment-'+selected()"
              [label]="t('手元のメモ','Personal note')+' · '+name(current())">
              <input uiFieldControl data-comment [value]="notes[selected()]" (input)="write($event)" />
            </ui-form-field>
            <p role="status" data-recovery>{{current().gap()?t('出力に欠番があります。確認済みの記録を表示中です。',
              'Missing output. Showing verified entries.'):''}}</p>
            <div class="log" data-log tabindex="0" role="region" [attr.aria-label]="t('審査記録','Review log')" [attr.data-count]="messages().length">
              @if (messages().length) {
                <ui-message-list [label]="name(current())+t('の出力',' output')" [messages]="messages()"/>
              } @else {
                <p>{{t('出力を受信すると、ここに表示します。','Results will appear here as they arrive.')}}</p>
              }
            </div>
          </div>
        </div>
      </section>
    </section>
  `,
  styles:`
    :host {display:block;min-inline-size:0;color:var(--ui-color-text);overflow-wrap:anywhere}
    header,li {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--ui-space-control-gap)}
    h1,h2,h3,p,ul {margin:0}
    h1,h2,h3 {font-weight:var(--ui-weight-heading);line-height:var(--ui-leading-heading)}
    h1 {font-size:var(--ui-text-page-title)}
    h2 {font-size:var(--ui-text-section-title)}
    h3 {font-size:var(--ui-text-subheading)}
    header p,.log > p {color:var(--ui-color-muted)}
    .columns {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--ui-size-sidebar)),1fr));
      gap:var(--ui-space-section);margin-block-start:var(--ui-space-field)}
    .columns > * {display:grid;grid-template-columns:minmax(0,1fr);gap:var(--ui-space-control-gap);align-content:start}
    .stack > ui-form-field {margin-block-end:0}
    .columns > section > button {justify-self:start}
    [data-select] bdi {white-space:nowrap}
    #job-details {margin-block-start:var(--ui-space-section);border-block-start:var(--ui-border-control) solid var(--ui-color-border);
      padding-block-start:var(--ui-space-field)}
    [aria-pressed=true] {border-color:var(--ui-color-tab-selected);color:var(--ui-color-tab-selected);font-weight:var(--ui-weight-heading)}
    [role=alert] {background:var(--ui-color-warning-surface);color:var(--ui-color-warning);padding:var(--ui-space-field)}
    ui-drawing-surface {block-size:var(--ui-size-sidebar)}
    ul {display:grid;gap:var(--ui-space-control-gap);list-style:none;padding:0}
    [data-recovery]:empty {display:none}
    .log:focus-visible {outline:var(--ui-border-focus) solid var(--ui-color-focus)}
    .log {max-block-size:var(--ui-size-collection-viewport);overflow:auto}
  `,
})
export class AgentsApp {
  private readonly locale=injectUiLocale();
  protected t(ja:string,en:string) {return this.locale().locale.startsWith('ja')?ja:en;}
  protected readonly brief=new ExecutionChannel('brief');
  protected readonly evidence=new ExecutionChannel('evidence');
  protected readonly jobs=[this.brief,this.evidence];
  protected readonly ready=signal(false);
  protected readonly current=signal(this.brief);
  protected readonly selected=computed<JobId>(()=>this.current()===this.brief?'brief':'evidence');
  protected readonly notes={brief:'',evidence:''};
  private readonly graphs={brief:graph(),evidence:graph()};
  private readonly surface=viewChild.required(DrawingSurface);
  private readonly destroy=inject(DestroyRef);
  protected readonly canRun=computed(()=>this.ready() && this.jobs.some(job=>this.startable(job)));

  constructor() {
    for (const channel of this.jobs) {
      const id=channel.key as JobId;
      this.notes[id]=sessionStorage.getItem(channel.base+'/memo')??'';
    }
    void Promise.all(this.jobs.map(channel=>channel.restore())).then(()=>{
      if (!this.destroy.destroyed) this.ready.set(true);
    });
    afterNextRender(()=>this.surface().fit());
    this.destroy.onDestroy(()=>this.jobs.forEach(channel=>channel.stop()));
  }

  protected revealStatus(event:FocusEvent) {
    if(event.target instanceof HTMLElement && event.target.matches('[role=status]:focus-visible'))
      event.target.scrollIntoView({block:'center',inline:'nearest'});
  }
  protected name(job:ExecutionChannel) {
    return job===this.brief?this.t('申請内容','Request'):this.t('領収書','Receipts');
  }
  protected message(job:ExecutionChannel) {
    switch (job.job()?.phase) {
      case 'partial':return this.t('鉄道・宿泊は確認済みです。タクシーの画像だけ再試行できます。',
        'Rail and hotel verified. Retry the taxi receipt only.');
      case 'review':return this.t('日程と規程を照合しました。申請内容の確認を承認するか、申請者へ差し戻してください。',
        'Dates and policy checked. Approve the request review or return it to the applicant.');
      case 'unknown':return job===this.brief?
        this.t('申請内容の審査結果を照会してください。','Check the result of the original request review.'):
        this.t('領収書の確認結果を照会してください。','Check the result of the original receipt checks.');
      case 'failed':return this.t('処理が完了しませんでした。未完了分を再試行できます。','Retry the incomplete checks.');
      case 'succeeded':return job===this.brief?this.t('申請内容の確認を承認しました。','Request review approved.'):
        this.t('領収書3件の確認が完了しました。','All three receipts verified.');
      case 'returned':return this.t('申請者に差し戻しました。','Returned to the applicant.');
      default:return this.t('確認済みの記録は引き続き閲覧できます。','Verified entries remain available.');
    }
  }
  private startable(job:ExecutionChannel) {return !job.job() && !job.busy() && !job.blockedReason();}
  protected run() {
    if (!this.ready()) return;
    for (const channel of this.jobs) if (this.startable(channel)) void channel.submit({});
  }
  protected refresh(job:ExecutionChannel) {
    if (!job.job()) void job.restore();
    else void job.refreshPermission();
  }
  protected act(job:ExecutionChannel,intent:ExecutionIntent) {
    const partial=job===this.evidence && job.done().length===2;
    void job.submit(partial?{only:'taxi'}:{},intent);
  }
  private readonly visited=new Set([this.brief]);
  protected select(job:ExecutionChannel) {
    if (this.current()===job) return;
    if (!this.visited.has(job)) {
      const viewport=this.diagram().viewport;
      this.graphs[job.key as JobId].update(state=>({...state,viewport}));
      this.visited.add(job);
    }
    this.current.set(job);
  }
  protected write(event:Event) {
    const value=(event.target as HTMLInputElement).value;
    this.notes[this.selected()]=value;
    sessionStorage.setItem(this.current().base+'/memo',value);
  }

  protected readonly messages=computed<ChatMessage[]>(()=>{
    const job=this.current();
    return job.lines().map(([ja,en],index)=>({
      id:job.key+'-'+index,author:this.name(job),text:this.t(ja,en),time:'09:0'+index,state:'sent',attachments:[],
    }));
  });
  protected readonly nodes=computed(()=>{
    const channel=this.current(),phase=channel.job()?.phase;
    const tasks=channel===this.brief ? [
      ['dates',this.t('出張日程','Dates')],['policy',this.t('社内規程','Policy')],
    ] : [
      ['rail',this.t('鉄道','Rail')],['hotel',this.t('宿泊','Hotel')],['taxi',this.t('タクシー','Taxi')],
    ];
    return tasks.map(([id,name])=>({
      id,name,status:channel.done().includes(id)?this.t('確認済み','Verified'):
        phase==='partial'||phase==='failed'?this.t('要再試行','Retry needed'):
        phase==='unknown'||phase==='checking'?this.t('結果不明','Unknown'):
        phase?this.t('処理中','Checking'):this.t('未開始','Pending'),
    }));
  });
  protected readonly diagram=computed(()=>{
    const state=this.graphs[this.selected()](),page=state.document.pages[0],layer=page.layers[0].id;
    const nodes=this.nodes();
    const root=this.name(this.current());
    const objects=[makeDrawingObject('node',layer,{x:25,y:122,width:156,height:70},
      {name:root,id:'source',text:root,fontSize:20})];
    const connections=nodes.map((node,index)=>{
      const text=node.name+'\n'+node.status;
      objects.push(makeDrawingObject('node',layer,{x:300,y:(index+.5)*300/nodes.length-31,width:200,height:76},
        {id:node.id,name:node.name,text,fontSize:18,fill:this.current().done().includes(node.id)?'#def3e8':'#f3f5fa'}));
      return makeDrawingConnection('source',node.id,layer,{id:'input-'+node.id,start:'right',end:'left'});
    });
    return {...state,document:{...state.document,pages:[{...page,objects,connections}]}};
  });
  protected draw(intent:DrawingIntent) {
    if (intent.type!=='select' && intent.type!=='viewport') return;
    const result=applyDrawingIntent(this.diagram(),intent);
    if (result.accepted) this.graphs[this.selected()].set(result.state);
  }
}
