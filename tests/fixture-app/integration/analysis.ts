import {afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild, InjectionToken, type InputSignal, type Type} from '@angular/core';
import {NgComponentOutlet} from '@angular/common';
import {ActionControl} from '../../../.ui/generated/angular/action-control';
import {DataTable, TableContainer} from '../../../.ui/generated/angular/data-table';
import {DrawingSurface, makeDrawingObject, newDrawingPage, type DrawingIntent} from '../../../.ui/generated/angular/drawing';
import {PlaybackController, PlaybackControls, appendPlaybackData, type PlaybackData} from '../../../.ui/generated/angular/playback';
import {applyPlaybackProjectIntent, createPlaybackWorkspace, type PlaybackProjectIntent} from '../../../.ui/generated/angular/playback-drawing';
import {t} from './shell';

export interface ObservationChart {
  readonly rows:InputSignal<readonly {timeMs:number;value:number|null}[]>;
  readonly selectedTime:InputSignal<number>;
  readonly label:InputSignal<string>;
  readonly pick:InputSignal<(key:string)=>void>;
}
export const CHART_LOADER=new InjectionToken<()=>Promise<Type<ObservationChart>>>('Optional chart');

type Station='A'|'B';
const stations = {A:[12,24,32,49,53],B:[37,51,26,18,30]};
const observations = (id:Station)=>appendPlaybackData(null,stations[id].map((value,i)=>({
  seriesId:id,timeMs:i*1000,value,sequence:1,
})));
function project(id:Station) {
  const page = newDrawingPage(t('観測値','Readings'));
  return createPlaybackWorkspace({
    version:1,drawing:{version:1,pages:[{...page,width:570,height:240,margin:8}]},
    playback:{version:1,scenes:[{id,name:t('流入量','Inflow')+' '+id,durationMs:4000,tracks:[
      {id:'flow',name:id,seriesId:id,kind:'number',target:'meter',property:'reading',keys:[{timeMs:0,value:0}]},
    ]}]},
  });
}

// Only an explicit seek can reselect the same observation. The shared
// controller also advances its generation for pause, speed and loop commands.
class ObservationClock extends PlaybackController {
  private readonly choice=signal(0);
  readonly lastChoice=this.choice.asReadonly();
  private receiving=false;

  override seek(timeMs:number){
    const before=this.state();
    super.seek(timeMs);
    if(!this.receiving && this.state()!==before)this.choice.set(this.state().generation);
  }

  override receive(data:PlaybackData){
    // Following new data may seek internally, including a correction at the
    // current time. An actual change of observation is tracked by activeTime.
    this.receiving=true;
    try {super.receive(data);}
    finally {this.receiving=false;}
  }
}

