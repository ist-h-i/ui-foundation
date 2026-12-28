import {
  afterNextRender, afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed,
  DestroyRef, ElementRef, inject, Injector, input, NgZone, output, signal, type Signal, untracked, viewChild,
} from '@angular/core';
import {InteractionSession, type InteractionCancelReason} from './interaction-model';
import {injectUiMessageText} from './locale';
import {observeSpecialistScope, readSpecialistTheme, type SpecialistTheme} from './specialist-browser';
import {currentPage, drawingLocked, makeDrawingObject} from './drawing-model';
import {drawingIndex} from './drawing-selection';
import {
  DrawingSceneCache, drawingTextMetrics, toScreen, unionBox,
  type DrawingCanvasFactory, type DrawingFrame, type DrawingItem, type DrawingPainter, type DrawingSize,
} from './drawing-render';
import {drawingSvg} from './drawing-svg';
import {DrawingGesture, isFieldCommit, sameEditingState, type ConnectionStart} from './drawing-surface-gesture';
import {hitHandle, movedObjects, zoomAbout, type Adjustment, type Handle} from './drawing-surface-geometry';
import {drawOverlay} from './drawing-surface-overlay';
import type {DrawingBox, DrawingIntent, DrawingObject, DrawingPoint, DrawingState, DrawingViewport} from './drawing-types';

interface FieldPress {
  readonly event: PointerEvent;
  readonly state: DrawingState;
  readonly readonly: boolean;
  readonly moves: PointerEvent[];
  up?: PointerEvent;
}

let nextSurface=0;
const directions: Record<string,DrawingPoint> = {
  ArrowLeft:{x:-1,y:0},ArrowUp:{x:0,y:-1},ArrowRight:{x:1,y:0},ArrowDown:{x:0,y:1},
};

