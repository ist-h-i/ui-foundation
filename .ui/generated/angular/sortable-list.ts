import {uiMessageState} from './locale';
import {injectUiMessageText as injectUiDiagnosticText} from './locale';
import {injectUiMessageText as injectUiRuntimeText} from './locale';
import {computed as uiLocaleComputed} from '@angular/core';
import {injectUiMessageText,UiStableMessagePipe} from './locale';
import {NgTemplateOutlet} from '@angular/common';
import {afterNextRender,afterRenderEffect,booleanAttribute,ChangeDetectionStrategy,Component,computed,contentChild,DestroyRef,ElementRef,inject,Injector,input,output,signal,untracked,viewChildren,type OnChanges,type SimpleChanges} from '@angular/core';
import {Dir} from '@angular/cdk/bidi';
import {CdkDrag,CdkDragHandle,CdkDropList,type CdkDragDrop,type CdkDragStart,type CdkDragRelease} from '@angular/cdk/drag-drop';
import {ActionControl} from './action-control';
import {CollectionItem} from './collection-views';
import {collectionProblem,moveCollection,type CollectionKey,type CollectionMove} from './collection-model';
import {OverlayRegistry} from './overlay';
import {installCollectionFocus,sortablePresentation} from './collection-runtime';
import {canFocus} from './focus';
export { CollectionItem, type CollectionItemContext } from './collection-views';
export { moveCollection, type CollectionKey, type CollectionMove } from './collection-model';
interface KeyboardMove<T>{source:readonly T[];draft:readonly T[];key:CollectionKey;fromIndex:number;}
/** Pointer, direct buttons and a cancelable keyboard draft share the same canMove boundary. */
@Component({selector:'ui-sortable-list,ui-order-list',standalone:true,imports:[NgTemplateOutlet,ActionControl,CdkDrag,CdkDragHandle,CdkDropList,Dir,UiStableMessagePipe],changeDetection:ChangeDetectionStrategy.OnPush,host:{tabindex:'-1','[attr.aria-label]':'label()'},
 template:`<section [attr.aria-label]="label()" [dir]="direction()"><p [id]="controlId()+'-instructions'"><bdi>{{keyboardMove()?('uiFoundation.sortableList.useTheArrowKeysToAdjustTheProposedPositionEnterToConfirmAndEscapeToCancel' | uiStableMessage):('uiFoundation.sortableList.useTheMoveButtonsToChangePositionActivateTheHandleToChooseAPreviewPositionWithTheKeyboa' | uiStableMessage)}}</bdi></p>@if(problem()){<p role="alert"><bdi>{{problem()}}</bdi></p>}@else{<ul cdkDropList [id]="controlId()" [cdkDropListData]="items()" [cdkDropListDisabled]="blocked()||!!keyboardMove()" [cdkDropListOrientation]="orientation()==='horizontal'?'mixed':'vertical'" [cdkDropListSortPredicate]="sortPredicate" [attr.data-direction]="orientation()" (cdkDropListDropped)="drop($event)">
 @for(item of displayed();track key(item);let index=$index){<li cdkDrag [cdkDragData]="item" [cdkDragDisabled]="blocked()||!!keyboardMove()" [cdkDragPreviewContainer]="'parent'" [cdkDragStartDelay]="{touch:150,mouse:0}" [attr.data-item-key]="key(item)" (cdkDragStarted)="startPointer($event)" (cdkDragReleased)="releasePointer($event)" (cdkDragEnded)="endPointer()">@let at = position(item,index);<div class="ui-sortable-content">@if(itemTemplate()){<ng-container [ngTemplateOutlet]="itemTemplate()!.template" [ngTemplateOutletContext]="{$implicit:item,index,pageIndex:index,count:items().length,key:key(item),label:itemLabel(item)}" />}@else{<span>{{itemLabel(item)}}</span>}</div><div class="ui-sortable-actions">
 <button uiAction emphasis="secondary" data-collection-control cdkDragHandle [disabled]="blocked()" [attr.aria-label]="('uiFoundation.sortableList.chooseNewPositionForLabel' | uiStableMessage:{label:itemLabel(item)})" [attr.aria-pressed]="keyboardMove()?.key===key(item)" [attr.aria-describedby]="controlId()+'-instructions'" (click)="activateKeyboard(item)" (keydown)="keyboardKey($event,item)">{{'uiFoundation.sortableList.move' | uiStableMessage}}</button>
 <button uiAction data-collection-control [disabled]="blocked()||!!keyboardMove()||!allowed(items(),at,at-1)" [attr.aria-label]="orientation()==='vertical'?('uiFoundation.sortableList.moveUpLabel' | uiStableMessage:{label:itemLabel(item)}):('uiFoundation.sortableList.moveEarlierLabel' | uiStableMessage:{label:itemLabel(item)})" (click)="moveButton(item,-1,$event)">{{orientation()==='vertical'?('uiFoundation.sortableList.moveUpForSortableList' | uiStableMessage):('uiFoundation.sortableList.previous' | uiStableMessage)}}</button><button uiAction data-collection-control [disabled]="blocked()||!!keyboardMove()||!allowed(items(),at,at+1)" [attr.aria-label]="orientation()==='vertical'?('uiFoundation.sortableList.moveDownLabel' | uiStableMessage:{label:itemLabel(item)}):('uiFoundation.sortableList.moveBackwardLabel' | uiStableMessage:{label:itemLabel(item)})" (click)="moveButton(item,1,$event)">{{orientation()==='vertical'?('uiFoundation.sortableList.moveDownForSortableList' | uiStableMessage):('uiFoundation.sortableList.moveBack' | uiStableMessage)}}</button></div></li>}
 </ul>@if(!items().length){<p><bdi>{{uiEffective_emptyMessage()}}</bdi></p>}}<p role="status" aria-atomic="true"><bdi>{{status()}}</bdi></p></section>`,
 styles:`:host{display:block;min-inline-size:0;}:host([hidden]){display:none;}:host:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset);}section{min-inline-size:0;max-inline-size:100%;}ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:var(--ui-space-control-gap);min-inline-size:0;}ul[data-direction=horizontal]{flex-direction:row;flex-wrap:wrap;}
 /* Keep the focused row on top when two translated flex items cross. */
 :host([data-ui-moving]) ul{isolation:isolate;}
 :host([data-ui-moving]) li:focus-within{z-index:1;}
 /* Wrap the actions before compressing a projected editor, even in a horizontal list. */
 li{display:flex;align-items:center;flex-wrap:wrap;gap:var(--ui-space-field);min-inline-size:0;box-sizing:border-box;background:var(--ui-color-surface);color:var(--ui-color-text);padding:var(--ui-space-control-y) var(--ui-space-control-x);border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-control);}.ui-sortable-content{flex:1 1 auto;min-inline-size:0;overflow-wrap:anywhere;}
 .ui-sortable-actions{display:flex;flex-wrap:wrap;gap:var(--ui-space-control-gap);}.cdk-drag-placeholder{visibility:hidden;}.cdk-drag-preview{box-sizing:border-box;max-inline-size:100%;border:var(--ui-border-focus) solid var(--ui-color-focus);}p{overflow-wrap:anywhere;margin-block:var(--ui-space-control-gap);}`})
