import {afterNextRender, ChangeDetectionStrategy, Component, computed, Directive, ElementRef, inject, Injector, input, signal} from '@angular/core';
import {ActionControl} from './action-control';
import {injectComponentMessageText} from './component-message-text';
import {messageTextFor} from './stable-messages';
import {playbackMessages} from './playback-messages';
import {sceneStart} from './playback-model';
import type {PlaybackController} from './playback';

type Key<T> = T extends `uiFoundation.playback.${infer K}` ? K : never;
function format(ms:number) {
  const total = Math.floor(ms);
  return [Math.floor(total/60000),Math.floor(total/1000)%60].map(x => String(x).padStart(2,'0')).join(':')
    + '.' + String(total%1000).padStart(3,'0');
}

@Component({
  selector:'ui-playback-controls',standalone:true,imports:[ActionControl],changeDetection:ChangeDetectionStrategy.OnPush,
  styles:[`
    :host { display:block; min-inline-size:0; color:var(--ui-color-text); overflow-wrap:anywhere; }
    .time,.timestamps,.actions,.transport,label {
      display:flex; flex-wrap:wrap; align-items:center; gap:var(--ui-space-control-gap);
    }
    .time,.actions,.actions button, input,select {font-size:var(--ui-text-small);}
    .time {font-variant-numeric:tabular-nums; color:var(--ui-color-muted);}
    .timestamps {align-items:baseline; row-gap:0;}
    [data-clock] {font-size:var(--ui-text-body); font-weight:var(--ui-weight-heading); color:var(--ui-color-text);}
    .seek {position:relative; display:grid; align-items:center; flex:1 1 var(--ui-size-grid-item); min-inline-size:0;}
    .seek-rail {display:none;}
    .time input {
      position:relative; box-sizing:border-box; inline-size:100%; min-inline-size:0; block-size:var(--ui-size-control);
      margin:0; accent-color:var(--ui-color-link); cursor:pointer;
    }
    .time input:focus-visible, [data-loop]:focus-visible {
      outline:var(--ui-border-focus) solid var(--ui-color-focus); outline-offset:var(--ui-border-focus-offset);
    }
    @media (forced-colors:none) {
      .time input {appearance:none; color:var(--ui-color-link); background:transparent;}
      .seek-rail {
        display:block; position:absolute; inset-inline:calc(var(--ui-size-icon) / 2);
        block-size:var(--ui-border-focus); background:var(--ui-color-border);
      }
      .seek-rail span {display:block; block-size:100%; background:var(--ui-color-link);}
      .seek:has(:disabled) .seek-rail span {background:var(--ui-color-muted);}
      .time input:disabled {color:var(--ui-color-muted); cursor:not-allowed;}
      .time input::-webkit-slider-thumb {
        appearance:none; inline-size:var(--ui-size-icon); block-size:var(--ui-size-icon);
        border:var(--ui-border-icon, var(--ui-border-control)) solid var(--ui-color-surface); border-radius:var(--ui-radius-pill); background:currentColor;
      }
      .time input::-moz-range-thumb {
        box-sizing:border-box; inline-size:var(--ui-size-icon); block-size:var(--ui-size-icon);
        border:var(--ui-border-icon, var(--ui-border-control)) solid var(--ui-color-surface); border-radius:var(--ui-radius-pill); background:currentColor;
      }
    }
    label {min-block-size:var(--ui-size-control);}
    .actions {margin-block-start:var(--ui-space-control-gap);}
    .actions > *, input,select {max-inline-size:100%; min-inline-size:0;}
    .transport button:not([data-play]) {padding:0; gap:0; min-inline-size:var(--ui-size-control);}
    .transport svg {inline-size:var(--ui-size-icon); block-size:var(--ui-size-icon); fill:currentColor;}
    [data-play] {padding-inline:var(--ui-space-control-gap); inline-size:max(calc(var(--ui-size-control) * 3),calc(var(--ui-text-small) * 5));}
    [data-loop] {inline-size:var(--ui-size-icon); block-size:var(--ui-size-icon); margin:0; accent-color:var(--ui-color-link);}
    [data-speed] {font-variant-numeric:tabular-nums;}
    input[type=number] {inline-size:calc(var(--ui-size-control) * 3);}
    .state {flex:1 1 calc(var(--ui-size-control) * 4); text-align:end; color:var(--ui-color-muted);}
    p {margin-block:var(--ui-space-control-gap); color:var(--ui-color-muted);}
    .disabled-reason {overflow-wrap:anywhere; font-weight:var(--ui-weight-control);}
    .disabled-reason:empty {margin:0;}
  `],
  template:`
  <div role="group" [attr.aria-label]="t('group')" [attr.aria-disabled]="blocked() ? 'true' : null" data-playback-controls>
    <p role="status" class="disabled-reason">{{disabledReason()?.trim()}}</p>
    <div class="time" dir="ltr">
      <span class="timestamps">
        <span data-clock>{{format(state().timeMs)}}</span>
        <span aria-hidden="true">/</span>
        <span>{{format(controller().duration())}}</span>
      </span>
      <span class="seek">
        <span class="seek-rail" aria-hidden="true"><span [style.width.%]="100 * state().timeMs / controller().duration()"></span></span>
        <input #slider type="range" [disabled]="blocked()" step="1" min="0" [max]="controller().duration()" [value]="round(state().timeMs)"
        [attr.aria-label]="t('seek')" [attr.aria-valuetext]="format(state().timeMs)" data-seek
        (pointerdown)="!blocked() && controller().pause()" (input)="!blocked() && seekFromSlider(slider)">
      </span>
    </div>
    <div class="actions">
      <div class="transport">
        <button uiAction emphasis="tertiary" data-stop [title]="t('start')" [disabled]="blocked()" (click)="controller().stop()">
          <svg uiActionIcon viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>
          <span class="ui-sr-only">{{t('start')}}</span>
        </button>
        <button uiAction emphasis="tertiary" data-reverse [title]="t('reverse')" [disabled]="blocked() || controller().media() || controller().reduced()" (click)="controller().play(-1)">
          <svg uiActionIcon viewBox="0 0 24 24"><path d="M19 4 5 12l14 8Z"/></svg>
          <span class="ui-sr-only">{{t('reverse')}}</span>
        </button>
        <button uiAction emphasis="primary" data-play [disabled]="blocked() || (controller().reduced() && !state().playing)"
          (click)="state().playing ? controller().pause() : controller().play()">
          <svg uiActionIcon viewBox="0 0 24 24"><path [attr.d]="state().playing?'M5 4h5v16H5zM14 4h5v16h-5z':'M5 4l14 8-14 8Z'"/></svg>
          {{t(state().playing?'pause':'play')}}
        </button>
      </div>
      @if(controller().document().scenes.length > 1){
        <div class="transport">
          <button uiAction emphasis="tertiary" [title]="t('prev')" (click)="jump(-1)" [disabled]="blocked() || index()===0">
            <svg uiActionIcon viewBox="0 0 24 24"><path d="M4 4h3v16H4zM20 4 8 12l12 8Z"/></svg>
            <span class="ui-sr-only">{{t('prev')}}</span>
          </button>
          <button uiAction emphasis="tertiary" [title]="t('next')" (click)="jump(1)" [disabled]="blocked() || index()===controller().document().scenes.length-1">
            <svg uiActionIcon viewBox="0 0 24 24"><path d="M17 4h3v16h-3zM4 4l12 8-12 8Z"/></svg>
            <span class="ui-sr-only">{{t('next')}}</span>
          </button>
        </div>
      }
      <span class="ui-select-control" dir="ltr"><select class="ui-field-control" data-speed [disabled]="blocked()" [attr.aria-label]="t('speed')" (change)="!blocked() && controller().setSpeed(+$any($event.target).value)">
        @for(rate of rates; track rate){<option [value]="rate" [selected]="rate===state().speed">{{rate}}×</option>}
      </select></span>
      @if (!controller().media()){
        <label><input type="checkbox" data-loop [disabled]="blocked()" [checked]="!!state().loop"
          (change)="!blocked() && loop($any($event.target).checked)">{{t('loop')}}</label>
      }
      <span class="state" role="status">{{controller().media()?t('media')+' · ':''}}{{controller().frame().scene.name}} · {{t(state().playing?(state().direction===1?'playing':'back'):'paused')}}</span>
    </div>
    @if (state().loop; as bounds) {
      <div class="actions">
        <label>{{t('from')}}<input class="ui-field-control" type="number" (keydown)="$event.key === 'Enter' && !$event.isComposing ? $event.preventDefault() : undefined" min="0" [disabled]="blocked()" #a [value]="bounds.startMs"></label>
        <label>{{t('to')}}<input class="ui-field-control" type="number" (keydown)="$event.key === 'Enter' && !$event.isComposing ? $event.preventDefault() : undefined" min="1" [disabled]="blocked()" #b [value]="bounds.endMs"></label>
        <button uiAction [disabled]="blocked()" (click)="range(a.valueAsNumber,b.valueAsNumber)">{{t('apply')}}</button>
        @if (invalid()){<span role="alert">{{t('invalid')}}</span>}
      </div>
    }
    @if(controller().reduced()){<p>{{t('reduced')}}</p>}
  </div>`,
})
export class PlaybackControls {
  readonly controller = input.required<PlaybackController>();
  /** Application-owned reason and recovery action. The owner also controls when playback pauses. */
  readonly disabledReason = input<string | null>(null);
  protected readonly blocked = computed(() => !!this.disabledReason()?.trim());
  private readonly text = messageTextFor<keyof typeof playbackMessages>(injectComponentMessageText(playbackMessages));
  protected readonly state = computed(() => this.controller().state());
  protected readonly index = computed(() => this.controller().document().scenes.indexOf(this.controller().frame().scene));
  protected readonly round = Math.round;
  protected readonly format = format;
  protected readonly rates = [0.25,0.5,1,1.5,2];
  protected readonly invalid = signal(false);
  protected t(key:Key<keyof typeof playbackMessages>) { return this.text(`uiFoundation.playback.${key}`); }
  private readonly injector = inject(Injector);
  private pendingSliderSync = false;

