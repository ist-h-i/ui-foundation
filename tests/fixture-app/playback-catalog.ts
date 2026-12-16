import {afterNextRender,ChangeDetectionStrategy,Component,computed,DestroyRef,inject,signal,untracked,viewChild} from '@angular/core';
import {ActionControl} from '../../.ui/generated/angular/action-control';
import {UiLocaleScope} from '../../.ui/generated/angular/core';
import {PlaybackController,PlaybackControls,PlaybackScroll,appendPlaybackData,type PlaybackData,
  type PlaybackTrack,type PlaybackValue} from '../../.ui/generated/angular/playback';
import {PlaybackEditor,type PlaybackEdit,type PlaybackTrackTarget} from '../../.ui/generated/angular/playback-editor';
import {applyPlaybackProjectIntent,createPlaybackWorkspace,markPlaybackSaved,playbackProject,
  parsePlaybackProject,projectDrawing,type PlaybackProjectIntent,type PlaybackWorkspace} from '../../.ui/generated/angular/playback-drawing';
import {DrawingSurface,currentPage,type DrawingIntent} from '../../.ui/generated/angular/drawing';
import {DrawingToolbar,DrawingObjectList,DrawingInspector,DrawingLayers} from '../../.ui/generated/angular/drawing-tools';
import {drawingCanvas} from '../../.ui/generated/angular/drawing-canvas';
import {PlaybackMediaDemo} from './playback-media-demo';
import {PlaybackClockFixture} from './playback-clock';
import {PlaybackBenchmark} from './playback-benchmark';
import {compareExample,playbackExample,useCases,type Example} from './playback-examples';
import {DocumentSession} from './drawing-save';

const query=new URLSearchParams(location.search);
const example=query.get('example')??'product';
class Studio extends DocumentSession<PlaybackWorkspace> {
  readonly controller:PlaybackController;
  latest?:PlaybackData;
  readonly transfer=signal('');
  constructor(initial:PlaybackWorkspace){
    super(initial,playbackProject,markPlaybackSaved);
    this.controller=new PlaybackController(initial.playback);
    this.resetData(initial);
  }
  resetData(initial:PlaybackWorkspace){
    this.latest=initial.data;
    this.controller.resetData(initial.data??null);
  }
}

