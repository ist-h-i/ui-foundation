import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, inject, Injector, input, linkedSignal, output, signal, viewChild,
} from '@angular/core';
import type {DraftOwner, PendingDraft} from './editing-drafts';
import {sceneStart, type PlaybackDocument, type PlaybackScene} from './playback-model';
import {applyPlaybackEdit, keyEditApplied, type PlaybackEdit, type PlaybackTrackTarget} from './playback-editor-model';
import {injectEditorText, type EditorLabel, type PlaybackKeySelection} from './playback-editor-shared';
import {SceneList, PlaybackTrackList} from './playback-editor-lists';
import {KeyframeInspector} from './playback-editor-inspector';
import {PlaybackTimeline} from './playback-editor-timeline';

export {SceneList, PlaybackTrackList, KeyframeInspector, PlaybackTimeline, applyPlaybackEdit};
export type {PlaybackEdit, PlaybackTrackTarget, PlaybackKeySelection, DraftOwner, PendingDraft};

interface PendingNavigation {
  readonly moves: Map<string, Extract<PlaybackEdit, {type:'move-keys'|'duplicate-keys'}>>;
  /** Missing until the next gesture. Null means navigation outside the keys. */
  choice?: PlaybackKeySelection|null;
}

function message(error: unknown): EditorLabel {
  if (!(error instanceof RangeError)) return 'invalid';
  switch (error.message) {
    case 'collision': return 'collision';
    case 'shortened': return 'shortened';
    case 'duration': return 'durationError';
    case 'position': case 'key-time': return 'range';
    case 'last-key': return 'lastKey';
    case 'locked': return 'lockError';
    default: return 'invalid';
  }
}

/** Each part can be placed independently. This composition translates the scene's
 * local offsets to the absolute clock and publishes a new selection after adoption. */
@Component({
  selector:'ui-playback-editor', standalone:true, changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[PlaybackTimeline, PlaybackTrackList, KeyframeInspector, SceneList],
  styles:[`
    :host { display:block; min-inline-size:0; overflow-wrap:anywhere; }
    .layout { display:flex; flex-wrap:wrap; align-items:start; gap:var(--ui-space-field); }
    .sidebar, ui-keyframe-inspector { flex:1 1 var(--ui-size-sidebar); min-inline-size:0; }
    .sidebar { display:grid; gap:var(--ui-space-control-gap); grid-template-columns:minmax(0,1fr); }
    ui-playback-timeline { flex:3 1 calc(var(--ui-size-grid-item) * 2); }
    .error { color:var(--ui-color-danger); }
    .note { color:var(--ui-color-muted); font-size:var(--ui-text-small); }
  `],
  template:`
    @let current = scene();
    <div role="group" [attr.aria-label]="t('editor')" [attr.data-scene-id]="current.id"
      [attr.data-track-id]="trackId()" [attr.data-key-count]="selection().length">
      @if (problem() || error()) {
        <p class="error" role="alert">{{problem() ? t(problem()!) : error()}}</p>
      }
      <div class="layout">
        <div class="sidebar">
          <ui-scene-list [document]="document()" [sceneId]="current.id" [session]="session()" [disabled]="disabled()"
            (sceneSelected)="go($event)" (edit)="submit($event)" />
          <ui-playback-track-list [scene]="current" [selectedTrack]="trackId()" [targets]="targets()" [session]="session()"
            [disabled]="disabled()" (trackSelected)="selectTrack($event)" (edit)="submit($event)" />
        </div>
        <ui-playback-timeline [scene]="current" [timeMs]="local()" [selectedTrack]="trackId" [selection]="selection"
          [session]="session()" [disabled]="disabled()" (keysSelected)="pick($event)"
          (seek)="seekTo(start()+$event)" (edit)="submit($event)" />
        <ui-keyframe-inspector [document]="document()" [scene]="current" [timeMs]="local()" [selectedTrack]="trackId()" [selection]="selection()"
          [session]="session()" [disabled]="disabled()" (keysSelected)="pick($event)" (edit)="submit($event)" />
      </div>
      @if (selection()[0] === current.durationMs && current !== document().scenes.at(-1)) {
        <p class="note">{{t('sceneEnd')}}</p>
      }
    </div>
  `,
})
export class PlaybackEditor implements DraftOwner {
  readonly document = input.required<PlaybackDocument>();
  /** Absolute clock position. Individual timeline/inspector components take scene-local time. */
  readonly timeMs = input.required<number>();
  readonly selectedTrack = input<string|null>(null);
  readonly targets = input<readonly PlaybackTrackTarget[]>([]);
  readonly error = input('');
  readonly session = input<object|string>('');
  readonly disabled = input(false);
  readonly seek = output<number>();
  readonly trackSelected = output<string|null>();
  readonly edit = output<PlaybackEdit>();

