import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef,
  inject, Injector, input, isSignal, linkedSignal, output, type Signal, signal,
} from '@angular/core';
import {ActionControl} from './action-control';
import {InteractionSession, type InteractionCancelReason} from './interaction-model';
import type {PlaybackScene, PlaybackTrack} from './playback-model';
import {keyEditApplied, type PlaybackEdit} from './playback-editor-model';
import {editorStyles, injectEditorText, type PlaybackKeySelection} from './playback-editor-shared';

interface Drag extends PlaybackKeySelection {
  readonly handle: HTMLButtonElement;
  readonly pointer: number;
  readonly id: number;
  readonly anchor: number;
  readonly left: number;
  readonly multiple: boolean;
  readonly scene: PlaybackScene;
  readonly session: object|string;
  readonly position: number;
}

const rowCount = 5;
const keyCount = 100;

/** Keep long tracks accessible using the inspector and render a bounded slice around the cursor. */
function sliceAt(track: PlaybackTrack, t: number) {
  if (track.keys.length <= keyCount) return track.keys;
  let lo = 0, hi = track.keys.length;
  while (lo < hi) {
    const mid = Math.floor((hi + lo) / 2);
    if (track.keys[mid].timeMs < t) lo = mid + 1;
    else hi = mid;
  }
  const start = Math.max(0,Math.min(lo - keyCount / 2, track.keys.length - keyCount));
  return track.keys.slice(start, start + keyCount);
}

