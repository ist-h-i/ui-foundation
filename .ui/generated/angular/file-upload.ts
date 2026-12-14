import {uiMessageState} from './locale';
import {injectUiMessageText as injectUiDiagnosticText} from './locale';
import {injectUiMessageText as injectUiRuntimeText} from './locale';
import {computed as uiLocaleComputed} from '@angular/core';
import {injectUiMessageText as injectUiUploadText,injectUiMessageText,UiStableMessagePipe} from './locale';
import {NG_VALUE_ACCESSOR,NG_VALIDATORS,type ControlValueAccessor,type Validator,type AbstractControl,type ValidationErrors} from '@angular/forms';
import {fileDraftProblem,nextFileDraft} from './file-draft-model';
import {computed as localeComputed} from '@angular/core';
import {injectUiLocale} from './locale';
import {ChangeDetectorRef,forwardRef,booleanAttribute,ChangeDetectionStrategy,Component,computed,effect,ElementRef,inject,input,output,signal,untracked} from '@angular/core';
import {ActionControl} from './action-control';
import {formatFileBytes,selectFiles,uploadConditions,uploadProgress,uploadStatusLabel,type UploadEntry,type UploadIntent,type UploadRequest,type UploadSelection} from './media-model';
import {mediaStyles} from './media-style';
@Component({selector:'ui-upload-list,ui-attachment-list',standalone:true,imports:[ActionControl,UiStableMessagePipe],changeDetection:ChangeDetectionStrategy.OnPush,
 template:`<div tabindex="-1" class="ui-media-list-status" role="status" aria-atomic="true">{{uiEffective_label()}} {{'uiFoundation.uploadList.itemsCount' | uiStableMessage:{count:items().length} }}</div><ul>@for(item of checked();track item.id){<li [attr.data-upload-id]="item.id"><div><strong>{{item.name}}</strong><p class="ui-media-hint"><bdi>{{bytes(item.size)}}</bdi> · {{item.type||('uiFoundation.uploadList.unknownFormat' | uiStableMessage)}} · {{status(item.status)}}</p>@if(item.status==='uploading'){<progress [attr.value]="progress(item.progress)" max="100" [attr.aria-label]="('uiFoundation.uploadList.uploadProgressForLabel' | uiStableMessage:{label:item.name})"></progress><p>{{item.progress===null?('uiFoundation.uploadList.checkingProgress' | uiStableMessage):item.progress+'%'}}</p>}@if(item.error){<p class="ui-media-error">{{item.error}}</p>}</div><div class="ui-media-actions">@if(cancelable()&&(item.status==='uploading'||item.status==='queued')){<button uiAction [disabled]="disabled()" data-upload-action="cancel" (click)="cancelRequested.emit(intent(item))" [attr.aria-label]="('uiFoundation.uploadList.cancelUploadForLabel' | uiStableMessage:{label:item.name})">{{'uiFoundation.uploadList.cancel' | uiStableMessage}}</button>}@if(retryable()&&item.file&&(item.status==='failed'||item.status==='cancelled'||item.status==='unknown')){<button uiAction [disabled]="disabled()" data-upload-action="retry" (click)="retryRequested.emit(intent(item))" [attr.aria-label]="('uiFoundation.uploadList.retryForLabel' | uiStableMessage:{label:item.name})">{{'uiFoundation.uploadList.retryForFileUpload' | uiStableMessage}}</button>}@if(removable()){<button uiAction [disabled]="disabled()||item.status==='uploading'" data-upload-action="remove" (click)="removeRequested.emit(intent(item))" [attr.aria-label]="('uiFoundation.uploadList.removeForLabel' | uiStableMessage:{label:item.name})">{{'uiFoundation.uploadList.removeForFileUpload' | uiStableMessage}}</button>}</div></li>}@empty{<li>{{'uiFoundation.uploadList.noFiles' | uiStableMessage}}</li>}</ul>`,
 styles:mediaStyles+`ul{list-style:none;padding:0;margin-block:var(--ui-space-field);}li{display:flex;flex-wrap:wrap;gap:var(--ui-space-field);padding-block:var(--ui-space-field);border-block-end:var(--ui-border-control) solid var(--ui-color-border);}li>div:first-child{flex:1 1 var(--ui-size-grid-item);min-inline-size:0;}progress{inline-size:100%;accent-color:var(--ui-color-action);}.ui-media-actions{margin:0;}`})
export class UploadList {
 protected readonly uiText_UploadList=injectUiMessageText();protected readonly uiUploadText=injectUiUploadText();
 protected readonly uiLocaleDefaults=injectUiLocale();readonly locale=input<string>();protected readonly effectiveLocale=localeComputed(()=>this.locale()??this.uiLocaleDefaults().locale);