  protected seekFromSlider(slider:HTMLInputElement) {
    const controller = this.controller();
    // A second input can return to the pre-drag value in the same frame.
    // Angular then skips writing [value] even though the native thumb moved.
    // Attached media acknowledges seeks on its own clock.
    if (!controller.media() && !this.pendingSliderSync) {
      this.pendingSliderSync = true;
      afterNextRender(() => {
        this.pendingSliderSync = false;
        if (!slider.isConnected || this.controller().media()) return;
        const time = Math.round(this.state().timeMs);
        if (slider.valueAsNumber !== time) slider.valueAsNumber = time;
      }, {injector:this.injector});
    }
    controller.seek(slider.valueAsNumber);
  }

  protected loop(enabled:boolean) {
    this.invalid.set(false);
    this.controller().setLoop(enabled ? {startMs:0,endMs:this.controller().duration()} : null);
  }
  protected range(startMs:number,endMs:number) {
    try { this.controller().setLoop({startMs,endMs}); this.invalid.set(false); }
    catch { this.invalid.set(true); }
  }
  protected jump(delta:number) {
    const doc = this.controller().document();
    const next = doc.scenes[this.index()+delta];
    if (next) this.controller().seek(sceneStart(doc,next.id));
  }
}

/** A user gesture grants this scroller control. Layout-only events never regain control. */
@Directive({
  selector:'[uiPlaybackScroll]', standalone:true,
  host:{
    '(wheel)':'wheel()', '(pointerdown)':'take()', '(keydown)':'key($event)',
    '(scroll)':'read()', '(scrollend)':'end()',
  }
})
export class PlaybackScroll {
  readonly uiPlaybackScroll = input.required<PlaybackController>();
  private readonly host = inject(ElementRef<HTMLElement>);
  private owner?:PlaybackController;
  private lastWheel = -Infinity;
  protected wheel() {
    const now = performance.now();
    // Continued trackpad momentum must not regain ownership after a direct seek.
    if (now - this.lastWheel > 160) this.take();
    this.lastWheel = now;
  }
  protected take() {
    const el = this.host.nativeElement;
    if (el.scrollHeight <= el.clientHeight) return;
    this.owner = this.uiPlaybackScroll();
    this.owner.beginScroll(this);
  }
  protected key(e:KeyboardEvent) {
    const el = this.host.nativeElement;
    if (e.target!==el || e.defaultPrevented) return;
    if ((e.key==='Home'||e.key==='End') && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      if (el.scrollHeight<=el.clientHeight) return;
      // A boundary command has a known destination. A scroll event can be
      // coalesced or absent entirely when already at that boundary.
      e.preventDefault();
      this.take();
      const end=e.key==='End';
      el.scrollTo({top:end?el.scrollHeight:0,behavior:'instant'});
      this.owner?.scroll(this,end?1:0);
      this.releaseOwner();
      return;
    }
    if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key)) this.take();
  }
  protected read() {
    const el = this.host.nativeElement;
    if (this.owner === this.uiPlaybackScroll()) this.owner.scroll(this,el.scrollTop / (el.scrollHeight-el.clientHeight));
  }
  private releaseOwner() { this.owner?.endScroll(this); this.owner=undefined; }
  protected end() { this.releaseOwner(); this.lastWheel=-Infinity; }
  ngOnDestroy() { this.end(); }
}
