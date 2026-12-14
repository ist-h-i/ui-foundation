import {injectUiMessageText as injectUiRuntimeText} from './locale';
import {computed as uiLocaleComputed} from '@angular/core';
import {computed as localeComputed} from '@angular/core';
import {injectUiLocale,injectUiMessageText,UiStableMessagePipe} from './locale';
import {Component,ChangeDetectionStrategy,contentChild,Directive,ElementRef,input,output,signal,computed,inject,afterRenderEffect,TemplateRef} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {explorerRows,type ExplorerNode,type ExplorerRow,type ExplorerView,type ExplorerRequest,type ExplorerOperation} from './specialist-model';
import {specialistStyles} from './specialist-style';
import {installCollectionFocus} from './collection-runtime';
export interface FileExplorerItemContext {
 $implicit: ExplorerNode;
 row: ExplorerRow;
 selected: boolean;
}
@Directive({selector:'ng-template[uiFileExplorerItem]',standalone:true})
export class FileExplorerItemTemplate {
 readonly template = inject<TemplateRef<FileExplorerItemContext>>(TemplateRef);
 static ngTemplateContextGuard(_directive:FileExplorerItemTemplate,_context:unknown):_context is FileExplorerItemContext{return true;}
}
const fileOperationLabels = {
 open:'uiFoundation.fileExplorer.open',
 download:'uiFoundation.fileExplorer.download',
 delete:'uiFoundation.fileExplorer.requestDeletion',
 rename:'uiFoundation.fileExplorer.requestRename',
 'create-folder':'uiFoundation.fileExplorer.requestNewFolder',
} as const;
@Component({imports:[NgTemplateOutlet,UiStableMessagePipe],selector:'ui-file-explorer',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,host:{tabindex:'-1',role:'region','[attr.aria-label]':'uiOperationLabel()'},styles:[specialistStyles,`.ui-explorer-tree{list-style:none;margin:0;padding:0}.ui-explorer-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--ui-size-grid-item)),1fr));gap:var(--ui-space-control-gap)}.ui-explorer-tree li{min-inline-size:0}.ui-explorer-row{inline-size:100%;text-align:start;white-space:normal;overflow-wrap:anywhere}.ui-explorer-row[aria-selected=true]{background:var(--ui-color-action);color:var(--ui-color-on-action)}`],template:`
<section [attr.aria-label]="uiEffective_label()"><p>{{uiEffective_label()}}</p><div class="ui-specialist-actions"><label>{{'uiFoundation.fileExplorer.searchFiles' | uiStableMessage}}<input data-collection-control type="search" [value]="query()" [disabled]="blocked()" (input)="search($event)"></label><label>{{'uiFoundation.fileExplorer.view' | uiStableMessage}}<span class="ui-select-control"><select class="ui-field-control" data-collection-control [attr.aria-label]="'uiFoundation.fileExplorer.view' | uiStableMessage" [disabled]="blocked()" [value]="view()" (change)="changeView($event)"><option value="tree">{{'uiFoundation.fileExplorer.hierarchy' | uiStableMessage}}</option><option value="list">{{'uiFoundation.fileExplorer.list' | uiStableMessage}}</option><option value="grid">{{'uiFoundation.fileExplorer.grid' | uiStableMessage}}</option></select></span></label></div>@if(problem()||error()){<p class="ui-specialist-error" role="alert">{{problem()||error()}}</p>}
<ul class="ui-explorer-tree" [class.ui-explorer-grid]="view()==='grid'" [attr.role]="view()==='tree'?'tree':null" [attr.aria-label]="('uiFoundation.fileExplorer.itemsForLabel' | uiStableMessage:{label:uiEffective_label()})" [attr.aria-multiselectable]="view()==='tree'?multiple():null">@for(row of rows();track row.node.id){<li [attr.role]="view()==='tree'?'none':null"><button data-collection-control type="button" class="ui-explorer-row" [attr.role]="view()==='tree'?'treeitem':null" [attr.data-explorer-id]="row.node.id" [attr.aria-label]="itemTemplate()?row.node.label:null" [attr.aria-level]="view()==='tree'?row.depth+1:null" [attr.aria-expanded]="view()==='tree'&&row.node.kind==='folder'?expanded().has(row.node.id):null" [attr.aria-selected]="view()==='tree'?selected().includes(row.node.id):null" [attr.aria-pressed]="view()==='tree'?null:selected().includes(row.node.id)" [tabIndex]="view()==='tree'?(focusTarget()===row.node.id?0:-1):0" [disabled]="blocked()||row.node.disabled" [style.padding-inline-start]="indent(row)" (focus)="focused.set(row.node.id)" (click)="select(row.node)" (dblclick)="open(row.node)" (keydown)="key($event,row)">{{row.node.kind==='folder'?(expanded().has(row.node.id)?'▾ ':'▸ '):' '}}@if(itemTemplate();as custom){<ng-container [ngTemplateOutlet]="custom.template" [ngTemplateOutletContext]="{$implicit:row.node,row,selected:selected().includes(row.node.id)}" />}@else{{{row.node.size===undefined?row.node.label:row.node.size===null?('uiFoundation.fileExplorer.itemWithoutSize' | uiStableMessage:{label:row.node.label}):('uiFoundation.fileExplorer.itemAndSize' | uiStableMessage:{label:row.node.label,count:row.node.size})}}}</button>@if(view()!=='tree'&&row.node.kind==='folder'){<button data-collection-control type="button" [disabled]="blocked()||row.node.disabled" (click)="toggle(row.node.id)">{{expanded().has(row.node.id)?('uiFoundation.fileExplorer.collapse' | uiStableMessage):('uiFoundation.fileExplorer.expand' | uiStableMessage)}}</button>}</li>}</ul>
@if(quickOperations().length){
 <div class="ui-specialist-actions">
  @for(operationId of quickOperations();track operationId){
   <button data-collection-control type="button" [disabled]="!operationAvailable(operationId)" (click)="operation(operationId)">{{operationLabel(operationId)}}</button>
  }
 </div>
}
@if(namedOperations().length){
 <label>{{'uiFoundation.fileExplorer.newName' | uiStableMessage}}<input data-collection-control type="text" [value]="nameDraft()" [disabled]="blocked()||readonly()" (input)="editName($event)"></label>
 <div class="ui-specialist-actions">
  @for(operationId of namedOperations();track operationId){
   <button data-collection-control type="button" [disabled]="!operationAvailable(operationId)" (click)="operation(operationId)">{{operationLabel(operationId)}}</button>
  }
 </div>
 <p class="ui-specialist-hint">{{'uiFoundation.fileExplorer.theAppAppliesTheResultTheNameYouEnteredIsKeptIfAnErrorOccurs' | uiStableMessage}}</p>
}
</section>`})
export class FileExplorer {
 protected readonly uiOperationLabel=computed(()=>this.uiRuntimeText_FileExplorer("uiFoundation.fileExplorer.actionRegionLabel",{label:this.uiEffective_label()}));
 private readonly uiRuntimeText_FileExplorer=injectUiRuntimeText();