 readonly label=input<string>();
 protected readonly uiEffective_label=uiLocaleComputed(()=>this.label()??this.uiText_UploadList("uiFoundation.uploadList.attachments"));readonly items=input<readonly UploadEntry[]>([]);readonly disabled=input(false,{transform:booleanAttribute});readonly cancelable=input(true,{transform:booleanAttribute});readonly retryable=input(true,{transform:booleanAttribute});readonly removable=input(true,{transform:booleanAttribute});
 readonly cancelRequested=output<UploadIntent>();readonly retryRequested=output<UploadIntent>();readonly removeRequested=output<UploadIntent>();
 protected bytes(value:number):string{return formatFileBytes(value,this.effectiveLocale());}protected status(value:UploadEntry['status']):string{return uploadStatusLabel(value,this.uiUploadText);}protected readonly progress=uploadProgress;protected intent(item:UploadEntry):UploadIntent{return {id:item.id,requestId:item.requestId};}
 private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
 protected readonly checked=computed(()=>{const values=this.items();if(new Set(values.map(item=>item.id)).size!==values.length||values.some(item=>!item.id||!Number.isSafeInteger(item.requestId)||item.requestId<1))throw new Error('Upload entries require unique IDs and positive request IDs.');for(const value of values){formatFileBytes(value.size);uploadProgress(value.progress);}return values;});
 constructor(){effect(()=>{const items=this.items(),disabled=this.disabled(),cancelable=this.cancelable(),retryable=this.retryable(),removable=this.removable();untracked(()=>{const active=this.element.ownerDocument.activeElement as HTMLElement|null,row=active?.closest<HTMLElement>('[data-upload-id]');if(!row||!this.element.contains(row))return;const item=items.find(value=>value.id===row.dataset['uploadId']);if(!item||disabled||active?.dataset['uploadAction']==='remove'&&(!removable||item.status==='uploading')||active?.dataset['uploadAction']==='cancel'&&(!cancelable||!['queued','uploading'].includes(item.status))||active?.dataset['uploadAction']==='retry'&&(!retryable||!item.file||!['failed','cancelled','unknown'].includes(item.status)))this.element.querySelector<HTMLElement>('.ui-media-list-status')?.focus();});});}
}
const rejectionMessages={type:"uiFoundation.fileUpload.rejectedType",size:"uiFoundation.fileUpload.rejectedSize",count:"uiFoundation.fileUpload.rejectedCount"} as const;
const intakeTemplate=`
 <label [for]="controlId()" [hidden]="triggerOnly()">
  {{label()}}
  <input #picker type="file" [id]="controlId()" [attr.accept]="accept()||null" [multiple]="multiple()" [disabled]="blocked()" (change)="choose($event)" [attr.aria-describedby]="controlId()+'-conditions'">
 </label>
 <p class="ui-media-hint" [class.ui-sr-only]="triggerOnly()" [id]="controlId()+'-conditions'">{{conditionText()}}</p>
 @if(triggerOnly()){
  <button uiAction type="button" [disabled]="blocked()" [attr.aria-describedby]="controlId()+'-conditions'" (click)="picker.click()">{{label()}}</button>
 } @else if(dropEnabled()){
  <div class="ui-dropzone" [attr.data-dragging]="dragging()" (dragover)="dragOver($event)" (dragleave)="dragging.set(false)" (drop)="drop($event)">
   <p>{{uiEffective_dropLabel()}}</p>
   <button uiAction [disabled]="blocked()" (click)="picker.click()">{{'uiFoundation.fileUpload.chooseFiles' | uiStableMessage}}</button>
  </div>
 }
 <div role="status" aria-atomic="true" [class.ui-sr-only]="triggerOnly()">{{selectionStatus()}}</div>
 <ul class="ui-media-error" [hidden]="!rejections().length">
  @for(rejection of rejections();track $index){<li>{{rejection.file.name}}: {{rejectionText(rejection.reason)}}</li>}
 </ul>
 @if(draftEnabled()){
  @if(!triggerOnly()){
   <ul [attr.aria-label]="'uiFoundation.fileUpload.chooseFilesForTheForm' | uiStableMessage">
    @for(file of selectedFiles();track $index){<li>{{file.name}}</li>}
   </ul>
  }
  @if(draftProblem()){<p role="alert">{{draftProblem()}}</p>}
 }
 @if(!triggerOnly()){
  <ui-upload-list [locale]="effectiveLocale()" [items]="items()" [disabled]="disabledState()||readonly()"
   (cancelRequested)="cancelRequested.emit($event)" (retryRequested)="retry($event)" (removeRequested)="removeRequested.emit($event)" />
 }
`;
@Component({selector:'ui-file-upload,ui-dropzone',standalone:true,providers:[{provide:NG_VALUE_ACCESSOR,useExisting:forwardRef(()=>FileUpload),multi:true},{provide:NG_VALIDATORS,useExisting:forwardRef(()=>FileUpload),multi:true}],host:{'(focusout)':'leftUpload($event)'},imports:[ActionControl,UploadList,UiStableMessagePipe],changeDetection:ChangeDetectionStrategy.OnPush,
 template:intakeTemplate,styles:mediaStyles+`.ui-dropzone{padding:var(--ui-space-section);border:var(--ui-border-control) dashed var(--ui-color-border);border-radius:var(--ui-radius-surface);background:var(--ui-color-background);margin-block:var(--ui-space-field);}.ui-dropzone[data-dragging="true"]{border-color:var(--ui-color-focus);background:var(--ui-color-surface);}.ui-dropzone button{margin-block-start:var(--ui-space-control-gap);}`})
