import {ChangeDetectionStrategy,Component,computed,DestroyRef,inject} from '@angular/core';
import {ActionControl} from '../../.ui/generated/angular/action-control';
import {PlaybackController,PlaybackControls,PlaybackScroll} from '../../.ui/generated/angular/playback';

/** The four-second reference scene, with no clock or interpolation in the host. */
@Component({
  selector:'playback-clock-fixture', standalone:true, changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[PlaybackControls,PlaybackScroll,ActionControl],
  styles:`
    main {display:grid;grid-template-columns:minmax(0,1fr);gap:var(--ui-space-field);
      padding:var(--ui-space-page);max-inline-size:var(--ui-size-content);margin-inline:auto}
    h1 {font-size:var(--ui-text-heading);font-weight:var(--ui-weight-heading)}
    svg {inline-size:100%;color:var(--ui-color-action)}
    button {justify-self:start}
    [data-scroll] {block-size:calc(var(--ui-size-control) * 2);overflow:auto}
    [data-scroll] p {block-size:calc(var(--ui-size-control) * 2);margin:0}
  `,
  template:`
    <main lang="ja" [attr.data-time]="controller.frame().timeMs" [attr.data-playing]="controller.state().playing">
      <h1>4秒間の転送状況</h1>
      <p>転送済み <strong data-units>{{units()}}</strong> / 100 件</p>
      <svg viewBox="0 0 440 40" aria-hidden="true">
        <path d="M20 20H420" stroke="currentColor"/>
        <circle data-dot [attr.cx]="controller.frame().samples[0].value" cy="20" r="10" fill="currentColor"/>
      </svg>
      <ui-playback-controls [controller]="controller"/>
      <button uiAction data-middle (click)="controller.seek(2000)">2秒の位置へ</button>
      <div data-scroll tabindex="0" role="region" aria-label="スクロールで再生位置を変更" [uiPlaybackScroll]="controller">
        @for(step of [0,1,2,3,4];track step){<p>{{step}} 秒</p>}
      </div>
    </main>
  `,
})
export class PlaybackClockFixture {
  readonly controller = new PlaybackController({version:1,scenes:[{
    id:'transfer',name:'転送',durationMs:4000,tracks:[
      {id:'movement',name:'位置',target:'dot',property:'x',kind:'number',
        keys:[{timeMs:0,value:20},{timeMs:4000,value:420}]},
      {id:'amount',name:'件数',target:'count',property:'value',kind:'number',
        keys:[{timeMs:0,value:0},{timeMs:4000,value:100}]},
    ],
  }]});
  readonly units = computed(()=>{
    const value = this.controller.frame().samples[1].value;
    return typeof value === 'number' ? Math.round(value) : '—';
  });

  constructor() {
    inject(DestroyRef).onDestroy(()=>this.controller.destroy());
  }
}
