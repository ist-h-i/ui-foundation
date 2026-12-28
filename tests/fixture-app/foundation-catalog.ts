import { ActionControl } from '../../.ui/generated/angular/action-control';
import {ChangeDetectionStrategy,Component,computed,signal,viewChild,viewChildren} from '@angular/core';
import {FormControl,ReactiveFormsModule} from '@angular/forms';
import {toSignal} from '@angular/core/rxjs-interop';
import {
  provideUiLocale, UiLocaleScope, UiStableMessagePipe, type UiLocaleOptions, FieldControl, FormField,
} from '../../.ui/generated/angular/core';
import { Slider, RangeSlider, Knob, Rating, NumberInput } from '../../.ui/generated/angular/form-controls';
import { Listbox, ListChoiceTemplate } from '../../.ui/generated/angular/selection';
import { DataGrid, type TableEditableColumn } from '../../.ui/generated/angular/advanced-table';
import { DateRangePicker, type DateRange } from '../../.ui/generated/angular/date-controls';
import { TextInput } from '../../.ui/generated/angular/forms';
import {ProfileSpecimens} from './foundation-profile-specimens';
import {CvaSpecimens} from './foundation-cva-specimens';
import {RawForms} from './foundation-raw-forms';
import {NewForms} from './foundation-new-forms';
import {Dir} from '@angular/cdk/bidi';
import {BidiProbe} from './foundation-bidi-probe';

