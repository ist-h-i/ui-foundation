import {afterRenderEffect, ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, signal, untracked, viewChild} from '@angular/core';
import {PlaybackController,PlaybackScroll} from '../../../.ui/generated/angular/playback';
import {StoryApp} from './site';
import {t} from './shell';

@Component({
  selector:'integration-animated-site',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[StoryApp,PlaybackScroll],
  styles:[`
    :host {display:block}
    .scrub {
      position:relative;display:flex;align-items:center;justify-content:center;gap:var(--ui-space-control-gap);
      padding:var(--ui-space-control-y) var(--ui-space-control-x);
      border-radius:var(--ui-radius-control);background:var(--ui-color-selected-surface);
      min-block-size:var(--ui-size-control);font-size:var(--ui-text-small);color:var(--ui-color-selected-text);
      text-wrap:balance;line-height:var(--ui-leading-control)
    }
    .scrub svg {
      flex:none;inline-size:var(--ui-size-icon);fill:none;stroke:var(--ui-color-link);
      stroke-width:var(--ui-border-icon,var(--ui-border-control));stroke-linecap:round;stroke-linejoin:round
    }
    .scrub [data-story-scroll] {position:absolute;inset:0;overflow-y:auto;scrollbar-width:thin;overscroll-behavior:contain}
    .scrub [data-story-scroll] div {block-size:100%}
    .scrub [data-story-scroll]::after {content:"";display:block;block-size:calc(var(--ui-size-control) * 8)}
    :focus-visible {outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset)}
  `],
  template:`
    <integration-site [diagram]="diagram()" (chapter)="seekChapter($event)">
      @if (showScroll()) {
        <div class="scrub">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l5-5 5 5M12 2v20m-5-5 5 5 5-5"/></svg>
          <span id="journey-help">{{t('ここをスクロールして水滴を動かす','Scroll here to move the drop')}}</span>
          <div #scroller data-story-scroll tabindex="0" role="region" aria-describedby="journey-help"
            [attr.aria-label]="t('図解の進み具合','Diagram progress')" [uiPlaybackScroll]="clock"><div></div></div>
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
    // The upgrade fixture also builds this adapter with the original x/y-based reader.
    return {progress,x:70+progress*3.23,y:65+Math.pow((progress-50)/50,2)*140};
  });
  private readonly story=viewChild.required(StoryApp);
  private readonly scroller=viewChild<ElementRef<HTMLElement>>('scroller');
  readonly showScroll=signal(!this.clock.reduced());

  seekChapter(index:number){
    this.clock.seek(index*2000);
    this.alignScroll(this.scroller()?.nativeElement);
  }

  private alignScroll(panel?:HTMLElement) {
    if(panel)panel.scrollTop=(panel.scrollHeight-panel.clientHeight)*this.clock.state().timeMs/this.clock.duration();
  }

  constructor(){
    effect(()=>{
      const reduced=this.clock.reduced();
      // Transfer focus before removing the panel. Leave all other reading positions alone.
      if(reduced && this.scroller()?.nativeElement===document.activeElement)this.story().focusChapter();
      this.showScroll.set(!reduced);
    });
    afterRenderEffect(()=>{
      const panel=this.scroller()?.nativeElement;
      // Reattach at the current chapter after reduced motion. Do not write
      // back on every clock tick while a user is scrolling.
      untracked(()=>this.alignScroll(panel));
    });
    inject(DestroyRef).onDestroy(()=>this.clock.destroy());
  }
}