@Component({
  selector:'fixture-app', standalone:true, changeDetection:ChangeDetectionStrategy.OnPush,
  templateUrl:'./playback-catalog.html',styleUrl:'./playback-catalog.css',
  imports:[ActionControl,UiLocaleScope,PlaybackControls,PlaybackScroll,PlaybackEditor,PlaybackMediaDemo,
    DrawingSurface,DrawingToolbar,DrawingObjectList,DrawingInspector,DrawingLayers,PlaybackBenchmark,PlaybackClockFixture]
})
export class PlaybackCatalog {
  readonly benchmark=example==='benchmark';
  readonly clockTest=example==='clock';
  readonly names=useCases;
  readonly cases=Object.keys(useCases) as Example[];
  readonly active=signal<Example>(this.cases.find(k=>k===example)??'product');
  private readonly sessions=new Map<Example,Studio>();
  readonly session=computed(()=>{
    const id=this.active();
    if(!this.sessions.has(id))this.sessions.set(id,untracked(()=>new Studio(createPlaybackWorkspace(playbackExample(id)))));
    return this.sessions.get(id)!;
  });
  readonly workspace=computed(()=>this.session().state());
  readonly player=computed(()=>this.session().controller);
  readonly frame=computed(()=>this.player().frame());
  readonly clock=computed(()=>this.player().state());
  readonly surface=viewChild(DrawingSurface);
  readonly stage=signal<'base'|'keys'|'preview'>('preview');
  readonly selected=signal<string|null>(null);
  readonly message=signal('');
  readonly confirmation=signal<PlaybackWorkspace|null>(null);
  readonly canvas=signal(query.get('renderer')==='canvas');
  readonly renderer=drawingCanvas;
  readonly english=signal(false);
  readonly dense=signal(false);
  readonly rtl=signal(false);
  readonly fault=signal('ok');
  readonly round=Math.round;
  readonly page=computed(()=>currentPage(this.display()));
  readonly display=computed(()=>{
    const base=this.workspace().drawing;
    if(this.stage()==='base')return base;
    const view=projectDrawing(base,this.frame());
    return this.stage()==='preview' ? compareExample(view,this.active(),this.amplitude(),this.player().data()) : view;
  });
  readonly targets=computed(()=>{
    const page=this.page();
    const options:PlaybackTrackTarget[]=[];
    for(const item of page.objects){
      for (const property of ['x','y','width','height','rotation','opacity','fill','stroke','text','visible'] as const){
        if(item.kind==='circle'&&property==='height')continue;
        const value=property==='visible'?true:item[property];
        const kind:PlaybackTrack['kind']=property==='visible'?'boolean':property==='text'?'text':
          property==='fill'||property==='stroke'?'color':'number';
        options.push({target:item.id,name:item.name+' · '+property,pageId:page.id,property,kind,value});
      }
    }
    options.push({target:'summary',name:this.t('数値','Value'),kind:'number',property:'value',value:0});
    return options;
  });
  readonly pending=computed(()=>this.session().pending()&&this.phase()!=='unknown');
  readonly phase=computed(()=>this.session().job()?.phase??'ready');
  readonly status=computed(()=>{
    if(this.session().conflict())return this.t('保存先に別の版があります','Version conflict');
    if(this.pending())return this.t('保存結果を確認中','Checking save');
    if(this.phase()==='unknown')return this.t('保存結果が不明です','Save outcome unknown');
    if(this.phase()==='failed')return this.t('保存できませんでした','Save failed');
    return this.session().dirty()?this.t('未保存','Unsaved'):this.t('保存済み','Saved');
  });
  readonly observation=signal(true);
  readonly answer=signal('');
  readonly amplitude=signal(50);
  readonly probe=query.has('probe');
  readonly probeValue=computed(()=>JSON.stringify({project:playbackProject(this.workspace()),
    selection:this.display().selection,page:this.page(),saved:this.workspace().savedId,content:this.workspace().contentId}));
  constructor(){
    const destroy=inject(DestroyRef);
    const lifetime=new AbortController();
    afterNextRender(()=>{
      if(this.benchmark||this.clockTest)return;
      this.surface()?.fit();
      const stop=(ev:Event)=>{
        const target=ev.target as Element;
        const stage=target.closest('[data-stage]');
        if(!stage&&!target.closest('ui-playback-editor'))return;
        const player=this.player();
        // A frame can be sampled before Angular has committed the new drawing. Take over
        // at the position the user actually hit, or the next render would cancel the gesture.
        const visible=Number(stage?.closest('main')?.dataset['time']);
        if(player.state().playing&&!player.media()&&Number.isFinite(visible))player.seek(visible);
        else player.pause();
      };
      for(const event of ['pointerdown','keydown'])document.addEventListener(event,stop,{capture:true,signal:lifetime.signal});
    });
    destroy.onDestroy(()=>{
      lifetime.abort();
      for(const s of this.sessions.values()){s.stop();s.controller.destroy();}
    });
  }
  t(ja:string,en:string){return this.english()?en:ja;}
  value(id:string):PlaybackValue|null {
    return this.frame().samples.find(x=>x.track.id===id)?.value??null;
  }
  number(id:string){const v=this.value(id);return typeof v==='number'?Number(v.toFixed(2)):'—';}
  change(id:string){
    if(!this.cases.includes(id as Example))return;
    this.player().pause();
    this.active.set(id as Example);
    this.stage.set('preview');this.selected.set(null);this.message.set('');this.confirmation.set(null);
    this.fit();
  }
  mode(mode:'base'|'keys'|'preview'){
    this.player().pause();
    this.stage.set(mode);
    this.message.set('');
    if(mode!=='base')this.draw({type:'tool',tool:'select'});
  }
  fit(){
    const s=this.session();
    requestAnimationFrame(()=>{if(this.session()===s)this.surface()?.fit();});
  }
  select(id:string|null) {
    this.selected.set(id);
    const track=this.frame().scene.tracks.find(t=>t.id===id);
    if(track?.pageId===this.page().id)this.draw({type:'select',ids:[track.target]});
  }
  edit(edit:PlaybackEdit){this.player().pause();this.apply({type:'edit',edit});}
  draw(action:DrawingIntent){
    if(action.type==='undo'||action.type==='redo'){this.apply({type:action.type});return;}
    if(action.type==='select'){
      const track=this.frame().scene.tracks.find(t=>t.pageId===this.page().id&&t.target===action.ids[0]);
      if(!action.ids.length||!this.frame().scene.tracks.some(t=>t.id===this.selected()&&t.target===action.ids[0]))
        this.selected.set(track?.id??null);
    }
    if(['select','selectLayer','selectPage','tool','snap','viewport'].includes(action.type)||this.stage()==='base'){
      this.apply({type:'drawing',action});
    }else if(this.stage()==='keys'){
      this.player().pause();
      this.apply({type:'keyframe',action,frame:this.frame()});
    }
  }
  apply(intent:PlaybackProjectIntent){
    const before=this.workspace();
    const result=applyPlaybackProjectIntent(before,intent);
    if(!result.accepted){
      if(result.reason==='linked-tracks'){this.confirmation.set(before);return;}
      this.message.set(this.t('変更できません。対象、ロック、値と時刻を確認してください。','Check the target, lock, value and time.'));
      return;
    }
    const next=result.state;
    this.session().state.set(next);
    if(before.drawing.pageId!==next.drawing.pageId)this.fit();
    if(next.revision!==before.revision){
      this.player().replace(next.playback);
      if(before.data!==next.data){
        this.player().resetData(next.data??null);
        const latest=this.session().latest;
        if(latest)this.player().receive(latest);
      }
      this.message.set('');this.confirmation.set(null);
      if(!this.frame().scene.tracks.some(t=>t.id===this.selected()))this.selected.set(null);
    }
  }
  remove(){
    if(this.workspace()===this.confirmation())this.apply({type:'drawing',action:{type:'delete'},removeTracks:true});
    this.confirmation.set(null);
  }
  async reload(){
    const s=this.session(),start=this.workspace();
    if(s.dirty()||s.pending()||s.conflict())return;
    try{
      const next=parsePlaybackProject(JSON.stringify(await s.load()));
      if(this.session()!==s||s.state()!==start||s.pending())return;
      this.install(next);
    }catch{if(this.session()===s)this.message.set(this.t('保存版がありません','No saved version available'));}
  }
  install(next:PlaybackWorkspace){
    this.player().replace(next.playback,0);
    this.session().resetData(next);
    this.session().state.set(next);this.session().job.set(null);
    this.selected.set(null);this.message.set('');this.confirmation.set(null);this.fit();
  }
  export(){this.session().transfer.set(JSON.stringify(playbackProject(this.workspace())));}
  load(){
    const s=this.session();
    if(s.pending()||s.conflict())return;
    try{
      const next=parsePlaybackProject(s.transfer());
      if(s.dirty()&&!confirm(this.t('未保存の変更を置き換えますか？','Replace unsaved edits?')))return;
      this.install({...next,savedId:-1});
    }catch{this.message.set(this.t('文書を読み込めません。編集中の内容を保持しました。','Invalid project. The open project is unchanged.'));}
  }
  capture(){
    const data=this.player().data();
    if(data)this.apply({type:'capture',data});
  }
  correct(gap=false){
    const s=this.session(),data=s.latest;
    if(!data||!this.observation())return;
    const sequence=data.version+1;
    const end=data.series['A']?.at(-1)?.timeMs??0;
    const timeMs=gap?end:Math.min(8000,end+1000);
    const updates=[{seriesId:'A',timeMs,sequence,value:gap?null:40+sequence*7%55}];
    if(timeMs>end)updates.push({seriesId:'B',timeMs,sequence,value:timeMs===7000?65:56});
    s.latest=appendPlaybackData(data,updates);
    s.controller.receive(s.latest);
  }
}
