import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {Chart} from '../../../.ui/generated/angular/chart';
import type {ObservationChart} from './analysis';

// This file is copied only for the optional consumer. No specialist types flow back.
@Component({
  selector:'observation-chart',standalone:true,imports:[Chart],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`<ui-chart [label]="label()" [series]="series()" [selected]="selected()"
              (selectionChange)="pick()($event.pointId)"/>`
})
export class OptionalChart implements ObservationChart {
  readonly rows=input.required<readonly {timeMs:number;value:number|null}[]>();
  readonly selectedTime=input.required<number>();
  readonly label=input.required<string>();
  readonly pick=input.required<(key:string)=>void>();
  readonly series=computed(()=>[{id:'flow',label:this.label(),points:this.rows().map(point=>({
    id:String(point.timeMs),label:point.timeMs/1000+' s',value:point.value
  }))}]);
  readonly selected=computed(()=>({seriesId:'flow',pointId:String(this.selectedTime())}));
}