@Component({
  selector:'ui-drawing-surface',
  standalone:true,
  changeDetection:ChangeDetectionStrategy.OnPush,
  styles:`
    :host { display: grid; min-inline-size: 0; min-block-size: 0; position: relative; }
    [data-surface] {
      position: relative; overflow: hidden; min-inline-size: 0; min-block-size: 0;
      scroll-margin: max(var(--ui-space-control-gap), calc(var(--ui-border-focus) + var(--ui-border-focus-offset)));
      background: var(--ui-color-background); border-radius: var(--ui-radius-control);
      outline: var(--ui-border-control) solid var(--ui-color-border);
      color: var(--ui-color-text); font-family: var(--ui-font-body);
      user-select: none; -webkit-user-select: none; touch-action: none;
    }
    [data-surface]::before { content: ''; display: block; block-size: var(--ui-size-visualization-viewport); }
    :host(.ui-drawing-figure) [data-surface].read-only { background: transparent; }
    :host(.ui-drawing-figure) [data-surface].read-only:not(:focus-visible) { outline: none; }
    :host(.ui-drawing-figure) .read-only > .page-guides { display: none; }
    [data-surface]:focus-visible { outline: var(--ui-border-focus) solid var(--ui-color-focus);
      outline-offset: calc(-1 * var(--ui-border-focus)); }
    [data-surface][aria-disabled=true] { touch-action: auto; cursor: not-allowed; }
    [data-surface] > svg, [data-surface] > canvas {
      position: absolute; inset: 0; inline-size: 100%; block-size: 100%; pointer-events: none;
      direction: ltr; font-weight: var(--ui-weight-body);
    }
    [data-paper] { fill: var(--ui-color-surface); stroke: var(--ui-color-border); stroke-width: var(--ui-border-control); }
    [data-margin] { fill: none; stroke: var(--ui-color-border); stroke-width: var(--ui-border-control);
      stroke-dasharray: calc(var(--ui-border-focus) * 3); }
    pattern circle { fill: var(--ui-color-border); r: var(--ui-border-control); }
    .feedback { position: absolute; inset-block-start: var(--ui-space-control-gap);
      inset-inline: var(--ui-space-control-gap);
      padding: var(--ui-space-control-y) var(--ui-space-control-x); border-radius: var(--ui-radius-control);
      color: var(--ui-color-warning); background: var(--ui-color-warning-surface);
      font-size: var(--ui-text-small); pointer-events: none; overflow-wrap: anywhere; }
  `,
  template:`
    <div #surface data-surface role="region" [class.read-only]="readonly()" [attr.tabindex]="disabled()?-1:0"
      [attr.aria-label]="label().trim() || text('uiFoundation.drawing.surfaceLabel')"
      [attr.aria-describedby]="helpId" [attr.aria-disabled]="blocked()" [attr.aria-busy]="busy()"
      [attr.data-renderer]="usingCanvas()?'canvas':'svg'" [attr.data-preview]="previewing()"
      (focus)="revealOnFocus(surface)" (keydown)="key($event)" (pointerdown)="down($event)" (pointerup)="up($event)"
      (pointercancel)="abort($event,'pointercancel')" (lostpointercapture)="abort($event,'capture-lost')"
      (blur)="cancel('blur')" (window:blur)="cancel('blur')" (window:pagehide)="cancel('blur')" (document:visibilitychange)="visibility()"
      (wheel)="wheel($event)">
      <svg aria-hidden="true" class="page-guides">
        <defs><pattern #grid [attr.id]="gridId" patternUnits="userSpaceOnUse"><circle/></pattern></defs>
        <rect #paper data-paper/>
        <rect #dots [attr.fill]="'url(#'+gridId+')'"/>
        <rect #margin data-margin/>
      </svg>
      @if (canvas()) {
        <canvas #raster aria-hidden="true" [hidden]="!usingCanvas()" (contextlost)="contextLost()"></canvas>
      }
      <svg aria-hidden="true"><g #vector/></svg>
      <svg aria-hidden="true"><g #overlay/></svg>
    </div>
    <span class="ui-sr-only" [id]="helpId">{{readonly()?text('uiFoundation.drawing.surfaceReadOnlyKeys'):text('uiFoundation.drawing.surfaceKeys')}}</span>
    <span role="status" aria-atomic="true" class="ui-sr-only">{{status()}}</span>
    @if (failed()) { <span role="status" class="feedback">{{text('uiFoundation.drawing.surfaceFallback')}}</span> }
  `,
})
export class DrawingSurface {
  readonly state=input.required<DrawingState>();
  readonly label=input('');
  readonly disabled=input(false,{transform:booleanAttribute});
  readonly busy=input(false,{transform:booleanAttribute});
  readonly readonly=input(false,{transform:booleanAttribute});
  readonly canvas=input<DrawingCanvasFactory|null>(null);
  readonly intent=output<DrawingIntent>();
  readonly canvasFailed=output<void>();

  protected readonly text=injectUiMessageText();
  protected readonly blocked=computed(()=>this.disabled()||this.busy());
  protected readonly previewing=signal(false);
  protected readonly usingCanvas=signal(false);
  protected readonly failed=signal(false);
  protected readonly helpId='ui-drawing-help-'+(++nextSurface);
  protected readonly gridId='ui-drawing-grid-'+nextSurface;
  private readonly keyboard=signal<DrawingPoint|null>(null);
  private readonly pending=signal<ConnectionStart|undefined>(undefined);
  protected readonly status=computed(()=>{
    const delta=this.keyboard();
    if (delta) return this.text('uiFoundation.drawing.surfaceAdjust',{x:delta.x,y:delta.y});
    if (this.pending()) return this.text('uiFoundation.drawing.surfaceConnection');
    const state=this.state(), ids=state.selection.ids;
    if (!ids.length) return this.text('uiFoundation.drawing.surfaceEmpty');
    if (ids.length>1) return this.text('uiFoundation.drawing.surfaceCount',{count:ids.length});
    const index=drawingIndex(currentPage(state));
    const name=index.objects.get(ids[0])?.name || index.connections.get(ids[0])?.label || this.text('uiFoundation.drawing.connection');
    return this.text('uiFoundation.drawing.surfaceSelection',{name});
  });