@Component({
  selector:'integration-analysis',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[NgComponentOutlet,ActionControl,DataTable,TableContainer,DrawingSurface,PlaybackControls],
  styleUrl:'./reading.css',
  styles:`
    h1 {text-wrap:balance}
    .stations {
      display:flex; flex-wrap:wrap; max-inline-size:100%; align-items:stretch;
      min-inline-size:min(100%,var(--ui-size-grid-item)); border-radius:var(--ui-radius-control);
      background:var(--ui-color-background)
    }
    .stations button {
      flex:1 1 auto; padding-inline:var(--ui-space-control-gap); font-size:var(--ui-text-small);
      border-color:transparent; background:transparent; color:var(--ui-color-muted);
    }
    .stations button[aria-pressed=true] {
      color:var(--ui-color-tab-selected); background:var(--ui-color-surface);
      border-color:var(--ui-color-divider); font-weight:var(--ui-weight-heading);
    }
    .stations button:hover {color:var(--ui-color-link)}
    .columns {align-items:start}
    .columns > section {flex-grow:2}
    .summary {
      justify-content:space-between; padding:var(--ui-space-table-x); background:var(--ui-color-background);
      border-radius:var(--ui-radius-surface);
    }
    .reading {display:flex; align-items:baseline; flex-wrap:wrap; column-gap:var(--ui-space-control-gap)}
    .metric {color:var(--ui-color-text); font-size:var(--ui-text-display); line-height:var(--ui-leading-heading)}
    .reading bdi {white-space:nowrap}
    .reading,.version,.records,.simulation {font-size:var(--ui-text-small); color:var(--ui-color-muted)}
    .amount {font-weight:var(--ui-weight-control);font-size:var(--ui-text-subheading)}
    .version > [role=status] {margin-inline-start:0}
    .version [data-update] {color:var(--ui-color-link);font-weight:var(--ui-weight-control)}
    .version button,.records button,.simulation button {font-size:var(--ui-text-small);padding-inline:var(--ui-space-control-gap)}
    .records,.detail {padding-block-start:var(--ui-space-field);border-block-start:var(--ui-border-control) solid var(--ui-color-divider)}
    .records > span {margin-inline-end:auto}
    .plot {display:grid; gap:var(--ui-space-control-gap); grid-template-columns:minmax(0,1fr)}
    ui-drawing-surface.ui-drawing-figure {
      aspect-ratio:2.3; inline-size:100%; block-size:auto; min-block-size:var(--ui-size-grid-item);
      font-size:var(--ui-text-small); cursor:pointer;
    }
    .observations tr > :is(th,td) {
      padding-block:0; border-block-end-color:var(--ui-color-divider); vertical-align:middle;
    }
    .observations tr > :last-child {text-align:end}
    .observations thead tr > th {
      padding-block:var(--ui-space-table-y); font-size:var(--ui-text-small); font-weight:var(--ui-weight-body);
      color:var(--ui-color-muted); background:var(--ui-color-surface);
    }
    .observations tbody th {padding-inline-start:0}
    .observations .current {background:var(--ui-color-selected-surface);font-weight:var(--ui-weight-heading)}
    .observations .current th {box-shadow:inset var(--ui-border-focus) 0 var(--ui-color-action)}
    .observations:dir(rtl) .current th {box-shadow:inset calc(-1 * var(--ui-border-focus)) 0 var(--ui-color-action)}
    .observations .current td,.observations .current button {color:var(--ui-color-selected-text)}
    .observations button {
      padding-inline:var(--ui-space-table-x); padding-block:var(--ui-space-control-gap);
      font-weight:var(--ui-weight-body); color:var(--ui-color-link);
      border:none; background:transparent; white-space:nowrap;
    }
    .observations button[aria-pressed=true] {font-weight:var(--ui-weight-heading)}
    .observations button:hover {text-decoration:underline}
    .observations button:focus-visible {outline-offset:calc(-1 * var(--ui-border-focus))}
    label,summary {font-weight:var(--ui-weight-control);font-size:var(--ui-text-small)}
    summary {min-block-size:var(--ui-size-control);padding-block:var(--ui-space-control-y);box-sizing:border-box}
    .simulation {border-block-start:var(--ui-border-control) solid var(--ui-color-divider)}
  `,
  template:`
    <div class="row">
      <h1>{{t('流入量の推移','Inflow over time')}}</h1>
      <div class="stations" role="group" [attr.aria-label]="t('観測点','Station')">
        @for (id of ids; track id) {
          <button uiAction [attr.data-series]="id" [attr.aria-pressed]="id===station()" (click)="switchTo(id)">
            <bdi>{{t('観測点','Station')}} {{id}}</bdi>
          </button>
        }
      </div>
    </div>
    <div class="columns">
      <section class="stack">
        <div class="plot">
          <div class="row summary">
            <div class="reading">
              <bdi dir="ltr" class="amount"><span class="metric" data-reading>{{reading() ?? '—'}}</span> {{reading() == null?t('欠測','No data'):'L/s'}}</bdi>
              <bdi dir="ltr">{{time()}} ms</bdi>
            </div>
            <div class="version row">
              <div #version tabindex="-1" role="status">
                <bdi>{{t('第','Version ')}}{{clock.data()?.version}}{{t('版','')}}</bdi>
                <p [attr.data-update]="clock.hasUpdates()?'':null">{{clock.hasUpdates()?t('新しいデータがあります','New readings available'):
                  clock.live()?t('最新の値を表示中','Following latest'):t('表示を固定中','Snapshot pinned')}}</p>
              </div>
              <button uiAction data-live emphasis="tertiary" [disabled]="clock.live()" [focusOnDisable]="version"
                (click)="latest()">{{t('最新を表示','Show latest')}}</button>
            </div>
          </div>
          <ui-drawing-surface #figure class="ui-drawing-figure" [state]="diagram()" [readonly]="true"
            [navigationState]="diagram" (intent)="draw($event)"
            [label]="t('秒ごとの流入量。表から時刻を選べます','Inflow by second. Select a time in the table.')"/>
          <ui-playback-controls [controller]="clock"/>
        </div>
        <div class="records row">
          <button uiAction data-capture emphasis="secondary" [disabled]="!clock.data() || recordedSame()" [focusOnDisable]="records" (click)="capture()">
            {{t('この版を記録','Record snapshot')}}
          </button>
          <span #records role="status" tabindex="-1">{{t('記録数','Records')}} <span data-recorded>{{workspace().past.length}}</span></span>
          <button uiAction emphasis="tertiary" [disabled]="!workspace().past.length" [focusOnDisable]="records"
            (click)="apply({type:'undo'})">{{t('記録を戻す','Undo record')}}</button>
        </div>
      </section>
      <aside class="stack">
        <ui-table-container [label]="t('時刻を選択','Select time')">
          <table uiTable class="observations" [caption]="t('時刻ごとの流入量','Inflow by time')">
            <thead><tr><th scope="col">{{t('経過時間','Elapsed')}}</th><th scope="col"><bdi dir="ltr">L/s</bdi></th></tr></thead>
            <tbody>
              @for(point of rows(); track point.timeMs) {
                @let current = activeTime()===point.timeMs;
                <tr [class.current]="current">
                  <th scope="row"><button uiAction [attr.aria-pressed]="current" dir="ltr"
                    [attr.data-point]="point.timeMs" (click)="clock.seek(point.timeMs)"><bdi dir="ltr">{{point.timeMs/1000}} s</bdi></button></th>
                  <td><bdi>{{point.value ?? t('欠測','No data')}}</bdi></td>
                </tr>
              }
            </tbody>
          </table>
        </ui-table-container>
        <label>{{t('観測メモ','Station note')}}
          <input class="ui-field-control" data-annotation [value]="notes()[station()]" (input)="write($event)">
        </label>
        <details open class="simulation"><summary>{{t('受信シミュレーション','Simulate readings')}}</summary>
          <div class="row">
            <button uiAction emphasis="secondary" data-correct (click)="correct(false)">{{t('2秒の値を訂正','Correct 2 s')}}</button>
            <button uiAction emphasis="secondary" data-gap (click)="correct(true)">{{t('2秒を欠測に','Mark missing')}}</button>
            <button uiAction emphasis="tertiary" data-late [disabled]="!stale" (click)="stale?.()">{{t('旧通知を受信','Late update')}}</button>
            <span>{{t('旧通知の除外数','Ignored')}} <span data-rejected>{{rejected()}}</span></span>
          </div>
        </details>
      </aside>
    </div>
    @if (chartLoader) {
      <section #detail class="stack detail" tabindex="-1" [attr.aria-label]="t('詳細チャート','Detailed chart')">
        @if (chart(); as graphic) {
          <ng-container *ngComponentOutlet="graphic; inputs:chartInputs()"/>
        } @else {
          <div class="row">
            <button uiAction data-load-chart emphasis="secondary" [busy]="loading()" retainFocusWhileBusy
              (click)="loadChart($event,detail)">{{t('詳細チャートを追加','Add detailed chart')}}</button>
            @if (unavailable()) {<p role="status">{{t('追加できません。標準の図と表を利用できます。','Chart unavailable. Use the diagram and table.')}}</p>}
          </div>
        }
      </section>
    }
  `
})
export class AnalysisApp {
  readonly t=t;
  readonly chartLoader=inject(CHART_LOADER,{optional:true});
  readonly chart=signal<Type<ObservationChart>|null>(null);
  readonly loading=signal(false);
  readonly unavailable=signal(false);
  private readonly lifetime=inject(DestroyRef);
  private readonly pick=(key:string)=>{
    if(this.rows().some(p=>String(p.timeMs)===key))this.clock.seek(Number(key));
  };
  readonly chartInputs=computed(()=>({rows:this.rows(),selectedTime:this.activeTime(),label:t('流入量','Inflow'),pick:this.pick}));
  async loadChart(event:Event,detail:HTMLElement){
    if(!this.chartLoader||this.loading())return;
    const trigger=event.currentTarget;
    this.loading.set(true);
    this.unavailable.set(false);
    try{
      const view=await this.chartLoader();
      if(!this.lifetime.destroyed){
        if(trigger===document.activeElement)detail.focus();
        this.chart.set(view);
      }
    }catch{
      if(!this.lifetime.destroyed)this.unavailable.set(true);
    }finally{
      if(!this.lifetime.destroyed)this.loading.set(false);
    }
  }
  readonly ids=['A','B'] as const;
  readonly station=signal<Station>('A');
  private readonly sessions={A:signal(project('A')),B:signal(project('B'))};
  readonly workspace=computed(()=>this.sessions[this.station()]());
  readonly clock=new ObservationClock(this.workspace().playback);
  private readonly streams={A:observations('A'),B:observations('B')};
  readonly time=computed(()=>Math.floor(this.clock.state().timeMs));
  readonly reading=computed(()=>this.clock.frame().samples[0]?.value);
  readonly rows=computed(()=>this.clock.data()?.series[this.station()]??[]);
  private readonly playing=computed(()=>this.clock.state().playing);
  readonly activeTime=computed(()=>this.rows().filter(p=>p.timeMs<=this.clock.frame().timeMs).at(-1)?.timeMs);
  // Keep one selection during viewport updates and frames within an observation.
  private readonly selection=computed(()=>{
    this.clock.lastChoice();
    const time=this.activeTime();
    const primary=time==null?null:'label'+time;
    return {primary,ids:primary?[primary]:[]};
  });
  readonly notes=signal({A:'',B:''});
  readonly rejected=signal(0);
  private generation=0;
  stale?:()=>void;
  private readonly surface=viewChild.required(DrawingSurface);
  readonly recordedSame=computed(()=>this.workspace().data?.version===this.clock.data()?.version);
  private readonly figure=viewChild.required('figure',{read:ElementRef<HTMLElement>});
  private readonly plot=signal<{width:number;height:number;fontSize:number;accent:string;divider:string;surface:string;shade:number}|null>(null);
  readonly diagram=computed(()=>{
    const base=this.workspace().drawing,page=base.document.pages[0],layer=page.layers[0].id;
    const plot=this.plot();
    if(!plot)return base;
    const {width,height,fontSize,accent,divider,surface,shade}=plot;
    // Both stations use the same scale so switching never changes the meaning of a bar's height.
    const rows=this.rows(),max=60,top=fontSize,zero=height-2.5*fontSize;
    const y=(value:number)=>zero-value/max*(zero-top);
    const axis=fontSize*2,step=(width-axis)/rows.length;
    const objects=[0,20,40,60].flatMap(tick=>[
      makeDrawingObject('rect',layer,{x:0,y:y(tick),width:width-axis,height:1},
        {id:'line'+tick,fill:divider,strokeWidth:0,locked:true}),
      makeDrawingObject('text',layer,{x:width-axis,y:y(tick)-fontSize,width:axis,height:fontSize*2},
        {id:'tick'+tick,text:String(tick),align:'right',fontSize,locked:true}),
    ]);
    // The bar, value and time label are one keyboard stop, even for missing samples.
    const groups=rows.map(p=>({id:'sample'+p.timeMs}));
    rows.forEach(({timeMs,value},i)=>{
      const groupId=groups[i].id;
      const current=this.activeTime()===timeMs,center=step*(i+.5),barWidth=step*.42;
      const seconds=timeMs/1000+' s';
      // Keep the live status stable during playback. A pick pauses and names the exact sample.
      const name=this.playing()?t('流入量を再生中','Playing inflow'):
        seconds+', '+(value===null?t('欠測','No data'):value+' L/s');
      if(value!==null){
        const barTop=y(value);
        objects.push(makeDrawingObject('rect',layer,{x:center-barWidth/2,y:barTop,width:barWidth,height:zero-barTop},
          {id:'bar'+timeMs,groupId,name:seconds,fill:accent,opacity:current?1:shade,strokeWidth:0}));
        objects.push(makeDrawingObject('rect',layer,{x:center-barWidth/2,y:barTop,width:barWidth,height:3},
          {id:'cap'+timeMs,groupId,name:seconds,fill:accent,strokeWidth:0}));
      }
      objects.push(makeDrawingObject('text',layer,{
        x:step*i,y:(value===null?y(max/2):y(value))-fontSize*1.8,width:step,height:fontSize*1.6,
      },{id:'value'+timeMs,groupId,name:seconds,text:value===null?'—':String(value),fontSize,fill:surface}));
      objects.push(makeDrawingObject('text',layer,{x:step*i,y:zero,width:step,height:fontSize*2},
        {id:'label'+timeMs,groupId,name,text:seconds,fontSize}));
      if(current)objects.push(makeDrawingObject('rect',layer,{x:center-barWidth/2,y:height-3,width:barWidth,height:3},
        {id:'mark'+timeMs,groupId,name:seconds,fill:accent,strokeWidth:0}));
    });
    return {...base,selection:this.selection(),
      document:{...base.document,pages:[{...page,width,height,groups,objects}]}};
  });
  constructor(){
    this.clock.resetData(this.streams.A);
    afterNextRender(()=>{
      const el=this.figure().nativeElement;
      const observer=new ResizeObserver(()=>{
        const {width,height}=this.surface().contentSize();
        if(!width||!height)return;
        const style=getComputedStyle(el);
        this.plot.set({width,height,fontSize:Math.min(width/16,parseFloat(style.fontSize)),
          accent:style.getPropertyValue('--ui-color-action').trim(),
          shade:Number(style.getPropertyValue('--ui-opacity-series')),
          divider:style.getPropertyValue('--ui-color-divider').trim(),
          surface:style.getPropertyValue('--ui-color-surface').trim()});
        this.surface().fit();
      });
      observer.observe(el);
      this.lifetime.onDestroy(()=>observer.disconnect());
    });
    this.lifetime.onDestroy(()=>{this.generation++;this.stale=undefined;this.clock.destroy();});
  }
  write(event:Event){
    this.notes.update(notes=>({...notes,[this.station()]:(event.target as HTMLInputElement).value}));
  }
  apply(intent:PlaybackProjectIntent){
    const session=this.sessions[this.station()];
    const next=applyPlaybackProjectIntent(session(),intent);
    if(next.accepted)session.set(next.state);
  }
  draw(action:DrawingIntent){
    if(action.type==='viewport')this.apply({type:'drawing',action});
    if(action.type==='select'){
      const key=action.ids[0]?.match(/^(?:bar|label|cap|value|mark)(\d+)$/);
      if(key)this.clock.seek(Number(key[1]));
    }
  }
  capture(){
    const data=this.clock.data();
    if(data&&!this.recordedSame())this.apply({type:'capture',data});
  }
  latest(){
    if(this.clock.reduced()){
      this.clock.resetData(this.streams[this.station()]);
      this.clock.seek(4000);
    } else this.clock.goLive();
  }
  switchTo(id:Station){
    const old=this.station(),source=this.streams[old],generation=this.generation;
    if(old===id)return;
    // Keep the first outstanding delivery, including across a round trip to A.
    this.stale??=()=>this.receive(old,generation,{...source,version:source.version+100});
    this.generation++;
    this.station.set(id);
    this.clock.replace(this.workspace().playback,0);
    this.clock.resetData(this.streams[id]);
    this.surface().fit();
  }
  correct(missing:boolean){
    const id=this.station(),before=this.streams[id];
    const data=appendPlaybackData(before,[{seriesId:id,timeMs:2000,sequence:before.version+1,
      value:missing?null:stations[id][2]+7}]);
    this.receive(id,this.generation,data);
  }
  private receive(id:Station,generation:number,data:PlaybackData){
    if(this.station()!==id||generation!==this.generation){this.rejected.update(n=>n+1);return;}
    if(data.version<=this.streams[id].version)return;
    this.streams[id]=data;
    this.clock.receive(data);
  }
}
