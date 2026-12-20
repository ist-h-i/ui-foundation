import {afterNextRender,ChangeDetectionStrategy,ChangeDetectorRef,Component,computed,DestroyRef,ElementRef,inject,Injector,signal,untracked,viewChild} from '@angular/core';
import {ActionControl} from '../../.ui/generated/angular/action-control';
import {integrationUrl} from './integration/url';
import {Dialog} from '../../.ui/generated/angular/dialog';
import {UiLocaleScope} from '../../.ui/generated/angular/core';
import {PlaybackController,PlaybackControls,PlaybackScroll,appendPlaybackData,type PlaybackData,
  type PlaybackDocument,type PlaybackMediaPort,type PlaybackTrack,type PlaybackValue} from '../../.ui/generated/angular/playback';
import {PlaybackEditor,type DraftOwner,type PendingDraft,type PlaybackEdit,type PlaybackTrackTarget} from '../../.ui/generated/angular/playback-editor';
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

type Operation = 'review'|'reload'|'import'|'delete'|'leave';
interface Field {owner: DraftOwner; draft: PendingDraft}
interface Review {
  kind:Operation;
  fields:readonly Field[];
  dirty:boolean;
  current:()=>boolean;
}

const query=new URLSearchParams(location.search);
const example=query.get('example')??'product';
// The diagram, transport and native media read the same clock in sibling views.
// Flush this studio only, after a changed sample and before the next frame observer.
class StudioClock extends PlaybackController {
  constructor(document:PlaybackDocument, private readonly render:()=>void){super(document);}
  override attachMedia(port:PlaybackMediaPort){
    const connection=super.attachMedia(port);
    let pending=false;
    return {
      detach:connection.detach,
      sample:(timeMs:number,playing:boolean,speed:number)=>{
        const before=this.state().timeMs;
        connection.sample(timeMs,playing,speed);
        if(pending || !playing || before===this.state().timeMs)return;
        pending=true;
        queueMicrotask(()=>{
          pending=false;
          if(this.media() && this.state().playing)this.render();
        });
      },
    };
  }
}
class Studio extends DocumentSession<PlaybackWorkspace> {
  readonly controller:PlaybackController;
  latest?:PlaybackData;
  readonly transfer=signal('');
  stage:'base'|'keys'|'preview'='preview';
  selected:string|null=null;
  hiddenDrafts=false;
  constructor(id:Example, canRestore:()=>boolean, restored:()=>void, render:()=>void){
    super(createPlaybackWorkspace(playbackExample(id)),playbackProject,markPlaybackSaved,{
      id:'playback-'+id, session:s=>s.drawing.session, parse:parsePlaybackProject, canRestore,
      onRestore:next=>{this.controller.replace(next.playback,0);this.resetData(next);restored();},
    });
    this.controller=new StudioClock(this.state().playback,render);
    this.resetData(this.state());
  }
  resetData(initial:PlaybackWorkspace){
    this.latest=initial.data;
    this.controller.resetData(initial.data??null);
  }
}

