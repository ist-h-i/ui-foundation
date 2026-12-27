import {captureUiMessage} from './stable-messages';
import {uiMessageState} from './locale';
import {injectUiMessageText as injectUiDiagnosticText} from './locale';
import {injectUiMessageText as injectUiRuntimeText} from './locale';
import {computed as uiLocaleComputed} from '@angular/core';
import {injectUiMessageText,UiStableMessagePipe} from './locale';
import {Component,ChangeDetectionStrategy,contentChild,Directive,input,output,computed,signal,ElementRef,inject,afterRenderEffect,TemplateRef} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {CdkDrag,CdkDropList,CdkDropListGroup,type CdkDragDrop} from '@angular/cdk/drag-drop';
import {boardProblem,moveBoardCard,type BoardCard,type BoardColumn,type BoardMove} from './specialist-model';
import {specialistStyles} from './specialist-style';
export interface KanbanCardContext {
 $implicit: BoardCard;
 column: BoardColumn;
 index: number;
}
@Directive({selector:'ng-template[uiKanbanCard]',standalone:true})
export class KanbanCardTemplate {
 readonly template = inject<TemplateRef<KanbanCardContext>>(TemplateRef);
 static ngTemplateContextGuard(_directive:KanbanCardTemplate,_context:unknown):_context is KanbanCardContext{return true;}
}
@Component({selector:'ui-kanban',standalone:true,imports:[CdkDrag,CdkDropList,CdkDropListGroup,NgTemplateOutlet,UiStableMessagePipe],changeDetection:ChangeDetectionStrategy.OnPush,styles:[specialistStyles,`.ui-board{display:flex;gap:var(--ui-space-section);overflow:auto;max-inline-size:100%}.ui-board-column{flex:1 0 var(--ui-size-grid-item);min-inline-size:0}.ui-board-cards{min-block-size:var(--ui-size-control);margin:0;padding:0;list-style:none}.ui-board-card{padding:var(--ui-space-field);background:var(--ui-color-card-surface);margin-block-end:var(--ui-space-control-gap);border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-surface)}.ui-board-card label{display:grid;gap:var(--ui-space-control-gap);font-size:var(--ui-text-small);color:var(--ui-color-muted)}.ui-board-card label select{font-size:var(--ui-text-body);color:var(--ui-color-text)}.ui-board-column>h3{margin-block:0 var(--ui-space-field)}.ui-board>section{padding-block-start:var(--ui-space-field)}.cdk-drag-preview{box-sizing:border-box}.cdk-drag-placeholder{opacity:.25}.ui-board-card h3{font-size:var(--ui-text-body);margin:0;scroll-margin:calc(var(--ui-border-focus) + var(--ui-border-focus-offset))}`],template:`
<section [attr.aria-label]="uiEffective_label()"><p>{{uiEffective_label()}}</p>@if(problem()||moveError()){<p class="ui-specialist-error" role="alert">{{problem()||moveError()}}</p>}<div class="ui-board" cdkDropListGroup>@for(column of columns();track column.id){<section class="ui-board-column"><h3>{{column.label}} ({{cardsIn(column.id).length}}{{column.limit===undefined?'':' / '+column.limit}})</h3><ol class="ui-board-cards" cdkDropList [cdkDropListData]="column.id" [cdkDropListDisabled]="blocked()" (cdkDropListDropped)="dropped($event)">@for(card of cardsIn(column.id);track card.id;let index=$index){<li class="ui-board-card" [attr.data-board-card]="card.id" cdkDrag [cdkDragData]="card.id" cdkDragPreviewContainer="parent" [cdkDragDisabled]="blocked()||!!card.disabled"><h3 tabindex="-1" [attr.aria-label]="cardTemplate()?card.label:null">@if(cardTemplate();as custom){<ng-container [ngTemplateOutlet]="custom.template" [ngTemplateOutletContext]="{$implicit:card,column,index}" />}@else{ {{card.label}} }</h3>@if(card.description){<p>{{card.description}}</p>}<div class="ui-specialist-actions"><button type="button" [disabled]="blocked()||card.disabled||index===0" [attr.aria-label]="('uiFoundation.kanban.moveEarlierForLabel' | uiStableMessage:{label:card.label})" (click)="move(card,column.id,index-1)">{{'uiFoundation.kanban.previous' | uiStableMessage}}</button><button type="button" [disabled]="blocked()||card.disabled||index===cardsIn(column.id).length-1" [attr.aria-label]="('uiFoundation.kanban.moveLaterForLabel' | uiStableMessage:{label:card.label})" (click)="move(card,column.id,index+1)">{{'uiFoundation.kanban.moveLaterForKanban' | uiStableMessage}}</button></div><label><span>{{'uiFoundation.kanban.destination' | uiStableMessage}}</span><span class="ui-select-control"><select class="ui-field-control" [attr.aria-label]="('uiFoundation.kanban.destinationForKanbanForLabel' | uiStableMessage:{label:card.label})" [value]="card.columnId" [disabled]="blocked()||!!card.disabled" (change)="changeColumn(card,$event)">@for(target of columns();track target.id){<option [value]="target.id" [selected]="target.id===card.columnId" [disabled]="target.id!==card.columnId&&target.limit!==undefined&&cardsIn(target.id).length>=target.limit">{{target.label}}</option>}</select></span></label></li>}</ol></section>}</div></section>`})
export class Kanban {
 private readonly uiDiagnostic_Kanban=injectUiDiagnosticText();

