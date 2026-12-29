import {ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, linkedSignal, output, signal} from '@angular/core';
import {canDiscard, type DraftOwner, type PendingDraft} from './editing-drafts';
import {ActionControl} from './action-control';
import type {PlaybackDocument, PlaybackScene, PlaybackTrack} from './playback-model';
import type {PlaybackEdit, PlaybackTrackTarget} from './playback-editor-model';
import {EditorDrafts, editorStyles, injectEditorText, localId} from './playback-editor-shared';

@Component({
  selector: 'ui-scene-list', standalone: true, imports: [ActionControl],
  changeDetection: ChangeDetectionStrategy.OnPush, styles: [editorStyles],
  template: `
    @let active = scene();
    <label>{{t('scene')}}
      <span class="ui-select-control"><select class="ui-field-control" data-scene [disabled]="disabled()" (change)="pick($event)">
        @for (s of document().scenes; track s.id) {
          <option [value]="s.id" [selected]="s === active">{{$index + 1}} · {{s.name}}</option>
        }
      </select></span>
    </label>
    @if (drafts.recovered(); as saved) {
      <label>{{saved.label}}<textarea readonly class="ui-field-control" data-recovered-draft [value]="saved.text"></textarea></label>
    }
    <details>
      <summary>{{t('sceneSettings')}}</summary>
      <div class="stack" (keydown)="key($event)">
        <label>{{t('sceneName')}}
          <input class="ui-field-control" type="text" data-scene-name (compositionstart)="change('name',$event)" (compositionend)="change('name',$event)"
            [value]="draft()?.name ?? active.name"
            [disabled]="disabled()" [attr.aria-invalid]="invalidName() || null" (input)="change('name',$event)">
        </label>
        <label>{{t('duration')}}
          <input class="ui-field-control" type="text" dir="ltr" inputmode="numeric" data-scene-duration
            (compositionstart)="change('duration',$event)" (compositionend)="change('duration',$event)"
            [value]="draft()?.duration ?? active.durationMs" [disabled]="disabled()"
            [attr.aria-invalid]="invalidDuration() || null" (input)="change('duration',$event)">
        </label>
        @if (draft()) {
          <p class="note" role="status">{{t('draft')}}</p>
          @if (conflict()) { <p class="error" role="alert">{{t('conflict')}}</p> }
          @if (invalidName()) { <p class="error" role="alert">{{t('nameError')}}</p> }
          @if (invalidDuration()) { <p class="error" role="alert">{{t('durationError')}}</p> }
          <div class="row">
            <button uiAction data-edit="apply-scene" [disabled]="disabled() || busy() || conflict() || invalidName() || invalidDuration()"
              (click)="commit()">{{t('applyScene')}}</button>
            <button uiAction data-edit="discard-scene" [disabled]="disabled() || busy()" (click)="drafts.discard(active.id)">{{t('discard')}}</button>
          </div>
        }
        <div class="row">
          <button uiAction data-edit="add-scene" [disabled]="disabled()" (click)="add(false)">{{t('addScene')}}</button>
          <button uiAction data-edit="duplicate-scene" [disabled]="disabled()" (click)="add(true)">{{t('duplicateScene')}}</button>
          <button uiAction data-edit="earlier" [disabled]="disabled() || index() === 0"
            (click)="edit.emit({type:'move-scene', sceneId:active.id, delta:-1})">{{t('earlier')}}</button>
          <button uiAction data-edit="later" [disabled]="disabled() || index() === document().scenes.length - 1"
            (click)="edit.emit({type:'move-scene', sceneId:active.id, delta:1})">{{t('later')}}</button>
          @if (confirming()) {
            <button uiAction tone="danger" data-edit="confirm-scene" [disabled]="disabled()" (click)="remove()">{{t('confirm')}}</button>
            <button uiAction [disabled]="disabled()" (click)="confirming.set(false)">{{t('cancel')}}</button>
          } @else {
            <button uiAction tone="danger" data-edit="remove-scene" [disabled]="disabled() || document().scenes.length === 1"
              (click)="confirming.set(true)">{{t('removeScene')}}</button>
          }
        </div>
      </div>
    </details>
  `,
})
export class SceneList implements DraftOwner {
  readonly document = input.required<PlaybackDocument>();
  readonly sceneId = input.required<string>();
  readonly session = input<object | string>('');
  readonly disabled = input(false);
  readonly sceneSelected = output<string>();
  readonly edit = output<PlaybackEdit>();

