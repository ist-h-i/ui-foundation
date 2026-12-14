import { afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, DestroyRef, Directive, effect, ElementRef, inject, input, output, signal, untracked, viewChild } from '@angular/core';
import { focusBeforeHiding } from './focus';
import { gridAtWidth, layoutKeyword, layoutSpace, positiveInteger, type GridPlacement, type LayoutBreakpoint, type LayoutSpace } from './layout-model';
export type { GridPlacement, LayoutBreakpoint, LayoutSpace } from './layout-model';

const common=`:host{box-sizing:border-box;min-inline-size:0;max-inline-size:100%;color:var(--ui-color-text);font-family:var(--ui-font-body);font-size:var(--ui-text-body);line-height:var(--ui-leading-body);overflow-wrap:anywhere;}:host([hidden]){display:none!important;}`;
@Component({selector:'ui-container,ui-section',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 host:{'[style.max-inline-size]':'maximum()','[style.padding]':'inset()','[attr.data-align]':'align()','[attr.data-background]':'background()'},
 template:`@if(heading()){<div role="heading" [attr.aria-level]="headingLevel()" class="ui-container-heading">{{heading()}}</div>}<ng-content />`,
 styles:common+`:host{display:block;}:host([data-align="center"]){margin-inline:auto;}:host([data-align="end"]){margin-inline-start:auto;}:host([data-background="surface"]){background:var(--ui-color-surface);}:host([data-background="muted"]){background:var(--ui-color-background);}.ui-container-heading{font-size:var(--ui-text-section-title);font-weight:var(--ui-weight-heading);line-height:var(--ui-leading-heading);margin-block-end:var(--ui-space-field);}`})
export class Container {
 readonly maxWidth=input<'content'|'full'|number>('content');readonly padding=input<LayoutSpace>('normal');readonly align=input<'start'|'center'|'end'>('center');readonly background=input<'transparent'|'surface'|'muted'>('transparent');readonly heading=input('');readonly headingLevel=input<1|2|3|4|5|6>(2);
 protected readonly maximum=computed(()=>{const value=this.maxWidth();if(typeof value==='number'){if(!Number.isFinite(value)||value<=0)throw new Error('ui-container maxWidth must be positive.');return 'min(100%, '+value+'px)';}return value==='content'?'min(100%, var(--ui-size-content))':'100%';});protected readonly inset=computed(()=>layoutSpace(this.padding()));
}
@Component({selector:'ui-stack,ui-flex,ui-space',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 host:{'[attr.data-direction]':'direction()','[style.gap]':'resolvedGap()','[style.align-items]':'checkedAlign()','[style.justify-content]':'checkedJustify()','[style.flex-wrap]':'wrap() ? "wrap" : "nowrap"'},template:'<ng-content />',
 styles:common+`:host{display:flex;}:host([data-direction="vertical"]){flex-direction:column;}:host([data-direction="horizontal"]){flex-direction:row;}`})
