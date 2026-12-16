import {ChangeDetectionStrategy, Component, computed, input, linkedSignal, output, signal} from '@angular/core';
import {ActionControl} from './action-control';
import {evaluateTrack, type PlaybackCurve, type PlaybackKeyframe, type PlaybackScene,
        type PlaybackTrack, type PlaybackValue} from './playback-model';
import type {PlaybackEdit} from './playback-editor-model';
import {EditorDrafts, editorStyles, injectEditorText, type PlaybackKeySelection} from './playback-editor-shared';

type KeyDraft = {original: PlaybackKeyframe; time: string; value: string; curve: PlaybackCurve};

@Component({
  selector: 'ui-keyframe-inspector', standalone: true, imports: [ActionControl],
  changeDetection: ChangeDetectionStrategy.OnPush, styles: [editorStyles],
  template: `
    @let item = track();
    @let field = fields();
    <h3>{{t('key')}} @if (item) { · <bdi>{{item.name}}</bdi> }</h3>
    @if (item) {
      <div class="row">
        <button uiAction data-edit="previous" [disabled]="disabled() || index() === 0" (click)="choose(-1)">{{t('previous')}}</button>
        <span class="note" dir="ltr">{{index() + 1}} / {{item.keys.length}}</span>
        <button uiAction data-edit="next" [disabled]="disabled() || index() === item.keys.length - 1"
          (click)="choose(1)">{{t('next')}}</button>
      </div>
      @if (item.keys.length > 12) {
        <div class="bar">
          <label class="short">{{t('number')}}
            <input class="ui-field-control" type="text" dir="ltr" inputmode="numeric" data-key-number [value]="ordinal()"
              [disabled]="disabled()" [attr.aria-invalid]="!validOrdinal() || null" (input)="ordinal.set($any($event.target).value)"
              (keydown)="jumpKey($event)">
          </label>
          <button uiAction [disabled]="disabled() || !validOrdinal()" (click)="jump()">{{t('enter')}}</button>
        </div>
      }
      @if (item.locked || item.seriesId) {
        <p class="note">{{t(item.seriesId ? 'series' : 'lockError')}}</p>
      } @else {
        <button uiAction data-edit="add-key" [disabled]="disabled() || occupied()" (click)="add()">{{t('newKey')}}</button>
        @if (field && selection().length === 1) {
          <div class="stack" (keydown)="key($event)">
            <div class="bar">
              <label class="short">{{t('position')}}
                <input class="ui-field-control" type="text" dir="ltr" inputmode="numeric" data-key-time
                  [value]="field.time" [disabled]="disabled()" [attr.aria-invalid]="!validTime() || null"
                  (input)="change('time',$event)">
              </label>
              <label class="short">{{t(item.kind === 'color' ? 'color' : 'value')}}
                @if (item.kind === 'boolean') {
                  <select class="ui-field-control" data-key-value [disabled]="disabled()" (change)="change('value',$event)">
                    <option value="true" [selected]="field.value === 'true'">{{t('yes')}}</option>
                    <option value="false" [selected]="field.value === 'false'">{{t('no')}}</option>
                  </select>
                } @else if (item.kind === 'text') {
                  <textarea class="ui-field-control" data-key-value [disabled]="disabled()"
                    [value]="field.value" (input)="change('value',$event)"></textarea>
                } @else {
                  <input class="ui-field-control" type="text" dir="ltr" data-key-value [value]="field.value"
                    [attr.inputmode]="item.kind === 'number' ? 'decimal' : null" [attr.aria-invalid]="!validValue() || null"
                    [disabled]="disabled()" (input)="change('value',$event)">
                }
              </label>
            </div>
            @if (item.kind === 'number' || item.kind === 'color') {
              <label>{{t('curve')}}
                <select class="ui-field-control" data-curve [disabled]="disabled()" (change)="change('curve',$event)">
                  @for (curve of curves; track curve) {
                    <option [value]="curve" [selected]="field.curve === curve">{{t(curve)}}</option>
                  }
                </select>
              </label>
            }
            @if (draft()) {
              <p role="status" class="note">{{t('draft')}}</p>
              @if (conflict()) { <p class="error" role="alert">{{t('conflict')}}</p> }
              @if (!validTime()) { <p class="error" role="alert">{{t('range')}}</p> }
              @if (!validValue()) { <p class="error" role="alert">{{t('invalid')}}</p> }
              <div class="row">
                <button uiAction emphasis="primary" data-edit="apply-key" (click)="commit()"
                  [disabled]="disabled() || !validTime() || !validValue() || conflict()">{{t('apply')}}</button>
                <button uiAction data-edit="discard-key" (click)="drafts.discard()" [disabled]="disabled()">{{t('discard')}}</button>
              </div>
            }
          </div>
        } @else {
          <p class="note">{{selection().length ? t('count') + ' ' + selection().length : t('select')}}</p>
        }
        @if (selection().length) {
          <div class="bar">
            <label class="short">{{t('delta')}}
              <input class="ui-field-control" type="text" dir="ltr" data-delta (keydown)="$event.key === 'Enter' && !$event.isComposing ? $event.preventDefault() : undefined" [value]="delta()" [disabled]="disabled()"
                [attr.aria-invalid]="!validDelta() || null" (input)="delta.set($any($event.target).value)">
            </label>
            <button uiAction data-edit="move" [disabled]="disabled() || !validDelta()" (click)="offset('move-keys')">{{t('move')}}</button>
            <button uiAction data-edit="duplicate" [disabled]="disabled() || !validDelta()"
              (click)="offset('duplicate-keys')">{{t('duplicate')}}</button>
            <button uiAction tone="danger" data-edit="remove" [disabled]="disabled() || selection().length === item.keys.length"
              (click)="remove()">{{t('remove')}}</button>
          </div>
          @if (!validDelta()) { <p class="error" role="alert">{{t('range')}}</p> }
        }
      }
    } @else {
      <p class="note">{{t('empty')}}</p>
    }
  `,
})
export class KeyframeInspector {
  readonly scene = input.required<PlaybackScene>();
  readonly selectedTrack = input.required<string|null>();
  readonly selection = input.required<readonly number[]>();
  readonly timeMs = input.required<number>();
  readonly session = input<object|string>('');
  readonly disabled = input(false);
  readonly keysSelected = output<PlaybackKeySelection>();
  readonly edit = output<PlaybackEdit>();