@Component({
  selector:'fixture-app', standalone:true, changeDetection:ChangeDetectionStrategy.OnPush,
  templateUrl:'./playback-catalog.html',styleUrl:'./playback-catalog.css',
  imports:[ActionControl,Dialog,UiLocaleScope,PlaybackControls,PlaybackScroll,PlaybackEditor,PlaybackMediaDemo,
    DrawingSurface,DrawingToolbar,DrawingObjectList,DrawingInspector,DrawingLayers,PlaybackBenchmark,PlaybackClockFixture]
})
export class PlaybackCatalog {
  readonly integration=location.pathname.startsWith('/catalog/integration/');
  private readonly host=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector=inject(Injector);
  private readonly destroy=inject(DestroyRef);
  private readonly changes=inject(ChangeDetectorRef);
  private readonly generation=signal(0);
  private readonly timeline=viewChild(PlaybackEditor);
  private readonly toolbar=viewChild(DrawingToolbar);
  private readonly inspector=viewChild(DrawingInspector);
  private readonly layers=viewChild(DrawingLayers);
  // A view query can resolve before Angular has bound the child’s required state.
  private readonly mounted=signal(false);
  private readonly owners=computed(()=>this.mounted()?[this.timeline(),this.toolbar(),this.layers(),this.inspector()]:[]);
  readonly fields=computed<Field[]>(()=>this.owners().flatMap(owner=>
    owner ? owner.pendingDrafts().map(draft=>({owner,draft})) : []));
  readonly draftRevision=computed(()=>this.owners().reduce((n,owner)=>n+(owner?.draftRevision()??0),0));
  readonly review=signal<Review|null>(null);
  readonly marked=signal<readonly string[]>([]);
  readonly reading=signal(false);
  readonly benchmark=example==='benchmark';
  readonly clockTest=example==='clock';
  readonly names=useCases;
  readonly cases=Object.keys(useCases) as Example[];
  readonly active=signal<Example>(this.cases.find(k=>k===example)??'product');
  private readonly sessions=new Map<Example,Studio>();
  readonly session=computed(()=>{
    const id=this.active();
    if(!this.sessions.has(id))untracked(()=>{
      const revision=this.draftRevision(),generation=this.generation();
      this.sessions.set(id,new Studio(id,()=>!this.destroy.destroyed && this.active()===id &&
        this.generation()===generation && this.draftRevision()===revision && !this.fields().length &&
        this.clock().timeMs===0 && !this.clock().playing,
        ()=>{this.selected.set(null);this.fit();},
        ()=>{if(!this.destroy.destroyed && this.active()===id)this.changes.detectChanges();}));
    });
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
  readonly english=signal(query.get('lang')==='en');
  readonly dense=signal(query.get('profile')==='dense');
  readonly rtl=signal(query.get('dir')==='rtl');
  readonly fault=signal('ok');
  readonly round=Math.round;
  readonly page=computed(()=>currentPage(this.display()));
  readonly display=computed(()=>{
    const base=this.workspace().drawing;
    if(this.stage()==='base')return base;
    const view=projectDrawing(base,this.frame());
    return this.stage()==='preview' ? compareExample(view,base,this.active(),this.amplitude(),this.player().data()) : view;
  });
  // Only rebuild the picker when the saved geometry or the set of displayed
  // objects changes. A time sample can remove an object or split a data series.
  private readonly targetPage=computed(()=>({
    base:currentPage(this.workspace().drawing), objects:this.page().objects,
  }),{equal:(a,b)=>a.base===b.base && a.objects.length===b.objects.length &&
    a.objects.every((o,i)=>o.id===b.objects[i].id)});
  private readonly targetScene=computed(()=>this.frame().scene);
  private readonly properties=['x','y','width','height','rotation','opacity','fill','stroke','text','visible'] as const;
  readonly targets=computed(()=>{
    const {base,objects}=this.targetPage();
    const ids=new Set(base.objects.map(o=>o.id));
    const visible=new Set(base.layers.filter(l=>l.visible).map(l=>l.id));
    const heights=new Set(this.targetScene().tracks.filter(t=>t.pageId===base.id && t.property==='height').map(t=>t.target));
    const options:PlaybackTrackTarget[]=[];
    for(const item of objects){
      if(!ids.has(item.id)||!visible.has(item.layerId))continue;
      for(const property of this.properties){
        if(item.kind==='circle'&&(property==='height'||property==='width'&&heights.has(item.id)))continue;
        const value=property==='visible'?true:item[property];
        const kind:PlaybackTrack['kind']=property==='visible'?'boolean':property==='text'?'text':
          property==='fill'||property==='stroke'?'color':'number';
        options.push({target:item.id,name:item.name+' · '+property,pageId:base.id,property,kind,value});
      }
    }
    options.push({target:'summary',name:this.t('数値','Value'),kind:'number',property:'value',value:0});
    return options;
  });
  readonly pending=computed(()=>this.session().pending()&&this.phase()!=='unknown');
  readonly phase=computed(()=>this.session().job()?.phase??'ready');
  readonly status=computed(()=>{
    if(this.reading())return this.t('保存版を読み込み中','Loading saved version');
    if(this.pending())return this.t('保存結果を確認中','Checking save');
    if(this.phase()==='unknown')return this.t('保存結果が不明です','Save outcome unknown');
    if(this.session().conflict())return this.t('保存先に別の版があります','Version conflict');
    if(this.phase()==='failed')return this.t('保存できませんでした','Save failed');
    if(this.fields().length)return this.session().dirty()?this.t('未保存・未確定の入力あり','Unsaved with drafts'):this.t('未確定の入力あり','Unapplied edits');
    return this.session().dirty()?this.t('未保存','Unsaved'):this.t('保存済み','Saved');
  });
  readonly observation=signal(true);
  readonly answer=signal('');
  readonly amplitude=signal(50);
  readonly probe=query.has('probe');
  readonly disableFields=signal(false);
  readonly probeValue=computed(()=>JSON.stringify({project:playbackProject(this.workspace()),
    selection:this.display().selection,page:this.page(),saved:this.workspace().savedId,content:this.workspace().contentId}));
  constructor(){
    const lifetime=new AbortController();
    let leaving=false;
    window.addEventListener('beforeunload',event=>{
      if(leaving||this.benchmark||this.clockTest)return;
      if(this.fields().length||[...this.sessions.values()].some(s=>s.dirty()||s.hiddenDrafts||s.pending()||s.conflict())){
        event.preventDefault();event.returnValue=true;
      }
    },{signal:lifetime.signal});
    this.leave=()=>{leaving=true;location.assign(integrationUrl(''));};
    afterNextRender(()=>{
      if(this.benchmark||this.clockTest)return;
      this.mounted.set(true);
      this.surface()?.fit();
      const stop=(ev:Event)=>{
        const target=ev.target as Element;
        if(!target.closest('[data-stage],ui-playback-editor'))return;
        const player=this.player();
        // A frame can be sampled before Angular has committed the new drawing. Take over
        // at the position the user actually hit, or the next render would cancel the gesture.
        const visible=Number(target.closest('main')?.dataset['time']);
        if(player.state().playing&&!player.media()&&Number.isFinite(visible))player.seek(visible);
        else player.pause();
      };
      for(const event of ['pointerdown','keydown'])this.host.addEventListener(event,stop,{capture:true,signal:lifetime.signal});
    });
    this.destroy.onDestroy(()=>{
      this.cancelRead();
      cancelAnimationFrame(this.fitFrame);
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
    if(!this.cases.includes(id as Example)||this.active()===id)return;
    this.cancelRead();
    this.player().pause();
    const old=this.session();
    old.stage=this.stage();old.selected=this.selected();old.hiddenDrafts=!!this.fields().length;
    this.active.set(id as Example);
    const next=this.session();
    next.hiddenDrafts=false;
    this.stage.set(next.stage);this.selected.set(next.selected);this.message.set('');this.confirmation.set(null);
    this.review.set(null);
    this.fit();
  }
  mode(mode:'base'|'keys'|'preview'){
    this.player().pause();
    this.stage.set(mode);
    this.message.set('');
    if(mode!=='base')this.draw({type:'tool',tool:'select'});
  }
  private fitFrame=0;
  fit(){
    const s=this.session(),doc=s.state().drawing.session;
    cancelAnimationFrame(this.fitFrame);
    this.fitFrame=requestAnimationFrame(()=>{
      if(!this.destroy.destroyed && this.session()===s && s.state().drawing.session===doc)this.surface()?.fit();
    });
  }
  select(id:string|null) {
    this.selected.set(id);
    const track=this.frame().scene.tracks.find(t=>t.id===id);
    if(track?.pageId===this.page().id)this.draw({type:'select',ids:[track.target]});
  }
  edit(edit:PlaybackEdit){
    this.player().pause();
    if(edit.type==='add-track' && edit.track.pageId!==undefined){
      // The option list owns labels and identities. Read the actual displayed
      // property again after stopping the clock, including any preview transform.
      const track=edit.track, page=this.page(), scene=this.frame().scene;
      const matches=(t:PlaybackTrack|PlaybackTrackTarget)=>
        t.pageId===track.pageId && t.target===track.target && t.property===track.property;
      const item=page.objects.find(o=>o.id===track.target);
      const property=this.properties.find(p=>p===track.property);
      if(!item || !property || page.id!==track.pageId || scene.id!==edit.sceneId ||
         scene.tracks.some(matches) || !this.targets().some(matches)){
        this.message.set(this.t('対象が変わりました。追加先の属性を選び直してください。','The target changed. Choose a property again.'));
        return;
      }
      const value=property==='visible'?true:item[property];
      edit={...edit,track:{...track,keys:[{timeMs:0,value}]}};
    }
    this.apply({type:'edit',edit});
  }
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
    if((intent.type==='drawing'&&intent.action.type==='delete' ||
      intent.type==='edit'&&['remove-scene','remove-track','remove-keys'].includes(intent.edit.type)) &&
      this.fields().some(f=>f.draft.availability==='attached')){
      this.request('delete');return;
    }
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
  private readonly leave:()=>void;
  private cancelRead(){
    this.generation.update(n=>n+1);
    this.reading.set(false);
  }
  save(){
    this.cancelRead();
    this.review.set(null);
    const s=this.session();
    void s.save(this.fault(),s.conflict());
  }
  private otherWork(){
    for(const [id,s] of this.sessions){
      if(id!==this.active() && (s.dirty()||s.hiddenDrafts||s.pending()||s.conflict()))return id;
    }
    return null;
  }
  request(kind:Operation){
    const s=this.session();
    if((kind==='reload'||kind==='import') && (s.pending()||kind==='import'&&s.conflict()))return;
    this.cancelRead();
    if(kind==='leave' && !s.dirty() && !this.fields().length && !s.conflict() && !s.pending()){
      const other=this.otherWork();
      if(other){
        this.change(other);
        this.message.set(this.t('この文書にも保存前の作業があります。内容を確認してください。','Review this other open project before leaving.'));
        return;
      }
    }
    this.player().pause();
    const state=this.workspace(),clock=this.clock(),mode=this.stage(),revision=this.draftRevision();
    const generation=this.generation(),job=s.job(),transfer=s.transfer(),version=s.version(),conflict=s.conflict();
    const current=()=>!this.destroy.destroyed && this.generation()===generation && this.session()===s &&
      s.state()===state && this.draftRevision()===revision && this.clock()===clock && this.stage()===mode &&
      s.version()===version && s.job()===job && s.conflict()===conflict && (kind!=='import'||s.transfer()===transfer);
    const review={kind,fields:this.fields(),dirty:s.dirty(),current};
    this.marked.set([]);
    if(review.dirty||review.fields.length||s.conflict()||s.pending())this.review.set(review);
    else void this.proceed(review);
  }
  mark(field:Field,checked:boolean){
    const id=field.draft.target;
    this.marked.update(items=>checked?[...items,id]:items.filter(item=>item!==id));
  }
  canContinue(review:Review){
    return review.current() && !this.session().pending() &&
      review.fields.every(({draft})=>draft.phase!=='composing'&&draft.phase!=='submitting'&&this.marked().includes(draft.target));
  }
  reveal({owner,draft}:Field){
    this.review.set(null);
    this.mode(owner===this.timeline()?'keys':'base');
    if(!owner.revealDraft(draft))this.message.set(this.t('入力が変わりました。もう一度選んでください。','The draft changed. Select it again.'));
    else if(draft.availability==='detached')this.message.set(this.t(
      '元の対象を編集できません。退避した入力をコピーできます。履歴に元の対象があれば元に戻すか、やり直してください。',
      'The original target is unavailable. Copy the recovered text, or use Undo or Redo if the target is still in history.'));
  }
  discard({owner,draft}:Field){
    if(!owner.discardDraft(draft))return;
    if(!this.fields().length)this.review.set(null);
    else this.request('review');
  }
  async proceed(review:Review){
    if(!this.canContinue(review))return;
    this.review.set(null);
    const s=this.session();
    if(review.kind==='leave'){
      const next=this.otherWork();
      if(!s.discardLocal())return;
      if(!next){this.leave();return;}
      const closed=this.active();
      this.change(next);
      this.sessions.delete(closed);
      s.stop();
      s.controller.destroy();
      this.message.set(this.t('この文書にも保存前の作業があります。内容を確認してください。','Review this other open project before leaving.'));
      afterNextRender(()=>this.host.querySelector<HTMLElement>('main h1')?.focus(),{injector:this.injector});
      return;
    }
    if(review.kind!=='reload'&&review.kind!=='import')return;
    const remote=review.kind==='reload',generation=this.generation();
    this.reading.set(remote);
    this.message.set('');
    try{
      const next=parsePlaybackProject(remote?JSON.stringify(await s.load()):s.transfer());
      if(!this.canContinue(review)){
        if(this.generation()===generation)this.message.set(this.t(
          '読込中に作業が変わったため、現在の内容を残しました。','The project changed during loading. Your edits were kept.'));
        return;
      }
      // Only replace the session after parsing and rechecking all confirmed fields.
      this.player().replace(next.playback,0);
      s.resetData(next);
      s.state.set(remote?next:{...next,savedId:-1});s.job.set(null);
      if(remote)s.acceptLoaded();
      this.selected.set(null);this.message.set('');this.confirmation.set(null);this.fit();
      afterNextRender(()=>this.host.querySelector<HTMLElement>('main h1')?.focus(),{injector:this.injector});
    }catch{
      if(review.current())this.message.set(remote?this.t('保存版を読み込めません。編集中の内容を保持しました。','Could not load the saved version. Your edits were kept.')
        :this.t('文書を読み込めません。編集中の内容を保持しました。','Invalid project. The open project is unchanged.'));
    }finally{
      if(this.generation()===generation)this.reading.set(false);
    }
  }
  export(){this.session().transfer.set(JSON.stringify(playbackProject(this.workspace())));}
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