export class Stack {readonly direction=input<'vertical'|'horizontal'>('vertical');readonly gap=input<LayoutSpace>('normal');readonly align=input<'stretch'|'start'|'center'|'end'|'baseline'>('stretch');readonly justify=input<'start'|'center'|'end'|'space-between'|'space-around'>('start');readonly wrap=input(true,{transform:booleanAttribute});protected readonly resolvedGap=computed(()=>layoutSpace(this.gap()));protected readonly checkedAlign=computed(()=>layoutKeyword(this.align(),['stretch','start','center','end','baseline'] as const,'ui-stack align'));protected readonly checkedJustify=computed(()=>layoutKeyword(this.justify(),['start','center','end','space-between','space-around'] as const,'ui-stack justify'));}
@Component({selector:'ui-grid',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 host:{'[style.grid-template-columns]':'"repeat("+resolved().columns+",minmax(0,1fr))"','[style.grid-template-rows]':'"repeat("+resolved().rows+",auto)"','[style.gap]':'resolvedGap() === "0" ? "0" : resolvedGap() === "var(--ui-space-control-gap)" ? "var(--ui-space-control-gap)" : resolvedGap() === "var(--ui-space-section)" ? "var(--ui-space-section)" : "var(--ui-space-field)"','[attr.data-columns]':'resolved().columns','[attr.data-rows]':'resolved().rows'},template:'<ng-content />',styles:common+`:host{display:grid;}`})
export class Grid {
 readonly columns=input(1);readonly rows=input(1);readonly gap=input<LayoutSpace>('normal');readonly breakpoints=input<readonly LayoutBreakpoint[]>([]);readonly width=signal(0);private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
 readonly resolved=computed(()=>gridAtWidth(this.width(),this.columns(),this.rows(),this.breakpoints()));protected readonly resolvedGap=computed(()=>layoutSpace(this.gap()));
 constructor(){let observer:ResizeObserver|undefined;const destroy=inject(DestroyRef);afterRenderEffect(()=>{this.columns();this.rows();this.breakpoints();this.gap();const update=()=>this.width.set(this.element.getBoundingClientRect().width);update();observer?.disconnect();observer=new ResizeObserver(update);observer.observe(this.element);});destroy.onDestroy(()=>observer?.disconnect());}
}
@Directive({selector:'[uiGridCell]',standalone:true,host:{'[style.grid-column]':'columnValue()','[style.grid-row]':'rowValue()','[style.min-inline-size]':'"0"'}})
export class GridCell {
 readonly column=input<number|null>(null);readonly row=input<number|null>(null);readonly columnSpan=input(1);readonly rowSpan=input(1);readonly placements=input<readonly GridPlacement[]>([]);private readonly grid=inject(Grid);
 private readonly placement=computed(()=>{const points=this.placements();if(points.some(p=>!Number.isFinite(p.minWidth)||p.minWidth<0||[p.column,p.row,p.columnSpan,p.rowSpan].some(n=>n!==undefined&&!positiveInteger(n)))||new Set(points.map(p=>p.minWidth)).size!==points.length)throw new Error('uiGridCell placements require positive indices/spans and unique nonnegative breakpoints.');return [...points].sort((a,b)=>b.minWidth-a.minWidth).find(point=>point.minWidth<=this.grid.width());});
 protected readonly columnValue=computed(()=>this.axis(this.placement()?.column??this.column(),this.placement()?.columnSpan??this.columnSpan(),this.grid.resolved().columns));
 protected readonly rowValue=computed(()=>this.axis(this.placement()?.row??this.row(),this.placement()?.rowSpan??this.rowSpan(),this.grid.resolved().rows));
 private axis(start:number|null,span:number,count:number):string {if(!positiveInteger(span)||start!==null&&!positiveInteger(start))throw new Error('uiGridCell requires positive cell indices and spans.');const first=start===null?'auto':Math.min(start,count);return first+' / span '+Math.min(span,start===null?count:count-(first as number)+1);}
}
@Component({selector:'ui-divider,ui-separator',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 host:{role:'separator','[attr.aria-orientation]':'orientation()','[attr.aria-label]':'label()||null','[attr.data-orientation]':'orientation()','[style.margin-block]':'orientation()==="horizontal"?space():"0"','[style.margin-inline]':'orientation()==="vertical"?space():"0"','[style.--ui-divider-style]':'checkedLineStyle()'},
 template:`@if(label()){<span aria-hidden="true">{{label()}}</span>}`,
 styles:common+`:host{display:flex;align-items:center;gap:var(--ui-space-control-gap);}:host::before,:host::after{content:'';flex:1;border-block-start:var(--ui-border-control) var(--ui-divider-style) var(--ui-color-border);}:host([data-orientation="vertical"]){align-self:stretch;flex-direction:column;}:host([data-orientation="vertical"])::before,:host([data-orientation="vertical"])::after{border-block-start:0;border-inline-start:var(--ui-border-control) var(--ui-divider-style) var(--ui-color-border);}`})