  protected readonly t = injectEditorText();
  protected readonly track = computed(() => this.scene().tracks.find(t => t.id === this.selectedTrack()));
  protected readonly curves = ['step','linear','ease','spring','inertia'] as const;
  protected readonly delta = signal('100');
  protected readonly validDelta = computed(() => /^-?\d+$/.test(this.delta()) &&
    Number.isSafeInteger(Number(this.delta())) && Number(this.delta()) !== 0);
  protected readonly index = computed(() => {
    const keys = this.track()?.keys;
    const primary = this.selection()[0];
    return keys && primary !== undefined ? keys.findIndex(k => k.timeMs === primary) : -1;
  });
  private readonly selected = computed(() => this.track()?.keys[this.index()]);
  protected readonly ordinal = linkedSignal(() => {
    this.session(); this.scene().id; this.selectedTrack();
    return String(Math.max(1,this.index()+1));
  });
  protected readonly validOrdinal = computed(() => /^\d+$/.test(this.ordinal()) &&
    Number(this.ordinal()) > 0 && Number(this.ordinal()) <= (this.track()?.keys.length ?? 0));
  protected readonly occupied = computed(() => {
    const keys = this.track()?.keys;
    if (!keys) return false;
    const at = Math.round(this.timeMs());
    let lo = 0, hi = keys.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (keys[mid].timeMs < at) lo = mid + 1;
      else hi = mid;
    }
    return keys[lo]?.timeMs === at;
  });
  protected readonly drafts = new EditorDrafts<KeyDraft>(this.session,
    () => JSON.stringify([this.scene().id, this.selectedTrack(), this.selected()?.timeMs]));
  /** A draft belongs to its original scene, track and key time until acknowledged. */
  conflictsWith(edit: PlaybackEdit) {
    if (edit.type!=='move-keys' && edit.type!=='remove-keys' &&
        edit.type!=='remove-track' && edit.type!=='remove-scene') return false;
    return this.drafts.hasMatching(key => {
      const [scene,track,time] = JSON.parse(key);
      // Undo may have removed the original key. Keep its draft for redo without
      // blocking operations on a document in which no such key can be edited.
      if (!this.scene().tracks.find(t=>t.id===track)?.keys.some(k=>k.timeMs===time)) return false;
      return edit.sceneId===scene && (edit.type==='remove-scene' ||
        (edit.trackId===track && (edit.type==='remove-track' || edit.times.includes(time))));
    });
  }
  protected readonly draft = computed(() => this.drafts.get());
  protected readonly fields = computed(() => {
    const key = this.selected();
    return key ? (this.draft() ?? {original:key, value:String(key.value), time:String(key.timeMs),
      curve:key.curve ?? 'linear'}) : undefined;
  });
  protected readonly conflict = computed(() => {
    const key = this.selected(), original = this.draft()?.original;
    return !!original && (original.value !== key?.value || original.curve !== key?.curve);
  });
  protected readonly validTime = computed(() => {
    const time = this.fields()?.time;
    return time !== undefined && /^\d+$/.test(time) && Number(time) <= this.scene().durationMs;
  });
  protected readonly validValue = computed(() => {
    const text = this.fields()?.value ?? '';
    switch (this.track()?.kind) {
      case 'color': return /^#[\da-f]{6}([\da-f]{2})?$/i.test(text);
      case 'number': return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(text.trim())
        && Math.abs(Number(text)) <= Number.MAX_SAFE_INTEGER;
      case 'boolean': return text === 'true' || text === 'false';
      default: return true;
    }
  });

  protected change(field: 'value'|'time'|'curve', event: Event) {
    const current = this.fields();
    if (current) this.drafts.set({...current, [field]:(event.target as HTMLInputElement).value});
  }
  protected key(event: KeyboardEvent) {
    if (event.isComposing || this.disabled()) return;
    if (event.key === 'Escape') this.drafts.discard();
    if (event.key === 'Enter' && (event.target as HTMLElement).tagName === 'INPUT') {
      event.preventDefault();
      this.commit();
    }
  }
  protected jumpKey(event:KeyboardEvent) {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    if (!event.repeat && !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey) this.jump();
  }
  protected jump() {
    const track = this.track();
    if (!track || this.disabled() || !this.validOrdinal()) return;
    this.keysSelected.emit({trackId:track.id,times:[track.keys[Number(this.ordinal())-1].timeMs]});
  }
  protected choose(direction: -1|1) {
    const track = this.track();
    if (!track) return;
    const index = this.index() < 0 ? (direction === 1 ? 0 : track.keys.length - 1) : this.index() + direction;
    if (track.keys[index]) this.keysSelected.emit({trackId:track.id,times:[track.keys[index].timeMs]});
  }
  private canEdit(track?: PlaybackTrack): track is PlaybackTrack {
    return !!track && !this.disabled() && !track.locked && !track.seriesId;
  }
  protected commit() {
    const draft = this.draft(), track = this.track(), sceneId = this.scene().id;
    if (!this.canEdit(track) || !draft || this.conflict() || !this.validTime() || !this.validValue()) return;
    const value: PlaybackValue = track.kind === 'number' ? Number(draft.value)
      : track.kind === 'boolean' ? draft.value === 'true' : draft.value;
    const key: PlaybackKeyframe = {timeMs:Number(draft.time), value,
      curve:track.kind === 'number' || track.kind === 'color' ? draft.curve : 'step'};
    this.drafts.acknowledge(() => {
      const keys = this.scene().tracks.find(t => t.id === track.id)?.keys;
      if (key.timeMs !== draft.original.timeMs && keys?.some(k => k.timeMs === draft.original.timeMs)) return false;
      const actual = keys?.find(k => k.timeMs === key.timeMs);
      return this.scene().id === sceneId && actual?.value === value && actual.curve === key.curve;
    });
    this.edit.emit({type:'update-key', sceneId, trackId:track.id, timeMs:draft.original.timeMs, key});
  }
  protected add() {
    const track = this.track(), timeMs = Math.round(this.timeMs());
    if (!this.canEdit(track) || this.occupied()) return;
    this.edit.emit({type:'add-key', sceneId:this.scene().id, trackId:track.id,
      key:{timeMs,value:evaluateTrack(track,timeMs)}});
  }
  protected offset(type: 'move-keys'|'duplicate-keys') {
    const track = this.track();
    if (!this.canEdit(track) || !this.validDelta()) return;
    this.edit.emit({type, sceneId:this.scene().id, trackId:track.id, times:this.selection(), deltaMs:Number(this.delta())});
  }
  protected remove() {
    const track = this.track();
    if (this.canEdit(track)) {
      this.edit.emit({type:'remove-keys', sceneId:this.scene().id, trackId:track.id, times:this.selection()});
    }
  }
}
