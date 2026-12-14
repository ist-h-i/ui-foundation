import {injectUiMessageText as injectUiDiagnosticText} from './locale';
import {injectUiMessageText as injectUiRuntimeText} from './locale';
import {computed as uiLocaleComputed} from '@angular/core';
import {injectUiLocale,injectUiMessageText,UiStableMessagePipe} from './locale';
import {NgTemplateOutlet} from '@angular/common';
import {afterRenderEffect,booleanAttribute,ChangeDetectionStrategy,Component,computed,contentChild,Directive,ElementRef,inject,input,output,signal,TemplateRef,untracked,viewChild} from '@angular/core';
import {ActionControl} from './action-control';
import {Icon} from './icons/renderer';
import {collectionPage,collectionServerPage,InvalidCollectionPageSettings,collectionProblem,createCollectionView,type CollectionKey,type CollectionViewState} from './collection-model';
import {installCollectionFocus} from './collection-runtime';
import type {TableDataState} from './data-table-view';

export interface CollectionItemContext<T>{$implicit:T;index:number;pageIndex:number;count:number;key:CollectionKey;label:string;}
@Directive({selector:'ng-template[uiCollectionItem]',standalone:true})
export class CollectionItem<T extends object>{
 readonly of=input.required<readonly T[]>({alias:'uiCollectionItemOf'});
 readonly template=inject<TemplateRef<CollectionItemContext<T>>>(TemplateRef);
 static ngTemplateContextGuard<T extends object>(_directive:CollectionItem<T>,_context:unknown):_context is CollectionItemContext<T>{return true;}
}
const styles=`:host{display:block;min-inline-size:0;max-inline-size:100%;}:host([hidden]){display:none;}:host:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset);}ul{list-style:none;margin:0;padding:0;min-inline-size:0;}li{box-sizing:border-box;min-inline-size:0;overflow-wrap:anywhere;color:var(--ui-color-text);padding:var(--ui-space-control-y) var(--ui-space-control-x);}.ui-collection-main{display:flex;align-items:start;gap:var(--ui-space-control-gap);}.ui-collection-text{min-inline-size:0;}.ui-collection-label{display:block;font-weight:var(--ui-weight-control);}.ui-collection-description{display:block;color:var(--ui-color-muted);font-size:var(--ui-text-small);}.ui-collection-error{color:var(--ui-color-danger);}.ui-collection-actions{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ui-space-control-gap);margin-block:var(--ui-space-field);}label{min-inline-size:0;display:flex;flex-wrap:wrap;align-items:center;gap:var(--ui-space-control-gap);}.ui-collection-actions input,.ui-collection-actions select{box-sizing:border-box;max-inline-size:100%;min-inline-size:0;}`;
@Directive({standalone:true})
export abstract class CollectionPresentation<T extends object>{
 private readonly uiDiagnostic_CollectionPresentation=injectUiDiagnosticText();

 private readonly uiRuntimeText_CollectionPresentation=injectUiRuntimeText();