export const locale=signal<UiLocaleOptions>({locale:'ja-JP',dateInputFormat:'dd/MM/yyyy',timeZone:'Asia/Tokyo'});
@Component({selector:'fixture-app',standalone:true,providers:[provideUiLocale(locale)],imports:[ActionControl,RawForms,BidiProbe,Dir,ReactiveFormsModule,UiLocaleScope,UiStableMessagePipe,Slider,RangeSlider,Knob,Rating,Listbox,ListChoiceTemplate,DataGrid,DateRangePicker,NumberInput,TextInput,NewForms,CvaSpecimens,ProfileSpecimens,FormField,FieldControl],changeDetection:ChangeDetectionStrategy.OnPush,
template:`<main [uiLocale]="{}" [attr.data-ui-profile]="profile()"><h1>共通基盤の実操作検証</h1><span id="bidi-root" bidiProbe></span><div class="catalog-actions"><label>外部入力<input class="ui-field-control" id="outside"></label><button uiAction id="reset-range" (click)="range.reset(initialRange)">期間をリセット</button></div>
<section id="range-case"><ui-date-range-picker controlId="dates" label="期間" [formControl]="range" [months]="1" [readonly]="readonly()"/><output id="range-value">{{json(rangeValue())}}</output><output id="range-status">{{rangeStatus()}}</output></section>
<section id="root-locale"><ui-number-input controlId="number-root" label="金額" [formControl]="number" step="any" [fractionDigits]="overrideDigits()" [grouping]="overrideGrouping()"/></section>
<ui-form-field controlId="reflow-draft" label="下書き本文" labelPosition="above" [required]="draftRequired()"><textarea uiFieldControl></textarea></ui-form-field>
@if(showScope()){<section id="scope" [uiLocale]="scope()"><span id="scope-message" bidiProbe>{{'uiFoundation.searchInput.search' | uiStableMessage}}</span><ui-number-input controlId="number-scope" label="App label" [formControl]="scopeNumber" step="any"/><ui-number-input controlId="number-explicit" label="Explicit" [formControl]="explicitNumber" step="any" locale="en-US"/></section>
}<section id="external-scope" dir="ltr" lang="fr" [uiLocale]="scope()"><span id="bidi-external" bidiProbe>{{'uiFoundation.searchInput.search' | uiStableMessage}}</span></section>
<section [attr.data-ui-profile]="profile()==='guided'?'dense':'guided'"><ui-text-input controlId="nested-input" label="Nested" [formControl]="text"/></section>
<section id="bidi-native-parent" [attr.dir]="nativeDirection()">@if(showBidiScope()){<section id="bidi-dynamic-scope" [uiLocale]="{direction:'rtl'}"><span id="bidi-native" bidiProbe></span></section>}</section><section id="bidi-parent-dir" [dir]="parentDirection()"><section [uiLocale]="{direction:'rtl'}"><span id="bidi-parent" bidiProbe></span></section></section><span id="bidi-sibling" bidiProbe></span><section id="locale-validation"><ui-slider controlId="locale-slider" label="App slider" [value]="101"/><ui-range-slider controlId="locale-range" label="App range" [value]="{start:50,end:10}"/><ui-knob controlId="locale-knob" label="App knob" [value]="101"/><ui-rating controlId="locale-rating" label="App rating" [value]="6"/><ui-listbox controlId="locale-list" label="App list" [multiple]="true" [maxSelected]="1" [options]="localeChoices" [formControl]="localeList">
  <ng-template uiListChoice let-option let-selected="selected">
    @if (selected) { <strong><bdi>{{option.label}}</bdi></strong> }
    @else { <bdi>{{option.label}}</bdi> }
  </ng-template>
</ui-listbox><ui-data-grid gridId="locale-grid" caption="App grid" keyField="id" [rows]="localeRows" [columns]="localeColumns" [editable]="true"/></section><new-forms/><cva-specimens/><profile-specimens/><raw-forms/></main>`,styles:`main{max-inline-size:var(--ui-size-content);margin-inline:auto;padding:var(--ui-space-page);min-inline-size:0;font-family:var(--ui-font-body);font-size:var(--ui-text-body);line-height:var(--ui-leading-body);background:var(--ui-color-background);color:var(--ui-color-text);}section{padding-block:var(--ui-space-section);min-inline-size:0;}output{display:block;overflow-wrap:anywhere;}.catalog-actions{align-items:end;margin-block-end:0;}.catalog-actions>label{display:grid;min-inline-size:0;gap:var(--ui-space-control-gap);}`})
export class FoundationCatalog{
readonly draftRequired = signal(false);
readonly localeList = new FormControl<readonly string[]>(['a', 'b'], {nonNullable:true});
readonly localeChoices=[{value:'a',label:'App A'},{value:'b',label:'App B'}];readonly localeRows=[{id:1,quantity:1}];readonly localeColumns:readonly TableEditableColumn<{id:number;quantity:number}>[]=[{id:'quantity',field:'quantity',header:'App quantity',type:'number',required:true}];
readonly nativeDirection=signal<'ltr'|'rtl'|undefined>(undefined);readonly parentDirection=signal<'ltr'|'rtl'>('ltr');readonly showBidiScope=signal(true);readonly bidiProbes=viewChildren(BidiProbe);
readonly profile=signal<'guided'|'dense'>('guided');readonly showScope=signal(true);readonly overrideDigits=signal<number|undefined>(undefined);readonly overrideGrouping=signal<boolean|undefined>(undefined);readonly readonly=signal(false);readonly scope=signal<UiLocaleOptions>({locale:'de-DE',direction:'rtl',translate:request=>request.id==='uiFoundation.searchInput.search'?'Find scoped':undefined});
readonly initialRange:DateRange={start:'2026-02-01',end:'2026-02-07'};readonly range=new FormControl<DateRange|null>(this.initialRange);readonly number=new FormControl<number|null>(1234.5);readonly scopeNumber=new FormControl<number|null>(1234.5);readonly explicitNumber=new FormControl<number|null>(1234.5);readonly text=new FormControl('draft');
readonly rangeValue=toSignal(this.range.valueChanges,{initialValue:this.range.value});readonly rangeStatus=toSignal(this.range.statusChanges,{initialValue:this.range.status});
readonly profileSpecimens=viewChild.required(ProfileSpecimens);readonly rawForms=viewChild.required(RawForms);readonly specimens=viewChild.required(CvaSpecimens);readonly newForms=viewChild.required(NewForms);readonly dateRange=viewChild(DateRangePicker);readonly rootLocale=locale;json(value:unknown):string{return JSON.stringify(value);}
}