@Component({
  selector: 'ui-playback-timeline', standalone: true, imports: [ActionControl],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {'(window:blur)':'cancel("blur")', '(window:pagehide)':'cancel("blur")',
         '(document:visibilitychange)':'visibility()'},
  styles: [editorStyles, `
    .scroll { overflow-x: auto; overscroll-behavior-inline: contain; padding-block-end: var(--ui-space-control-gap); }
    .axis { box-sizing: border-box; padding-inline: calc(var(--ui-size-control) / 2 + var(--ui-space-control-gap));
      min-inline-size: max(calc(var(--ui-size-control) * 8), calc(var(--ui-text-small) * 24)); }
    .scale { position: relative; block-size: calc(var(--ui-text-small) * 1.5); white-space: nowrap; color: var(--ui-color-muted);
      font-size: var(--ui-text-small); font-variant-numeric: tabular-nums; }
    .scale > span { position: absolute; transform: translateX(-50%); }
    .scale > span:first-child { transform: none; }
    .scale > span:last-child { transform: translateX(-100%); }
    input[type="range"] { display: block; accent-color: var(--ui-color-action); margin: 0; inline-size: 100%;
      block-size: var(--ui-size-control); cursor: pointer; }
    .rails { position: relative; }
    .lane { position: relative; block-size: var(--ui-size-control);
      background: var(--ui-color-background); border-radius: var(--ui-radius-control); }
    .lane::before { position: absolute; content: ""; inset-inline: 0; inset-block-start: 50%;
      border-block-start: var(--ui-border-control) solid var(--ui-color-border); }
    .selected::before { border-color: var(--ui-color-action); }
    .rails p { padding-block-start: var(--ui-space-control-gap); }
    .playhead { position: absolute; inset-block: 0; pointer-events: none; z-index: 1;
      border-inline-start: var(--ui-border-focus) solid var(--ui-color-action); }
    .ui-action.marker { position: absolute; z-index: 2; inset-block-start: 0; transform: translateX(-50%);
      min-inline-size: var(--ui-size-control); inline-size: var(--ui-size-control);
      background: transparent; color: var(--ui-color-text); border-color: transparent;
      touch-action: none; padding: 0; cursor: grab; line-height: var(--ui-leading-control); }
    .ui-action.marker:focus-visible, .ui-action.marker[aria-pressed="true"]:focus-visible { z-index: 4; }
    .ui-action.marker[aria-pressed="false"] span { background: var(--ui-color-background); }
    .ui-action.marker[aria-pressed="true"]:enabled { z-index: 3; background: var(--ui-color-action);
      color: var(--ui-color-on-action); }
    .ui-action.marker.fixed { cursor: pointer; }
  `],
  template: `
    <div class="bar">
      <label class="short">{{t('zoom')}}
        <span class="ui-select-control" dir="ltr"><select class="ui-field-control" data-zoom [disabled]="disabled()" (change)="magnify($event)">
          @for (factor of factors; track factor) { <option [value]="factor" [selected]="zoom() === factor">{{factor}}×</option> }
        </select></span>
      </label>
      <label class="short">{{t('snap')}}
        <span class="ui-select-control"><select class="ui-field-control" data-snap [disabled]="disabled()" (change)="snap.set(+$any($event.target).value)">
          @for (ms of intervals; track ms) { <option [value]="ms" [selected]="snap() === ms">{{ms || t('off')}}</option> }
        </select></span>
      </label>
      <button uiAction data-edit="multiple" [disabled]="disabled()" [attr.aria-pressed]="multiple()"
        (click)="multiple.set(!multiple())">{{t('multi')}}</button>
      <button uiAction data-edit="clear" [disabled]="disabled() || !selection().length"
        (click)="keysSelected.emit({trackId:selectedTrack()!, times:[]})">{{t('clear')}}</button>
    </div>
    @if (scene().tracks.length > pageSize) {
      <div class="row">
        <button uiAction [disabled]="disabled() || !startRow()" (click)="page(-1)">{{t('pagePrev')}}</button>
        <span class="note">{{t('tracksShown')}} {{startRow()+1}}–{{startRow()+rows().length}} / {{scene().tracks.length}}</span>
        <button uiAction [disabled]="disabled() || startRow()+rows().length >= scene().tracks.length"
          (click)="page(1)">{{t('pageNext')}}</button>
      </div>
    }
    <div class="scroll" dir="ltr" tabindex="0" role="region" [attr.aria-label]="t('timeline')">
      <div class="axis" [style.width.%]="zoom() * 100">
        <div class="scale" aria-hidden="true">
          @for (tick of ticks(); track $index) { <span [style.left.%]="100 * tick / scene().durationMs">{{tick}}</span> }
        </div>
        <input type="range" min="0" [max]="scene().durationMs" step="1" [value]="rounded()" data-ruler
          [disabled]="disabled()" [attr.aria-label]="t('offset')" (input)="seek.emit($any($event.target).valueAsNumber)">
        <div class="rails">
          @for (row of rows(); track row.track.id) {
            <p class="note" dir="auto">
              <bdi>{{row.track.name}}</bdi>
              @if (row.track.locked) { · {{t('locked')}} }
              @if (row.track.hidden) { · {{t('hidden')}} }
              @if (row.keys.length < row.track.keys.length) { · {{t('keysShown')}} {{row.keys.length}} / {{row.track.keys.length}} }
            </p>
            <div class="lane" [attr.data-lane]="row.track.id" [class.selected]="row.track.id === selectedTrack()">
              @for (key of row.keys; track key.timeMs) {
                @let on = selected(row.track,key.timeMs);
                <button uiAction class="marker" [class.fixed]="row.track.locked || row.track.seriesId" [attr.data-key]="key.timeMs" [disabled]="disabled()"
                  [attr.aria-label]="row.track.name + ' · ' + key.timeMs + ' ms · ' + key.value"
                  [attr.title]="key.timeMs + ' ms · ' + key.value" [attr.aria-pressed]="on"
                  [style.left.%]="percent(row.track,key.timeMs)"
                  (pointerdown)="begin($event,row.track,key.timeMs)" (pointermove)="preview($event)"
                  (pointerup)="finish($event)" (pointercancel)="lost($event,'pointercancel')"
                  (lostpointercapture)="lost($event,'capture-lost')" (blur)="cancel('blur')"
                  (keydown)="keyDown($event,row.track,key.timeMs)" (click)="activate($event,row.track,key.timeMs)">
                  <span aria-hidden="true">{{on ? '◆' : '◇'}}</span>
                </button>
              }
            </div>
          }
          <div class="playhead" [style.left.%]="100 * timeMs() / scene().durationMs"></div>
        </div>
      </div>
    </div>
    @if (destination() !== null) { <p class="note" data-moving>{{t('preview')}} {{destination()}}</p> }
  `,
})
export class PlaybackTimeline {
  readonly scene = input.required<PlaybackScene>();
  readonly session = input<object|string>('');
  readonly timeMs = input.required<number>();
  // Selection belongs to the parent. A second key event in the same frame
  // must see what it accepted, including a rejected toggle or a track switch.
  readonly selectedTrackSource = input.required<string|null|Signal<string|null>>({alias:'selectedTrack'});
  readonly selectionSource = input.required<readonly number[]|Signal<readonly number[]>>({alias:'selection'});
  readonly selectedTrack = computed(() => {
    const source = this.selectedTrackSource();
    return isSignal(source) ? source() : source;
  });
  readonly selection = computed(() => {
    const source = this.selectionSource();
    return isSignal(source) ? source() : source;
  });
  readonly disabled = input(false);
  readonly seek = output<number>();
  readonly keysSelected = output<PlaybackKeySelection>();
  readonly edit = output<PlaybackEdit>();