 protected readonly uiText_CollectionPresentation=injectUiMessageText();
 readonly items=input.required<readonly T[]>();readonly keyField=input.required<Extract<keyof T,string>>();readonly labelField=input.required<Extract<keyof T,string>>();readonly label=input.required<string>();
 readonly descriptionField=input<Extract<keyof T,string>|null>(null);readonly iconField=input<Extract<keyof T,string>|null>(null);readonly emptyMessage=input<string>();
 protected readonly uiEffective_emptyMessage=uiLocaleComputed(()=>this.emptyMessage()??this.uiText_CollectionPresentation("uiFoundation.collectionPresentation.thereAreNoItemsToDisplay"));
 protected readonly itemTemplate=contentChild<CollectionItem<T>>(CollectionItem);
 protected readonly itemProblem=computed(()=>!this.label().trim()||!this.uiEffective_emptyMessage().trim()?this.uiRuntimeText_CollectionPresentation("uiFoundation.collectionPresentation.provideADescriptionForTheList"):collectionProblem(this.items(),item=>this.key(item),item=>this.itemLabel(item), this.uiDiagnostic_CollectionPresentation));
 protected key(item:T):CollectionKey{return item[this.keyField()] as CollectionKey;}
 protected itemLabel(item:T):string{return String(item[this.labelField()]??'');}
 protected description(item:T):string{return this.descriptionField()===null?'':String(item[this.descriptionField()!]??'');}
 protected icon(item:T):string{return this.iconField()===null?'':String(item[this.iconField()!]??'');}
 protected context(item:T,index:number,count=this.items().length,pageIndex=index):CollectionItemContext<T>{return {$implicit:item,index,pageIndex,count,key:this.key(item),label:this.itemLabel(item)};}
}
@Component({selector:'ui-list',standalone:true,imports:[NgTemplateOutlet,Icon],changeDetection:ChangeDetectionStrategy.OnPush,
 template:`@if(itemProblem()){<p class="ui-collection-error" role="alert">{{itemProblem()}}</p>}@else{<ul [attr.aria-label]="label()" [attr.data-separators]="separators()" [attr.data-density]="spacing()">@for(item of items();track key(item);let index=$index){<li [attr.data-item-key]="key(item)">@if(itemTemplate()){<ng-container [ngTemplateOutlet]="itemTemplate()!.template" [ngTemplateOutletContext]="context(item,index)" />}@else{<div class="ui-collection-main">@if(icon(item)){<ui-icon [name]="icon(item)" />}<div class="ui-collection-text"><span class="ui-collection-label">{{itemLabel(item)}}</span>@if(description(item)){<span class="ui-collection-description">{{description(item)}}</span>}</div></div>}</li>}</ul>@if(!items().length){<p role="status">{{uiEffective_emptyMessage()}}</p>}}`,
 styles:[styles,`ul[data-separators="true"]>li+li{border-block-start:var(--ui-border-control) solid var(--ui-color-border);}ul[data-density="wide"]>li{padding-block:var(--ui-space-field);}ul[data-density="compact"]>li{padding-block:var(--ui-space-control-gap);}`]})
export class List<T extends object> extends CollectionPresentation<T>{readonly separators=input(true,{transform:booleanAttribute});readonly spacing=input<'compact'|'normal'|'wide'>('normal');}

export interface MasonryBreakpoint{minWidth:number;columns:number;}
@Component({selector:'ui-masonry',standalone:true,imports:[NgTemplateOutlet],changeDetection:ChangeDetectionStrategy.OnPush,
 template:`<span #measure class="ui-masonry-measure" aria-hidden="true"></span>@if(problem()){<p class="ui-collection-error" role="alert">{{problem()}}</p>}@else{<ul #list [attr.aria-label]="label()" [style.column-count]="resolvedColumns()" [attr.data-gap]="gap()">@for(item of items();track key(item);let index=$index){<li [attr.data-item-key]="key(item)">@if(itemTemplate()){<ng-container [ngTemplateOutlet]="itemTemplate()!.template" [ngTemplateOutletContext]="context(item,index)" />}@else{<span class="ui-collection-label">{{itemLabel(item)}}</span>@if(description(item)){<span class="ui-collection-description">{{description(item)}}</span>}}</li>}</ul>@if(!items().length){<p role="status">{{uiEffective_emptyMessage()}}</p>}}`,
 styles:[styles,`ul{column-gap:var(--ui-space-field);}ul[data-gap="compact"]{column-gap:var(--ui-space-control-gap);}ul[data-gap="wide"]{column-gap:var(--ui-space-section);}li{break-inside:avoid;display:block;border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-surface);background:var(--ui-color-card-surface);margin-block-end:var(--ui-space-field);}ul[data-gap="compact"]>li{margin-block-end:var(--ui-space-control-gap);}ul[data-gap="wide"]>li{margin-block-end:var(--ui-space-section);}.ui-masonry-measure{position:absolute;visibility:hidden;pointer-events:none;inline-size:var(--ui-size-grid-item);block-size:0;}`]})
export class Masonry<T extends object> extends CollectionPresentation<T>{
 private readonly uiRuntimeText_Masonry=injectUiRuntimeText();