  private readonly injector=inject(Injector);
  private readonly editing=computed(()=>this.state(),{equal:sameEditingState});
  private readonly host=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly surface=viewChild.required<ElementRef<HTMLElement>>('surface');
  private readonly paper=viewChild.required<ElementRef<SVGRectElement>>('paper');
  private readonly dots=viewChild.required<ElementRef<SVGRectElement>>('dots');
  private readonly grid=viewChild.required<ElementRef<SVGPatternElement>>('grid');
  private readonly margin=viewChild.required<ElementRef<SVGRectElement>>('margin');
  private readonly vector=viewChild.required<ElementRef<SVGGElement>>('vector');
  private readonly raster=viewChild<ElementRef<HTMLCanvasElement>>('raster');
  private readonly overlay=viewChild.required<ElementRef<SVGGElement>>('overlay');
  private readonly session=new InteractionSession<Adjustment|null>();
  private gesture?: DrawingGesture;
  private fieldPress?: FieldPress;
  private captured?: HTMLElement;
  private keyboardTargets: DrawingObject[]=[];
  private handles: Handle[]=[];
  private cache=new DrawingSceneCache();
  private theme?: SpecialistTheme;
  private size: DrawingSize={width:0,height:0};
  private rendered?: DrawingState;
  private svg?: DrawingPainter;
  private painter?: DrawingPainter;
  private factory: DrawingCanvasFactory|null=null;
  private frame=0;
  private disposed=false;

  constructor() {
    const zone=inject(NgZone);
    let dispose=()=>{};
    afterNextRender(()=>zone.runOutsideAngular(()=>{
      const el=this.surface().nativeElement;
      const changed=()=>this.refresh();
      const move=(event: PointerEvent)=>this.move(event);
      const resize=new ResizeObserver(changed);
      resize.observe(el);
      const stop=observeSpecialistScope(this.host,changed);
      const owner=el.ownerDocument;
      owner.fonts?.addEventListener('loadingdone',changed);
      owner.defaultView?.addEventListener('resize',changed);
      el.addEventListener('pointermove',move);
      dispose=()=>{
        resize.disconnect();
        stop();
        owner.fonts?.removeEventListener('loadingdone',changed);
        owner.defaultView?.removeEventListener('resize',changed);
        el.removeEventListener('pointermove',move);
      };
    }));
    afterRenderEffect(()=>{
      const state=this.editing(),factory=this.canvas(),readOnly=this.readonly();
      this.raster(); this.blocked();
      const requested=this.requestedGroup();
      untracked(()=>{
        const press=this.fieldPress;
        if (!press || this.blocked() || press.readonly!==readOnly || this.factory!==factory ||
          (press.state!==state && !isFieldCommit(press.state,state))) {
          this.cancel(this.blocked()?'disabled':'replaced',false);
        }
        const previous=this.rendered;
        this.rendered=state;
        if (this.factory!==factory) {
          this.painter?.destroy();
          this.painter=undefined;
          this.factory=factory;
          this.failed.set(false);
        }
        if (!this.theme) this.refresh();
        else this.paint();
        this.revealSelection(previous,state,requested);
      });
    });
    inject(DestroyRef).onDestroy(()=>{
      this.disposed=true;
      if (this.frame) cancelAnimationFrame(this.frame);
      dispose();
      this.cancel('disposed',false);
      this.session.dispose();
      this.svg?.destroy();
      this.painter?.destroy();
    });
  }

