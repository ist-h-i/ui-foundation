import {computed as uiLocaleComputed} from '@angular/core';
import {injectUiMessageText,UiStableMessagePipe} from './locale';
import { afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, input, linkedSignal, output, signal, viewChild } from '@angular/core';
import { CopyButton } from './actions';
import { codePresentation, displayInteger } from './display-model';
import { displayStyles } from './display-style';
import { restoreFocus } from './focus';

/** The complete text remains in the DOM. Expansion changes its visual clipping. */
@Component({selector:'ui-read-more,ui-truncated-text',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 host:{tabindex:'-1'},
 template:`<div #content class="ui-read-content" [id]="controlId()" [attr.data-expanded]="expansion()" [style.--ui-read-lines]="lineCount()">{{text()}}</div>@if(overflow()){<button type="button" data-read-toggle [attr.aria-expanded]="expansion()" [attr.aria-controls]="controlId()" (click)="toggle()">{{expansion()?uiEffective_collapseLabel():uiEffective_expandLabel()}}</button>}`,
 styles:[displayStyles,`:host{display:block;}.ui-read-content{white-space:pre-wrap;overflow-wrap:anywhere;}.ui-read-content[data-expanded="false"]{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--ui-read-lines);overflow:hidden;}button{margin-block-start:var(--ui-space-control-gap);}`]})
export class ReadMore {
 protected readonly uiText_ReadMore=injectUiMessageText();
 readonly controlId=input.required<string>();readonly text=input.required<string>();readonly lines=input(3);readonly expanded=input(false,{transform:booleanAttribute});readonly expandedChange=output<boolean>();readonly expandLabel=input<string>();
 protected readonly uiEffective_expandLabel=uiLocaleComputed(()=>this.expandLabel()??this.uiText_ReadMore("uiFoundation.readMore.showFullText"));readonly collapseLabel=input<string>();
 protected readonly uiEffective_collapseLabel=uiLocaleComputed(()=>this.collapseLabel()??this.uiText_ReadMore("uiFoundation.readMore.collapse"));
 protected readonly expansion=linkedSignal(()=>this.expanded());protected readonly overflow=signal(false);protected readonly lineCount=computed(()=>displayInteger(this.lines(),'ReadMore lines',1,100));
 private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;private readonly content=viewChild<ElementRef<HTMLElement>>('content');private observed:HTMLElement|null=null;private observer:ResizeObserver|null=null;
 constructor(){
  effect(()=>{if(!this.controlId().trim()||!this.uiEffective_expandLabel().trim()||!this.uiEffective_collapseLabel().trim())throw new Error('ReadMore needs an ID and action labels.');this.lineCount();});
  afterRenderEffect(()=>{this.text();this.lineCount();this.expansion();const content=this.content()?.nativeElement;if(!content)return;if(content!==this.observed){this.observer?.disconnect();this.observed=content;this.observer=new ResizeObserver(()=>this.measure());this.observer.observe(content);}this.measure();});
  inject(DestroyRef).onDestroy(()=>this.observer?.disconnect());
 }
 private measure():void{const element=this.content()?.nativeElement;if(!element||!element.clientWidth)return;const line=parseFloat(getComputedStyle(element).lineHeight);const over=Number.isFinite(line)&&element.scrollHeight>line*this.lineCount()+1;if(!over&&this.overflow()&&this.element.ownerDocument.activeElement===this.element.querySelector(':scope > [data-read-toggle]'))restoreFocus(this.element);this.overflow.set(over);}
 protected toggle():void{this.expansion.update(value=>!value);this.expandedChange.emit(this.expansion());}
}