 readonly columns=input<number|null>(null);readonly maxColumns=input(6);readonly minimumItemWidth=input<number|null>(null);readonly breakpoints=input<readonly MasonryBreakpoint[]>([]);readonly gap=input<'compact'|'normal'|'wide'>('normal');
 private readonly list=viewChild<ElementRef<HTMLElement>>('list');private readonly measure=viewChild<ElementRef<HTMLElement>>('measure');private readonly width=signal(0);private readonly measuredMinimum=signal(1);private readonly measuredGap=signal(0);
 protected readonly problem=computed(()=>this.itemProblem()??(this.columns()!==null&&(!Number.isSafeInteger(this.columns())||this.columns()!<1)||!Number.isSafeInteger(this.maxColumns())||this.maxColumns()<1||this.minimumItemWidth()!==null&&(!Number.isFinite(this.minimumItemWidth())||this.minimumItemWidth()!<=0)||this.breakpoints().some(item=>!Number.isFinite(item.minWidth)||item.minWidth<0||!Number.isSafeInteger(item.columns)||item.columns<1)?this.uiRuntimeText_Masonry("uiFoundation.masonry.checkTheColumnCountAndItemWidth"):null));
 protected readonly resolvedColumns=computed(()=>[...this.breakpoints()].sort((a,b)=>b.minWidth-a.minWidth).find(item=>item.minWidth<=this.width())?.columns??this.columns()??Math.min(this.maxColumns(),Math.max(1,Math.floor((this.width()+this.measuredGap())/((this.minimumItemWidth()??this.measuredMinimum())+this.measuredGap())))));
 constructor(){super();afterRenderEffect(onCleanup=>{const element=this.list()?.nativeElement,measure=this.measure()?.nativeElement;if(!element||!measure)return;const update=()=>{this.width.set(element.getBoundingClientRect().width);const size=measure.getBoundingClientRect().width;if(size>0)this.measuredMinimum.set(size);this.measuredGap.set(parseFloat(element.ownerDocument.defaultView!.getComputedStyle(element).columnGap)||0);};update();const observer=new ResizeObserver(update);observer.observe(element);observer.observe(measure);onCleanup(()=>observer.disconnect());});}
}

