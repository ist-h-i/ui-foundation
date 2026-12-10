import {injectUiMessageText as injectUiDiagnosticText} from './locale';
import {injectUiMessageText as injectUiRuntimeText} from './locale';
import {computed as uiLocaleComputed} from '@angular/core';
import {injectUiMessageText,UiStableMessagePipe} from './locale';
import {NgTemplateOutlet} from '@angular/common';
import {afterEveryRender,afterRenderEffect,ChangeDetectorRef,ChangeDetectionStrategy,Component,computed,contentChild,DestroyRef,Directive,ElementRef,inject,input,output,signal,TemplateRef,viewChild,isSignal,type Signal} from '@angular/core';
import {CdkVirtualScrollViewport} from '@angular/cdk/scrolling';
import {collectionProblem,type CollectionKey} from './collection-model';
import {installCollectionFocus} from './collection-runtime';
import {canFocus} from './focus';import {VirtualScroll,VirtualScrollPosition,measureVirtualRow} from './virtual-scroll';import {VirtualRows} from './virtual-rows';import {virtualRadioProblem,type VirtualRadioGroup} from './virtual-radio';export type {VirtualRadioGroup,VirtualRadioMember} from './virtual-radio';
export interface VirtualItemContext<T>{$implicit:T;index:number;count:number;}
@Directive({selector:'ng-template[uiVirtualItem]',standalone:true})
export class VirtualItem<T extends object>{readonly of=input.required<readonly T[]>({alias:'uiVirtualItemOf'});readonly template=inject<TemplateRef<VirtualItemContext<T>>>(TemplateRef);static ngTemplateContextGuard<T extends object>(_directive:VirtualItem<T>,_context:unknown):_context is VirtualItemContext<T>{return true;}}
@Component({selector:'ui-virtual-list',standalone:true,viewProviders:[VirtualScrollPosition],imports:[NgTemplateOutlet,VirtualScroll,VirtualRows,CdkVirtualScrollViewport,UiStableMessagePipe],changeDetection:ChangeDetectionStrategy.OnPush,host:{tabindex:'-1','[attr.aria-label]':'label()'},
 template:`<span #measure class="ui-virtual-measure" aria-hidden="true"></span>@if(problem()){<p role="alert">{{problem()}}</p>}@else if(rowSize()>0){<cdk-virtual-scroll-viewport #viewport class="ui-virtual-viewport" data-collection-control role="list" tabindex="0" [attr.aria-label]="label()" [style.block-size.px]="height()" [uiVirtualScroll]="rowSize()" [uiVirtualRowProbe]="itemHeight()===null?measure:null" [uiVirtualOverscan]="overscan()" [uiVirtualRadioGroups]="radioGroups()" [uiVirtualRender]="refreshWindow" (keydown)="onKey($event)"><div class="ui-virtual-window" [style.padding-block-start.px]="scroller()?.offset()??0"><div class="ui-virtual-slot" *uiVirtualRows="let item of items();let index=index;let gap=gap;trackBy:track" [style.padding-block-start.px]="gap"><div class="ui-virtual-row" role="listitem" [attr.data-virtual-key]="encodedKey(item)" [attr.data-ui-virtual-index]="index" [attr.aria-posinset]="index+1" [attr.aria-setsize]="items().length" [style.block-size.px]="rowSize()" [style.inline-size.px]="viewportInline()">@if(itemTemplate()){<ng-container [ngTemplateOutlet]="itemTemplate()!.template" [ngTemplateOutletContext]="{$implicit:item,index,count:items().length}" />}@else{<span>{{itemLabel(item)}}</span>}</div></div></div></cdk-virtual-scroll-viewport>@if(!items().length){<p role="status">{{uiEffective_emptyLabel()}}</p>}}@else{<p role="status">{{'uiFoundation.virtualList.preparingTheViewport' | uiStableMessage}}</p>}`,
 styles:`:host{display:block;min-inline-size:0;max-inline-size:100%;}:host([hidden]){display:none;}:host:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset);}.ui-virtual-viewport{scroll-padding:calc(var(--ui-border-focus) + var(--ui-border-focus-offset));display:block;box-sizing:border-box;block-size:var(--ui-size-collection-viewport);max-inline-size:100%;border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-control);color:var(--ui-color-text);background:var(--ui-color-surface);}.ui-virtual-viewport:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset);}.ui-virtual-row{box-sizing:border-box;min-inline-size:0;max-inline-size:100%;padding:var(--ui-space-control-y) var(--ui-space-control-x);overflow:auto;border-block-end:var(--ui-border-control) solid var(--ui-color-border);}.ui-virtual-row>span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.ui-virtual-measure{position:absolute;visibility:hidden;pointer-events:none;inline-size:0;block-size:var(--ui-size-collection-item);}`})