  protected readonly t = injectEditorText();
  protected readonly index = computed(() => Math.max(0,this.document().scenes.findIndex(s => s.id === this.sceneId())));
  protected readonly scene = computed(() => this.document().scenes[this.index()]);
  protected readonly confirming = linkedSignal(() => { this.scene(); this.session(); return false; });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly drafts = new EditorDrafts<PlaybackScene>(this.session,
    (scene,field) => scene.name + ' · ' + this.t(field === 'name' ? 'sceneName' : 'duration'),
    scene => this.document().scenes.some(s => s.id === scene.id), () => this.scene().id);
  readonly pendingDrafts = this.drafts.pendingDrafts;
  readonly draftRevision = this.drafts.draftRevision;
  discardDraft(expected: PendingDraft) { return !this.disabled() && this.drafts.discardDraft(expected); }
  revealDraft(expected: PendingDraft) {
    return !this.disabled() && this.drafts.reveal(expected,this.host,
      scene => { if (scene.id !== this.scene().id) this.sceneSelected.emit(scene.id); },
      (scene,field) => scene.id === this.scene().id ? this.control(field) : null);
  }
  private control(field: string) {
    return this.host.querySelector<HTMLInputElement>(field === 'name' ? '[data-scene-name]' : '[data-scene-duration]');
  }
  protected readonly busy = computed(() => this.drafts.entries().some(e => e.group === this.scene().id && !canDiscard(e)));
  protected readonly draft = computed(() => {
    const id = this.scene().id;
    const name = this.drafts.get(id,'name'), duration = this.drafts.get(id,'duration');
    const original = (name ?? duration)?.context;
    return original && {original, name:name?.text ?? original.name, duration:duration?.text ?? String(original.durationMs)};
  });
  private valid(field:'name'|'duration', text:string) {
    return field === 'name' ? !!text.trim() && text.trim().length <= 256
      : /^\d+$/.test(text) && Number.isSafeInteger(Number(text)) && Number(text) > 0;
  }
  protected readonly invalidName = computed(() => !!this.draft() && !this.valid('name',this.draft()!.name));
  protected readonly invalidDuration = computed(() => !!this.draft() && !this.valid('duration',this.draft()!.duration));
  protected readonly conflict = computed(() => {
    const original = this.draft()?.original;
    return !!original && (original.name !== this.scene().name || original.durationMs !== this.scene().durationMs);
  });

  protected pick(event: Event) {
    const input = event.target as HTMLSelectElement, id = input.value;
    input.value = this.scene().id;
    this.sceneSelected.emit(id);
  }
  protected change(field: 'name' | 'duration', event: Event) {
    if (this.disabled()) return;
    const original = this.draft()?.original ?? this.scene();
    this.drafts.change(original.id,original,field,event,field === 'name' ? original.name : String(original.durationMs),
      text => this.valid(field,text));
  }
  protected key(event: KeyboardEvent) {
    if (event.isComposing || this.disabled()) return;
    if (event.key === 'Escape') { this.drafts.discard(this.scene().id); this.confirming.set(false); }
    if (event.key === 'Enter' && (event.target as HTMLElement).tagName === 'INPUT') {
      event.preventDefault();
      this.commit();
    }
  }
  protected commit() {
    const draft = this.draft(), sceneId = this.scene().id;
    if (!draft || this.conflict() || this.invalidName() || this.invalidDuration() || this.disabled()) return;
    const durationMs = Number(draft.duration), name = draft.name.trim();
    if (!this.drafts.submit(sceneId, () => this.document().scenes.some(s =>
      s.id === sceneId && s.name === name && s.durationMs === durationMs), () => {
        if (this.scene().id === sceneId) this.control(durationMs !== draft.original.durationMs ? 'duration' : 'name')?.focus();
      })) return;
    this.edit.emit({type:'update-scene', sceneId, name, durationMs});
  }
  protected add(copy: boolean) {
    const current = this.scene(), sceneId = current.id, id = localId('scene-', this.document().scenes);
    const suffix = ' ' + (this.document().scenes.length + 1);
    if (copy) {
      this.edit.emit({type:'duplicate-scene', sceneId, id, name: current.name.slice(0, 256 - suffix.length) + suffix});
    } else {
      this.edit.emit({type:'add-scene', sceneId, scene:{id, name:this.t('newScene') + suffix,
        durationMs:current.durationMs, tracks:[]}});
    }
  }
  protected remove() {
    this.confirming.set(false);
    this.edit.emit({type:'remove-scene', sceneId:this.scene().id});
  }
}

