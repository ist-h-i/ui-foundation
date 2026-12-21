import {ChangeDetectionStrategy, Component, computed, Directive, ElementRef, inject, input, signal} from '@angular/core';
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
    :host { display:block; min-inline-size:0; }
    .time,.actions {display:flex; flex-wrap:wrap; align-items:center; gap:var(--ui-space-control-gap);}
    .time {font-size:var(--ui-text-small); font-variant-numeric:tabular-nums; color:var(--ui-color-muted);}
    .time input {flex:1 1 calc(var(--ui-size-control) * 3); accent-color:var(--ui-color-action); min-inline-size:0; block-size:var(--ui-size-control);}
    label {display:flex; flex-wrap:wrap; align-items:center; gap:calc(var(--ui-space-control-gap) / 2);}
    .actions > *, input,select {max-inline-size:100%; min-inline-size:0; font-size:var(--ui-text-small);}
    input[type=number] {inline-size:calc(var(--ui-size-control) * 3);}
    .actions select.ui-field-control {inline-size:auto;}
    .actions button {padding-inline:var(--ui-space-control-gap);}
    .state {margin-inline-start:auto; color:var(--ui-color-muted);}
    p {margin-block:var(--ui-space-control-gap); color:var(--ui-color-muted);}
    .disabled-reason {overflow-wrap:anywhere; font-weight:var(--ui-weight-control);}
    .disabled-reason:empty {margin:0;}
  `],
  template:`
  <div role="group" [attr.aria-label]="t('group')" [attr.aria-disabled]="blocked() ? 'true' : null" data-playback-controls>
    <p role="status" class="disabled-reason">{{disabledReason()?.trim()}}</p>
    <div class="time" dir="ltr">
      <span data-clock>{{format(state().timeMs)}}</span>
      <input type="range" [disabled]="blocked()" step="1" min="0" [max]="controller().duration()" [value]="round(state().timeMs)"
        [attr.aria-label]="t('seek')" [attr.aria-valuetext]="format(state().timeMs)" data-seek
        (pointerdown)="!blocked() && controller().pause()" (input)="!blocked() && controller().seek($any($event.target).valueAsNumber)">
      <span>{{format(controller().duration())}}</span>
    </div>
    <div class="actions">
      <button uiAction data-stop [disabled]="blocked()" (click)="controller().stop()">{{t('start')}}</button>
      <button uiAction data-reverse [disabled]="blocked() || controller().media() || controller().reduced()" (click)="controller().play(-1)">{{t('reverse')}}</button>
      <button uiAction emphasis="primary" data-play [disabled]="blocked() || (controller().reduced() && !state().playing)"
        (click)="state().playing ? controller().pause() : controller().play()">{{t(state().playing?'pause':'play')}}</button>
      @if(controller().document().scenes.length > 1){
        <button uiAction (click)="jump(-1)" [disabled]="blocked() || index()===0">{{t('prev')}}</button>
        <button uiAction (click)="jump(1)" [disabled]="blocked() || index()===controller().document().scenes.length-1">{{t('next')}}</button>
      }
      <select class="ui-field-control" data-speed [disabled]="blocked()" [attr.aria-label]="t('speed')" (change)="!blocked() && controller().setSpeed(+$any($event.target).value)">
        @for(rate of rates; track rate){<option [value]="rate" [selected]="rate===state().speed">{{rate}}×</option>}
      </select>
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