export class SortableList<T extends object> implements OnChanges {
 private readonly presentation = inject(sortablePresentation, {self: true, optional: true});
 private pointerId: number | null = null;
 private draggedRow: CdkDrag<T> | null = null;
 private finishPress?: () => void;
 private readonly held = signal<{key: CollectionKey; rows: readonly T[]} | null>(null);

 // Removing and re-inserting a pressed node can suppress its click. CDK
 // likewise puts its live source back at a marker when the drag ends.
 // Keep the retained rows in place with current data and permissions. Insert
 // new rows after release: CDK's mixed strategy restores the original siblings
 // and would otherwise leave the DOM out of sync with Angular's keyed views.
 protected readonly displayed = computed(() => this.keyboardMove()?.draft ?? this.held()?.rows ?? this.items());

 // Actions must always address the same key in the latest accepted order.
 private readonly indices = computed(() => new Map(this.items().map((item, i) => [this.key(item), i])));
 protected position(item: T, index: number): number {
  return this.items()[index] === item ? index : this.indices().get(this.key(item)) ?? -1;
 }

 // A second button event can arrive before the parent has rendered its
 // accepted order. Preserve the key and direction, never a speculative index.
 private readonly injector = inject(Injector);
 private awaitingOrder = false;
 private queued: {key: CollectionKey; offset: -1 | 1; origin: HTMLElement | null}[] = [];