@Component({
 selector:'ui-data-view',standalone:true,imports:[NgTemplateOutlet,ActionControl,UiStableMessagePipe],
 changeDetection:ChangeDetectionStrategy.OnPush,host:{tabindex:'-1','[attr.aria-label]':'label()'},
 template:`
 <section [attr.aria-label]="label()">
  <ng-content select="[uiDataViewToolbar]" />
  @if(showToolbar()) {
   <div class="ui-collection-actions">@if(searchable()){<label>{{'uiFoundation.dataView.search' | uiStableMessage}}<input data-collection-control class="ui-field-control" type="search" [value]="state().query" [disabled]="controlsBlocked()" (input)="query($event)"></label>@if(state().query){<button uiAction data-collection-control [disabled]="controlsBlocked()" (click)="change({query:'',page:1})">{{'uiFoundation.dataView.clearSearch' | uiStableMessage}}</button>}}@if(sortable()){<label>{{'uiFoundation.dataView.sortOrder' | uiStableMessage}}<span class="ui-select-control"><select data-collection-control class="ui-field-control" [disabled]="controlsBlocked()" (change)="sort($event)"><option value="none" [selected]="state().sort==='none'">{{'uiFoundation.dataView.originalOrder' | uiStableMessage}}</option><option value="asc" [selected]="state().sort==='asc'">{{'uiFoundation.dataView.ascending' | uiStableMessage}}</option><option value="desc" [selected]="state().sort==='desc'">{{'uiFoundation.dataView.descending' | uiStableMessage}}</option></select></span></label>}<button uiAction data-collection-control [attr.aria-pressed]="state().layout==='list'" [disabled]="controlsBlocked()" (click)="change({layout:'list'})">{{'uiFoundation.dataView.listView' | uiStableMessage}}</button><button uiAction data-collection-control [attr.aria-pressed]="state().layout==='grid'" [disabled]="controlsBlocked()" (click)="change({layout:'grid'})">{{'uiFoundation.dataView.gridView' | uiStableMessage}}</button></div>
  }
  @if(problem();as configurationError) {
   <p class="ui-collection-error" role="alert">{{configurationError}}</p>
  } @else {
   @if(statusMessage();as message) {
    <p role="status" aria-atomic="true">{{message}}</p>
   }
   @if(dataState().kind==='error'||dataState().kind==='partial') {
    @if(retryAvailable()) {
     <button uiAction data-collection-control [disabled]="controlsBlocked()" (click)="retry.emit()">
      {{'uiFoundation.dataTableView.reloadList' | uiStableMessage}}
     </button>
    }
   }
   @if(showCount() && page().total !== null) {
    <p role="status" aria-atomic="true">{{'uiFoundation.dataView.itemsCount' | uiStableMessage:{count:page().total!} }}</p>
   }
   <ul [attr.data-layout]="state().layout" [attr.aria-busy]="loading()?'true':null">
    @for(item of page().items;track key(item);let index=$index) {
     <li [attr.data-item-key]="key(item)">
      @if(itemTemplate();as custom) {
       <ng-container [ngTemplateOutlet]="custom.template" [ngTemplateOutletContext]="context(item,index+(paginated()?(page().page-1)*state().pageSize:0),page().total??page().items.length,index)" />
      } @else {
       <span class="ui-collection-label">{{itemLabel(item)}}</span>
       @if(description(item)){<span class="ui-collection-description">{{description(item)}}</span>}
      }
     </li>
    }
   </ul>
   @if(showCount()&&!pageUnavailable()&&!page().items.length) {
    @if(mode()==='server' && (page().page>1 || (page().total??0)>0)){
     <p>{{'uiFoundation.dataTableView.emptyPage' | uiStableMessage}}</p>
    } @else {
     <p>{{filteredEmpty()?('uiFoundation.dataView.noMatchingItems' | uiStableMessage):uiEffective_emptyMessage()}}</p>
    }
   }
   @if(paginated()) {
    <nav class="ui-collection-actions" [attr.aria-label]="'uiFoundation.dataView.listPage' | uiStableMessage">
     <button uiAction data-collection-control [disabled]="controlsBlocked()||loading()||page().page<=1" (click)="change({page:previousPage()})">{{'uiFoundation.dataView.previous' | uiStableMessage}}</button>
     @if(pageUnavailable()){
      <span role="status">{{'uiFoundation.dataView.pageUnavailable' | uiStableMessage}}</span>
     } @else if(page().pages!==null){
      <span>{{ 'uiFoundation.dataView.pageProgress' | uiStableMessage:{page:page().pages?page().page:0,total:page().pages!} }}</span>
     }
     <button uiAction data-collection-control [disabled]="controlsBlocked()||loading()||page().pages===null||page().page>=page().pages!" (click)="change({page:page().page+1})">{{'uiFoundation.dataView.next' | uiStableMessage}}</button>
     <label>{{'uiFoundation.dataView.itemsPerPage' | uiStableMessage}}<span class="ui-select-control"><select data-collection-control class="ui-field-control" [disabled]="controlsBlocked()" (change)="pageSize($event)">@for(size of pageSizes();track size){<option [value]="size" [selected]="state().pageSize===size">{{'uiFoundation.dataView.itemsCount' | uiStableMessage:{count:size} }}</option>}</select></span></label>
    </nav>
   }
  }
 </section>`,
 styles:[styles,`
 ul{display:grid;gap:var(--ui-space-field);grid-template-columns:minmax(0,1fr);}
 ul[data-layout="grid"]{grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--ui-size-grid-item)),1fr));}
 li{border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-surface);background:var(--ui-color-card-surface);}
 `],
})
export class DataView<T extends object> extends CollectionPresentation<T> {
 private readonly uiRuntimeText_DataView = injectUiRuntimeText();
 protected readonly uiLocaleDefaults = injectUiLocale();
 readonly locale = input<string>();
 protected readonly effectiveLocale = computed(() => this.locale() ?? this.uiLocaleDefaults().locale);
 readonly state = input<CollectionViewState>(createCollectionView());
 readonly stateChange = output<CollectionViewState>();
 readonly mode = input<'client' | 'server'>('client');
 readonly totalItems = input<number | null>(null);
 readonly dataState = input<TableDataState>({kind:'ready'});
 readonly retryAvailable = input(false, {transform:booleanAttribute});
 readonly retry = output<void>();
 readonly showToolbar = input(true, {transform:booleanAttribute});
 readonly searchable = input(true, {transform:booleanAttribute});
 readonly sortable = input(true, {transform:booleanAttribute});
 readonly paginated = input(true, {transform:booleanAttribute});
 readonly pageSizes = input<readonly number[]>([10,25,50]);
 readonly disabled = input(false, {transform:booleanAttribute});
 readonly busy = input(false, {transform:booleanAttribute});
 protected readonly controlsBlocked = computed(() => this.disabled() || this.busy());
 protected readonly loading = computed(() => this.busy() || this.dataState().kind==='loading' || this.dataState().kind==='updating');
 protected readonly showCount = computed(() => this.dataState().kind==='ready' && !this.busy());
 protected readonly pageUnavailable = computed(() => {
  const {page,pages} = this.page();
  return pages !== null && page > Math.max(1,pages);
 });
 protected previousPage():number {
  const {page,pages} = this.page();
  return Math.max(1, Math.min(page - 1, pages ?? page - 1));
 }
 protected readonly filteredEmpty = computed(() => !this.page().total && (this.mode()==='server'||this.searchable()) && !!this.state().query.trim());
 protected readonly statusMessage = computed(() => {
  const state = this.dataState();
  if (state.kind !== 'ready') return state.message;
  return this.busy() ? this.uiRuntimeText_DataView('uiFoundation.dataTableView.loadingTheList') : '';
 });