export class FileUpload implements ControlValueAccessor,Validator {
 protected rejectionText(reason: keyof typeof rejectionMessages):string {return this.uiUploadText(rejectionMessages[reason]);}
 private readonly uiDiagnostic_FileUpload=injectUiDiagnosticText();

 private readonly uiRuntimeText_FileUpload=injectUiRuntimeText();

 protected readonly uiText_FileUpload=injectUiMessageText();protected readonly uiUploadText=injectUiUploadText();
 protected readonly uiLocaleDefaults=injectUiLocale();readonly locale=input<string>();protected readonly effectiveLocale=localeComputed(()=>this.locale()??this.uiLocaleDefaults().locale);

 readonly presentation=input<'standard'|'trigger'>('standard');
 protected readonly triggerOnly=computed(()=>this.presentation()==='trigger');
 readonly controlId=input.required<string>();readonly label=input.required<string>();readonly accept=input('');readonly maxBytes=input<number|null>(null);readonly maxFiles=input<number|null>(null);readonly multiple=input(true,{transform:booleanAttribute});readonly disabled=input(false,{transform:booleanAttribute});readonly busy=input(false,{transform:booleanAttribute});readonly items=input<readonly UploadEntry[]>([]);readonly dropEnabled=input(true,{transform:booleanAttribute});readonly dropLabel=input<string>();
 protected readonly uiEffective_dropLabel=uiLocaleComputed(()=>this.dropLabel()??this.uiText_FileUpload("uiFoundation.fileUpload.dropFilesHere"));readonly existingCount=input<number|null>(null);
 readonly value=input<readonly File[]|null>();readonly valueChange=output<readonly File[]>();readonly readonly=input(false,{transform:booleanAttribute});readonly required=input(false,{transform:booleanAttribute});private readonly formDisabled=signal(false);protected readonly draftEnabled=signal(false);private readonly rawDraft=signal<unknown>(null);protected readonly selectedFiles=computed<readonly File[]>(()=>{const value=this.rawDraft();return Array.isArray(value)&&value.every(file=>typeof File!=='undefined'&&file instanceof File)?value:[];});protected readonly draftProblem=computed(()=>{const message=fileDraftProblem(this.rawDraft(),this.conditions(), this.uiDiagnostic_FileUpload);return message;});private onChange:(value:readonly File[])=>void=()=>{};private onTouched:()=>void=()=>{};private validatorChanged:()=>void=()=>{};private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;private readonly changeDetector=inject(ChangeDetectorRef);readonly selection=output<UploadSelection>();readonly uploadRequested=output<UploadRequest>();readonly cancelRequested=output<UploadIntent>();readonly removeRequested=output<UploadIntent>();
 protected readonly dragging=signal(false);protected readonly rejections=signal<UploadSelection['rejected']>([]);protected readonly selectionStatus=uiMessageState('');protected readonly disabledState=computed(()=>this.disabled()||this.formDisabled());protected readonly blocked=computed(()=>this.disabledState()||this.busy()||this.readonly());
 protected readonly conditions=computed(()=>uploadConditions({accept:this.accept(),maxBytes:this.maxBytes(),maxFiles:this.maxFiles(),multiple:this.multiple()}));
 protected readonly conditionText=computed(()=>{const value=this.conditions();return [value.accept?this.uiRuntimeText_FileUpload("uiFoundation.fileUpload.acceptedFormats",{formats:value.accept}):this.uiRuntimeText_FileUpload("uiFoundation.fileUpload.anyFormat"),value.maxBytes===null?this.uiRuntimeText_FileUpload("uiFoundation.fileUpload.noSizeLimit"):this.uiRuntimeText_FileUpload("uiFoundation.fileUpload.perFileLimit",{size:formatFileBytes(value.maxBytes,this.effectiveLocale())}),value.multiple?this.uiRuntimeText_FileUpload("uiFoundation.fileUpload.multipleSelectionsAllowed"):this.uiRuntimeText_FileUpload("uiFoundation.fileUpload.oneAtATime"),value.maxFiles===null?'':this.uiRuntimeText_FileUpload("uiFoundation.fileUpload.fileLimit",{count:value.maxFiles})].filter(Boolean).join(' ');});
 private sequence=0;private fileSequence=0;private nextAttempt():number{for(const item of this.items())this.sequence=Math.max(this.sequence,item.requestId);return ++this.sequence;}
 constructor(){effect(()=>{const value=this.value();if(value!==undefined)untracked(()=>this.writeValue(value));});effect(()=>{this.conditions();this.required();this.readonly();untracked(()=>this.validatorChanged());});}
 writeValue(value:unknown):void{this.draftEnabled.set(true);this.rawDraft.set(value);this.rejections.set([]);this.selectionStatus.set('');const picker=this.element.querySelector<HTMLInputElement>('input[type=file]');if(picker)picker.value='';this.validatorChanged();this.changeDetector.markForCheck();}
 registerOnChange(callback:(value:readonly File[])=>void):void{this.draftEnabled.set(true);this.onChange=callback;}registerOnTouched(callback:()=>void):void{this.onTouched=callback;}setDisabledState(disabled:boolean):void{this.formDisabled.set(disabled);this.changeDetector.markForCheck();}registerOnValidatorChange(callback:()=>void):void{this.validatorChanged=callback;}
 validate(control:AbstractControl):ValidationErrors|null{if(this.rejections().length)return {fileSelectionDraft:true};const problem=fileDraftProblem(control.value,this.conditions());if(problem)return {fileSelection:problem};return this.required()&&(!Array.isArray(control.value)||!control.value.length)?{required:true}:null;}
 protected leftUpload(event:FocusEvent):void{if(!this.element.contains(event.relatedTarget as Node|null))this.onTouched();}

