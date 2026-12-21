import {afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal, viewChild, InjectionToken, type InputSignal, type Type} from '@angular/core';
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

@Component({
  selector:'integration-analysis',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[NgComponentOutlet,ActionControl,DataTable,TableContainer,DrawingSurface,PlaybackControls],
  styleUrl:'./reading.css',
  template:`
    <div class="row">
      <h1>{{t('流入量の推移','Inflow over time')}}</h1>
      @for (id of ids; track id) {
        <button uiAction [attr.data-series]="id" [attr.aria-pressed]="id===station()" (click)="switchTo(id)">
          {{t('観測点','Station')}} {{id}}
        </button>
      }
    </div>
    <div class="columns">
      <section class="stack">
        <div class="row">
          <div>
            <bdi><span class="metric" data-reading>{{reading() ?? '—'}}</span> {{reading() == null?t('欠測','No data'):'L/s'}}</bdi>
            <p><bdi dir="ltr">{{time()}} ms</bdi> · <bdi>{{t('観測版','Version')}} {{clock.data()?.version}}</bdi></p>
          </div>
          <span role="status">{{clock.hasUpdates()?t('新しい観測があります','New readings available'):
            clock.live()?t('最新を追従中','Following latest'):t('比較する版を固定中','Snapshot pinned')}}</span>
          <button uiAction data-live [disabled]="clock.live()" (click)="latest()">{{t('最新を表示','Show latest')}}</button>
        </div>
        <ui-drawing-surface [state]="diagram()" [readonly]="true" (intent)="draw($event)"
          [label]="t('秒ごとの流入量。表から時刻を選べます','Inflow by second. Select a time in the table.')"/>
        @if(chartLoader){
          @if (chart(); as graphic) {
            <ng-container *ngComponentOutlet="graphic; inputs:chartInputs()"/>
          } @else {
            <button uiAction data-load-chart [disabled]="loading()" (click)="loadChart()">{{t('詳細チャートを追加','Add detailed chart')}}</button>
            @if (unavailable()) {<p role="status">{{t('追加できません。標準の図と表を利用できます。','Chart unavailable. Use the diagram and table.')}}</p>}
          }
        }
        <ui-playback-controls [controller]="clock"/>
        <div class="row">
          <button uiAction data-capture emphasis="primary" [disabled]="!clock.data() || recordedSame()" (click)="capture()">
            {{t('この版を記録','Record snapshot')}}
          </button>
          <span>{{t('記録数','Records')}} <span data-recorded>{{workspace().past.length}}</span></span>
          <button uiAction [disabled]="!workspace().past.length" (click)="apply({type:'undo'})">{{t('記録を戻す','Undo record')}}</button>
        </div>
      </section>
      <aside class="stack">
        <ui-table-container [label]="t('時刻を選択','Select time')">
          <table uiTable [caption]="t('時刻ごとの観測','Observed values')">
            <thead><tr><th scope="col">{{t('経過時間','Elapsed')}}</th><th scope="col">L/s</th></tr></thead>
            <tbody>
              @for(point of rows(); track point.timeMs) {
                <tr><th scope="row"><button uiAction [attr.aria-pressed]="activeTime()===point.timeMs"
                  dir="ltr" [attr.data-point]="point.timeMs" (click)="clock.seek(point.timeMs)">{{point.timeMs/1000}} s</button></th>
                  <td>{{point.value ?? t('欠測','No data')}}</td></tr>
              }
            </tbody>
          </table>
        </ui-table-container>
        <label>{{t('観測メモ','Station note')}}
          <input class="ui-field-control" data-annotation [value]="notes()[station()]" (input)="write($event)">
        </label>
        <details open><summary>{{t('受信シミュレーション','Simulate readings')}}</summary>
          <div class="row">
            <button uiAction data-correct (click)="correct(false)">{{t('2秒の値を訂正','Correct 2 s')}}</button>
            <button uiAction data-gap (click)="correct(true)">{{t('2秒を欠測に','Mark missing')}}</button>
            <button uiAction data-late [disabled]="!stale" (click)="stale?.()">{{t('旧通知を受信','Late update')}}</button>
            <span>{{t('旧通知の除外数','Ignored')}} <span data-rejected>{{rejected()}}</span></span>
          </div>
        </details>
      </aside>
    </div>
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
  async loadChart(){
    if(!this.chartLoader||this.loading())return;
    this.loading.set(true);
    try{
      const view=await this.chartLoader();
      if(!this.lifetime.destroyed)this.chart.set(view);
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
  readonly clock=new PlaybackController(this.workspace().playback);
  private readonly streams={A:observations('A'),B:observations('B')};
  readonly time=computed(()=>Math.round(this.clock.state().timeMs));
  readonly reading=computed(()=>this.clock.frame().samples[0]?.value);
  readonly rows=computed(()=>this.clock.data()?.series[this.station()]??[]);
  readonly activeTime=computed(()=>this.rows().filter(p=>p.timeMs<=this.clock.frame().timeMs).at(-1)?.timeMs);
  readonly notes=signal({A:'',B:''});
  readonly rejected=signal(0);
  private generation=0;
  stale?:()=>void;
  private readonly surface=viewChild.required(DrawingSurface);
  readonly recordedSame=computed(()=>this.workspace().data?.version===this.clock.data()?.version);
  readonly diagram=computed(()=>{
    const base=this.workspace().drawing,page=base.document.pages[0],layer=page.layers[0].id;
    const objects=this.rows().flatMap(({timeMs,value},i)=>{
      const selected=this.activeTime()===timeMs, color=selected?'#134ea8':'#459f99';
      const height=value===null?3:Math.max(1,value*2.6), x=i*108+26;
      return [
        makeDrawingObject('roundRect',layer,{x,y:188-height,width:80,height},{
          id:'bar'+timeMs,name:String(timeMs),fill:value===null?'#939daa':color,stroke:color}),
        makeDrawingObject('text',layer,{x,y:190,width:80,height:34},{
          id:'label'+timeMs,name:'s'+i,text:i+' s',fill:'#ffffff00',stroke:'#ffffff00',fontSize:20}),
      ];
    });
    return {...base,document:{...base.document,pages:[{...page,objects}]}};
  });
  constructor(){
    this.clock.resetData(this.streams.A);
    afterNextRender(()=>this.surface().fit());
    inject(DestroyRef).onDestroy(()=>{this.generation++;this.stale=undefined;this.clock.destroy();});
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
      const key=action.ids[0]?.match(/^(?:bar|label)(\d+)$/);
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
