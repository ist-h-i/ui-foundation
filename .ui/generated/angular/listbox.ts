import {injectUiLocale,injectUiMessage,UiStableMessagePipe} from './locale';
import {NgTemplateOutlet} from '@angular/common';
import {afterRenderEffect,booleanAttribute,ChangeDetectionStrategy,Component,computed,contentChild,DestroyRef,Directive,effect,ElementRef,forwardRef,inject,input,signal,TemplateRef,untracked,viewChild} from '@angular/core';
import {NG_VALIDATORS,NG_VALUE_ACCESSOR,type AbstractControl,type ValidationErrors,type Validator} from '@angular/forms';
import {CdkFixedSizeVirtualScroll,CdkVirtualForOf,CdkVirtualScrollViewport} from '@angular/cdk/scrolling';
import {ActionControl} from './action-control';
import {installCollectionFocus} from './collection-runtime';
import {ValueControl} from './value-control';
import type {UiMessageRequest} from './stable-messages';
import {CollectionScrollPosition,changeListSelection,listSelectionDiagnostic,selectedListValues,selectListScope,type ListChoice,type ListboxValue} from './collection-model';

export interface ListChoiceContext{$implicit:ListChoice;selected:boolean;active:boolean;index:number;}
interface ListChoiceGroup{name:string|null;options:readonly ListChoice[];}
interface RenderedChoiceGroup{name:string|null;ids:readonly string[];}
@Directive({selector:'ng-template[uiListChoice]',standalone:true})
export class ListChoiceTemplate{
 readonly template=inject<TemplateRef<ListChoiceContext>>(TemplateRef);
 static ngTemplateContextGuard(_directive:ListChoiceTemplate,_context:unknown):_context is ListChoiceContext{return true;}
}
@Component({selector:'ui-listbox,ui-selection-list',standalone:true,imports:[NgTemplateOutlet,ActionControl,CdkFixedSizeVirtualScroll,CdkVirtualForOf,CdkVirtualScrollViewport,UiStableMessagePipe],changeDetection:ChangeDetectionStrategy.OnPush,host:{tabindex:'-1','[attr.aria-label]':'label()'},
 providers:[{provide:NG_VALUE_ACCESSOR,useExisting:forwardRef(()=>Listbox),multi:true},{provide:NG_VALIDATORS,useExisting:forwardRef(()=>Listbox),multi:true}],
 template:`
 <span [id]="controlId()+'-label'" class="ui-listbox-label">{{label()}}@if(required()){<span aria-hidden="true"> *</span>}</span>
 @if(searchable()){<label class="ui-listbox-search">{{'uiFoundation.listbox.searchLabel' | uiStableMessage}}<input data-collection-control class="ui-field-control" type="search" [value]="query()" [disabled]="blocked()" (input)="search($event)"></label>}
 @if(multiple()&&showSelectAll()){<div class="ui-listbox-actions"><button uiAction data-collection-control [disabled]="blocked()||readonly()||!!configurationDiagnostic()||!eligible().length" (click)="all(true)">{{'uiFoundation.listbox.selectVisible' | uiStableMessage}}</button><button uiAction data-collection-control [disabled]="blocked()||readonly()||!!configurationDiagnostic()||!selected().length" (click)="all(false)">{{'uiFoundation.listbox.clearVisible' | uiStableMessage}}</button></div>}
 <span #measure class="ui-listbox-measure" aria-hidden="true">@if(hasGroups()){<span class="ui-listbox-group">M</span>}<span>M</span></span>
 @if(configurationProblem()){<p role="alert">{{configurationProblem()}}</p>}@else{
 @if(virtual()&&rowSize()>0){<cdk-virtual-scroll-viewport #box #viewport class="ui-listbox-viewport" data-collection-control role="listbox" [id]="controlId()" [attr.tabindex]="disabledState()?-1:0" [attr.aria-labelledby]="controlId()+'-label'" [attr.aria-describedby]="described()" [attr.aria-multiselectable]="multiple()" [attr.aria-required]="required()" [attr.aria-disabled]="disabledState()" [attr.aria-readonly]="readonly()" [attr.aria-busy]="busy()" [attr.aria-invalid]="!!error()||!!valueProblem()" [attr.aria-activedescendant]="activeId()" [attr.aria-owns]="owns()" (focus)="enter()" (blur)="touch()" (keydown)="key($event)" [style.block-size.px]="height()" [itemSize]="rowSize()" [minBufferPx]="rowSize()*overscan()" [maxBufferPx]="rowSize()*(overscan()+1)">
 @for(group of renderedGroups();track group.name){@if(group.name!==null){<div class="ui-listbox-group-meta" role="group" [id]="groupId(group.name)" [attr.aria-label]="group.name" [attr.aria-owns]="group.ids.join(' ')"></div>}}
 <div *cdkVirtualFor="let option of visible();let index=index;trackBy:track;templateCacheSize:0" [style.block-size.px]="rowSize()" [style.inline-size.px]="viewportInline()" role="none"><ng-container [ngTemplateOutlet]="row" [ngTemplateOutletContext]="{$implicit:option,index}" /></div></cdk-virtual-scroll-viewport>}
 @else if(!virtual()){<div #box class="ui-listbox-viewport" data-collection-control role="listbox" [id]="controlId()" [attr.tabindex]="disabledState()?-1:0" [attr.aria-labelledby]="controlId()+'-label'" [attr.aria-describedby]="described()" [attr.aria-multiselectable]="multiple()" [attr.aria-required]="required()" [attr.aria-disabled]="disabledState()" [attr.aria-readonly]="readonly()" [attr.aria-busy]="busy()" [attr.aria-invalid]="!!error()||!!valueProblem()" [attr.aria-activedescendant]="activeId()" [attr.aria-owns]="owns()" (focus)="enter()" (blur)="touch()" (keydown)="key($event)" [style.block-size.px]="height()">@for(group of groups();track group.name){<div [attr.role]="group.name===null?'none':'group'" [attr.aria-label]="group.name">@for(option of group.options;track option.value){<ng-container [ngTemplateOutlet]="row" [ngTemplateOutletContext]="{$implicit:option,index:visible().indexOf(option)}" />}</div>}</div>}
 @if(!visible().length){<p role="status">{{query()?('uiFoundation.listbox.noSearchResults' | uiStableMessage):('uiFoundation.listbox.noOptions' | uiStableMessage)}}</p>}}
 @if(hint()){<p [id]="controlId()+'-hint'">{{hint()}}</p>}@if(valueProblem()){<p [id]="controlId()+'-problem'" role="alert">{{valueProblem()}}</p>}@if(error()){<p [id]="controlId()+'-error'" role="alert">{{error()}}</p>}<p role="status" aria-atomic="true">{{selectionStatus()}}</p>
 <ng-template #row let-option let-index="index"><div role="option" class="ui-listbox-option" [style.min-block-size.px]="virtual()?rowSize():null" [id]="optionId(option.value)" [attr.data-list-value]="option.value" [attr.aria-label]="option.label" [attr.aria-selected]="selected().includes(option.value)" [attr.aria-disabled]="option.disabled||disabledState()" [attr.aria-posinset]="groupPosition(option)" [attr.aria-setsize]="groupCount(option)" [class.ui-listbox-option--active]="active()===option.value" [class.ui-listbox-option--selected]="selected().includes(option.value)" (mousedown)="$event.preventDefault()" (click)="choose(option)">
 @if(choiceTemplate()){
  <div class="ui-listbox-content"><ng-container [ngTemplateOutlet]="choiceTemplate()!.template" [ngTemplateOutletContext]="{$implicit:option,selected:selected().includes(option.value),active:active()===option.value,index}" /></div>
 }@else{@if(option.group){<span class="ui-listbox-group" aria-hidden="true">{{option.group}}</span>}<span>{{option.label}}</span>}
 @if(selected().includes(option.value)){
  <svg aria-hidden="true" focusable="false" class="ui-listbox-check" viewBox="0 0 24 24">
   <path d="m5 12 4 4 10-10" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
 }
 </div></ng-template>`,
 styles:`:host{display:block;min-inline-size:0;max-inline-size:100%;}:host([hidden]){display:none;}:host:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset);}.ui-listbox-label{font-weight:var(--ui-weight-control);display:block;}.ui-listbox-search,.ui-listbox-actions{display:flex;align-items:center;flex-wrap:wrap;gap:var(--ui-space-control-gap);margin-block:var(--ui-space-control-y);}.ui-listbox-search input{min-inline-size:0;max-inline-size:100%;box-sizing:border-box;}.ui-listbox-group-meta{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0;}[role=listbox]{box-sizing:border-box;border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-control);color:var(--ui-color-text);background:var(--ui-color-surface);min-inline-size:0;}[role=listbox]:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset);}.ui-listbox-viewport{display:block;overflow:auto;block-size:var(--ui-size-collection-viewport);min-inline-size:0;}.ui-listbox-option{box-sizing:border-box;display:flex;flex-direction:column;justify-content:safe center;min-inline-size:0;min-block-size:var(--ui-size-collection-item);block-size:100%;overflow:auto;padding:var(--ui-space-control-y) var(--ui-space-control-x);border-block-end:var(--ui-border-control) solid var(--ui-color-border);cursor:pointer;}.ui-listbox-option>span,.ui-listbox-measure>span{flex-shrink:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.ui-listbox-group{font-size:var(--ui-text-small);color:var(--ui-color-muted);}
 .ui-listbox-option{
  position:relative;
  padding-inline-end:calc(var(--ui-space-control-x) + var(--ui-size-icon) + var(--ui-space-control-gap));
 }
 .ui-listbox-content{
  min-inline-size:0;min-block-size:0;overflow:auto;overflow-wrap:anywhere;
 }
 .ui-listbox-option--selected{
  color:var(--ui-color-selected-text);
  background:var(--ui-color-selected-surface);
 }
 .ui-listbox-option--selected .ui-listbox-group{color:inherit;}
 .ui-listbox-check{
  position:absolute;inset-inline-end:var(--ui-space-control-x);inset-block:0;margin-block:auto;
  inline-size:var(--ui-size-icon);block-size:var(--ui-size-icon);pointer-events:none;
  stroke-width:var(--ui-border-icon,var(--ui-border-control));
 }
 .ui-listbox-option--active{outline:var(--ui-border-focus) solid currentColor;outline-offset:calc(-1*var(--ui-border-focus));}
 .ui-listbox-option[aria-disabled=true]{
  color:var(--ui-color-muted);
  background:var(--ui-color-disabled-surface);
  cursor:default;
 }
 .ui-listbox-measure{position:absolute;visibility:hidden;pointer-events:none;display:flex;flex-direction:column;box-sizing:border-box;inline-size:0;min-block-size:var(--ui-size-collection-item);padding-block:var(--ui-space-control-y);border-block-end:var(--ui-border-control) solid transparent;}p{overflow-wrap:anywhere;margin-block:var(--ui-space-control-gap);}p[role=alert]{color:var(--ui-color-danger);}`})