  private readonly inspector = viewChild(KeyframeInspector);
  private readonly scenes = viewChild(SceneList);
  readonly pendingDrafts = computed(() => [...(this.scenes()?.pendingDrafts() ?? []), ...(this.inspector()?.pendingDrafts() ?? [])]);
  readonly draftRevision = computed(() => (this.scenes()?.draftRevision() ?? 0) + (this.inspector()?.draftRevision() ?? 0));
  discardDraft(expected: PendingDraft) {
    if (this.disabled()) return false;
    const discarded = !!(this.scenes()?.discardDraft(expected) || this.inspector()?.discardDraft(expected));
    if (discarded) this.problem.set(null);
    return discarded;
  }
  revealDraft(expected: PendingDraft) {
    if (this.disabled()) return false;
    if (this.scenes()?.revealDraft(expected)) return true;
    const inspector = this.inspector(), scene = inspector?.draftScene(expected);
    if (!inspector || !scene || expected.phase === 'submitting') return false;
    if (expected.availability === 'detached' || this.sceneId() === scene) return inspector.revealDraft(expected);
    this.go(scene);
    afterNextRender(() => {
      if (this.sceneId() === scene) inspector.revealDraft(expected);
    },{injector:this.injector});
    return true;
  }
  private readonly injector = inject(Injector);
  protected readonly t = injectEditorText();
  protected readonly problem = signal<EditorLabel|null>(null);
  protected readonly scene = computed(() => {
    let local = this.timeMs();
    for (const scene of this.document().scenes) {
      if (local < scene.durationMs) return scene;
      local -= scene.durationMs;
    }
    return this.document().scenes.at(-1)!;
  });
  protected readonly start = computed(() => sceneStart(this.document(),this.scene().id));
  protected readonly local = computed(() => this.timeMs() - this.start());
  private readonly sceneId = computed(() => this.scene().id);
  private readonly preferred = linkedSignal(() => { this.session(); this.sceneId(); return this.selectedTrack(); });
  private readonly track = computed(() => {
    const tracks = this.scene().tracks;
    return tracks.find(t => t.id === this.preferred()) ?? tracks[0];
  });
  protected readonly trackId = computed(() => this.track()?.id ?? null);
  private readonly picked = linkedSignal<readonly number[]>(() => {
    this.session(); this.sceneId(); this.trackId();
    return [];
  });
  protected readonly selection = computed(() => {
    const keys = this.track()?.keys;
    if (!keys || !this.picked().length) return [];
    const selected = new Set(this.picked());
    const remaining = new Set(keys.filter(k => selected.has(k.timeMs)).map(k => k.timeMs));
    return this.picked().filter(time => remaining.has(time));
  });

