import {afterNextRender,ChangeDetectionStrategy,Component,computed,DestroyRef,inject,signal,viewChild} from '@angular/core';
import {ActionControl} from '../../.ui/generated/angular/action-control';
import {UiLocaleScope} from '../../.ui/generated/angular/core';
import {DrawingSurface,applyDrawingIntent,currentPage,type DrawingIntent} from '../../.ui/generated/angular/drawing';
import {drawingCanvas} from '../../.ui/generated/angular/drawing-canvas';
import {layoutDrawing} from '../../.ui/generated/angular/drawing-layout';
import {DrawingToolbar,DrawingInspector,DrawingLayers,DrawingObjectList} from '../../.ui/generated/angular/drawing-tools';
import {drawingExample,examples,type Example} from './drawing-examples';
import {DrawingSession} from './drawing-save';

const query=new URLSearchParams(location.search);
const count=Number(query.get('count'));
const sample=query.get('example')??'network';

@Component({
  selector:'fixture-app',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[ActionControl,UiLocaleScope,DrawingSurface,DrawingToolbar,DrawingInspector,DrawingLayers,DrawingObjectList],
  templateUrl:'./drawing-catalog.html',styleUrl:'./drawing-catalog.css',
})
export class DrawingCatalog {
  readonly examples=examples;
  readonly keys=Object.keys(examples) as Example[];
  readonly active=signal<Example>(this.keys.find(k=>k===sample)??'network');
  private readonly sessions=new Map<Example,DrawingSession>();
  readonly session=computed(()=>{
    const name=this.active();
    if(!this.sessions.has(name))this.sessions.set(name,new DrawingSession(drawingExample(name,
      [100,1000,10000].includes(count)?count:0,query.get('scene')!=='rect')));
    return this.sessions.get(name)!;
  });
  readonly state=computed(()=>this.session().state());
  readonly page=computed(()=>currentPage(this.state()));
  readonly selected=computed(()=>this.state().selection.ids.join(','));
  readonly phase=computed(()=>this.session().job()?.phase??'ready');
  readonly probe=query.has('probe');
  readonly documentJson=computed(()=>JSON.stringify(this.state().document));
  readonly canvasMode=signal(query.get('renderer')==='canvas');
  readonly canvas=query.has('measure') ? (Reflect.get(globalThis,'__drawingFactory') as typeof drawingCanvas|undefined)??drawingCanvas : drawingCanvas;
  readonly surface=viewChild.required(DrawingSurface);
  readonly english=signal(false);
  readonly dense=signal(false);
  readonly rtl=signal(false);
  readonly readonly=signal(false);
  readonly disabled=signal(false);
  readonly busy=signal(false);
  readonly notice=signal('');
  readonly transfer=signal('');
  readonly fault=signal('ok');
  readonly panel=signal('stage');
  readonly expanded=signal(false);
  readonly blocked=computed(()=>this.busy()||this.disabled()||this.readonly());
  readonly pending=computed(()=>this.session().pending()&&this.phase()!=='unknown');
  readonly changed=computed(()=>this.session().dirty());
  readonly status=computed(()=>{
    if(this.session().conflict())return this.t('共有版が更新されました。手元の内容を保持しています。','A newer version exists. Local edits are intact.');
    switch(this.phase()){
      case 'unknown':return this.t('保存結果が不明です','Save outcome unknown');
      case 'checking':return this.t('結果を照会中','Checking result');
      case 'failed':return this.t('保存に失敗しました','Save failed');
      case 'running':case 'retrying':return this.t('保存中','Saving');
    }
    return this.changed()?this.t('未保存','Unsaved'):this.t('保存済み','Saved');
  });
  constructor(){
    afterNextRender(()=>{
      this.surface().fit();
      if(query.has('measure'))Object.defineProperty(globalThis,'__drawing',{value:this,configurable:true});
    });
    inject(DestroyRef).onDestroy(()=>{
      this.sessions.forEach(session=>session.stop());
      if(query.has('measure'))Reflect.deleteProperty(globalThis,'__drawing');
    });
  }
  t(ja:string,en:string){return this.english()?en:ja;}
  changeExample(name:string){
    const key=this.keys.find(k=>k===name);
    if(!key)return;
    const fresh=!this.sessions.has(key);
    this.active.set(key);this.notice.set('');this.transfer.set('');this.panel.set('stage');
    if(fresh)this.refit();
  }
  fit(area:'selection'|'page'){
    this.panel.set('stage');
    this.expanded.set(false);
    if(area==='selection')this.surface().fitSelection();
    else this.surface().fit();
  }
  refit(){
    this.panel.set('stage');
    const session=this.session();
    requestAnimationFrame(()=>{if(session===this.session())this.surface()?.fit();});
  }
  private rejected=false;
  handle(intent:DrawingIntent){
    const session=this.session(),before=session.state();
    if(this.probe && query.has('reject') && intent.type==='update' &&
        (query.get('reject')!=='once' || !this.rejected)){
      this.rejected=true;
      this.notice.set(this.t('変更を拒否しました。','Change rejected.'));
      return;
    }
    const result=applyDrawingIntent(before,intent);
    if(!result.accepted){
      this.notice.set(result.reason==='history-capacity'?this.t('編集が履歴の上限を超えます。対象を減らしてください。','Edit exceeds undo capacity. Select fewer objects.'):
        this.t('変更できません。選択とロック、入力値を確認してください。','Check the selection, locks and values.'));
      return;
    }
    if(intent.type!=='select' && intent.type!=='viewport')this.notice.set('');
    session.state.set(result.state);
    if(result.state.pageId!==before.pageId)this.refit();
  }
  layout(direction:'LR'|'TB'){
    const ctx=document.createElement('canvas').getContext('2d');
    const family=getComputedStyle(document.documentElement).fontFamily;
    const change=layoutDrawing(this.state(),direction,ctx?(text,size)=>{
      ctx.font=size+'px '+family;
      return ctx.measureText(text).width;
    }:undefined);
    this.handle(change);
    this.refit();
  }
  fallback(){this.canvasMode.set(false);this.notice.set(this.t('Canvasを使用できないためSVGで表示します。','Canvas unavailable. Using SVG.'));}
  save(resolve=false){
    const mode=this.fault();this.fault.set('ok');
    void this.session().save(mode,resolve);
  }
  read(){
    if(this.session().import(this.transfer())){
      this.refit();this.notice.set(this.t('図面を読み込みました。','Drawing loaded.'));
    }else this.notice.set(this.t('読み込めません。元の図面を保持しています。','Cannot load. Current drawing retained.'));
  }
}