export class Listbox extends ValueControl<ListboxValue> implements Validator{
 private readonly uiRuntimeText_Listbox=injectUiMessage();

 protected readonly emptyValue=null;readonly options=input.required<readonly ListChoice[]>();readonly multiple=input(false,{transform:booleanAttribute});readonly searchable=input(false,{transform:booleanAttribute});readonly showSelectAll=input(true,{transform:booleanAttribute});readonly maxSelected=input<number|null>(null);readonly clearable=input(true,{transform:booleanAttribute});protected readonly uiLocaleDefaults=injectUiLocale();readonly locale=input<string>();protected readonly effectiveLocale=computed(()=>this.locale()??this.uiLocaleDefaults().locale);readonly virtual=input(false,{transform:booleanAttribute});readonly itemHeight=input<number|null>(null);readonly height=input<number|null>(null);readonly overscan=input(3);
 protected readonly query=signal('');protected readonly active=signal<string|null>(null);protected readonly activeId=signal<string|null>(null);private readonly selectionRejected=signal(false);
 protected readonly selectionStatus=computed(()=>this.uiRuntimeText_Listbox({
  id:this.selectionRejected()?'uiFoundation.listbox.selectedCountWithInvalidSelection' as const:'uiFoundation.listbox.selectedCount' as const,
  parameters:{count:this.selected().length},
 }));protected readonly choiceTemplate=contentChild(ListChoiceTemplate);protected readonly renderedGroups=signal<readonly RenderedChoiceGroup[]>([]);protected readonly owns=computed(()=>this.virtual()?this.renderedGroups().flatMap(group=>group.name===null?group.ids:[this.groupId(group.name)]).join(' ')||null:null);private readonly focusRevision=signal(0);
 private readonly box=viewChild<unknown,ElementRef<HTMLElement>>('box',{read:ElementRef});private readonly viewport=viewChild(CdkVirtualScrollViewport);private readonly measure=viewChild<ElementRef<HTMLElement>>('measure');private readonly rowMeasure=signal(0);protected readonly viewportInline=signal<number|null>(null);private readonly rangeVersion=signal(0);private readonly destroy=inject(DestroyRef);private typeahead='';private typeaheadTimer:ReturnType<typeof setTimeout>|undefined;private validatorChanged:()=>void=()=>{};private readonly scrollPosition=new CollectionScrollPosition();private priorVisible:readonly ListChoice[]|null=null;private priorViewport:CdkVirtualScrollViewport|undefined;private domFrame:number|null=null;private readonly view=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.ownerDocument.defaultView;
 protected readonly hasGroups=computed(()=>this.visible().some(option=>!!option.group));
 protected readonly rowSize=computed(()=>this.itemHeight()??this.rowMeasure());protected readonly selected=computed(()=>selectedListValues(this.current()));
 private readonly validSearchLocale=computed(()=>{
  try { new Intl.Collator(this.effectiveLocale()); return true; }
  catch { return false; }
 });
 protected readonly configurationDiagnostic=computed<ReturnType<typeof listSelectionDiagnostic> | UiMessageRequest<'uiFoundation.listbox.invalidSearchLocale' | 'uiFoundation.listbox.invalidControlIdentity' | 'uiFoundation.listbox.invalidVirtualConfiguration'>>(()=>{
  if(!this.validSearchLocale())return {id:'uiFoundation.listbox.invalidSearchLocale'};
  if(!this.controlId().trim()||/\s/.test(this.controlId())||!this.label().trim())return {id:'uiFoundation.listbox.invalidControlIdentity'};
  if(this.itemHeight()!==null&&(!Number.isFinite(this.itemHeight())||this.itemHeight()!<=0)||this.height()!==null&&(!Number.isFinite(this.height())||this.height()!<=0)||!Number.isSafeInteger(this.overscan())||this.overscan()<0)return {id:'uiFoundation.listbox.invalidVirtualConfiguration'};
  return listSelectionDiagnostic(this.options(),null,this.multiple(),false,this.maxSelected());
 });
 protected readonly configurationProblem=computed(()=>{
  const request=this.configurationDiagnostic();
  return request===null?null:this.uiRuntimeText_Listbox(request);
 });
 private readonly valueDiagnostic=computed(()=>this.configurationDiagnostic()
  ? null
  : listSelectionDiagnostic(this.options(),this.current(),this.multiple(),this.required(),this.maxSelected()));
 protected readonly valueProblem=computed(()=>{
  const request=this.valueDiagnostic();
  return request===null?null:this.uiRuntimeText_Listbox(request);
 });
 protected readonly described=computed(()=>[this.descriptionIds(),this.valueProblem()?this.controlId()+'-problem':null].filter(Boolean).join(' ')||null);
 protected readonly visible=computed(()=>{if(this.configurationDiagnostic())return [];const query=this.query().toLocaleLowerCase(this.effectiveLocale()),groups=new Map<string,ListChoice[]>();for(const option of this.options()){if(!option.label.toLocaleLowerCase(this.effectiveLocale()).includes(query)&&!option.group?.toLocaleLowerCase(this.effectiveLocale()).includes(query))continue;const key=option.group??'';if(!groups.has(key))groups.set(key,[]);groups.get(key)!.push(option);}return [...groups.values()].flat();});
 protected readonly groups=computed<readonly ListChoiceGroup[]>(()=>{const groups=new Map<string|null,ListChoice[]>();for(const option of this.visible()){const key=option.group??null;if(!groups.has(key))groups.set(key,[]);groups.get(key)!.push(option);}return [...groups].map(([name,options])=>({name,options}));});
 protected readonly eligible=computed(()=>this.visible().filter(option=>!option.disabled));
 protected coerce(value:unknown):ListboxValue{return value===undefined?null:value as ListboxValue;}
 registerOnValidatorChange(callback:()=>void):void{this.validatorChanged=callback;}
 validate(control:AbstractControl):ValidationErrors|null{const problem=this.configurationDiagnostic()??listSelectionDiagnostic(this.options(),control.value,this.multiple(),this.required(),this.maxSelected());return problem?{listbox:problem}:null;}
 protected optionId(value:string):string{return this.controlId()+'-option-'+Array.from(value).map(char=>char.codePointAt(0)!.toString(16)).join('-');}
 protected groupId(value:string):string{return this.controlId()+'-group-'+Array.from(value).map(char=>char.codePointAt(0)!.toString(16)).join('-');}
 readonly track=(_index:number,option:ListChoice):string=>option.value;
 protected groupCount(option:ListChoice):number{return this.visible().filter(item=>item.group===option.group).length;}
 protected groupPosition(option:ListChoice):number{return this.visible().filter(item=>item.group===option.group).findIndex(item=>item.value===option.value)+1;}
 protected search(event:Event):void{if(this.blocked())return;this.query.set((event.target as HTMLInputElement).value);this.selectionRejected.set(false);}
 protected enter():void{this.focusOption(this.eligible().find(option=>option.value===this.active())??this.eligible().find(option=>this.selected().includes(option.value))??this.eligible()[0]);}
 private focusOption(option:ListChoice|undefined):void{this.activeId.set(null);this.active.set(option?.value??null);this.focusRevision.update(value=>value+1);if(option){const index=this.visible().findIndex(item=>item.value===option.value);const viewport=this.viewport();viewport?.scrollToIndex(index,'instant');if(viewport)this.rememberPosition(viewport);const row=this.box()?.nativeElement.ownerDocument.getElementById(this.optionId(option.value));if(row&&this.box()?.nativeElement.contains(row)&&!this.virtual()){row.scrollIntoView({block:'nearest',inline:'nearest'});this.activeId.set(row.id);}}}
 protected choose(option:ListChoice):void{if(this.blocked()||option.disabled||this.configurationDiagnostic())return;this.focusOption(option);this.box()?.nativeElement.focus({preventScroll:true});this.touch();if(this.readonly())return;const next=changeListSelection(this.options(),this.current(),option.value,this.multiple(),this.maxSelected(),this.clearable());if(next===this.current()){this.selectionRejected.set(this.maxSelected()!==null);return;}this.selectionRejected.set(false);this.commit(next);}
 protected all(selected:boolean):void{if(this.blocked()||this.readonly()||!this.multiple()||this.configurationDiagnostic())return;const next=selectListScope(this.visible(),this.current(),selected,this.maxSelected());if(next===this.current()){this.selectionRejected.set(true);return;}this.selectionRejected.set(false);this.touch();this.commit(next);}
 protected key(event:KeyboardEvent):void{if(event.target!==this.box()?.nativeElement||this.blocked()||event.defaultPrevented||event.isComposing||event.keyCode===229)return;const eligible=this.eligible(),index=eligible.findIndex(option=>option.value===this.active());let next:ListChoice|undefined;
  if(event.key==='ArrowDown')next=eligible[Math.min(eligible.length-1,index+1)];else if(event.key==='ArrowUp')next=eligible[Math.max(0,index-1)];else if(event.key==='Home')next=eligible[0];else if(event.key==='End')next=eligible.at(-1);else if(event.key===' '||event.key==='Enter'){event.preventDefault();const option=eligible[index];if(option)this.choose(option);return;}else if(event.key.toLowerCase()==='a'&&(event.ctrlKey||event.metaKey)&&this.multiple()){event.preventDefault();this.all(true);return;}else if(event.key.length===1&&!event.ctrlKey&&!event.metaKey&&!event.altKey){this.typeahead+=event.key.toLocaleLowerCase(this.effectiveLocale());if(this.typeaheadTimer)clearTimeout(this.typeaheadTimer);this.typeaheadTimer=setTimeout(()=>{this.typeahead='';},700);next=[...eligible.slice(index+1),...eligible.slice(0,index+1)].find(option=>option.label.toLocaleLowerCase(this.effectiveLocale()).startsWith(this.typeahead));}else return;
  event.preventDefault();if(next)this.focusOption(next);
 }
 constructor(){super();installCollectionFocus();this.destroy.onDestroy(()=>{if(this.typeaheadTimer)clearTimeout(this.typeaheadTimer);});effect(()=>{this.configurationDiagnostic();this.options();this.multiple();this.maxSelected();this.required();untracked(()=>this.validatorChanged());});
  afterRenderEffect(onCleanup=>{const measure=this.measure()?.nativeElement;if(!measure)return;const update=()=>{const size=measure.getBoundingClientRect().height;if(size>0)this.rowMeasure.set(size);};update();const observer=new ResizeObserver(update);observer.observe(measure);onCleanup(()=>observer.disconnect());});
  afterRenderEffect(onCleanup=>{const viewport=this.viewport();if(!viewport)return;const subscription=viewport.renderedRangeStream.subscribe(()=>this.rangeVersion.update(value=>value+1));const scrolled=viewport.elementScrolled().subscribe(()=>this.rememberPosition(viewport));const update=()=>{const width=viewport.elementRef.nativeElement.clientWidth;if(width>0)this.viewportInline.set(width);viewport.checkViewportSize();};update();const observer=new ResizeObserver(update);observer.observe(viewport.elementRef.nativeElement);onCleanup(()=>{subscription.unsubscribe();scrolled.unsubscribe();observer.disconnect();});});
  afterRenderEffect(()=>{this.current();const visible=this.visible(),viewport=this.viewport();untracked(()=>{const active=this.eligible().find(option=>option.value===this.active());if(!active)this.focusOption(this.eligible().find(option=>this.selected().includes(option.value))??this.eligible()[0]);else if(this.priorVisible!==visible||this.priorViewport!==viewport)this.focusOption(active);this.priorVisible=visible;this.priorViewport=viewport;});});
  afterRenderEffect(onCleanup=>{const element=this.box()?.nativeElement;if(!element)return;const observer=new MutationObserver(()=>this.scheduleDomSync());observer.observe(element,{subtree:true,childList:true,attributes:true,attributeFilter:['id','data-list-value']});this.scheduleDomSync();onCleanup(()=>observer.disconnect());});
  afterRenderEffect(()=>{const size=this.rowSize();this.active();this.controlId();this.focusRevision();this.rangeVersion();this.visible();this.height();this.box();const viewport=this.viewport();untracked(()=>{if(viewport&&size){const offset=this.scrollPosition.rebase(size,viewport.elementRef.nativeElement.clientHeight,viewport.measureScrollOffset());viewport.checkViewportSize();if(offset!==null){viewport.scrollToOffset(offset,'instant');if(this.box()?.nativeElement.ownerDocument.activeElement===this.box()?.nativeElement)this.focusOption(this.eligible().find(option=>option.value===this.active()));}}this.scheduleDomSync();});});
  this.destroy.onDestroy(()=>{if(this.domFrame!==null)this.view?.cancelAnimationFrame(this.domFrame);this.domFrame=null;});
 }
 /** CDK renders its embedded views after a range notification. Observe the real
  * rendered rows before publishing active and ownership references. */
 private rememberPosition(viewport:CdkVirtualScrollViewport):void{this.scrollPosition.remember(viewport.measureScrollOffset(),this.itemHeight()??this.measure()?.nativeElement.getBoundingClientRect().height??0,viewport.elementRef.nativeElement.clientHeight);}
 private scheduleDomSync():void{const view=this.view;if(this.destroy.destroyed||!view||!this.box()||this.domFrame!==null)return;this.domFrame=view.requestAnimationFrame(()=>{this.domFrame=null;if(this.destroy.destroyed)return;const element=this.box()?.nativeElement,rows=Array.from(element?.querySelectorAll<HTMLElement>('[role=option][data-list-value]')??[]),active=rows.find(row=>row.dataset['listValue']===this.active());this.activeId.set(active?.id??null);const groups=this.groups().map(group=>({name:group.name,ids:group.options.flatMap(option=>{const row=rows.find(row=>row.dataset['listValue']===option.value);return row?[row.id]:[];})})).filter(group=>group.ids.length>0);if(JSON.stringify(groups)!==JSON.stringify(this.renderedGroups()))this.renderedGroups.set(groups);});}
}
