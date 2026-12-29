import {
  afterNextRender,ChangeDetectionStrategy,Component,computed,DestroyRef,ElementRef,inject,signal,viewChild,
} from '@angular/core';
import {ActionControl,FieldControl,FormField,injectUiLocale} from '../../../.ui/generated/angular/core';
import {ProgressBar} from '../../../.ui/generated/angular/feedback';
import {Icon,selected} from '../../../.ui/generated/angular/icons';
import {shape as chevron} from '../../../.ui/generated/angular/icons/chevron-down';
import {shape as check} from '../../../.ui/generated/angular/icons/circle-check';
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
  providers:[selected(chevron,check)],
  imports:[ActionControl,FieldControl,FormField,ExecutionStatus,ProgressBar,Icon,MessageList,DrawingSurface],
  template:`
    <section data-agents [attr.data-ready]="ready()" [attr.data-selected]="selected()">
      <header>
        <h1>{{t('出張申請の自動審査','Travel request checks')}}</h1>
        <button uiAction emphasis="primary" data-run [disabled]="!canRun()" [focusOnDisable]="checks" (click)="run()">
          {{t('未開始の審査を実行','Run pending checks')}}
        </button>
      </header>
      <div class="columns jobs" #checks tabindex="-1" role="group" [attr.aria-label]="t('審査の進捗','Review progress')">
        @for (job of jobs;track job.key) {
          @let total = job===brief ? 2 : 3;
          <section [attr.data-job]="job.key" [attr.data-completed]="job.done().length">
            <h2>
              <button type="button" [attr.data-select]="job.key" [attr.aria-pressed]="job===current()"
                aria-controls="job-details" (click)="select(job)">
                <span class="subject">{{name(job)}} <ui-icon name="chevron-down" /></span>
                <span class="ui-sr-only"> · </span>
                <bdi dir="ltr">{{job.done().length}}/{{total}}</bdi>
              </button>
            </h2>
            <ui-progress-bar [controlId]="'progress-'+job.key" [label]="name(job)" [showLabel]="false"
              [showDescription]="false" [value]="job.done().length" [total]="total" />
            @if (job.blockedReason(); as reason) {
              <p role="alert" data-blocked>{{reason==='permission'?
                t('権限がありません。審査責任者に確認してください。','Access unavailable. Contact the review lead.') :
                t('処理に接続できません。権限を再確認してください。','Disconnected. Recheck access.')}}</p>
            }
            @if (job.job(); as state) {
              <ui-execution-status (focusin)="revealStatus($event)" [state]="state" [label]="name(job)" [message]="message(job)"
                [allowed]="job.allowed()" (intent)="act(job,$event)"/>
            }
            <div class="access">
              @if (!job.job()) {
                <p role="status">{{job.busy()?t('接続中','Connecting'):t('未開始','Not started')}}</p>
              }
              <button uiAction emphasis="tertiary" size="small" data-refresh (click)="refresh(job)">
                {{t('権限を確認','Check access')}}<span class="ui-sr-only"> · {{name(job)}}</span>
              </button>
            </div>
          </section>
        }
      </div>

      <section id="job-details">
        <h2>{{name(current())}}</h2>
        <div class="columns">
          <div class="stack">
            <h3>{{t('審査の内訳','Checks')}}</h3>
            <ui-drawing-surface class="ui-drawing-figure" [state]="diagram()" [readonly]="true" (intent)="draw($event)"
              [label]="t('依存関係。下の一覧でも確認できます。','Dependencies, also listed below.')"/>
            <ul data-nodes>
              @for (node of nodes();track node.id) {
                <li>
                  <button type="button" [attr.data-node]="node.id" [attr.aria-pressed]="diagram().selection.ids.includes(node.id)"
                    [attr.aria-labelledby]="'node-'+node.id" [attr.aria-describedby]="'status-'+node.id"
                    (click)="draw({type:'select',ids:[node.id]})">
                    <span [id]="'node-'+node.id">{{node.name}}</span>
                    <span class="status" [id]="'status-'+node.id" [class.verified]="current().done().includes(node.id)">
                      @if (current().done().includes(node.id)) { <ui-icon name="circle-check" /> }
                      {{node.status}}
                    </span>
                  </button>
                </li>
              }
            </ul>
          </div>
          <div class="stack">
            <h3>{{t('審査記録','Review log')}}</h3>
            <p role="status" data-recovery>{{current().gap()?t('出力に欠番があります。確認済みの記録を表示中です。',
              'Missing output. Showing verified entries.'):''}}</p>
            <div class="log" data-log tabindex="0" role="region" [attr.aria-label]="t('審査記録','Review log')" [attr.data-count]="messages().length">
              @if (messages().length) {
                <ui-message-list [label]="name(current())+t('の出力',' output')" [messages]="messages()"/>
              } @else {
                <p><bdi>{{t('まだ記録はありません。','No entries yet.')}}</bdi></p>
              }
            </div>
            <ui-form-field labelPosition="above" [controlId]="'comment-'+selected()"
              [label]="t('手元のメモ','Personal note')+' · '+name(current())">
              <input uiFieldControl data-comment [value]="notes[selected()]" (input)="write($event)" />
            </ui-form-field>
          </div>
        </div>
      </section>
    </section>
  `,
  styles:`
    :host {display:block;min-inline-size:0;color:var(--ui-color-text);overflow-wrap:anywhere}
    header,.access,.subject,.status,[data-select],[data-node] {
      display:flex;flex-wrap:wrap;align-items:center;gap:var(--ui-space-control-gap);min-inline-size:0;
    }
    header,.access,[data-select],[data-node] {justify-content:space-between}
    h1,h2,h3,p,ul {margin:0}
    h1,h2,h3 {font-weight:var(--ui-weight-heading);line-height:var(--ui-leading-heading);text-wrap:balance}
    h1 {font-size:var(--ui-text-page-title)}
    h2 {font-size:var(--ui-text-section-title)}
    h3 {font-size:var(--ui-text-subheading)}
    .access,.status,.log > p {color:var(--ui-color-muted);font-size:var(--ui-text-small)}
    .columns {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--ui-size-sidebar)),1fr));
      gap:var(--ui-space-field);margin-block-start:var(--ui-space-field)}
    .columns > * {display:grid;grid-template-columns:minmax(0,1fr);gap:var(--ui-space-control-gap);align-content:start;min-inline-size:0}
    .jobs > section {padding:var(--ui-space-table-x);border-radius:var(--ui-radius-surface);background:var(--ui-color-background)}
    .stack {padding-block-start:var(--ui-space-table-y);border-block-start:var(--ui-border-control) solid var(--ui-color-divider)}
    [data-select],[data-node] {
      inline-size:100%;min-block-size:var(--ui-size-control);padding:var(--ui-space-control-gap);
      box-sizing:border-box;border:0;border-radius:var(--ui-radius-control);background:transparent;
      font:inherit;cursor:pointer;color:var(--ui-color-text);text-align:start;overflow-wrap:anywhere;
    }
    [data-select]:hover,[data-node]:hover {background:var(--ui-color-selected-surface)}
    [aria-pressed=true] {background:var(--ui-color-selected-surface);color:var(--ui-color-selected-text);font-weight:var(--ui-weight-heading)}
    [aria-pressed=true] .subject,[data-node][aria-pressed=true] > span:first-child {text-decoration:underline;text-underline-position:under}
    .subject ui-icon {color:var(--ui-color-link)}
    [data-select] bdi {white-space:nowrap;font-size:var(--ui-text-page-title);font-variant-numeric:tabular-nums}
    [data-refresh] {margin-inline-start:auto;padding-inline:var(--ui-space-control-gap)}
    .status.verified {color:var(--ui-color-success)}
    .stack > ui-form-field {margin-block-end:0}
    #job-details {margin-block-start:var(--ui-space-section)}
    #job-details .columns {margin-block-start:var(--ui-space-control-gap);align-items:start}
    [role=alert] {background:var(--ui-color-warning-surface);color:var(--ui-color-warning);padding:var(--ui-space-field)}
    ui-drawing-surface {
      block-size:max(var(--ui-size-grid-item),calc(var(--ui-size-collection-item) * 3));
      font-size:var(--ui-text-small);
    }
    ul {list-style:none;padding:0}
    li+li,.stack > ui-form-field {border-block-start:var(--ui-border-control) solid var(--ui-color-divider)}
    .stack > ui-form-field {padding-block-start:var(--ui-space-table-y)}
    [data-recovery]:empty {display:none}
    .log:focus-visible,.jobs:focus-visible,[data-node]:focus-visible,[data-select]:focus-visible {
      outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset);
    }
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
  private readonly figure=viewChild.required(DrawingSurface,{read:ElementRef<HTMLElement>});
  private readonly layout=signal<{
    width:number;height:number;fontSize:number;accent:string;line:string;source:string;pending:string;verified:string;
  }|null>(null);
  private readonly fitted=new Set<ExecutionChannel>();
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
    afterNextRender(()=>{
      const element=this.figure().nativeElement;
      const observer=new ResizeObserver(()=>{
        const {width,height}=this.surface().contentSize();
        if(!width||!height)return;
        const style=getComputedStyle(element);
        this.layout.set({width,height,fontSize:parseFloat(style.fontSize),
          accent:style.getPropertyValue('--ui-color-link').trim(),
          line:style.getPropertyValue('--ui-color-muted').trim(),
          source:style.getPropertyValue('--ui-color-selected-surface').trim(),
          pending:style.getPropertyValue('--ui-color-background').trim(),
          verified:style.getPropertyValue('--ui-color-success-surface').trim()});
        // Only the currently displayed job gets a new viewport on resize.
        this.fitted.clear();
        this.fitJob();
      });
      observer.observe(element);
      this.destroy.onDestroy(()=>observer.disconnect());
    });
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
  private fitJob() {
    if (this.fitted.has(this.current())) return;
    this.fitted.add(this.current());
    this.surface().fit();
  }
  protected select(job:ExecutionChannel) {
    if (this.current()===job) return;
    this.current.set(job);
    this.fitJob();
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
    const layout=this.layout();
    if (!layout) return state;
    const {width,height,fontSize,accent,source,line,pending,verified}=layout;
    const narrow=width<fontSize*24;
    const nodes=this.nodes();
    const root=this.name(this.current());
    const rootHeight=fontSize*2.5;
    const rootBox=narrow?{x:width*.16,y:2,width:width*.82,height:rootHeight}:
      {x:width*.03,y:(height-rootHeight)/2,width:width*.32,height:rootHeight};
    const objects=[makeDrawingObject('node',layer,rootBox,
      {name:root,id:'source',text:root,fontSize,fill:source,stroke:accent})];
    const start=narrow?rootHeight+4:0;
    const step=(height-start)/nodes.length;
    const nodeHeight=Math.min(step*.84,fontSize*4);
    const connections=nodes.map((node,index)=>{
      const text=node.name+'\n'+node.status;
      const x=width*(narrow ? .16 : .52),y=start+(index+.5)*step-nodeHeight/2;
      objects.push(makeDrawingObject('node',layer,{x,y,width:width*.98-x,height:nodeHeight},
        {id:node.id,name:node.name,text,fontSize,fill:this.current().done().includes(node.id)?verified:pending,stroke:line}));
      return makeDrawingConnection('source',node.id,layer,{id:'input-'+node.id,start:narrow?'left':'right',end:'left',stroke:line});
    });
    return {...state,document:{...state.document,pages:[{...page,width,height,objects,connections}]}};
  });
  protected draw(intent:DrawingIntent) {
    if (intent.type!=='select' && intent.type!=='viewport') return;
    const result=applyDrawingIntent(this.diagram(),intent);
    if (result.accepted) this.graphs[this.selected()].set(result.state);
  }
}