 protected moveButton(item: T, offset: -1 | 1, event: MouseEvent): void {
  if (this.destroy.destroyed || this.pointerActive || this.keyboardMove() || this.blocked()) return;
  const key = this.key(item);
  // Keyboard activation has no click count. A pointer must keep its own
  // scroll position while rows are moving beneath it.
  const origin = event.detail === 0 && event.currentTarget instanceof HTMLElement &&
   event.currentTarget === this.element.ownerDocument.activeElement ? event.currentTarget : null;
  if (this.awaitingOrder) this.queued.push({key, offset, origin});
  else this.moveKey(key, offset, origin);
 }

 private moveKey(key: CollectionKey, offset: -1 | 1, origin: HTMLElement | null): void {
  const index = this.indices().get(key) ?? -1;
  if (!this.move(index, index + offset, 'button') || !origin || this.destroy.destroyed) return;
  afterNextRender(() => {
   if (this.problem() || this.indices().get(key) === index) return;
   this.showMovedRow(origin);
  }, {injector: this.injector});
 }

 private showMovedRow(target: HTMLElement): void {
  const doc = this.element.ownerDocument, active = doc.activeElement;
  // At a boundary the button may be disabled and focus can fall back to
  // the list. Do not scroll if the user has already chosen another control.
  if (!this.element.contains(target) || (active !== target &&
      !(target.matches(':disabled') && (active === doc.body || active === this.element)))) return;
  const options: ScrollIntoViewOptions = {block: 'nearest', inline: 'nearest', behavior: 'instant'};
  const before = target.getBoundingClientRect();
  target.closest('li[data-item-key]')?.scrollIntoView(options);
  // Give the control priority if the full row cannot fit the scroll container.
  target.scrollIntoView(options);
  const after = target.getBoundingClientRect();
  if (before.top !== after.top || before.left !== after.left) this.presentation?.cancel();
 }

 private awaitOrder(): void {
  this.awaitingOrder = true;
  afterNextRender(() => {
   this.awaitingOrder = false;
   while (!this.awaitingOrder && this.queued.length) {
    if (this.destroy.destroyed || this.blocked() || this.pointerActive || this.keyboardMove()) {
     this.queued.length = 0;
     return;
    }
    const {key, offset, origin} = this.queued.shift()!;
    this.moveKey(key, offset, origin);
   }
  }, {injector: this.injector});
 }

 ngOnChanges(changes: SimpleChanges): void {
  const items = changes['items'];
  if (changes['keyField']) this.queued.length = 0;
  if (!items || items.firstChange) return;
  // Validate before building the index for either a press or a queued move.
  // The normal error view must also handle rows whose key cannot be read.
  if (this.problem()) {
   this.queued.length = 0;
   return;
  }
  // A move can wait through several accepted orders. Forget every removed
  // target now, before a later render can reuse its key for a different row.
  if (this.queued.length) {
   const indices = this.indices();
   this.queued = this.queued.filter(move => indices.has(move.key));
  }
  const held = this.held();
  if (held) {
   // A key which disappeared and came back has a new view, even if the
   // parent supplied the original array again. Only shrink the retained set.
   const current = this.items(), indices = this.indices();
   const rows: T[] = [];
   for (const row of held.rows) {
    const index = indices.get(this.key(row));
    if (index !== undefined) rows.push(current[index]);
   }
   this.held.set({...held, rows});
  }
  if (this.pointerActive || this.keyboardMove()) return;
  if (!held) this.captureOrder();
  this.rememberFocus();
 }

 private captureOrder(): void {
  if (!this.presentation) return;
  this.presentation.capture(this.drags().map(drag => drag.element.nativeElement));
  this.presentation.commit();
 }

 protected releasePointer(event: CdkDragRelease<T>): void {
  if (event.event.type === 'touchcancel') this.pointerCancelled = true;
  this.presentation?.capture(this.drags().map(drag => drag.element.nativeElement), event.source.element.nativeElement);
 }

 private readonly uiDiagnostic_SortableList=injectUiDiagnosticText();

 private readonly uiRuntimeText_SortableList=injectUiRuntimeText();