  protected readonly t = injectEditorText();
  protected readonly factors = [1,2,4,8,16,32];
  protected readonly intervals = [0,10,50,100,250,500,1000];
  protected readonly pageSize = rowCount;
  protected readonly multiple = signal(false);
  protected readonly zoom = signal(1);
  protected readonly snap = signal(100);
  protected readonly ticks = computed(() => {
    const length = this.scene().durationMs;
    const count = Math.min(length, length > 1000000 ? 1 : length > 10000 ? 2 : 4);
    return Array.from({length:count+1},(_,i) => Math.round(length * i / count));
  });
  protected readonly rounded = computed(() => Math.round(this.timeMs()));
  protected readonly startRow = linkedSignal(() => {
    const index = this.scene().tracks.findIndex(t => t.id === this.selectedTrack());
    return Math.floor(Math.max(0,index) / rowCount) * rowCount;
  });
  protected readonly rows = computed(() => this.scene().tracks.slice(this.startRow(), this.startRow() + rowCount)
    .map(track => ({track, keys:track.keys.length > keyCount
      ? sliceAt(track, track.id === this.selectedTrack() ? this.selection()[0] ?? this.timeMs() : this.timeMs())
      : track.keys})));

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  // One timestamp can name a different key in the accepted document. Keep
  // selection responsive, but never edit stale markers during that render.
  private readonly moving = new Set<string>();
  private focusRequest?: {trackId:string, time:number, element:Element|null};
  private readonly movement = new InteractionSession<number>();
  private readonly drag = signal<Drag|null>(null);
  private readonly displacement = signal(0);
  protected readonly destination = computed(() => {
    const current = this.drag();
    return current && this.displacement() ? current.anchor + this.displacement() : null;
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => { this.cancel('disposed'); this.movement.dispose(); });
    effect(() => {
      const current = this.drag();
      if (current && !this.current(current)) this.cancel(this.disabled() ? 'disabled' : 'replaced');
    });
  }

