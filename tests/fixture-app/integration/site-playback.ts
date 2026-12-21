import {ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, signal, viewChild} from '@angular/core';
import {PlaybackController,PlaybackScroll} from '../../../.ui/generated/angular/playback';
import {StoryApp} from './site';
import {t} from './shell';

@Component({
  selector:'integration-animated-site',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[StoryApp,PlaybackScroll],
  styles:[`
    :host {display:block}
    p {margin:0}
    .scrub {block-size:calc(var(--ui-size-control) * 2);overflow:auto;overscroll-behavior:contain;border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-control)}
    .scrub div {block-size:calc(var(--ui-size-control) * 2);display:grid;align-items:center;padding-inline:var(--ui-space-field)}
    :focus-visible {outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset)}
  `],
  template:`
    <integration-site #story [diagram]="diagram()" (chapter)="clock.seek($event*2000)">
      @if (showScroll()) {
        <p>{{t('下の領域をスクロールすると図の水滴が移動します。','Scroll inside this panel to move the drop in the diagram.')}}</p>
        <div #scroller class="scrub" data-story-scroll tabindex="0" role="region"
          [attr.aria-label]="t('図解の進み具合','Diagram progress')" [uiPlaybackScroll]="clock">
          @for(part of story.chapters;track part.id){<div>{{part.heading}}</div>}
        </div>
      }
    </integration-site>
  `
})
export class AnimatedStoryApp {
  readonly t=t;
  readonly clock=new PlaybackController({version:1,scenes:[{id:'water',name:'Water',durationMs:4000,tracks:[
      {id:'distance',name:'Distance',target:'water',property:'progress',kind:'number',
        keys:[{timeMs:0,value:0},{timeMs:4000,value:100}]},
    ]}]});
  readonly diagram=computed(()=>{
    const progress=Math.round(Number(this.clock.frame().samples[0].value));
    return {progress,x:70+progress*3.23,y:65+Math.pow((progress-50)/50,2)*140};
  });
  private readonly story=viewChild.required(StoryApp);
  private readonly scroller=viewChild<ElementRef<HTMLElement>>('scroller');
  readonly showScroll=signal(!this.clock.reduced());

  constructor(){
    effect(()=>{
      const reduced=this.clock.reduced();
      // Transfer focus before removing the panel. Leave all other reading positions alone.
      if(reduced && this.scroller()?.nativeElement===document.activeElement)this.story().focusChapter();
      this.showScroll.set(!reduced);
    });
    inject(DestroyRef).onDestroy(()=>this.clock.destroy());
  }
}