 protected readonly uiText_SortableList=injectUiMessageText();
 readonly items=input.required<readonly T[]>();readonly keyField=input.required<Extract<keyof T,string>>();readonly labelField=input.required<Extract<keyof T,string>>();readonly controlId=input.required<string>();readonly label=input.required<string>();readonly orientation=input<'vertical'|'horizontal'>('vertical');readonly disabled=input(false,{transform:booleanAttribute});readonly busy=input(false,{transform:booleanAttribute});readonly readonly=input(false,{transform:booleanAttribute});readonly canMove=input<((move:Omit<CollectionMove<T>,'reason'>)=>boolean)|null>(null);readonly emptyMessage=input<string>();
 protected readonly uiEffective_emptyMessage=uiLocaleComputed(()=>this.emptyMessage()??this.uiText_SortableList("uiFoundation.sortableList.thereAreNoItemsToMove"));readonly itemsChange=output<readonly T[]>();readonly moved=output<CollectionMove<T>>();
 protected readonly itemTemplate=contentChild<CollectionItem<T>>(CollectionItem);protected readonly keyboardMove=signal<KeyboardMove<T>|null>(null);protected readonly status=uiMessageState('');protected readonly blocked=computed(()=>this.disabled()||this.busy()||this.readonly()||!!this.problem());private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;private readonly destroy=inject(DestroyRef);private readonly overlays=inject(OverlayRegistry);protected readonly direction=signal<'ltr'|'rtl'>('ltr');private readonly drags=viewChildren(CdkDrag);private pendingFocus: {target: HTMLElement; reveal: boolean} | null = null;private operationStop:(()=>void)|null=null;private pointerEpoch=0;private pointerActive=false;private pointerCancelled=false;private pointerMoved=false;private pointerSource:readonly T[]|null=null;private pointerKey:CollectionKey|null=null;
 protected readonly problem=computed(()=>!this.controlId().trim()||/\s/.test(this.controlId())||!this.label().trim()||!this.uiEffective_emptyMessage().trim()?this.uiRuntimeText_SortableList("uiFoundation.sortableList.provideAnIDAndDescriptionForTheReorderableList"):collectionProblem(this.items(),item=>this.key(item),item=>this.itemLabel(item), this.uiDiagnostic_SortableList));
 protected key(item:T):CollectionKey{return item[this.keyField()] as CollectionKey;}protected itemLabel(item:T):string{return String(item[this.labelField()]??'');}
 protected allowed(items:readonly T[],fromIndex:number,toIndex:number):boolean{if(fromIndex<0||toIndex<0||fromIndex>=items.length||toIndex>=items.length||fromIndex===toIndex)return false;try{return this.canMove()===null||this.canMove()!({item:items[fromIndex],fromIndex,toIndex,items})===true;}catch{return false;}}
 readonly sortPredicate=(index:number,drag:CdkDrag<T>):boolean=>!this.blocked()&&this.allowed(this.items(),this.items().findIndex(item=>this.key(item)===this.key(drag.data)),index);
 protected move(fromIndex:number,toIndex:number,reason:'button'|'pointer'):boolean{if(this.destroy.destroyed||this.blocked()||!this.allowed(this.items(),fromIndex,toIndex))return false;this.rememberFocus();const source=this.items(),next=moveCollection(source,fromIndex,toIndex);this.publish(source,next,fromIndex,toIndex,reason);return next!==source;}
 private publish(source: readonly T[], next: readonly T[], fromIndex: number, toIndex: number,
                 reason: CollectionMove<T>['reason']): void {
  if (next === source) return;
  this.awaitOrder();
  const label = String(this.itemLabel(source[fromIndex]));
  this.status.setMessage([() => this.uiRuntimeText_SortableList(
   'uiFoundation.sortableList.movedToPosition', {label, position: toIndex + 1})]);
  // Either output can synchronously tear down the list. Never emit from a
  // destroyed view or register another render callback after it is gone.
  this.itemsChange.emit(next);
  if (!this.destroy.destroyed) this.moved.emit({item: source[fromIndex], fromIndex, toIndex, items: next, reason});
 }
 private startOperation():void{this.stopOperation();this.operationStop=this.overlays.register({kind:'operation',element:this.element,anchor:this.element,dismiss:reason=>{if(this.pointerActive){this.pointerCancelled=true;this.status.setMessage(reason === 'escape' ? [() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.moveCanceledLiftYourFingerToFinish")] : [() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.moveCanceledAfterLeavingTheViewport")]);}if(this.keyboardMove())this.cancelKeyboard();this.stopOperation();}});}
 private stopOperation():void{this.operationStop?.();this.operationStop=null;}
 protected startPointer(event: CdkDragStart<T>): void {
  this.draggedRow = event.source;
  this.presentation?.cancel();
  this.stopOperation();
  this.keyboardMove.set(null);
  this.pointerEpoch++;
  this.pointerActive = true;
  this.finishPress?.();
  // CDK indices refer to the displayed rows. Reconciliation during a press
  // leaves a distinct view even if the parent later restores the same array.
  this.pointerSource = this.held()?.rows ?? this.items();
  this.pointerKey = this.key(event.source.data);
  this.held.set({key:this.pointerKey, rows:this.pointerSource});
  this.pointerCancelled = this.pointerSource !== this.items();
  this.pointerMoved = false;
  if (this.pointerCancelled) {
   this.status.setMessage([() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.theListChangedSoTheMoveWasCanceledLiftYourFingerToFinish")]);
   return;
  }
  this.startOperation();
  this.status.setMessage([() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.movingPressEscapeToCancelOrLiftYourFingerToFinish")]);
 }
 protected endPointer():void{this.draggedRow=null;this.held.set(null);this.presentation?.commit();this.pointerId=null;this.pointerActive=false;this.stopOperation();const epoch=this.pointerEpoch;queueMicrotask(()=>{if(this.destroy.destroyed||epoch!==this.pointerEpoch)return;if(this.pointerCancelled)for(const drag of this.drags())drag.reset();this.pointerSource=null;this.pointerKey=null;if(this.pointerCancelled)this.status.setMessage([() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.moveCanceled")]);else if(!this.pointerMoved)this.status.setMessage([() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.thePositionStayedTheSame")]);});}
 protected drop(event:CdkDragDrop<readonly T[]>):void{if(event.previousContainer!==event.container||!event.isPointerOverContainer||this.pointerCancelled||!this.pointerSource)return;if(this.pointerSource!==this.items()||this.pointerKey!==this.key(event.item.data)||event.previousIndex<0||event.previousIndex>=this.items().length||this.pointerKey!==this.key(this.items()[event.previousIndex])){this.pointerCancelled=true;this.status.setMessage([() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.theListChangedSoTheMoveWasCanceled")]);return;}this.pointerMoved=this.move(event.previousIndex,event.currentIndex,'pointer');}
 protected activateKeyboard(item:T):void{if(this.blocked()||this.pointerActive)return;const index=this.items().findIndex(row=>this.key(row)===this.key(item));if(index<0)return;const current=this.keyboardMove();if(current?.key===this.key(item)){this.finishKeyboard();return;}this.presentation?.cancel();this.rememberFocus(true);this.keyboardMove.set({source:this.items(),draft:[...this.items()],key:this.key(item),fromIndex:index});this.startOperation();const label=String(this.itemLabel(item));this.status.setMessage([()=>this.uiRuntimeText_SortableList("uiFoundation.sortableList.choosePositionForItem",{label})]);}
 protected keyboardKey(event:KeyboardEvent,item:T):void{const move=this.keyboardMove();if(!move||move.key!==this.key(item)||event.defaultPrevented||event.isComposing||event.keyCode===229)return;if(event.key==='Escape'){event.preventDefault();this.cancelKeyboard();return;}if(event.key==='Enter'||event.key===' '){event.preventDefault();this.finishKeyboard();return;}const index=move.draft.findIndex(row=>this.key(row)===move.key),rtl=this.element.ownerDocument.defaultView?.getComputedStyle(this.element).direction==='rtl';let target:number;
  if(event.key==='Home')target=0;else if(event.key==='End')target=move.draft.length-1;else if(this.orientation()==='vertical'&&event.key==='ArrowUp'||this.orientation()==='horizontal'&&event.key===(rtl?'ArrowRight':'ArrowLeft'))target=index-1;else if(this.orientation()==='vertical'&&event.key==='ArrowDown'||this.orientation()==='horizontal'&&event.key===(rtl?'ArrowLeft':'ArrowRight'))target=index+1;else return;
  event.preventDefault();if(this.blocked()||!this.allowed(move.draft,index,target))return;this.rememberFocus(true);const draft=moveCollection(move.draft,index,target);this.keyboardMove.set({...move,draft});const label=String(this.itemLabel(item));this.status.setMessage([()=>this.uiRuntimeText_SortableList('uiFoundation.sortableList.proposedItemPosition',{label,position:target+1})]);
 }
 private finishKeyboard():void{const move=this.keyboardMove();if(!move)return;this.rememberFocus(true);this.keyboardMove.set(null);this.stopOperation();if(this.blocked()||move.source!==this.items()){this.status.setMessage([() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.theListChangedSoTheMoveWasCanceled")]);return;}const target=move.draft.findIndex(item=>this.key(item)===move.key);if(!this.allowed(move.source,move.fromIndex,target)){
   this.status.setMessage(target===move.fromIndex
    ? [()=>this.uiRuntimeText_SortableList('uiFoundation.sortableList.thePositionStayedTheSame')]
    : [()=>this.uiRuntimeText_SortableList('uiFoundation.sortableList.moveCanceled')]);
   return;
  }
  this.publish(move.source,move.draft,move.fromIndex,target,'keyboard');
 }
 cancelKeyboard(): void {
  this.clearDraft(true);
  this.status.setMessage([() => this.uiRuntimeText_SortableList('uiFoundation.sortableList.moveCanceled')]);
 }

 private clearDraft(reveal: boolean): void {
  if (!this.keyboardMove()) return;
  this.captureOrder();
  this.rememberFocus(reveal);
  this.keyboardMove.set(null);
  this.stopOperation();
 }

 // Reconciliation can detach a projected editor even when its keyed view
 // survives. Remember it before both accepted moves and draft cancellation.
 private rememberFocus(reveal = false): void {
  const active = this.element.ownerDocument.activeElement;
  if (active instanceof HTMLElement && active.closest('[data-ui-collection-scope]') === this.element) {
   // A draft can start and finish before the next render. Record the intent
   // on the focused control and keep it through the parent's items change.
   const prior = this.pendingFocus;
   this.pendingFocus = {target: active, reveal: reveal || (prior?.target === active && prior.reveal)};
  }
 }
 private beginPress(document: Document, pointerId: number, item: T): void {
  if (this.finishPress || this.keyboardMove()) return;
  const source = this.items();
  this.held.set({key:this.key(item), rows:source});
  const resume = this.presentation?.pause();
  const view = document.defaultView;
  let timer: number | undefined;
  const finish = () => {
   if (this.finishPress !== finish) return;
   this.finishPress = undefined;
   if (timer !== undefined) view?.clearTimeout(timer);
   document.removeEventListener('pointerup', up, true);
   document.removeEventListener('pointercancel', cancel, true);
   document.removeEventListener('visibilitychange', visibility);
   view?.removeEventListener('blur', finish);
   view?.removeEventListener('pagehide', finish);
   if (this.destroy.destroyed || this.pointerActive) return;
   this.pointerId = null;
   if (source !== this.items() && !this.keyboardMove()) {
    this.captureOrder();
    this.rememberFocus();
   }
   this.held.set(null);
   resume?.();
  };
  const up = (event: PointerEvent) => {
   if (event.pointerId !== pointerId) return;
   // Keep the target attached through the native mouseup and click. Releasing
   // outside the control may produce no click at all.
   if (view) timer = view.setTimeout(finish, 0);
   else finish();
  };
  const cancel = (event: PointerEvent) => { if (event.pointerId === pointerId) finish(); };
  const visibility = () => { if (document.hidden) finish(); };
  this.finishPress = finish;
  document.addEventListener('pointerup', up, true);
  document.addEventListener('pointercancel', cancel, true);
  document.addEventListener('visibilitychange', visibility);
  view?.addEventListener('blur', finish);
  view?.addEventListener('pagehide', finish);
 }

 constructor(){installCollectionFocus();this.destroy.onDestroy(()=>{this.pointerEpoch++;this.finishPress?.();this.stopOperation();});
  const document=this.element.ownerDocument;
  const down = (event: PointerEvent) => {
   if (this.pointerActive || !event.isPrimary || event.button !== 0) return;
   const target = event.target;
   if (!(target instanceof Element) || target.closest('[data-ui-collection-scope]') !== this.element) return;
   const row = this.drags().find(drag => drag.element.nativeElement.contains(target));
   if (!row) return;
   this.beginPress(document, event.pointerId, row.data);
   if (target.closest('[cdkDragHandle]')) this.pointerId = event.pointerId;
  };
  const lost = (event: PointerEvent) => {
   if (event.pointerId !== this.pointerId || !this.pointerActive) return;
   // Reparenting the dragged row for CDK's preview releases the implicit
   // capture of the touch/pen target. CDK continues to receive touch events.
   // A real cancellation still arrives as pointercancel or touchcancel.
   if (event.type === 'lostpointercapture') {
    if (!event.buttons) return; // Normal release after pointerup.
    if ((event.pointerType === 'touch' || event.pointerType === 'pen') &&
        event.target instanceof Node && !this.element.contains(event.target)) return;
   }
   this.pointerCancelled = true;
  };
  this.element.addEventListener('pointerdown', down, true);
  document.addEventListener('pointercancel', lost, true);
  document.addEventListener('lostpointercapture', lost, true);
  this.destroy.onDestroy(() => {
   this.element.removeEventListener('pointerdown', down, true);
   document.removeEventListener('pointercancel', lost, true);
   document.removeEventListener('lostpointercapture', lost, true);
  });
  const focused = (event: FocusEvent) => {
   if (event.target !== this.pendingFocus?.target) this.pendingFocus = null;
  };
  const outside = (event: PointerEvent) => {
   if (event.target instanceof Node && !this.pendingFocus?.target.contains(event.target)) this.pendingFocus = null;
  };
  document.addEventListener('focusin', focused, true);
  document.addEventListener('pointerdown', outside, true);
  this.destroy.onDestroy(() => {
   this.pendingFocus = null;
   document.removeEventListener('focusin', focused, true);
   document.removeEventListener('pointerdown', outside, true);
  });
  afterRenderEffect(() => {
   this.items();
   this.held();
   this.keyboardMove();
   untracked(() => {
    const action = this.pendingFocus;
    this.pendingFocus = null;
    if (!action) return;
    const {target, reveal} = action;
    if (!this.element.contains(target) || !canFocus(target)) return;
    if (document.activeElement === document.body) target.focus({preventScroll: true});
    if (reveal) this.showMovedRow(target);
   });
  });
  afterRenderEffect(onCleanup=>{const update=()=>this.direction.set(this.element.ownerDocument.defaultView?.getComputedStyle(this.element).direction==='rtl'?'rtl':'ltr');update();const observer=new MutationObserver(update);for(let ancestor:HTMLElement|null=this.element;ancestor;ancestor=ancestor.parentElement)observer.observe(ancestor,{attributes:true,attributeFilter:['dir','class','style','data-ui-profile']});onCleanup(()=>observer.disconnect());});
  afterRenderEffect(() => {
   const source = this.items(), blocked = this.blocked(), rows = this.drags();
   untracked(() => {
    const draft = this.keyboardMove();
    if (draft && (draft.source !== source || blocked)) {
     this.clearDraft(false);
     this.status.setMessage([() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.theListChangedSoTheMoveWasCanceledForSortableList")]);
    }
    if (!this.pointerActive) {
     const held = this.held();
     if (held && (blocked || !this.indices().has(held.key))) {
      this.presentation?.cancel();
      this.finishPress?.();
     }
     return;
    }
    if (this.draggedRow && !rows.includes(this.draggedRow)) {
     // Disposing a CDK drag source completes its streams without an ended event.
     // The directive query still contains a reparented, live preview's source.
     this.pointerCancelled = true;
     this.presentation?.cancel();
     this.endPointer();
    } else if (this.pointerSource !== source || blocked) {
     this.pointerCancelled = true;
     this.stopOperation();
     this.status.setMessage([() => this.uiRuntimeText_SortableList("uiFoundation.sortableList.theListChangedSoTheMoveWasCanceledLiftYourFingerToFinish")]);
    }
   });
  });
 }
}