  protected visibility() {
    if (this.host.nativeElement.ownerDocument.hidden) this.cancel('blur');
  }
  protected page(direction: -1|1) { this.startRow.update(i => i + rowCount * direction); }
  protected magnify(event: Event) {
    this.zoom.set(Number((event.target as HTMLSelectElement).value));
    afterNextRender(() => {
      const view = this.host.nativeElement.querySelector<HTMLElement>('.scroll');
      if (view) view.scrollLeft = this.timeMs() / this.scene().durationMs * view.scrollWidth - view.clientWidth / 2;
    },{injector:this.injector});
  }
  protected selected(track: PlaybackTrack, time: number) {
    return track.id === this.selectedTrack() && this.selection().includes(time);
  }
  protected percent(track: PlaybackTrack, time: number) {
    const current = this.drag();
    const delta = current?.trackId === track.id && current.times.includes(time) ? this.displacement() : 0;
    return (time + delta) / this.scene().durationMs * 100;
  }
  private rememberMarker(trackId: string, time: number) {
    if (this.moving.size) {
      this.focusRequest = {trackId, time, element:this.host.nativeElement.ownerDocument.activeElement};
    }
  }
  private select(trackId: string, time: number, toggle: boolean) {
    this.rememberMarker(trackId,time);
    const before = trackId === this.selectedTrack() ? this.selection() : [];
    const times = !toggle ? [time] : before.includes(time) ? before.filter(t => t !== time) : [time, ...before];
    this.keysSelected.emit({trackId,times});
  }
  protected activate(event: MouseEvent, track: PlaybackTrack, time: number) {
    // Pointer activation is committed once on pointerup, including on touch.
    if (event.detail === 0 && !this.disabled()) this.select(track.id,time,this.multiple() || event.shiftKey || event.metaKey || event.ctrlKey);
  }
  protected keyDown(event: KeyboardEvent, track: PlaybackTrack, time: number) {
    if (event.key === 'Escape') { this.cancel('escape'); return; }
    if (this.disabled() || this.drag() || event.altKey) return;
    // Firefox may omit Shift on the synthetic click following Enter.
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) this.select(track.id,time,this.multiple() || event.shiftKey || event.ctrlKey || event.metaKey);
      return;
    }
    if (track.locked || track.seriesId || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Delete') return;
    event.preventDefault();
    // Deleting on a different track must not cancel focus restoration if
    // the user returns to a moving marker before the next render.
    this.rememberMarker(track.id,time);
    if (this.moving.has(track.id)) return;
    const times = this.selected(track,time) ? this.selection() : [time];
    if (event.key === 'Delete') {
      this.edit.emit({type:'remove-keys', sceneId:this.scene().id, trackId:track.id, times});
    } else {
      const deltaMs = (event.key === 'ArrowLeft' ? -1 : 1) * (this.snap() || 1) * (event.shiftKey ? 10 : 1);
      this.move(track.id,times,time,deltaMs);
    }
  }
  private move(trackId: string, times: readonly number[], anchor: number, deltaMs: number) {
    if (this.moving.has(trackId)) return;
    this.moving.add(trackId);
    const before = this.scene(), session = this.session(), doc = this.host.nativeElement.ownerDocument;
    const selectedBefore = this.selectedTrack();
    this.rememberMarker(trackId,anchor);
    const command = {type:'move-keys' as const, sceneId:before.id, trackId, times, deltaMs};
    this.edit.emit(command);
    afterNextRender(() => {
      this.moving.delete(trackId);
      const request = this.focusRequest;
      if (!this.moving.size) this.focusRequest = undefined;
      if (this.selectedTrack() !== selectedBefore && this.selectedTrack() !== trackId) return;
      if (!request || this.disabled() || this.session() !== session || request.trackId !== trackId ||
          !times.includes(request.time) || !keyEditApplied(before,this.scene(),command)) return;
      // A replaced marker can leave focus on the body. Never take it from another control.
      if (doc.activeElement !== request.element && doc.activeElement !== doc.body) return;
      const time = request.time + deltaMs;
      const lanes = this.host.nativeElement.querySelectorAll<HTMLElement>('[data-lane]');
      const lane = Array.from(lanes).find(l => l.dataset['lane'] === trackId);
      lane?.querySelector<HTMLButtonElement>('[data-key="' + time + '"]')?.focus();
    },{injector:this.injector});
  }

  protected begin(event: PointerEvent, track: PlaybackTrack, time: number) {
    if (this.disabled() || this.drag() || event.button !== 0 || !event.isPrimary) return;
    const handle = event.currentTarget as HTMLButtonElement;
    handle.focus({preventScroll:true});
    const id = this.movement.begin('pointer',0);
    if (id === null) return;
    event.preventDefault();
    try { handle.setPointerCapture(event.pointerId); }
    catch { this.movement.cancel(id,'capture-lost'); return; }
    const times = this.selected(track,time) ? this.selection() : [time];
    this.drag.set({handle,pointer:event.pointerId,id,anchor:time,left:event.clientX,trackId:track.id,times,
      multiple:this.multiple() || event.shiftKey || event.ctrlKey || event.metaKey,scene:this.scene(),
      session:this.session(),position:this.timeMs()});
    this.seek.emit(this.timeMs());
  }
  private current(drag: Drag) {
    return !this.disabled() && drag.scene === this.scene() && drag.session === this.session() &&
      drag.position === this.timeMs();
  }
  protected preview(event: PointerEvent) {
    const drag = this.drag();
    if (!drag || drag.pointer !== event.pointerId || !this.current(drag)) return;
    const track = drag.scene.tracks.find(t => t.id === drag.trackId);
    if (!track || track.locked || track.seriesId) return;
    const width = drag.handle.parentElement?.getBoundingClientRect().width, dx = event.clientX - drag.left;
    if (!width) return;
    let delta = 0;
    if (Math.abs(dx) >= 3) {
      const snap = this.snap() || 1;
      delta = Math.round((drag.anchor + dx / width * drag.scene.durationMs) / snap) * snap - drag.anchor;
      const min = drag.times.reduce((a,b) => Math.min(a,b)), max = drag.times.reduce((a,b) => Math.max(a,b));
      delta = Math.max(-min,Math.min(drag.scene.durationMs - max,delta));
    }
    if (this.movement.preview(drag.id,delta)) this.displacement.set(delta);
  }
  private release(drag: Drag) {
    this.drag.set(null);
    this.displacement.set(0);
    if (drag.handle.hasPointerCapture(drag.pointer)) drag.handle.releasePointerCapture(drag.pointer);
  }
  protected finish(event: PointerEvent) {
    const drag = this.drag();
    if (!drag || drag.pointer !== event.pointerId) return;
    if (!this.current(drag)) { this.cancel('replaced'); return; }
    this.preview(event);
    const commit = this.movement.commit(drag.id);
    this.release(drag);
    if (!commit) { this.select(drag.trackId,drag.anchor,drag.multiple); return; }
    this.move(drag.trackId,drag.times,drag.anchor,commit.value);
  }
  protected lost(event: PointerEvent, reason: InteractionCancelReason) {
    if (event.pointerId === this.drag()?.pointer) this.cancel(reason);
  }
  protected cancel(reason: InteractionCancelReason) {
    const drag = this.drag();
    if (!drag) return;
    this.movement.cancel(drag.id,reason);
    this.release(drag);
  }
}