  private preventScroll=false;
  focus(): void {
    if (this.disabled()) return;
    this.preventScroll=true;
    try { this.surface().nativeElement.focus({preventScroll:true}); }
    finally { this.preventScroll=false; }
  }
  protected revealOnFocus(surface:HTMLElement): void {
    // Tab can leave a partially visible drawing clipped. Keep pointer coordinates
    // and the public focus() method's scroll position intact.
    if (!this.preventScroll && surface.matches(':focus-visible'))
      surface.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  contentSize(): DrawingSize {
    const rect=this.surface().nativeElement.getBoundingClientRect();
    return {width:rect.width,height:rect.height};
  }
  fit(): void { this.requestFit(false); }
  fitSelection(): void { this.requestFit(true); }
  private requestFit(selection: boolean) {
    // A host can request a fit in the same event that applies a layout or changes pages.
    // Read the new inputs and the actual panel size after Angular has rendered them.
    afterNextRender({read:()=>{
      if (this.disposed || this.blocked()) return;
      const state=this.state(),page=currentPage(state),scene=this.cache.get(page);
      let box: DrawingBox|undefined;
      if (selection) {
        for (const id of state.selection.ids) {
          const b=scene.byId.get(id)?.bounds;
          if (b) box=box?unionBox(box,b):b;
        }
      } else {
        box={x:0,y:0,width:page.width,height:page.height};
        for (const item of scene.items) box=unionBox(box,item.bounds);
        // If even minimum zoom crops the scene, centre the sheet, not a distant
        // annotation. The list and fitSelection can still reach off-page items.
        const size=this.contentSize(),gap=2*(this.theme?.gap??0);
        if (box.width*.25>size.width-gap || box.height*.25>size.height-gap) {
          box={x:0,y:0,width:page.width,height:page.height};
        }
      }
      if (box) {
        this.fitBounds(box);
        if (selection) this.fitted=undefined;
      }
    }},{injector:this.injector});
  }
  zoomAt(zoom: number): void {
    const {width,height}=this.contentSize();
    const current=this.currentNavigation();
    if (current && Number.isFinite(zoom)) this.view(zoomAbout(current.viewport,zoom,{x:width/2,y:height/2}));
  }
  private fitted?: DrawingViewport;
  private fitBounds(b: DrawingBox) {
    const {width,height}=this.contentSize(),pad=this.theme?.gap??0;
    if (width<=2*pad || height<=2*pad) return;
    const zoom=Math.max(.25,Math.min(4,(width-pad*2)/b.width,(height-pad*2)/b.height));
    this.fitted={zoom,x:(width-b.width*zoom)/2-b.x*zoom,y:(height-b.height*zoom)/2-b.y*zoom};
    this.view(this.fitted);
  }
  private view(viewport: DrawingViewport) {
    if (!this.blocked()) {
      this.cancel('replaced',false);
      this.intent.emit({type:'viewport',viewport});
    }
  }

  private refresh() {
    if (this.disposed) return;
    const el=this.surface().nativeElement;
    const previous=this.size;
    this.size=this.contentSize();
    this.theme=readSpecialistTheme(el);
    this.cache=new DrawingSceneCache(drawingTextMetrics(el.ownerDocument,this.theme.font));
    if (!this.size.width || !this.size.height) this.cancel('blur',false);
    else if (this.fitted && !this.session.active &&
      (this.size.width!==previous.width || this.size.height!==previous.height)) {
      const v=this.state().viewport;
      if (v.x===this.fitted.x && v.y===this.fitted.y && v.zoom===this.fitted.zoom) this.fit();
    }
    this.paint();
  }

  private drawPage(frame: DrawingFrame) {
    const page=currentPage(this.state()), v=frame.viewport;
    const rect=(element: SVGRectElement,inset: number)=>{
      element.setAttribute('x',String(v.x+inset*v.zoom));
      element.setAttribute('y',String(v.y+inset*v.zoom));
      element.setAttribute('width',String((page.width-2*inset)*v.zoom));
      element.setAttribute('height',String((page.height-2*inset)*v.zoom));
    };
    rect(this.paper().nativeElement,0);
    rect(this.margin().nativeElement,page.margin);
    const dots=this.dots().nativeElement;
    dots.style.display=this.state().snap?'':'none';
    if (this.state().snap) {
      const grid=this.grid().nativeElement;
      const step=page.grid*v.zoom;
      const unit=String(step*Math.max(1,Math.ceil(6/step)));
      grid.setAttribute('width',unit); grid.setAttribute('height',unit);
      grid.setAttribute('x',String(v.x)); grid.setAttribute('y',String(v.y));
      rect(dots,0);
    }
  }

  private paint() {
    const theme=this.theme;
    if (this.disposed || !theme || !this.size.width || !this.size.height) return;
    const state=this.state(),draft=this.session.active?.value??null;
    const viewport=draft?.intent?.type==='viewport'?draft.intent.viewport:state.viewport;
    const scene=this.cache.get(currentPage(state));
    const frame: DrawingFrame={...this.size,viewport,items:scene.visible(this.size,viewport,draft?.objects??[]),
      text:theme.text,paper:theme.surface,font:theme.font};
    this.drawPage(frame);
    const raster=this.raster()?.nativeElement;
    if (this.factory && raster && !this.failed()) {
      try {
        this.painter??=this.factory(raster);
        this.painter.paint(frame);
      } catch { this.fallback(); }
    }
    if (this.painter) {
      this.svg?.destroy();
      this.svg=undefined;
    } else {
      this.svg??=drawingSvg(this.vector().nativeElement);
      this.svg.paint(frame);
    }
    this.usingCanvas.set(!!this.painter);
    const from=this.pending();
    const ids=from?[from.id]:draft?.intent?.type==='select'?draft.intent.ids:state.selection.ids;
    const editable=!this.blocked()&&!this.readonly()&&state.tool==='select'&&!ids.some(id=>scene.locked.has(id));
    this.handles=drawOverlay(this.overlay().nativeElement,frame,scene,ids,draft,editable,theme.controlSize,this.gridId+'-labels');
    this.surface().nativeElement.style.cursor=this.cursor();
  }

  protected contextLost() {
    if (this.painter) { this.fallback(); this.paint(); }
  }
  private fallback() {
    this.painter?.destroy();
    this.painter=undefined;
    this.failed.set(true);
    this.canvasFailed.emit();
  }
  private cursor() {
    if (this.blocked()) return 'not-allowed';
    if (this.state().tool==='pan') return this.gesture?'grabbing':'grab';
    if (this.readonly() || this.state().tool==='select') return 'default';
    return 'crosshair';
  }

  protected visibility() {
    if (this.host.ownerDocument.hidden) this.cancel('blur');
  }
  protected cancel(reason: InteractionCancelReason, repaint=true) {
    const active=this.session.active;
    if (!active && !this.pending() && !this.fieldPress) return;
    if (active) this.session.cancel(active.id,reason);
    this.pending.set(undefined);
    this.finish();
    if (repaint) this.paint();
  }
  private finish() {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame=0;
    const gesture=this.gesture, press=this.fieldPress;
    this.fieldPress=undefined;
    this.gesture=undefined;
    this.previewing.set(false);
    this.keyboard.set(null);
    this.keyboardTargets=[];
    const el=this.captured;
    this.captured=undefined;
    if (!el) return;
    if (press && el.hasPointerCapture(press.event.pointerId)) el.releasePointerCapture(press.event.pointerId);
    for (const contact of gesture?.contacts??[]) {
      if (el.hasPointerCapture(contact.id)) el.releasePointerCapture(contact.id);
    }
  }
  private startObject() {
    const {tool,layerId}=this.state();
    if (tool==='select' || tool==='connect' || tool==='pan' || this.readonly()) return undefined;
    const name=this.text(`uiFoundation.drawing.kind${tool}`);
    const text=tool==='node'||tool==='text'||tool==='note'?name:'';
    const width=120,height=tool==='circle'?width:72;
    return makeDrawingObject(tool,layerId,{x:0,y:0,width,height},{name,text});
  }

  private beginGesture(event: PointerEvent) {
    if (!this.theme || this.session.begin('pointer',null)===null) return;
    const el=this.surface().nativeElement, rect=el.getBoundingClientRect();
    const start={x:event.clientX-rect.left,y:event.clientY-rect.top};
    const state=this.editing(),scene=this.cache.get(currentPage(state));
    this.gesture=new DrawingGesture(state,scene,event,start,this.handles,this.startObject(),
      this.pending(),this.readonly(),this.theme.controlSize);
    this.previewing.set(true);
    el.style.cursor=this.cursor();
  }

  protected down(event: PointerEvent) {
    if (this.blocked() || this.disposed || !this.theme || event.button>1 || this.rendered!==this.editing() || this.fieldPress) return;
    const el=this.surface().nativeElement;
    if (this.gesture) {
      const rect=el.getBoundingClientRect();
      if (!this.gesture.pinchWith(event,{x:event.clientX-rect.left,y:event.clientY-rect.top})) return;
    } else {
      if (this.frame) { cancelAnimationFrame(this.frame); this.frame=0; }
      if (this.keyboard()) this.cancel('replaced');
      if (el.ownerDocument.activeElement?.matches('input,textarea,[contenteditable]')) {
        // Capture now, but hit-test after the owner has rendered the field's blur commit.
        const press: FieldPress={event,state:this.editing(),readonly:this.readonly(),moves:[]};
        this.fieldPress=press;
        afterNextRender({read:()=>{
          if (this.disposed || this.fieldPress!==press) return;
          this.fieldPress=undefined;
          this.beginGesture(event);
          for (const move of press.moves) this.move(move);
          if (press.up) this.up(press.up);
        }},{injector:this.injector});
      } else this.beginGesture(event);
    }
    event.preventDefault();
    this.focus();
    if (this.disposed || !el.matches(':focus')) { this.cancel('blur'); return; }
    try { el.setPointerCapture(event.pointerId); this.captured=el; }
    catch { this.cancel('capture-lost'); }
  }

  private move(event: PointerEvent) {
    if (this.blocked() || !this.theme || this.disposed) return;
    if (this.fieldPress) {
      if (!this.fieldPress.up && event.pointerId===this.fieldPress.event.pointerId) this.fieldPress.moves.push(event);
      return;
    }
    const el=this.surface().nativeElement;
    if (!this.gesture && !this.handles.length) return;
    const rect=el.getBoundingClientRect();
    const point=(e: PointerEvent)=>({x:e.clientX-rect.left,y:e.clientY-rect.top});
    const gesture=this.gesture;
    if (!gesture) {
      const handle=hitHandle(this.handles,point(event),this.theme.controlSize/4);
      el.style.cursor=handle?.cursor??this.cursor();
      return;
    }
    const active=this.session.active;
    if (!active || !gesture.matches(event)) return;
    if (gesture.state.tool==='freehand') {
      for (const sample of event.getCoalescedEvents?.()??[]) gesture.sample(sample,point(sample));
    }
    gesture.sample(event,point(event));
    if (!this.frame) this.frame=requestAnimationFrame(()=>{
      this.frame=0;
      if (this.disposed || this.gesture!==gesture || this.session.active?.id!==active.id) return;
      if (gesture.state!==this.editing() || this.blocked()) { this.cancel('replaced');return; }
      this.session.preview(active.id,gesture.preview());
      this.paint();
    });
  }

  protected up(event: PointerEvent) {
    if (this.fieldPress && this.fieldPress.event.pointerId===event.pointerId) {
      this.fieldPress.up=event;
      return;
    }
    const gesture=this.gesture, active=this.session.active;
    if (!active || !gesture?.matches(event)) return;
    if (gesture.state!==this.editing() || this.blocked()) { this.cancel('replaced');return; }
    const rect=this.surface().nativeElement.getBoundingClientRect();
    gesture.sample(event,{x:event.clientX-rect.left,y:event.clientY-rect.top});
    this.session.preview(active.id,gesture.preview(true));
    const edit=this.session.commit(active.id)?.value?.intent;
    this.finish();
    this.pending.set(gesture.pending);
    // Commit the selection before the guarded move. A declined selection cannot move the previous target.
    if (edit?.type==='move' && gesture.selection) this.intent.emit(gesture.selection);
    if (edit && !this.disposed) this.intent.emit(edit);
    this.restoreIfUnchanged();
  }

  protected abort(event: PointerEvent, reason: InteractionCancelReason) {
    if (this.gesture?.matches(event) || (this.fieldPress?.event.pointerId===event.pointerId && !this.fieldPress.up)) {
      this.cancel(reason);
    }
  }

  private restoreIfUnchanged() {
    // If the owner rejects an intent there may be no render effect to clear the provisional frame.
    const before=this.rendered;
    this.frame=requestAnimationFrame(()=>{
      this.frame=0;
      if (!this.disposed && this.rendered===before && !this.session.active) this.paint();
    });
  }

  protected wheel(event: WheelEvent) {
    if (this.blocked() || !(event.ctrlKey||event.metaKey) || this.session.active) return;
    event.preventDefault();
    const current=this.currentNavigation();
    if (!current) return;
    const rect=this.surface().nativeElement.getBoundingClientRect(),v=current.viewport;
    const unit=event.deltaMode===1?16:event.deltaMode===2?rect.height:1;
    this.view(zoomAbout(v,v.zoom*Math.exp(-event.deltaY*unit*.003),{x:event.clientX-rect.left,y:event.clientY-rect.top}));
  }

  /** For a read-only chart, pass the same signal that supplies [state]="chart()". */
  readonly navigationState=input<Signal<DrawingState>>();
  private readonly requestedGroup=signal<string|null>(null);

  private currentNavigation():DrawingState|undefined {
    const displayed=this.state();
    const current=this.readonly()?this.navigationState()?.():undefined;
    if (!current) return displayed;
    return current.session===displayed.session && current.pageId===displayed.pageId?current:undefined;
  }

  private revealSelection(previous:DrawingState|undefined,state:DrawingState,requested:string|null) {
    if (requested!==null) this.requestedGroup.set(null);
    if (!previous || !this.readonly() || !this.navigationState() || this.blocked() ||
      state.session!==previous.session || state.pageId!==previous.pageId) return;
    const primary=state.selection.primary;
    if (!primary || (!requested && primary===previous.selection.primary)) return;
    const {items,unit}=this.navigationItems(state);
    const target=unit(primary);
    if (primary===previous.selection.primary && target!==requested) return;
    const item=items.get(target);
    if (item) this.revealItem(item,state.viewport);
  }

  private revealItem(item:DrawingItem,viewport:DrawingViewport) {
    const center=toScreen({x:item.bounds.x+item.bounds.width/2,y:item.bounds.y+item.bounds.height/2},viewport);
    const {width,height}=this.size;
    if (width && height && (center.x<0 || center.y<0 || center.x>width || center.y>height)) {
      this.intent.emit({type:'viewport',viewport:{...viewport,x:viewport.x+width/2-center.x,y:viewport.y+height/2-center.y}});
    }
  }

  private navigationItems(state:DrawingState) {
    const page=currentPage(state);
    const scene=this.cache.get(page);
    const index=drawingIndex(page);
    const unit=(id:string)=>{
      const group=index.objects.get(id)?.groupId;
      return group?index.root(group):id;
    };
    // A selected group's primary can be its last child even when traversal entered at its first.
    const items=new Map<string,DrawingItem>();
    for (const item of scene.items) {
      if (scene.locked.has(item.id)) continue;
      const id=unit(item.id);
      if (!items.has(id)) items.set(id,item);
    }
    return {items,unit};
  }

  protected key(event: KeyboardEvent) {
    if (event.defaultPrevented || event.isComposing || event.keyCode===229 || this.blocked() ||
      event.altKey || event.target!==this.surface().nativeElement) return;
    const state=this.editing(), key=event.key, command=event.ctrlKey||event.metaKey;
    const edit=(intent: DrawingIntent)=>{
      event.preventDefault();
      if (!this.readonly() || intent.type==='select' || intent.type==='copy' || intent.type==='viewport') this.intent.emit(intent);
    };
    if (key==='Escape') {
      event.preventDefault();
      if (this.session.active || this.pending() || this.fieldPress) this.cancel('escape');
      else if (state.tool!=='select' && !this.readonly()) edit({type:'tool',tool:'select'});
      else edit({type:'select',ids:[]});
      return;
    }
    if (this.gesture || this.pending() || this.fieldPress || this.rendered!==state) return;
    const direction=directions[key];
    const step=event.shiftKey?10:1;
    const delta=this.keyboard();
    if (delta) {
      const active=this.session.active!;
      if (key==='Enter') {
        event.preventDefault();
        const intent=this.session.commit(active.id)?.value?.intent;
        this.finish();
        if (intent && (delta.x || delta.y)) edit(intent);
        this.restoreIfUnchanged();
      } else if (direction) {
        event.preventDefault();
        const next={x:delta.x+direction.x*step,y:delta.y+direction.y*step};
        this.keyboard.set(next);
        this.session.preview(active.id,movedObjects(currentPage(state),this.keyboardTargets,next.x,next.y,false,state.viewport.zoom));
        this.paint();
      } else if (key===' ') event.preventDefault();
      return;
    }
    const page=currentPage(state),ids=state.selection.ids;
    if (command) {
      switch(key.toLowerCase()) {
        case 'a': {
          const scene=this.cache.get(page);
          edit({type:'select',ids:scene.items.filter(o=>o.object&&!scene.locked.has(o.id)).map(o=>o.id)});
          return;
        }
        case 'z': edit({type:event.shiftKey?'redo':'undo'}); return;
        case 'y': edit({type:'redo'}); return;
        case 'c': if (ids.length) edit({type:'copy'}); return;
        case 'v': if (state.clipboard) edit({type:'paste'}); return;
        case 'd': if (ids.length) edit({type:'duplicate'}); return;
        case 'g': if (ids.length) edit({type:event.shiftKey?'ungroup':'group'}); return;
        default: return;
      }
    }
    if (key==='+' || key==='=' || key==='-') {
      event.preventDefault();
      const current=this.currentNavigation();
      if (current) this.zoomAt(current.viewport.zoom*(key==='-'?.8:1.25));
      return;
    }
    if (['Home','End','PageDown','PageUp'].includes(key)) {
      // A table click or an earlier keystroke can change both selection and zoomed
      // viewport before the next render. Never carry a key across a page or load.
      const active=this.currentNavigation();
      if (!active) return;
      const linked=this.readonly() && !!this.navigationState();
      const {items,unit}=this.navigationItems(active);
      if (!items.size) return;
      const order=[...items.keys()];
      const primary=active.selection.primary;
      const current=primary?order.indexOf(unit(primary)):-1;
      if (linked && primary!==null && current<0 && (key==='PageDown' || key==='PageUp')) return;
      const next=key==='Home'?0:key==='End'?items.size-1:
        Math.max(0,Math.min(items.size-1,current+(key==='PageDown'?1:-1)));
      const target=order[next];
      const item=items.get(target)!;
      edit({type:'select',ids:[item.id],toggle:event.shiftKey});
      // Linked charts reveal only the final selection. An earlier choice can be
      // refused or superseded by a table or slider input in the same frame.
      if (linked) this.requestedGroup.set(target);
      else this.revealItem(item,state.viewport);
      return;
    }
    if (this.readonly() || !ids.length || ids.some(id=>drawingLocked(page,id))) return;
    if (key==='Delete' || key==='Backspace') { edit({type:'delete'});return; }
    if (key===' ') {
      event.preventDefault();
      const scene=this.cache.get(page);
      this.keyboardTargets=ids.flatMap(id=>scene.byId.get(id)?.object??[]);
      if (this.keyboardTargets.length && this.session.begin('keyboard',null)!==null) {
        this.previewing.set(true);
        this.keyboard.set({x:0,y:0});
      }
    } else if (direction) {
      edit({type:'move',dx:direction.x*step,dy:direction.y*step});
    }
  }
}
