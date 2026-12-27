import {ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, linkedSignal, output} from '@angular/core';
import {canDiscard, type PendingDraft, type DraftOwner} from './editing-drafts';
import {ActionControl} from './action-control';
import {evaluateTrack, type PlaybackDocument, type PlaybackCurve, type PlaybackKeyframe, type PlaybackScene,
        type PlaybackTrack, type PlaybackValue} from './playback-model';
import type {PlaybackEdit} from './playback-editor-model';
import {EditorDrafts, editorStyles, injectEditorText, type PlaybackKeySelection} from './playback-editor-shared';

type KeyContext = {scene: string; track: string; name: string; keys: readonly PlaybackKeyframe[]};
type Field = 'time'|'value'|'curve'|'delta';
function validDelta(text:string) {
  return /^-?\d+$/.test(text) && Number.isSafeInteger(Number(text)) && Number(text) !== 0;
}

@Component({
  selector: 'ui-keyframe-inspector', standalone: true, imports: [ActionControl],
  changeDetection: ChangeDetectionStrategy.OnPush, styles: [editorStyles],
  template: `
    @let item = track();
    @let field = fields();
    <h3>{{t('key')}} @if (item) { · <bdi>{{item.name}}</bdi> }</h3>
    @if (drafts.recovered(); as saved) {
      <label>{{saved.label}}<textarea readonly class="ui-field-control" data-recovered-draft [value]="saved.text"></textarea></label>
    }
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
                  (input)="change('time',$event)" (compositionstart)="change('time',$event)" (compositionend)="change('time',$event)">
              </label>
              <label class="short">{{t(item.kind === 'color' ? 'color' : 'value')}}
                @if (item.kind === 'boolean') {
                  <span class="ui-select-control"><select class="ui-field-control" data-key-value [disabled]="disabled()" (change)="change('value',$event)">
                    <option value="true" [selected]="field.value === 'true'">{{t('yes')}}</option>
                    <option value="false" [selected]="field.value === 'false'">{{t('no')}}</option>
                  </select></span>
                } @else if (item.kind === 'text') {
                  <textarea class="ui-field-control" data-key-value [disabled]="disabled()"
                    [value]="field.value" (input)="change('value',$event)" (compositionstart)="change('value',$event)" (compositionend)="change('value',$event)"></textarea>
                } @else {
                  <input class="ui-field-control" type="text" dir="ltr" data-key-value [value]="field.value"
                    [attr.inputmode]="item.kind === 'number' ? 'decimal' : null" [attr.aria-invalid]="!validValue() || null"
                    [disabled]="disabled()" (input)="change('value',$event)" (compositionstart)="change('value',$event)" (compositionend)="change('value',$event)">
                }
              </label>
            </div>
            @if (item.kind === 'number' || item.kind === 'color') {
              <label>{{t('curve')}}
                <span class="ui-select-control"><select class="ui-field-control" data-curve [disabled]="disabled()" (change)="change('curve',$event)">
                  @for (curve of curves; track curve) {
                    <option [value]="curve" [selected]="field.curve === curve">{{t(curve)}}</option>
                  }
                </select></span>
              </label>
            }
            @if (draft()) {
              <p role="status" class="note">{{t('draft')}}</p>
              @if (!validTime()) { <p class="error" role="alert">{{t('range')}}</p> }
              @if (!validValue()) { <p class="error" role="alert">{{t('invalid')}}</p> }
              <div class="row">
                <button uiAction emphasis="primary" data-edit="apply-key" (click)="commit()"
                  [disabled]="disabled() || busy() || !validTime() || !validValue()">{{t('apply')}}</button>
                <button uiAction data-edit="discard-key" (click)="drafts.discard(group())" [disabled]="disabled() || busy()">{{t('discard')}}</button>
              </div>
            }
          </div>
        } @else {
          <p class="note">{{selection().length ? t('count') + ' ' + selection().length : t('select')}}</p>
        }
        @if (selection().length) {
          <div class="bar">
            <label class="short">{{t('delta')}}
              <input class="ui-field-control" type="text" dir="ltr" data-delta (keydown)="deltaKey($event)" [value]="delta()" [disabled]="disabled()"
                [attr.aria-invalid]="!validDelta() || null" (input)="change('delta',$event)"
                (compositionstart)="change('delta',$event)" (compositionend)="change('delta',$event)">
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
export class KeyframeInspector implements DraftOwner {
  /** The composition supplies all scenes so a hidden draft can be distinguished from an undone key. */
  readonly document = input<PlaybackDocument>();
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
  private readonly lastDelta = linkedSignal(() => { this.session(); return '100'; });
  protected readonly delta = computed(() => this.drafts.get(this.deltaGroup(),'delta')?.text ?? this.lastDelta());
  protected readonly validDelta = computed(() => validDelta(this.delta()));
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
  // Project history restores these immutable key objects on Redo. A different
  // branch creates fresh objects even when the time, value and curve match.
  private readonly generations = new WeakMap<PlaybackKeyframe, number>();
  private serial = 0;
  private identity(key: PlaybackKeyframe) {
    if (!this.generations.has(key)) this.generations.set(key,++this.serial);
    return [key.timeMs,this.generations.get(key)];
  }
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly selectedKeys = computed(() => {
    const track = this.track();
    if (!track || !this.selection().length) return [];
    if (this.selection().length === 1) return this.selected() ? [this.selected()!] : [];
    const keys = new Map(track.keys.map(key => [key.timeMs,key]));
    return this.selection().flatMap(time => keys.get(time) ?? []);
  });
  protected readonly group = computed(() => JSON.stringify([this.scene().id,this.selectedTrack(),
    this.selected() && this.identity(this.selected()!)]));
  protected readonly deltaGroup = computed(() => JSON.stringify(['delta',this.scene().id,this.selectedTrack(),
    this.selectedKeys().map(key => this.identity(key))]));
  private findTrack(context: KeyContext) {
    const scene = this.document()?.scenes.find(s => s.id === context.scene)
      ?? (this.scene().id === context.scene ? this.scene() : undefined);
    return scene?.tracks.find(track => track.id === context.track);
  }
  private attached(context: KeyContext) {
    const track = this.findTrack(context);
    return !!track && !track.locked && !track.seriesId && context.keys.every(k => track.keys.includes(k));
  }
  protected readonly drafts = new EditorDrafts<KeyContext>(this.session,
    (ctx,field) => [ctx.scene,ctx.name,ctx.keys.map(k => k.timeMs).join(', ') + ' ms',
      this.t(field === 'time' ? 'position' : field === 'curve' ? 'curve' : field === 'delta' ? 'delta' : 'value')].join(' · '),
    ctx => this.attached(ctx), field => field === 'delta' ? this.deltaGroup() : this.group());
  readonly pendingDrafts = this.drafts.pendingDrafts;
  readonly draftRevision = this.drafts.draftRevision;
  discardDraft(expected: PendingDraft) { return !this.disabled() && this.drafts.discardDraft(expected); }
  /** @internal The editor seeks to this scene before selecting a key. */
  draftScene(expected: PendingDraft) { return this.drafts.resolve(expected)?.context.scene; }
  revealDraft(expected: PendingDraft) {
    return !this.disabled() && this.drafts.reveal(expected,this.host,
      ctx => this.keysSelected.emit({trackId:ctx.track,times:ctx.keys.map(k => k.timeMs)}),
      (ctx,field) => this.scene().id === ctx.scene && this.track()?.id === ctx.track &&
        this.selectedKeys().every((k,i) => ctx.keys[i] === k) && this.selectedKeys().length === ctx.keys.length
        ? this.control(field) : null);
  }
  private control(field: string) {
    const attr = field === 'curve' || field === 'delta' ? field : 'key-' + field;
    return this.host.querySelector<HTMLElement>('[data-' + attr + ']');
  }
  protected readonly busy = computed(() => this.drafts.entries().some(e => e.group === this.group() && !canDiscard(e)));
  conflictsWith(edit: PlaybackEdit) {
    if (edit.type !== 'move-keys' && edit.type !== 'remove-keys' &&
        edit.type !== 'remove-track' && edit.type !== 'remove-scene') return false;
    return this.drafts.entries().some(({context,field,phase}) => {
      if (field === 'delta' && phase === 'submitting') return false;
      return this.attached(context) && edit.sceneId === context.scene && (edit.type === 'remove-scene' ||
        (edit.trackId === context.track && (edit.type === 'remove-track' ||
          context.keys.some(key => edit.times.includes(key.timeMs)))));
    });
  }
  protected readonly draft = computed(() => this.drafts.entries().some(e => e.group === this.group()));
  protected readonly fields = computed(() => {
    const key = this.selected(), group = this.group();
    if (!key) return;
    return {original:key,
      value:this.drafts.get(group,'value')?.text ?? String(key.value),
      time:this.drafts.get(group,'time')?.text ?? String(key.timeMs),
      curve:(this.drafts.get(group,'curve')?.text ?? key.curve ?? 'linear') as PlaybackCurve};
  });
  private inRange(text: string) { return /^\d+$/.test(text) && Number(text) <= this.scene().durationMs; }
  protected readonly validTime = computed(() => this.inRange(this.fields()?.time ?? ''));
  protected readonly validValue = computed(() => this.isValue(this.fields()?.value ?? ''));
  private isValue(text: string) {
    switch (this.track()?.kind) {
      case 'color': return /^#[\da-f]{6}([\da-f]{2})?$/i.test(text);
      case 'number': return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(text.trim())
        && Math.abs(Number(text)) <= Number.MAX_SAFE_INTEGER;
      case 'boolean': return text === 'true' || text === 'false';
      default: return true;
    }
  }
  protected change(field: Field, event: Event) {
    const current = this.fields(), track = this.track();
    if (!current || !this.canEdit(track)) return;
    const delta = field === 'delta', key = current.original;
    const context = {scene:this.scene().id, track:track.id, name:track.name, keys:delta ? this.selectedKeys() : [key]};
    const prior = delta ? this.lastDelta() : field === 'value' ? String(key.value)
      : field === 'time' ? String(key.timeMs) : key.curve ?? 'linear';
    this.drafts.change(delta ? this.deltaGroup() : this.group(),context,field,event,prior,
      text => delta ? validDelta(text) : field === 'time' ? this.inRange(text) : field !== 'value' || this.isValue(text));
  }
  protected deltaKey(event: KeyboardEvent) {
    if (event.isComposing || this.disabled()) return;
    if (event.key === 'Enter') event.preventDefault();
    if (event.key === 'Escape') this.drafts.discard(this.deltaGroup());
  }
  protected key(event: KeyboardEvent) {
    if (event.isComposing || this.disabled()) return;
    if (event.key === 'Escape') this.drafts.discard(this.group());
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
    const draft = this.fields(), track = this.track(), sceneId = this.scene().id;
    if (!this.canEdit(track) || !draft || !this.draft() || !this.validTime() || !this.validValue()) return;
    const value: PlaybackValue = track.kind === 'number' ? Number(draft.value)
      : track.kind === 'boolean' ? draft.value === 'true' : draft.value;
    const key: PlaybackKeyframe = {timeMs:Number(draft.time), value,
      curve:track.kind === 'number' || track.kind === 'color' ? draft.curve : 'step'};
    const group = this.group();
    if (!this.drafts.submit(group, () => {
      const keys = this.scene().tracks.find(t => t.id === track.id)?.keys;
      if (key.timeMs !== draft.original.timeMs && keys?.some(k => k.timeMs === draft.original.timeMs)) return false;
      const actual = keys?.find(k => k.timeMs === key.timeMs);
      return this.scene().id === sceneId && actual?.value === value && actual.curve === key.curve;
    }, () => {
      if (group === this.group()) this.control(this.drafts.get(group,'time') ? 'time' : 'value')?.focus();
    })) return;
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
    const group = this.deltaGroup(), delta = this.delta(), deltaMs = Number(delta);
    const draft = this.drafts.get(group,'delta');
    if (draft && !this.drafts.submit(group, () => {
      const actual = this.findTrack(draft.context);
      if (!actual || actual === track || !draft.context.keys.every(key => actual.keys.some(
        k => k.timeMs === key.timeMs + deltaMs && k.value === key.value && k.curve === key.curve))) return false;
      this.lastDelta.set(delta);
      return true;
    }, () => { if (group === this.deltaGroup()) this.control('delta')?.focus(); })) return;
    this.edit.emit({type, sceneId:this.scene().id, trackId:track.id, times:this.selection(),deltaMs});
  }
  protected remove() {
    const track = this.track();
    if (this.canEdit(track)) {
      this.edit.emit({type:'remove-keys', sceneId:this.scene().id, trackId:track.id, times:this.selection()});
    }
  }
}