 private readonly result = computed(() => {
  try {
   const state = this.state(), items = this.items();
   const page = this.mode() === 'server'
    ? collectionServerPage(items,state,this.totalItems(),this.paginated())
    : collectionPage(items,item=>this.itemLabel(item),{
     ...state,query:this.searchable()?state.query:'',sort:this.sortable()?state.sort:'none',
     ...(this.paginated()?{}:{page:1,pageSize:Math.max(1,items.length)}),
    },this.effectiveLocale());
   return {page,error:null};
  } catch(error) {
   return {page:{items:[] as readonly T[],total:null,pages:null,page:1},error:error instanceof InvalidCollectionPageSettings
    ? this.uiRuntimeText_DataView('uiFoundation.dataView.invalidPageSettings')
    : error instanceof Error ? error.message : this.uiRuntimeText_DataView('uiFoundation.dataView.checkTheListDisplaySettings')};
  }
 });
 protected readonly page = computed(() => this.result().page);
 protected readonly problem = computed(() => {
  const sizes = this.pageSizes();
  return this.itemProblem() ?? this.result().error ?? (this.paginated() &&
   (!sizes.length || sizes.some(size=>!Number.isSafeInteger(size)||size<1) || new Set(sizes).size!==sizes.length || !sizes.includes(this.state().pageSize))
   ? this.uiRuntimeText_DataView('uiFoundation.dataView.checkThePageSizeOptionsAndTheCurrentValue') : null);
 });
 private normalizedState: CollectionViewState | null = null;
 private normalizedPage = 0;

 constructor() {
  super();
  installCollectionFocus();
  afterRenderEffect(() => {
   const state=this.state(),page=this.page().page,problem=this.problem(),paginated=this.paginated(),client=this.mode()==='client';
   untracked(() => {
    if (client && !problem && paginated && page!==state.page && (this.normalizedState!==state || this.normalizedPage!==page)) {
     this.normalizedState=state;
     this.normalizedPage=page;
     this.stateChange.emit({...state,page});
    } else if (page===state.page || !client) {
     this.normalizedState=null;
    }
   });
  });
 }
 protected change(patch:Partial<CollectionViewState>):void {
  if (!this.controlsBlocked()) this.stateChange.emit({...this.state(),...patch});
 }
 protected query(event:Event):void {this.change({query:(event.target as HTMLInputElement).value,page:1});}
 protected sort(event:Event):void {
  const sort=(event.target as HTMLSelectElement).value;
  if (sort==='none'||sort==='asc'||sort==='desc') this.change({sort,page:1});
 }
 protected pageSize(event:Event):void {
  const size=Number((event.target as HTMLSelectElement).value);
  if (this.pageSizes().includes(size)) this.change({pageSize:size,page:1});
 }
}