 protected choose(event:Event):void {const element=event.target as HTMLInputElement;this.receive(Array.from(element.files??[]));element.value='';}
 protected dragOver(event:DragEvent):void {event.preventDefault();if(event.dataTransfer)event.dataTransfer.dropEffect=this.blocked()?'none':'copy';if(!this.blocked())this.dragging.set(true);}
 protected drop(event:DragEvent):void {event.preventDefault();this.dragging.set(false);if(event.dataTransfer)this.receive(Array.from(event.dataTransfer.files));}
 private receive(files:readonly File[]):void {if(this.blocked())return;const result=selectFiles(files,this.conditions(),this.existingCount()??this.items().length);this.rejections.set(result.rejected.map(item=>({...item})));const counts={accepted:result.files.length,rejected:result.rejected.length};this.selectionStatus.setMessage([() => this.uiRuntimeText_FileUpload("uiFoundation.fileUpload.filesAcceptedAcceptedFilesRejectedRejected", counts)]);if(!result.rejected.length){const draft=nextFileDraft(this.rawDraft(),result) as readonly File[];this.rawDraft.set(draft);this.onChange(draft);this.valueChange.emit(draft);}this.validatorChanged();this.changeDetector.markForCheck();this.selection.emit(result);const used=new Set(this.items().map(item=>item.id));for(const file of result.files){let id:string;do{id=this.controlId()+'-'+ ++this.fileSequence;}while(used.has(id));used.add(id);this.uploadRequested.emit({id,requestId:this.nextAttempt(),file});}}
 protected retry(intent:UploadIntent):void {if(this.disabledState()||this.readonly())return;const item=this.items().find(value=>value.id===intent.id&&value.requestId===intent.requestId);if(!item?.file||!['failed','cancelled','unknown'].includes(item.status))return;this.uploadRequested.emit({id:item.id,requestId:this.nextAttempt(),file:item.file});}
}

export { FileUpload as Dropzone, UploadList as AttachmentList };
export {
  selectFiles, matchesFile, uploadConditions, uploadProgress, uploadStatusLabel, formatFileBytes,
  type UploadConditions, type UploadSelection, type UploadEntry, type UploadRequest,
  type UploadIntent, type UploadRejection, type UploadRejectReason, type UploadStatus,
} from './media-model';