export class Divider {readonly orientation=input<'horizontal'|'vertical'>('horizontal');readonly label=input('');readonly lineStyle=input<'solid'|'dashed'|'dotted'>('solid');readonly spacing=input<LayoutSpace>('normal');protected readonly space=computed(()=>layoutSpace(this.spacing()));protected readonly checkedLineStyle=computed(()=>layoutKeyword(this.lineStyle(),['solid','dashed','dotted'] as const,'ui-divider lineStyle'));}
@Component({selector:'ui-spacer',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,host:{'aria-hidden':'true','[style.flex]':'grow()?"1 1 auto":"0 0 auto"','[style.inline-size]':'orientation()==="horizontal"?space():"0"','[style.block-size]':'orientation()==="vertical"?space():"0"'},template:'',styles:common+':host{display:block;}'})
export class Spacer {readonly orientation=input<'horizontal'|'vertical'>('vertical');readonly size=input<LayoutSpace>('normal');readonly grow=input(false,{transform:booleanAttribute});protected readonly space=computed(()=>layoutSpace(this.size()));}
export interface ScrollPosition {left:number;top:number}
@Component({selector:'ui-scroll-area',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`<div #viewport tabindex="0" role="region" [attr.aria-label]="label()" [style.block-size]="heightValue()" [attr.data-direction]="direction()" (scroll)="positionChange.emit(positionOf($event))"><ng-content /></div>`,styles:common+`:host{display:block;}div{box-sizing:border-box;max-inline-size:100%;overscroll-behavior:contain;}div[data-direction="both"]{overflow:auto;}div[data-direction="vertical"]{overflow-y:auto;overflow-x:hidden;}div[data-direction="horizontal"]{overflow-x:auto;overflow-y:hidden;}div:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset);}`})
export class ScrollArea {readonly label=input.required<string>();readonly direction=input<'both'|'vertical'|'horizontal'>('vertical');readonly height=input<number|'auto'|'viewport'>('viewport');readonly position=input<ScrollPosition|null>(null);readonly positionChange=output<ScrollPosition>();private readonly viewport=viewChild<ElementRef<HTMLElement>>('viewport');protected readonly heightValue=computed(()=>{const h=this.height();if(typeof h==='number'){if(!Number.isFinite(h)||h<=0)throw new Error('ui-scroll-area height must be positive.');return h+'px';}return h==='auto'?'auto':'var(--ui-size-table-viewport)';});constructor(){afterRenderEffect(()=>{const value=this.position(),element=this.viewport()?.nativeElement;if(value&&element){if(!Number.isFinite(value.left)||!Number.isFinite(value.top))throw new Error('ui-scroll-area position must be finite.');element.scrollTo({left:value.left,top:value.top,behavior:'instant'});}});}protected positionOf(event:Event):ScrollPosition {const element=event.currentTarget as HTMLElement;return {left:element.scrollLeft,top:element.scrollTop};}}
@Component({selector:'ui-sticky-region,ui-affix',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,host:{'[style.position]':'enabled()?"sticky":"static"','[style.top]':'edge()==="top"?offsetValue():null','[style.bottom]':'edge()==="bottom"?offsetValue():null','[class.ui-sticky-region--active]':'enabled()'},template:'<ng-content />',styles:common+`:host{display:block;}:host(.ui-sticky-region--active){background:var(--ui-color-surface);z-index:1;}`})
export class StickyRegion {readonly edge=input<'top'|'bottom'>('top');readonly offset=input<number|'page'>(0);readonly enabled=input(true,{transform:booleanAttribute});protected readonly offsetValue=computed(()=>{const offset=this.offset();if(offset==='page')return 'var(--ui-space-page)';if(!Number.isFinite(offset)||offset<0)throw new Error('ui-sticky-region offset must be nonnegative.');return offset+'px';});}
@Component({selector:'ui-aspect-ratio',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,host:{'[style.aspect-ratio]':'ratioValue()','[style.--ui-content-fit]':'checkedFit()'},template:'<ng-content />',styles:common+`:host{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);overflow:hidden;}`})
export class AspectRatio {readonly ratio=input(16/9);readonly fit=input<'contain'|'cover'|'fill'>('contain');protected readonly checkedFit=computed(()=>layoutKeyword(this.fit(),['contain','cover','fill'] as const,'ui-aspect-ratio fit'));protected readonly ratioValue=computed(()=>{if(!Number.isFinite(this.ratio())||this.ratio()<=0)throw new Error('ui-aspect-ratio ratio must be positive.');return this.ratio();});}
@Component({selector:'ui-responsive-visibility',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,host:{'[hidden]':'!visible()'},template:'<ng-content />',styles:common+':host{display:contents;}'})
export class ResponsiveVisibility {
 readonly minWidth=input(0);readonly maxWidth=input<number|null>(null);readonly widthContainer=input<HTMLElement|null>(null);readonly focusFallback=input<HTMLElement|null>(null);private readonly width=signal(0);private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
 readonly visible=computed(()=>{const min=this.minWidth(),max=this.maxWidth();if(!Number.isFinite(min)||min<0||max!==null&&(!Number.isFinite(max)||max<min))throw new Error('ui-responsive-visibility requires a nonnegative inclusive viewport interval.');return this.width()>=min&&(max===null||this.width()<=max);});
 constructor() {
  afterRenderEffect(onCleanup => {
   const container = this.widthContainer();
   const view = this.element.ownerDocument.defaultView;
   if (!view) return;
   if (container) {
    const observer = new ResizeObserver(entries => {
     const entry = entries[0];
     if (entry) this.width.set(entry.contentRect.width);
    });
    observer.observe(container);
    onCleanup(() => observer.disconnect());
   } else {
    const update = () => this.width.set(view.innerWidth);
    update();
    view.addEventListener('resize', update);
    onCleanup(() => view.removeEventListener('resize', update));
   }
  });
  effect(() => {
   const shown = this.visible(), fallback = this.focusFallback();
   if (!shown) untracked(() => focusBeforeHiding(this.element, fallback));
  });
 }
}