interface TargetGroup {
  id: string;
  label: string;
  properties: {id:string; target:PlaybackTrackTarget}[];
}
interface TargetChoice {group:string; property:string}
const groupSize = 100;
function candidateId(t: PlaybackTrackTarget | PlaybackTrack) {
  return JSON.stringify([t.pageId,t.target,t.property]);
}

@Component({
  selector: 'ui-playback-track-list', standalone: true, imports: [ActionControl],
  changeDetection: ChangeDetectionStrategy.OnPush, styles: [editorStyles],
  template: `
    @let active = track();
    <!-- Bind the live selected property of all three placeholders. With a static
         attribute WebKit can display a neighbour after the active option leaves. -->
    <label>{{t('track')}}
      <span class="ui-select-control"><select #picker class="ui-field-control" data-track [disabled]="disabled() || !matches().length"
        (change)="select(picker)">
        @if (!matches().length) {
          <option value="">{{t(scene().tracks.length ? 'noResults' : 'empty')}}</option>
        } @else if (!includesActive()) {
          <option value="" disabled [selected]="true">{{t('selection')}}</option>
        }
        @for (track of matches(); track track.id) {
          <option [value]="track.id" [selected]="track === active">{{track.name}}
            @if (track.locked) { · {{t('locked')}} }
            @if (track.hidden) { · {{t('hidden')}} }
          </option>
        }
      </select></span>
    </label>
    <details #settings [open]="!scene().tracks.length" (toggle)="expanded.set(settings.open)">
      <summary>{{t('trackSettings')}}</summary>
      <div class="stack">
        <input type="search" class="ui-field-control" data-track-search (keydown)="$event.key === 'Enter' && !$event.isComposing ? $event.preventDefault() : undefined" [disabled]="disabled()" [placeholder]="t('search')"
          [attr.aria-label]="t('search')" [value]="query()" (input)="query.set($any($event.target).value)">
        @if (active && includesActive()) {
          <div class="row">
            <button uiAction data-edit="lock" [disabled]="disabled()" (click)="toggle(active,'locked')">
              {{t(active.locked ? 'unlock' : 'lock')}}
            </button>
            <button uiAction data-edit="hide" [disabled]="disabled()" (click)="toggle(active,'hidden')">
              {{t(active.hidden ? 'show' : 'hide')}}
            </button>
            <button uiAction data-edit="up" [disabled]="disabled() || !!active.locked || index() <= 0"
              (click)="move(active,-1)">{{t('up')}}</button>
            <button uiAction data-edit="down" [disabled]="disabled() || !!active.locked || index() === scene().tracks.length - 1"
              (click)="move(active,1)">{{t('down')}}</button>
            @if (confirming()) {
              <button uiAction tone="danger" data-edit="confirm-track" [disabled]="disabled() || !!active.locked"
                (click)="remove(active)">{{t('confirm')}}</button>
              <button uiAction [disabled]="disabled()" (click)="confirming.set(false)">{{t('cancel')}}</button>
            } @else {
              <button uiAction tone="danger" data-edit="remove-track" [disabled]="disabled() || !!active.locked"
                (click)="confirming.set(true)">{{t('removeTrack')}}</button>
            }
          </div>
        }
        @if (expanded()) {
          <!-- Reconcile selection even when no candidate survives this frame. -->
          @let selected = choice();
          @if (available().length) {
            <label>{{t('searchTarget')}}
              <input type="search" class="ui-field-control" data-target-search [disabled]="disabled()"
                [value]="targetQuery()" (input)="targetQuery.set($any($event.target).value)"
                (keydown)="$event.key === 'Enter' && !$event.isComposing ? $event.preventDefault() : undefined">
            </label>
            @if (ranges().length > 1) {
              <label>{{t('targetRange')}}
                <span class="ui-select-control"><select #range class="ui-field-control" data-target-range [disabled]="disabled()" (change)="choose(range.value)">
                  @for (range of ranges(); track range.start) {
                    <option [value]="groups()[range.start].id" [selected]="range.start === offset()">{{range.start + 1}}–{{range.end}} / {{groups().length}}</option>
                  }
                </select></span>
              </label>
            }
            <label>{{t('object')}}
              <span class="ui-select-control"><select #object class="ui-field-control" data-target-object [disabled]="disabled() || !groups().length"
                (change)="choose(object.value)">
                @if (!selected) { <option value="" disabled [selected]="true">{{t('selection')}}</option> }
                @for (group of visibleGroups(); track group.id) {
                  <option [value]="group.id" [selected]="group.id === selected?.group">{{group.label}}</option>
                }
              </select></span>
            </label>
            @if (group(); as current) {
              <label>{{t('target')}}
                <span class="ui-select-control"><select #property class="ui-field-control" data-target [disabled]="disabled()"
                  (change)="choice.set({group:current.id, property:property.value})">
                  @if (!selected?.property) { <option value="" disabled [selected]="true">{{t('selection')}}</option> }
                  @for (candidate of current.properties; track candidate.id) {
                    <option [value]="candidate.id" [selected]="candidate.id === selected?.property">{{candidate.target.name}}</option>
                  }
                </select></span>
              </label>
              <button uiAction data-edit="add-track" [disabled]="disabled() || !selected?.property" (click)="add(property.value)">{{t('addTrack')}}</button>
            } @else {
              <p class="note" role="status">{{t(groups().length ? 'selection' : 'noTargets')}}</p>
            }
          } @else {
            <p class="note">{{t(targets().length ? 'allAdded' : 'noTargets')}}</p>
          }
        }
      </div>
    </details>
  `,
})
export class PlaybackTrackList {
  readonly scene = input.required<PlaybackScene>();
  readonly selectedTrack = input.required<string|null>();
  readonly session = input<object | string>('');
  readonly targets = input<readonly PlaybackTrackTarget[]>([]);
  readonly disabled = input(false);
  readonly trackSelected = output<string>();
  readonly edit = output<PlaybackEdit>();

