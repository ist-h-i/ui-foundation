import {uiMessageState} from './locale';
import {injectUiMessageText as injectUiDiagnosticText} from './locale';
import {injectUiMessageText as injectUiRuntimeText} from './locale';
import {computed as uiLocaleComputed} from '@angular/core';
import {injectUiMessageText as injectUiAxisText,injectUiMessageText,injectUiLocale,UiStableMessagePipe} from './locale';
import {computed as localeComputed} from '@angular/core';
import {InjectionToken,Component,ChangeDetectionStrategy,DestroyRef,ElementRef,afterNextRender,effect,computed,input,output,signal,viewChild,inject} from '@angular/core';
import type {EChartsType} from 'echarts/core';
import {chartOptions,gaugeLayout,gaugeScaleLabels,chartPlotLayout} from './chart-options';
import {chartProblem,chartAxisProblem,chartLocaleProblem,chartPointRows,sparklineSummary,type ChartKind,type ChartSeries,type ChartAxis,type ChartSelection} from './specialist-model';
import {observeSpecialistScope,readSpecialistTheme} from './specialist-browser';
import {specialistStyles} from './specialist-style';
const loadChartEngine = new InjectionToken<() => Promise<Pick<typeof import('echarts/core'), 'init'>>>('UI chart engine', { factory: () => () => import('./chart-engine') });
@Component({imports:[UiStableMessagePipe],selector:'ui-chart',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,styles:specialistStyles,template:`
<figure style="margin:0" [attr.aria-label]="uiEffective_label()"><figcaption>{{uiEffective_label()}}</figcaption><div class="ui-specialist-plot-scroll" role="region" [attr.aria-label]="uiEffective_label()" tabindex="0" dir="ltr"><div #surface class="ui-specialist-surface" dir="ltr" aria-hidden="true" [style.pointer-events]="disabled()||busy()?'none':null"></div></div>
@if(loading()){<p role="status">{{'uiFoundation.chart.preparingTheChart' | uiStableMessage}}</p>}@if(problem()||renderError()){<p class="ui-specialist-error" role="alert">{{problem()||renderError()}}</p>}
@if(legend()&&!compact()){<fieldset [disabled]="disabled()||busy()||!!problem()"><legend>{{'uiFoundation.chart.legend' | uiStableMessage}}</legend>@for(item of series();track item.id){<label><input type="checkbox" [attr.aria-label]="('uiFoundation.chart.showSeriesForLabel' | uiStableMessage:{label:item.label})" [checked]="!hiddenSeries().includes(item.id)" (change)="toggleSeries(item.id,$event)">{{item.label}}</label>}</fieldset>}
<div class="ui-specialist-scroll" role="region" [attr.aria-label]="('uiFoundation.chart.dataForLabel' | uiStableMessage:{label:uiEffective_label()})" tabindex="0"><table class="ui-specialist-data-table" style="--ui-specialist-columns:5"><caption>{{'uiFoundation.chart.valuesAndSelectionForLabel' | uiStableMessage:{label:uiEffective_label()} }}</caption><thead><tr><th scope="col">{{'uiFoundation.chart.series' | uiStableMessage}}</th><th scope="col">{{'uiFoundation.chart.item' | uiStableMessage}}</th><th scope="col">{{'uiFoundation.chart.value' | uiStableMessage}}</th><th scope="col">{{'uiFoundation.chart.coordinates' | uiStableMessage}}</th><th scope="col">{{'uiFoundation.chart.selection' | uiStableMessage}}</th></tr></thead><tbody>@for(row of rows();track row.seriesId+'/'+row.point.id){<tr><th scope="row">{{row.seriesLabel}}</th><td [style.padding-inline-start]="indent(row.depth)">{{row.point.label}}</td>
 <td>
   @if(timeCell(row.point.value, 'value'); as valueTime){
     @if(valueTime.local){<bdi>{{valueTime.local}}</bdi><br>}
     <code dir="ltr" class="ui-specialist-hint">{{valueTime.raw}}</code>
   }
   @else{<ng-container>{{row.point.value===null?('uiFoundation.chart.unavailable' | uiStableMessage):numberText(row.point.value)}}</ng-container>}
 </td>
 <td>
   @if(timeCell(row.point.x, 'x'); as timeX){
     @if(timeX.local){<bdi>{{timeX.local}}</bdi><br>}
     <code dir="ltr" class="ui-specialist-hint">{{timeX.raw}}</code>
   }@else{<bdi>{{row.point.x??'—'}}</bdi>},
   @if(timeCell(row.point.y, 'y'); as timeY){
     @if(timeY.local){<bdi>{{timeY.local}}</bdi><br>}
     <code dir="ltr" class="ui-specialist-hint">{{timeY.raw}}</code>
   }@else{<bdi>{{row.point.y??'—'}}</bdi>}
 </td>
 <td><button type="button" [disabled]="disabled()||busy()||!!problem()" [attr.aria-pressed]="selected()?.seriesId===row.seriesId&&selected()?.pointId===row.point.id" (click)="select(row.seriesId,row.point.id)">{{'uiFoundation.chart.selectForLabel' | uiStableMessage:{label:row.point.label} }}</button></td></tr>}</tbody></table></div></figure>`})