@Component({selector:'ui-code-block',standalone:true,imports:[CopyButton,UiStableMessagePipe],changeDetection:ChangeDetectionStrategy.OnPush,
 template:`<div class="ui-code-heading"><span>{{language()||('uiFoundation.codeBlock.text' | uiStableMessage)}}</span>@if(copyable()){<ui-copy-button [text]="presentation().text" [label]="uiEffective_copyLabel()" [durationSeconds]="copyDurationSeconds()" (copied)="copied.emit()" (failed)="copyFailed.emit($event)" />}</div>@if(presentation().error){<p class="ui-code-error" role="status">{{'uiFoundation.codeBlock.formatFailed' | uiStableMessage}}</p>}<div class="ui-code-viewport" tabindex="0" role="region" [attr.aria-label]="uiEffective_label()" [attr.data-wrap]="wrap()"><pre [attr.dir]="direction()"><code [attr.class]="languageClass()" [style.--ui-code-number-digits]="numberDigits()">@for(line of sourceLines();track $index){<span class="ui-code-line" [attr.data-numbers]="lineNumbers()">@if(lineNumbers()){<span class="ui-code-numbers" aria-hidden="true">{{$index+1}}</span>}<span class="ui-code-text">{{line}}</span></span>}</code></pre></div>`,
 styles:[displayStyles,`:host{display:block;}.ui-code-heading > ui-copy-button {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.ui-code-heading{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--ui-space-control-gap);padding-block-end:var(--ui-space-control-gap);overflow-wrap:anywhere;}.ui-code-viewport{overflow:auto;background:var(--ui-color-background);border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-control);max-inline-size:100%;}pre{margin:0;padding:var(--ui-space-field);font-family:var(--ui-font-code);font-size:var(--ui-text-small);line-height:var(--ui-leading-body);color:var(--ui-color-text);}code,.ui-code-numbers{font:inherit;}code{display:block;min-inline-size:0;white-space:normal;}.ui-code-line{display:grid;grid-template-columns:minmax(0,1fr);align-items:start;min-block-size:1lh;}.ui-code-line[data-numbers="true"]{grid-template-columns:calc(var(--ui-code-number-digits)*1ch) minmax(0,1fr);column-gap:var(--ui-space-field);}.ui-code-numbers{text-align:end;white-space:pre;color:var(--ui-color-muted);user-select:none;}.ui-code-text{min-inline-size:0;white-space:pre;}[data-wrap="true"] .ui-code-text{white-space:pre-wrap;overflow-wrap:anywhere;}.ui-code-error{color:var(--ui-color-danger);background:var(--ui-color-error-surface);padding:var(--ui-space-control-gap);}`]})
export class CodeBlock {
 protected readonly uiText_CodeBlock=injectUiMessageText();
 readonly source=input.required<string>();readonly language=input('');readonly label=input<string>();
 protected readonly uiEffective_label=uiLocaleComputed(()=>this.label()??this.uiText_CodeBlock("uiFoundation.codeBlock.code"));readonly format=input<'preserve'|'json'>('preserve');readonly indent=input(2);readonly formatter=input<((source:string,language:string)=>string)|null>(null);readonly lineNumbers=input(false,{transform:booleanAttribute});readonly copyable=input(true,{transform:booleanAttribute});readonly copyLabel=input<string>();
 protected readonly uiEffective_copyLabel=uiLocaleComputed(()=>this.copyLabel()??this.uiText_CodeBlock("uiFoundation.codeBlock.copyCode"));readonly copyDurationSeconds=input(3);readonly wrap=input(true,{transform:booleanAttribute});readonly direction=input<'ltr'|'rtl'|'auto'>('ltr');readonly copied=output<void>();readonly copyFailed=output<unknown>();
 protected readonly checkedLanguage=computed(()=>{const value=this.language();if(value==null||value==='')return '';if(typeof value!=='string'||!/^[a-zA-Z0-9_+-]+$/.test(value))throw new Error('CodeBlock needs a simple language identifier.');return value;});protected readonly presentation=computed(()=>codePresentation(this.source(),this.checkedLanguage(),this.format(),this.indent(),this.formatter()));protected readonly sourceLines=computed(()=>this.presentation().text.split('\n'));protected readonly numberDigits=computed(()=>String(this.sourceLines().length).length);protected readonly languageClass=computed(()=>this.checkedLanguage()?'language-'+this.checkedLanguage():null);
 private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
 constructor(){effect(()=>{if(!this.uiEffective_label().trim())throw new Error('CodeBlock needs a region label.');this.checkedLanguage();displayInteger(this.indent(),'CodeBlock indent',0,8);if(!this.copyable()&&this.element.querySelector(':scope > .ui-code-heading > ui-copy-button')?.contains(this.element.ownerDocument.activeElement))restoreFocus(this.element.querySelector<HTMLElement>(':scope > .ui-code-viewport'));});}
}
@Component({selector:'code[uiInlineCode]',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:'<ng-content />',
 styles:`:host{font-family:var(--ui-font-code);font-size:var(--ui-text-small);color:var(--ui-color-text);background:var(--ui-color-background);padding-inline:var(--ui-space-control-gap);border-radius:var(--ui-radius-control);overflow-wrap:anywhere;}:host([hidden]){display:none;}`})
export class InlineCode {}