  // Only the latest intent may navigate after the parent adopts an edit.
  private followUp?: PendingNavigation;
  private seekPending = false;
  protected seekTo(time: number) {
    if (this.disabled()) return;
    if (this.followUp) this.followUp.choice = null;
    if (!this.seekPending) {
      this.seekPending = true;
      afterNextRender(() => { this.seekPending = false; }, {injector:this.injector});
    }
    this.seek.emit(time);
  }
  protected go(id: string) {
    if (this.disabled()) return;
    this.problem.set(null);
    this.seekTo(sceneStart(this.document(),id));
    this.trackSelected.emit(this.document().scenes.find(s => s.id === id)?.tracks[0]?.id ?? null);
  }
  protected selectTrack(trackId: string|null) {
    if (this.disabled()) return;
    this.problem.set(null);
    if (this.followUp) this.followUp.choice = null;
    this.preferred.set(trackId);
    this.trackSelected.emit(trackId);
  }
  protected pick(selection: PlaybackKeySelection) {
    if (this.disabled()) return;
    this.selectTrack(selection.trackId);
    this.picked.set(selection.times);
    const position = selection.times[0];
    if (position !== undefined) this.seekTo(this.at(this.scene(),position));
    if (this.followUp) this.followUp.choice = selection;
  }
  private at(scene: PlaybackScene, local: number) {
    // A key at the right boundary still belongs to this scene, even though the
    // playback clock displays the next scene's first frame at that instant.
    const last = scene.durationMs - (scene === this.document().scenes.at(-1) ? 0 : 1);
    return sceneStart(this.document(),scene.id) + Math.min(local,last);
  }

  protected submit(command: PlaybackEdit) {
    if (this.disabled() || command.sceneId !== this.sceneId()) return;
    // The inspector can also submit against a marker that is moving.
    if ('trackId' in command && this.followUp?.moves.has(command.trackId)) return;
    if (this.inspector()?.conflictsWith(command)) {
      this.problem.set('draftPending');
      return;
    }
    const before = this.document(), previousScene = this.scene(), session = this.session(), position = this.local();
    this.problem.set(null);
    try {
      if (applyPlaybackEdit(before,command) === before) return;
    } catch (error) {
      this.problem.set(message(error));
      return;
    }
    const pending: PendingNavigation = {moves:this.followUp?.moves ?? new Map()};
    if (command.type === 'move-keys') pending.moves.set(command.trackId,command);
    const selectedBefore = this.trackId();
    this.followUp = pending;
    // A prior seek is already pausing the parent at a more recent position.
    if (!this.seekPending) this.seek.emit(this.timeMs());
    this.edit.emit(command);
    afterNextRender(() => {
      if (this.followUp !== pending) return;
      this.followUp = undefined;
      if (this.session() !== session || this.document() === before || this.disabled()) return;
      const choice = pending.choice;
      if (choice !== undefined) {
        // Resolve the newer selection by its original keys, even when one
        // destination reuses a different key's former timestamp.
        const move = choice && pending.moves.get(choice.trackId);
        if (choice && move && this.trackId() === choice.trackId && keyEditApplied(previousScene,this.scene(),move)) {
          const moved = new Set(move.times);
          const times = choice.times.map(t => moved.has(t) ? t + move.deltaMs : t);
          this.picked.set(times);
          if (times[0] !== choice.times[0]) this.seekTo(this.at(this.scene(),times[0]));
        }
        return;
      }
      const current = this.document().scenes;
      const scene = current.find(s => s.id === command.sceneId);
      switch (command.type) {
        case 'add-scene': case 'duplicate-scene': {
          const id = command.type === 'add-scene' ? command.scene.id : command.id;
          if (current.some(s => s.id === id)) this.go(id);
          return;
        }
        case 'remove-scene': {
          const index = before.scenes.findIndex(s => s.id === command.sceneId);
          if (!scene) this.go(current[Math.min(index,current.length - 1)].id);
          return;
        }
        case 'move-scene': case 'update-scene':
          if (scene) this.seekTo(this.at(scene,position));
          return;
        case 'add-track':
          if (scene === this.scene() && scene.tracks.some(t => t.id === command.track.id))
            this.pick({trackId:command.track.id, times:[0]});
          return;
        case 'remove-track':
          if (scene === this.scene() && !scene.tracks.some(t => t.id === command.trackId))
            this.selectTrack(scene.tracks[0]?.id ?? null);
          return;
        case 'move-track': case 'update-track': return;
      }
      if (this.trackId() !== selectedBefore && this.trackId() !== command.trackId) return;
      if (!keyEditApplied(previousScene,this.scene(),command)) return;
      if (command.type === 'remove-keys') this.picked.set([]);
      else this.pick({trackId:command.trackId, times:'key' in command ? [command.key.timeMs] :
        command.times.map(t => t + command.deltaMs)});
    }, {injector:this.injector});
  }
}