export class Chart {
 private readonly uiDiagnostic_Chart=injectUiDiagnosticText();

 private readonly uiRuntimeText_Chart=injectUiRuntimeText();

 protected readonly uiText_Chart=injectUiMessageText();readonly numberOptions=input<Intl.NumberFormatOptions>();readonly dateTimeOptions=input<Intl.DateTimeFormatOptions>();readonly timeZone=input<string>();protected readonly effectiveNumberOptions=computed(()=>this.numberOptions()??this.uiLocaleDefaults().numberOptions);protected readonly presentation=computed(()=>({locale:this.effectiveLocale(),timeZone:this.timeZone()??this.uiLocaleDefaults().timeZone,numberOptions:this.effectiveNumberOptions(),dateTimeOptions:this.dateTimeOptions()??this.uiLocaleDefaults().dateTimeOptions}));private readonly uiAxisText=injectUiAxisText();
 protected readonly uiLocaleDefaults=injectUiLocale();readonly locale=input<string>();protected readonly effectiveLocale=localeComputed(()=>this.locale()??this.uiLocaleDefaults().locale);

 readonly label=input<string>();
 protected readonly uiEffective_label=uiLocaleComputed(()=>this.label()??this.uiText_Chart("uiFoundation.chart.chart"));readonly kind=input<ChartKind>('line');readonly series=input<readonly ChartSeries[]>([]);readonly xAxis=input<ChartAxis>();readonly yAxis=input<ChartAxis>();readonly legend=input(true);readonly hiddenSeries=input<readonly string[]>([]);readonly hiddenSeriesChange=output<readonly string[]>();readonly selected=input<ChartSelection|null>(null);readonly disabled=input(false);readonly busy=input(false);readonly compact=input(false);readonly selectionChange=output<ChartSelection>();
 readonly resolvedXAxis=computed<ChartAxis>(()=>this.xAxis()??{label:this.uiRuntimeText_Chart("uiFoundation.chart.item"),type:this.kind()==='scatter'?'value':'category'});readonly resolvedYAxis=computed<ChartAxis>(()=>this.yAxis()??{label:this.kind()==='heatmap'?this.uiRuntimeText_Chart("uiFoundation.chart.verticalCoordinate"):this.uiRuntimeText_Chart("uiFoundation.chart.value"),type:this.kind()==='heatmap'?'category':'value'});
 readonly problem=computed(()=>chartProblem(this.kind(),this.series(), this.uiDiagnostic_Chart)??chartAxisProblem(this.resolvedXAxis(),this.resolvedYAxis(),this.kind(), this.uiDiagnostic_Chart)??chartLocaleProblem(this.effectiveLocale(),this.presentation().timeZone,this.effectiveNumberOptions(),this.presentation().dateTimeOptions,this.resolvedXAxis().type==='time'||this.resolvedYAxis().type==='time', this.uiDiagnostic_Chart));readonly rows=computed(()=>chartProblem(this.kind(),this.series(), this.uiDiagnostic_Chart)?[]:chartPointRows(this.series()));readonly loading=signal(true);readonly renderError=uiMessageState<string | null>(null);private readonly loadEngine=inject(loadChartEngine);private readonly surface=viewChild.required<ElementRef<HTMLElement>>('surface');private readonly host=inject<ElementRef<HTMLElement>>(ElementRef);private readonly destroyRef=inject(DestroyRef);private chart:EChartsType|null=null;private destroyed=false;private stopScope:(()=>void)|null=null;
 constructor(){effect(()=>{this.kind();this.series();this.resolvedXAxis();this.resolvedYAxis();this.legend();this.hiddenSeries();this.selected();this.compact();this.disabled();this.busy();this.presentation();this.paint();});afterNextRender(()=>{void this.mount();});this.destroyRef.onDestroy(()=>{this.destroyed=true;this.stopScope?.();this.chart?.dispose();this.chart=null;});}
 private async mount():Promise<void>{try{const engine=await this.loadEngine();if(this.destroyed)return;this.chart=engine.init(this.surface().nativeElement,undefined,{renderer:'svg'});this.chart.on('legendselectchanged',(event:unknown)=>{if(this.disabled()||this.busy())return;const values=(event as {selected?:Record<string,boolean>}).selected;if(values)this.hiddenSeriesChange.emit(this.series().filter(item=>values[item.id]===false).map(item=>item.id));});this.chart.on('click',(event:unknown)=>{const data=event as {seriesId?:string;data?:{id?:string;applicationSeriesId?:string}};const seriesId=data.data?.applicationSeriesId??data.seriesId;if(seriesId&&data.data?.id)this.select(seriesId,data.data.id);});this.stopScope=observeSpecialistScope(this.host.nativeElement,()=>this.paint());this.paint();this.loading.set(false);}catch{if(!this.destroyed){this.loading.set(false);this.renderError.setMessage([() => this.uiRuntimeText_Chart("uiFoundation.chart.unableToRenderTheChartCheckTheDataTable")]);}}}
 private paint(): void {
   if (!this.chart || this.destroyed) return;
   if (this.problem()) { this.chart.clear(); return; }
   try {
     const surface = this.surface().nativeElement;
     const theme = readSpecialistTheme(this.host.nativeElement);
     const context = surface.ownerDocument.createElement('canvas').getContext('2d');
     if (context) context.font = `${theme.fontSize}px ${theme.font}`;
     const metrics = context?.measureText('Mg');
     const available = {
       width:surface.parentElement!.clientWidth, lineHeight:parseFloat(getComputedStyle(surface).lineHeight),
       measureText:context ? (label:string) => context.measureText(label).width : undefined,
       textHeight:metrics ? metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent : undefined,
     };
     const kind = this.kind(), x = this.resolvedXAxis(), y = this.resolvedYAxis();
     const series = this.series(), hidden = this.hiddenSeries();
     const visible = series.filter(item => !hidden.includes(item.id));
     const plotted = x.type === 'time' || y.type === 'time' ? visible : series;
     const plot = chartPlotLayout(kind, plotted, x, y, this.legend(), this.compact(), theme, available, this.presentation());
     const geometry = kind === 'gauge' ? {...available, width:plot.width} : available;
     surface.style.minInlineSize = plot.width > available.width ? `${plot.width}px` : '';
     let height = plot.height;
     if (kind === 'gauge') {
       const points = visible.flatMap(item => item.points.filter(point => point.value !== null));
       if (points.length) {
         const digits = Math.max(...points.map(point => [...this.numberText(point.value!)].length));
         const labels = gaugeScaleLabels(y.min ?? 0, y.max ?? 100, value => this.numberText(value));
         height = gaugeLayout(points.length, theme, geometry, digits, labels).height;
       }
     }
     surface.style.minBlockSize = height ? `${height}px` : '';
     this.chart.resize();
     this.chart.setOption(chartOptions(kind, series, x, y, this.legend(), this.selected(), theme,
       this.compact(), hidden, this.presentation(), geometry), {notMerge:true});
     this.renderError.set(null);
   } catch {
     this.renderError.setMessage([() => this.uiRuntimeText_Chart("uiFoundation.chart.unableToRenderTheChartCheckTheDataTable")]);
   }
 }
 numberText(value:number):string{try{return new Intl.NumberFormat(this.effectiveLocale(),this.effectiveNumberOptions()).format(value);}catch{return String(value);} }
 private readonly tableTime = computed(() => {
   const {locale, dateTimeOptions, timeZone} = this.presentation();
   if (!timeZone || this.problem()) return null;
   return new Intl.DateTimeFormat(locale, {...dateTimeOptions, timeZone});
 });
 protected timeCell(value: number | null | undefined, field: 'x' | 'y' | 'value') {
   if (value == null || this.compact()) return null;
   const kind = this.kind();
   if (kind !== 'scatter' && kind !== 'line' && kind !== 'area' && kind !== 'bar') return null;
   // Only scatter plots read the vertical coordinate from y.
   const axis = field === 'x' ? this.resolvedXAxis()
     : field === (kind === 'scatter' ? 'y' : 'value') ? this.resolvedYAxis() : null;
   if (axis?.type !== 'time') return null;
   const local = Number.isFinite(new Date(value).getTime()) ? this.tableTime()?.format(value) : undefined;
   return {raw:value, local};
 }
 indent(depth:number):string{return `calc(var(--ui-space-table-x) + var(--ui-space-control-gap) * ${depth})`;}
 toggleSeries(id:string,event:Event):void{if(this.disabled()||this.busy()||this.problem())return;const checked=(event.target as HTMLInputElement).checked;this.hiddenSeriesChange.emit(checked?this.hiddenSeries().filter(value=>value!==id):[...new Set([...this.hiddenSeries(),id])]);}
 select(seriesId:string,pointId:string):void{if(!this.disabled()&&!this.busy()&&!this.problem()&&this.rows().some(row=>row.seriesId===seriesId&&row.point.id===pointId))this.selectionChange.emit({seriesId,pointId});}
}
@Component({selector:'ui-sparkline',standalone:true,viewProviders:[{provide:loadChartEngine,useValue:()=>import('./sparkline-engine')}],imports:[Chart,UiStableMessagePipe],changeDetection:ChangeDetectionStrategy.OnPush,styles:[specialistStyles,`
.ui-sparkline-legend{display:flex;flex-wrap:wrap;gap:var(--ui-space-control-gap);list-style:none;margin-block:var(--ui-space-control-gap);padding:0}
.ui-sparkline-legend li{display:flex;align-items:center;gap:var(--ui-space-control-gap)}
.ui-sparkline-swatch{display:inline-block;flex:none;inline-size:var(--ui-size-icon);border-block-start:var(--ui-border-focus) solid var(--ui-color-action)}
.ui-sparkline-swatch[data-tone="1"]{border-color:var(--ui-color-success)}
.ui-sparkline-swatch[data-tone="2"]{border-color:var(--ui-color-danger)}
.ui-sparkline-swatch[data-tone="3"]{border-color:var(--ui-color-muted)}
`],template:`@if(series().length>1){<ul class="ui-sparkline-legend" [attr.aria-label]="'uiFoundation.sparkline.legend' | uiStableMessage">@for(item of series();track item.id;let index=$index){<li><span class="ui-sparkline-swatch" aria-hidden="true" [attr.data-tone]="index%4"></span><span>{{item.label}}</span></li>}</ul>}<ui-chart [locale]="effectiveLocale()" [numberOptions]="effectiveNumberOptions()" [label]="uiEffective_label()" kind="line" [series]="series()" [compact]="true" [legend]="false" [disabled]="disabled()" [busy]="busy()"/>@for(item of series();track item.id){<p>{{item.label}}: {{summary(item).delta===null?('uiFoundation.sparkline.comparisonUnavailable' | uiStableMessage):('uiFoundation.sparkline.delta' | uiStableMessage:{delta:numberText(summary(item).delta)})}} {{ 'uiFoundation.sparkline.missingCount' | uiStableMessage:{count:summary(item).missing} }}</p>}`})
export class Sparkline {
 protected readonly uiText_Sparkline=injectUiMessageText();readonly numberOptions=input<Intl.NumberFormatOptions>();protected readonly effectiveNumberOptions=computed(()=>this.numberOptions()??this.uiLocaleDefaults().numberOptions);numberText(value:number|null):string{return value===null?'':new Intl.NumberFormat(this.effectiveLocale(),this.effectiveNumberOptions()).format(value);}
 protected readonly uiLocaleDefaults=injectUiLocale();readonly locale=input<string>();protected readonly effectiveLocale=localeComputed(()=>this.locale()??this.uiLocaleDefaults().locale);
readonly label=input<string>();
 protected readonly uiEffective_label=uiLocaleComputed(()=>this.label()??this.uiText_Sparkline("uiFoundation.sparkline.compactTrendChart"));readonly series=input<readonly ChartSeries[]>([]);readonly disabled=input(false);readonly busy=input(false);summary(item:ChartSeries){return sparklineSummary(item.points);}}

export { chartKinds, chartPointRows, chartAxisProblem, chartProblem, chartLocaleProblem, sparklineSummary, type ChartKind, type ChartPoint, type ChartSeries, type ChartAxis, type ChartSelection, type ChartPointRow, type SparklineSummary } from './specialist-model';