let watermarkPatternSerial=0;
export type WatermarkPosition='top-start'|'top-center'|'top-end'|'center-start'|'center'|'center-end'|'bottom-start'|'bottom-center'|'bottom-end';
/** Decorative overlay. This component supplies no security or copy-protection guarantee. */
@Component({selector:'ui-watermark',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 template:`<ng-content /><div class="ui-watermark-layer" aria-hidden="true" [style.opacity]="opacityValue()" [attr.data-position]="position()"><span #tile class="ui-watermark-tile" [style.inline-size]="widthValue()" [style.block-size]="heightValue()"></span>@if(repeat()&&dimensions();as size){<svg class="ui-watermark-pattern" width="100%" height="100%" aria-hidden="true" focusable="false"><defs><pattern [id]="patternId()" patternUnits="userSpaceOnUse" [attr.width]="size.width" [attr.height]="size.height"><text [attr.x]="size.width/2" [attr.y]="size.height/2" text-anchor="middle" dominant-baseline="middle">{{content()}}</text></pattern></defs><rect width="100%" height="100%" [attr.fill]="'url(#'+patternId()+')'" /></svg>}@else if(!repeat()){<span class="ui-watermark-single">{{content()}}</span>}</div>`,
 styles:[displayStyles,`:host{display:block;position:relative;}.ui-watermark-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1;display:flex;align-items:center;justify-content:center;}.ui-watermark-tile{position:absolute;inset:0;visibility:hidden;pointer-events:none;}.ui-watermark-pattern{position:absolute;inset:0;display:block;color:var(--ui-color-muted);}text{font-family:var(--ui-font-body);font-size:var(--ui-text-small);font-weight:var(--ui-weight-control);fill:currentColor;}.ui-watermark-single{padding:var(--ui-space-control-gap);max-inline-size:100%;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--ui-color-muted);font-weight:var(--ui-weight-control);}[data-position^="top"]{align-items:flex-start;}[data-position^="bottom"]{align-items:flex-end;}[data-position$="start"]{justify-content:flex-start;}[data-position$="end"]{justify-content:flex-end;}`]})
export class Watermark {
 readonly controlId=input.required<string>();readonly content=input.required<string>();readonly repeat=input(true,{transform:booleanAttribute});readonly position=input<WatermarkPosition>('center');readonly opacity=input<number|null>(null);readonly tileWidth=input<number|null>(null);readonly tileHeight=input<number|null>(null);
 private readonly patternSerial=++watermarkPatternSerial;protected readonly patternId=computed(()=>{const id=this.controlId();if(typeof id!=='string'||!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(id))throw new Error('Watermark needs a simple ID.');return id+'-pattern-'+this.patternSerial;});
 protected readonly dimensions=signal<{width:number;height:number}|null>(null);protected readonly opacityValue=computed(()=>{const value=this.opacity();if(value===null)return 'var(--ui-opacity-watermark)';if(!Number.isFinite(value)||value<0||value>1)throw new RangeError('Watermark opacity must be between 0 and 1.');return value;});protected readonly widthValue=computed(()=>{const value=this.tileWidth();if(value===null)return 'var(--ui-size-grid-item)';if(!Number.isFinite(value)||value<=0)throw new RangeError('Watermark tile size must be positive.');return value+'px';});protected readonly heightValue=computed(()=>{const value=this.tileHeight();if(value===null)return 'calc(var(--ui-size-avatar)*2)';if(!Number.isFinite(value)||value<=0)throw new RangeError('Watermark tile size must be positive.');return value+'px';});
 private readonly tile=viewChild<ElementRef<HTMLElement>>('tile');private observed:HTMLElement|null=null;private observer:ResizeObserver|null=null;
 constructor(){effect(()=>{if(!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(this.controlId())||!this.content().trim())throw new Error('Watermark needs a simple unique ID and content.');this.opacityValue();this.widthValue();this.heightValue();});
  afterRenderEffect(()=>{this.tileWidth();this.tileHeight();const tile=this.tile()?.nativeElement;if(!tile)return;if(tile!==this.observed){this.observer?.disconnect();this.observed=tile;this.observer=new ResizeObserver(()=>this.measure());this.observer.observe(tile);}this.measure();});inject(DestroyRef).onDestroy(()=>this.observer?.disconnect());
 }
 private measure():void{const tile=this.tile()?.nativeElement;if(!tile)return;const {width,height}=tile.getBoundingClientRect();if(width<=0||height<=0)return;const previous=this.dimensions();if(previous?.width!==width||previous?.height!==height)this.dimensions.set({width,height});}
}