  protected readonly t = injectEditorText();
  protected readonly track = computed(() => this.scene().tracks.find(track => track.id === this.selectedTrack()));
  protected readonly index = computed(() => this.scene().tracks.findIndex(track => track.id === this.selectedTrack()));
  protected readonly confirming = linkedSignal(() => { this.track(); this.session(); return false; });
  protected readonly expanded = signal(false);
  private readonly sceneId = computed(() => this.scene().id);
  protected readonly query = linkedSignal(() => { this.sceneId(); this.session(); return ''; });
  protected readonly matches = computed(() => {
    const query = this.query().trim().toLocaleLowerCase();
    return this.scene().tracks.filter(t => [t.name,t.id,t.target,t.property].some(s => s.toLocaleLowerCase().includes(query)));
  });
  protected readonly includesActive = computed(() => {
    const active = this.track();
    return active && this.matches().includes(active);
  });
  protected readonly available = computed(() => {
    const occupied = new Set(this.scene().tracks.map(candidateId));
    const groups = new Map<string,TargetGroup>();
    for (const target of this.targets()) {
      const id = candidateId(target);
      if (occupied.has(id)) continue;
      const key = JSON.stringify([target.pageId,target.target]);
      let group = groups.get(key);
      if (!group) {
        group = {id:key,label:[target.pageId,target.target].filter(Boolean).join(' / '),properties:[]};
        groups.set(key,group);
      }
      group.properties.push({id,target});
    }
    return [...groups.values()];
  });
  protected readonly targetQuery = linkedSignal(() => { this.sceneId(); this.session(); return ''; });
  protected readonly groups = computed(() => {
    const q = this.targetQuery().trim().toLocaleLowerCase();
    return q ? this.available().filter(g => g.label.toLocaleLowerCase().includes(q) ||
      g.properties.some(p => p.target.name.toLocaleLowerCase().includes(q))) : this.available();
  });