export class VirtualList<T extends object>{
 protected readonly scroller=viewChild(VirtualScroll);
 private readonly changeDetector=inject(ChangeDetectorRef);readonly refreshWindow=()=>{
  this.captureRowFocus();
  this.changeDetector.detectChanges();
 };
 private readonly uiDiagnostic_VirtualList=injectUiDiagnosticText();

 private readonly uiRuntimeText_VirtualList=injectUiRuntimeText();

 protected readonly uiText_VirtualList=injectUiMessageText();
 readonly items=input.required<readonly T[]>();readonly keyField=input.required<Extract<keyof T,string>>();readonly labelField=input.required<Extract<keyof T,string>>();readonly label=input.required<string>();readonly itemHeight=input<number|null>(null);readonly height=input<number|null>(null);readonly overscan=input(3);readonly radioGroupsSource=input<readonly VirtualRadioGroup[]|Signal<readonly VirtualRadioGroup[]>>([],{alias:'radioGroups'});readonly radioGroups=computed(()=>{const source=this.radioGroupsSource();return isSignal(source)?source():source;});readonly emptyLabel=input<string>();
 protected readonly uiEffective_emptyLabel=uiLocaleComputed(()=>this.emptyLabel()??this.uiText_VirtualList("uiFoundation.virtualList.thereAreNoItemsToDisplay"));readonly rangeChange=output<{start:number;end:number}>();readonly positionChange=output<{offset:number;index:number}>();
 protected readonly itemTemplate=contentChild<VirtualItem<T>>(VirtualItem);private readonly viewport=viewChild(CdkVirtualScrollViewport);private readonly measure=viewChild<ElementRef<HTMLElement>>('measure');private readonly measuredRow=signal(0);protected readonly viewportInline=signal<number|null>(null);protected readonly rowSize=computed(()=>this.itemHeight()??this.measuredRow());private readonly destroy=inject(DestroyRef);private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;private focusedRowBeforeRender:Element|null=null;
 protected readonly problem=computed(()=>{if(!this.label().trim()||!this.uiEffective_emptyLabel().trim())return this.uiRuntimeText_VirtualList("uiFoundation.virtualList.provideADescriptionForTheList");if(this.itemHeight()!==null&&(!Number.isFinite(this.itemHeight())||this.itemHeight()!<=0)||this.height()!==null&&(!Number.isFinite(this.height())||this.height()!<=0)||!Number.isSafeInteger(this.overscan())||this.overscan()<0)return this.uiRuntimeText_VirtualList("uiFoundation.virtualList.checkTheViewportRowHeightAndOverscanCount");return collectionProblem(this.items(),item=>this.key(item),item=>this.itemLabel(item), this.uiDiagnostic_VirtualList)??virtualRadioProblem(this.radioGroups(),this.items().map(item=>this.key(item)),this.element.closest('form')?.id??null, this.uiDiagnostic_VirtualList);});
 protected key(item:T):CollectionKey{return item[this.keyField()] as CollectionKey;}protected itemLabel(item:T):string{return String(item[this.labelField()]??'');}protected encodedKey(item:T):string{const key=this.key(item);return typeof key+':'+String(key);}readonly track=(_index:number,item:T):CollectionKey=>this.key(item);
 scrollToIndex(index:number):boolean{const viewport=this.viewport();if(this.destroy.destroyed||this.problem()||!viewport||!Number.isSafeInteger(index)||index<0||index>=this.items().length)return false;viewport.scrollToIndex(index,'instant');return true;}
 scrollToOffset(offset:number):boolean{const viewport=this.viewport();if(this.destroy.destroyed||this.problem()||!viewport||!Number.isFinite(offset)||offset<0)return false;this.scroller()?.scrollToOffset(offset,'instant');return true;}
 protected onKey(event:KeyboardEvent):void{const viewport=this.viewport();if(!viewport||event.defaultPrevented||event.isComposing||event.keyCode===229)return;if(!event.altKey&&!event.ctrlKey&&!event.metaKey&&this.scroller()?.prepareRadioArrow(event,this.refreshWindow))return;if(event.key==='Tab'&&!event.altKey&&!event.ctrlKey&&!event.metaKey){this.scroller()?.prepareTab(event,this.refreshWindow);return;}if(event.target!==viewport.elementRef.nativeElement)return;const current=Math.floor(viewport.measureScrollOffset()/this.rowSize()),page=Math.max(1,Math.floor(viewport.getViewportSize()/this.rowSize()));let index:number;if(event.key==='Home')index=0;else if(event.key==='End')index=this.items().length-1;else if(event.key==='PageDown')index=current+page;else if(event.key==='PageUp')index=current-page;else return;event.preventDefault();this.scrollToIndex(Math.max(0,Math.min(this.items().length-1,index)));}
 ngDoCheck():void{this.captureRowFocus();}
 private captureRowFocus():void{
  const document=this.element.ownerDocument,active=document.activeElement;
  // Keep a removal observed during this render until the focus recovery callback.
  if(this.focusedRowBeforeRender&&!this.focusedRowBeforeRender.isConnected&&active===document.body)return;
  for(let row=active?.closest('.ui-virtual-row');row&&this.element.contains(row);row=row.parentElement?.closest('.ui-virtual-row')){
   if(row.closest('ui-virtual-list')===this.element){
    this.focusedRowBeforeRender=row;
    return;
   }
  }
  this.focusedRowBeforeRender=null;
 }
 constructor(){installCollectionFocus();
  afterRenderEffect(onCleanup=>{const measure=this.measure()?.nativeElement;if(!measure)return;const update=()=>{const size=measureVirtualRow(measure);if(size>0)this.measuredRow.set(size);};update();const observer=new ResizeObserver(update);observer.observe(measure);onCleanup(()=>observer.disconnect());});
  afterRenderEffect(onCleanup=>{const viewport=this.viewport();if(!viewport)return;const ranges=viewport.renderedRangeStream.subscribe(range=>this.rangeChange.emit(range));const scrolled=viewport.elementScrolled().subscribe(()=>{this.positionChange.emit({offset:viewport.measureScrollOffset(),index:Math.floor(viewport.measureScrollOffset()/this.rowSize())});});const update=()=>{const width=viewport.elementRef.nativeElement.clientWidth;if(width>0)this.viewportInline.set(width);viewport.checkViewportSize();};update();const observer=new ResizeObserver(update);observer.observe(viewport.elementRef.nativeElement);onCleanup(()=>{ranges.unsubscribe();scrolled.unsubscribe();observer.disconnect();});});
  afterEveryRender(()=>{
   const row=this.focusedRowBeforeRender;
   this.focusedRowBeforeRender=null;
   const document=this.element.ownerDocument;
   if(!row||row.isConnected||document.activeElement!==document.body)return;
   const fallback=this.viewport()?.elementRef.nativeElement??this.element;
   if(canFocus(fallback))fallback.focus({preventScroll:true});
  });
 }
}