 private readonly uiRuntimeText_Kanban=injectUiRuntimeText();

 protected readonly uiText_Kanban=injectUiMessageText();
 protected readonly cardTemplate=contentChild(KanbanCardTemplate);
 readonly label=input<string>();
 protected readonly uiEffective_label=uiLocaleComputed(()=>this.label()??this.uiText_Kanban("uiFoundation.kanban.taskBoard"));readonly columns=input<readonly BoardColumn[]>([]);readonly cards=input<readonly BoardCard[]>([]);readonly disabled=input(false);readonly busy=input(false);readonly readonly=input(false);readonly moveRequested=output<BoardMove>();readonly problem=computed(()=>boardProblem(this.columns(),this.cards(), this.uiDiagnostic_Kanban));readonly blocked=computed(()=>this.disabled()||this.busy()||this.readonly()||!!this.problem());readonly moveError=uiMessageState<string | null>(null);private readonly host=inject<ElementRef<HTMLElement>>(ElementRef);private readonly focusRecovery=signal<{id:string;element:Element}|null>(null);
 constructor(){afterRenderEffect(()=>{
  const target=this.focusRecovery();if(!target)return;this.cards();
  const host=this.host.nativeElement,document=host.ownerDocument,active=document.activeElement;
  const owned=active===target.element||active===document.body||active===document.documentElement;
  const released=!target.element.isConnected||target.element.matches(':disabled')||active===document.body;
  if(!host.closest('[hidden]')&&owned&&released)for(const card of host.querySelectorAll<HTMLElement>('[data-board-card]'))if(card.dataset['boardCard']===target.id){const heading=card.querySelector<HTMLElement>('h3');heading?.focus({preventScroll:true});if(heading&&document.activeElement===heading)heading.scrollIntoView({block:'nearest',inline:'nearest'});break;}
  this.focusRecovery.set(null);
 });}
 cardsIn(id:string):readonly BoardCard[]{return this.cards().filter(card=>card.columnId===id);}
 move(card:BoardCard,toColumn:string,index:number):void{if(this.blocked()||card.disabled)return;const request={cardId:card.id,fromColumn:card.columnId,toColumn,index},diagnostic=captureUiMessage(this.uiRuntimeText_Kanban);try{moveBoardCard(this.columns(),this.cards(),request,diagnostic.capture);this.moveError.set(null);const active=this.host.nativeElement.ownerDocument.activeElement;if(active&&this.host.nativeElement.contains(active))this.focusRecovery.set({id:card.id,element:active});this.moveRequested.emit(request);}catch{const render=diagnostic.render();this.moveError.setMessage(render ? [render] : [() => this.uiRuntimeText_Kanban("uiFoundation.kanban.unableToMove")]);}}
 changeColumn(card:BoardCard,event:Event):void{const target=(event.target as HTMLSelectElement).value;this.move(card,target,this.cardsIn(target).filter(c=>c.id!==card.id).length);(event.target as HTMLSelectElement).value=card.columnId;}
 dropped(event:CdkDragDrop<string,string,string>):void{const card=this.cards().find(c=>c.id===event.item.data);if(card)this.move(card,event.container.data,event.currentIndex);}
}