  // Keep identity through reordering and closing. Never silently select the neighbour
  // of an option which disappeared, even if the browser chose it at the old index.
  private readonly candidates = computed(() => ({
    session:this.session(), scene:this.sceneId(), query:this.targetQuery(), groups:this.groups(),
  }));
  protected readonly choice = linkedSignal<ReturnType<typeof this.candidates>, TargetChoice|null>({
    source: this.candidates,
    computation: (next,previous) => {
      if (!previous || previous.source.session !== next.session || previous.source.scene !== next.scene ||
          previous.source.query !== next.query) return this.first(next.groups[0]);
      const group = next.groups.find(g => g.id === previous.value?.group);
      if (!group) return null;
      const property = group.properties.find(p => p.id === previous.value?.property);
      return {group:group.id,property:property?.id ?? ''};
    },
  });
  protected readonly group = computed(() => this.groups().find(g => g.id === this.choice()?.group));
  protected readonly ranges = computed(() => {
    const count = this.groups().length;
    return Array.from({length:Math.ceil(count / groupSize)}, (_,i) =>
      ({start:i*groupSize,end:Math.min((i+1)*groupSize,count)}));
  });
  protected readonly offset = computed(() =>
    groupSize * Math.floor(Math.max(0,this.groups().indexOf(this.group()!)) / groupSize));
  protected readonly visibleGroups = computed(() => this.groups().slice(this.offset(),this.offset()+groupSize));
  private first(group?: TargetGroup) {
    return group ? {group:group.id,property:group.properties[0].id} : null;
  }
  protected choose(id: string) {
    if (!this.disabled()) this.choice.set(this.first(this.groups().find(g => g.id === id)));
  }

  protected select(picker: HTMLSelectElement) {
    const selected = picker.value;
    picker.value = this.includesActive() ? this.selectedTrack()! : '';
    if (selected) this.trackSelected.emit(selected);
  }
  protected add(id: string) {
    if (!this.expanded() || this.disabled() || id !== this.choice()?.property) return;
    const candidate = this.group()?.properties.find(option => option.id === id);
    if (!candidate) return;
    const {name, target, property, pageId, kind, value} = candidate.target;
    const track: PlaybackTrack = {id:localId('track-',this.scene().tracks),name,target,property,
      ...(pageId !== undefined ? {pageId} : {}),kind,keys:[{timeMs:0,value}]};
    this.query.set('');
    this.edit.emit({type:'add-track', sceneId:this.scene().id, track});
  }
  protected toggle(track: PlaybackTrack, property: 'locked'|'hidden') {
    this.edit.emit({type:'update-track', sceneId:this.scene().id, trackId:track.id, property, value:!track[property]});
  }
  protected move(track: PlaybackTrack, delta: -1|1) {
    this.edit.emit({type:'move-track', sceneId:this.scene().id, trackId:track.id, delta});
  }
  protected remove(track: PlaybackTrack) {
    this.confirming.set(false);
    this.edit.emit({type:'remove-track', sceneId:this.scene().id, trackId:track.id});
  }
}