 protected readonly uiText_FileExplorer=injectUiMessageText();
 protected readonly uiLocaleDefaults=injectUiLocale();readonly locale=input<string>();protected readonly effectiveLocale=localeComputed(()=>this.locale()??this.uiLocaleDefaults().locale);

 protected readonly itemTemplate=contentChild(FileExplorerItemTemplate);
 readonly operationVisible=input<(operation:ExplorerOperation,node:ExplorerNode|null)=>boolean>(()=>true);
 readonly label=input<string>();
 protected readonly uiEffective_label=uiLocaleComputed(()=>this.label()??this.uiText_FileExplorer("uiFoundation.fileExplorer.files"));readonly nodes=input<readonly ExplorerNode[]>([]);readonly view=input<ExplorerView>('tree');readonly selected=input<readonly string[]>([]);readonly multiple=input(false);readonly disabled=input(false);readonly busy=input(false);readonly readonly=input(false);readonly error=input<string|null>(null);readonly viewChange=output<ExplorerView>();readonly selectionChange=output<readonly string[]>();readonly operationRequested=output<ExplorerRequest>();readonly query=signal('');readonly expanded=signal<ReadonlySet<string>>(new Set());readonly focused=signal<string|null>(null);readonly nameDraft=signal('');private readonly host=inject<ElementRef<HTMLElement>>(ElementRef);private readonly pendingFocus=signal<string|null>(null);
 readonly problem=computed(()=>{try{explorerRows(this.nodes(),[...this.expanded()],'',false,this.effectiveLocale(),this.uiRuntimeText_FileExplorer);return null;}catch(error){return error instanceof Error?error.message:this.uiRuntimeText_FileExplorer("uiFoundation.fileExplorer.checkTheFolderStructure");}});readonly blocked=computed(()=>this.disabled()||this.busy()||!!this.problem());readonly rows=computed(()=>this.problem()?[]:explorerRows(this.nodes(),[...this.expanded()],this.query(),false,this.effectiveLocale()));readonly current=computed(()=>{try{return explorerRows(this.nodes(),[],'',true).find(row=>this.selected().includes(row.node.id))?.node??null;}catch{return null;}});
 protected readonly quickOperations=computed(()=>this.visibleOperations(['open','download','delete']));
 protected readonly namedOperations=computed(()=>this.visibleOperations(['rename','create-folder']));
 private visibleOperations(operations:readonly ExplorerOperation[]):ExplorerOperation[]{
  const visible=this.operationVisible(), node=this.current();
  return operations.filter(operation=>visible(operation,node));
 }
 protected operationLabel(operation:ExplorerOperation):string{return this.uiRuntimeText_FileExplorer(fileOperationLabels[operation]);}
 readonly focusTarget=computed(()=>{const available=this.rows().filter(row=>!row.node.disabled);return available.find(row=>row.node.id===this.focused())?.node.id??available[0]?.node.id??null;});
 constructor(){installCollectionFocus();afterRenderEffect(()=>{const id=this.pendingFocus();if(!id)return;this.rows();for(const button of this.host.nativeElement.querySelectorAll<HTMLButtonElement>('[data-explorer-id]'))if(button.dataset['explorerId']===id&&!button.disabled){button.focus();break;}this.pendingFocus.set(null);});}
 indent(row:ExplorerRow):string{return this.view()==='tree'?`calc(var(--ui-space-control-x) + var(--ui-space-control-gap) * ${row.depth})`:'var(--ui-space-control-x)';}
 search(event:Event):void{this.query.set((event.target as HTMLInputElement).value);this.focused.set(null);}changeView(event:Event):void{const value=(event.target as HTMLSelectElement).value;if(['tree','list','grid'].includes(value))this.viewChange.emit(value as ExplorerView);}
 private resolveNode(id:string):ExplorerNode|null{try{return explorerRows(this.nodes(),[],'',true).find(row=>row.node.id===id)?.node??null;}catch{return null;}}
 select(node:ExplorerNode):void{const current=this.resolveNode(node.id);if(this.blocked()||!current||current.disabled)return;const value=this.multiple()?(this.selected().includes(node.id)?this.selected().filter(id=>id!==node.id):[...this.selected(),node.id]):[node.id];this.selectionChange.emit(value);}
 toggle(id:string):void{const node=this.resolveNode(id);if(this.blocked()||!node||node.disabled||node.kind!=='folder')return;this.expanded.update(expanded=>{const value=new Set(expanded);if(value.has(id))value.delete(id);else value.add(id);return value;});}
 open(node:ExplorerNode):void{const current=this.resolveNode(node.id);if(this.blocked()||!current||current.disabled)return;if(current.kind==='folder')this.toggle(current.id);else if(this.operationVisible()('open',current))this.operationRequested.emit({operation:'open',nodeId:current.id});}
 editName(event:Event):void{this.nameDraft.set((event.target as HTMLInputElement).value);}operationAvailable(operation:ExplorerOperation):boolean{const node=this.current();return this.operationVisible()(operation,node)&&!this.blocked()&&!node?.disabled&&!(this.readonly()&&['rename','delete','create-folder'].includes(operation))&&(operation==='create-folder'||!!node)&&(!['rename','create-folder'].includes(operation)||!!this.nameDraft().trim());}operation(operation:ExplorerOperation):void{if(!this.operationAvailable(operation))return;const node=this.current();this.operationRequested.emit({operation,nodeId:node?.id??null,...(['rename','create-folder'].includes(operation)?{name:this.nameDraft()}:{} )});}
 key(event:KeyboardEvent,row:ExplorerRow):void{if(this.view()!=='tree'||event.isComposing||event.defaultPrevented||this.blocked()||row.node.disabled)return;const rows=this.rows().filter(r=>!r.node.disabled),index=rows.findIndex(r=>r.node.id===row.node.id),rtl=this.host.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.host.nativeElement).direction==='rtl',openKey=rtl?'ArrowLeft':'ArrowRight',closeKey=rtl?'ArrowRight':'ArrowLeft';let target:ExplorerRow|undefined;
  if(event.key==='ArrowDown')target=rows[Math.min(rows.length-1,index+1)];else if(event.key==='ArrowUp')target=rows[Math.max(0,index-1)];else if(event.key==='Home')target=rows[0];else if(event.key==='End')target=rows.at(-1);else if(event.key===openKey){if(row.node.kind==='folder'&&!this.expanded().has(row.node.id))this.toggle(row.node.id);else target=rows.find(r=>r.ancestors.at(-1)===row.node.id);}else if(event.key===closeKey){if(row.node.kind==='folder'&&this.expanded().has(row.node.id))this.toggle(row.node.id);else target=rows.find(r=>r.node.id===row.ancestors.at(-1));}else if(event.key==='Enter'){this.open(row.node);}else return;
  event.preventDefault();if(target){this.focused.set(target.node.id);this.pendingFocus.set(target.node.id);}
 }
}
