import { Component, computed, signal, viewChild } from '@angular/core';
import { ActionControl, FieldControl, FormField } from '../../.ui/generated/angular/core';
import { Container, Stack } from '../../.ui/generated/angular/layout';
import { Typography } from '../../.ui/generated/angular/display';
import { currentPage, DrawingSurface, makeDrawingObject, newDrawingPage } from '../../.ui/generated/angular/drawing';
import { evaluatePlayback, PlaybackController, type PlaybackFrame } from '../../.ui/generated/angular/playback';
import {
  applyPlaybackProjectIntent, createPlaybackWorkspace, projectDrawing, type PlaybackProjectIntent,
} from '../../.ui/generated/angular/playback-drawing';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Container, Stack, Typography, FormField, FieldControl, ActionControl, DrawingSurface],
  template: `
    <main lang="ja">
      <ui-container>
        @let shown = display();
        <h1 uiTypography="page-title">確認欄の位置を調整</h1>
        <ui-form-field controlId="drawing-note" label="レイアウトのメモ">
          <input uiFieldControl data-note type="text">
        </ui-form-field>
        <ui-form-field controlId="coordinate" label="確認欄の左端の座標 x" required
          [hint]="'0 から ' + limit + ' までの整数を入力し、Enter キーか確定ボタンで反映します。'" hintPosition="before"
          [error]="invalid() ? '範囲内の整数に修正してください。' : rejected() ? '反映できませんでした。座標を確認してください。' : null">
          <input uiFieldControl data-draft #editor type="text" inputmode="numeric" [value]="draft() ?? shown.x"
            (focus)="player.pause()" (input)="edit(editor.value, shown.frame)"
            (compositionstart)="composing.set(true)" (compositionend)="composing.set(false); edit(editor.value, shown.frame)"
            (keydown)="onKey($event, shown.frame)">
        </ui-form-field>
        <ui-stack direction="horizontal" gap="compact">
          <button uiAction type="button" emphasis="primary" tone="normal" (click)="commit(shown.frame)"
            [disabled]="draft() === null || composing() || invalid()">座標を確定</button>
          <button uiAction type="button" emphasis="secondary" tone="normal" (click)="discardDraft()"
            [disabled]="draft() === null || composing()">座標の入力を取り消す</button>
          <button uiAction type="button" data-load emphasis="secondary" tone="normal" (click)="load()">原本を再読み込み</button>
          <button uiAction type="button" data-conflict emphasis="secondary" tone="normal"
            (click)="reviseSource()">別の編集で原本の開始位置を変更</button>
        </ui-stack>
        @if (warning()) {
          <p role="alert"><strong data-warning>{{ warning() }}</strong>
            {{ warning() === 'conflict' ? '原本の開始位置が変わりました。手元の入力と図はそのままです。' :
              '入力または編集が残っているため、再読み込みを保留しました。' }}
          </p>
          <ui-stack direction="horizontal" gap="compact">
            <button uiAction type="button" data-continue emphasis="primary" tone="normal"
              (click)="continueEditing(editor)">入力を続ける</button>
            <button uiAction type="button" emphasis="secondary" tone="danger" [disabled]="composing()"
              (click)="openSource()">入力と編集を破棄して原本を開く</button>
          </ui-stack>
        }
        <ui-stack direction="horizontal" gap="compact">
          <button uiAction type="button" data-play emphasis="secondary" tone="normal"
            [disabled]="editing() || player.reduced()" (click)="player.state().playing ? player.pause() : player.play()">
            {{ player.state().playing ? '一時停止' : '動きを再生' }}
          </button>
          <button uiAction type="button" data-step emphasis="primary" tone="normal"
            [disabled]="editing() || shown.x + 10 > limit" (click)="setX(shown.x + 10, shown.frame)">右に10移動</button>
          <button uiAction type="button" data-undo emphasis="secondary" tone="normal"
            [disabled]="editing() || !workspace().past.length" (click)="apply({type: 'undo'})">元に戻す</button>
          <button uiAction type="button" data-redo emphasis="secondary" tone="normal"
            [disabled]="editing() || !workspace().future.length" (click)="apply({type: 'redo'})">やり直す</button>
          <button uiAction type="button" emphasis="secondary" tone="normal" (click)="surface().fit()">全体を表示</button>
        </ui-stack>
        @if (player.reduced()) { <p>動きを減らす設定のため、座標の入力か移動ボタンを使ってください。</p> }
        <p role="status">再生　<span data-playing>{{ player.state().playing ? 'on' : 'off' }}</span></p>
        <p [attr.aria-live]="player.state().playing ? 'off' : 'polite'">現在の x 座標　<strong data-state>{{ shown.x }}</strong></p>
        <ui-drawing-surface label="申請書の確認欄" [state]="shown.drawing" [readonly]="true"
          (intent)="apply({type: 'drawing', action: $event})" />
      </ui-container>
    </main>
  `,
})
export class AppComponent {
  private readonly page = { ...newDrawingPage('申請書'), width: 240, height: 140, margin: 0 };
  private readonly box = makeDrawingObject('rect', this.page.layers[0]!.id,
    { x: 10, y: 40, width: 80, height: 50 }, { name: '確認欄', text: '確認' });
  readonly limit = this.page.width - this.box.width;
  private readonly frameMs = 80;
  private readonly source = signal(this.createSource(this.box.x));
  private readonly opened = signal(this.source());
  readonly workspace = signal(this.opened());
  readonly player = new PlaybackController(this.workspace().playback);
  private readonly time = computed(() => Math.floor(this.player.state().timeMs / this.frameMs) * this.frameMs);
  readonly display = computed(() => {
    const project = this.workspace();
    const frame = evaluatePlayback(project.playback, this.time());
    const drawing = projectDrawing(project.drawing, frame);
    return { frame, drawing, x: currentPage(drawing).objects[0]!.x };
  });
  readonly surface = viewChild.required(DrawingSurface);
  readonly draft = signal<string | null>(null);
  readonly composing = signal(false);
  readonly editing = computed(() => this.composing() || this.draft() !== null);
  readonly invalid = computed(() => {
    const raw = this.draft();
    return raw !== null && !this.composing() && (!/^[0-9]+$/.test(raw) || Number(raw) > this.limit);
  });
  readonly rejected = signal(false);
  private readonly pending = signal(false);
  readonly warning = computed(() => this.source() !== this.opened() ? 'conflict' : this.pending() ? 'pending' : '');

  private createSource(start: number) {
    return createPlaybackWorkspace({
      version: 1,
      drawing: { version: 1, pages: [{ ...this.page, objects: [{ ...this.box, x: start }] }] },
      playback: {
        version: 1,
        scenes: [{
          id: 'preview', name: '確認欄の移動', durationMs: 120 * this.frameMs,
          tracks: [{
            id: 'horizontal', name: '確認欄の左端', pageId: this.page.id, target: this.box.id,
            kind: 'number', property: 'x',
            keys: Array.from({ length: 121 }, (_, i) => ({
              timeMs: i * this.frameMs, value: start + i, curve: 'step' as const,
            })),
          }],
        }],
      },
    });
  }

  ngAfterViewInit(): void {
    this.surface().fit();
  }

  edit(raw: string, frame: PlaybackFrame): void {
    this.player.seek(frame.timeMs);
    this.draft.set(raw);
    this.rejected.set(false);
  }

  onKey(event: KeyboardEvent, frame: PlaybackFrame): void {
    if (event.key === 'Enter' && !event.isComposing) this.commit(frame);
  }

  commit(frame: PlaybackFrame): void {
    const raw = this.draft();
    if (raw === null || this.composing() || this.invalid()) return;
    if (this.setX(Number(raw), frame)) this.discardDraft();
  }

  discardDraft(): void {
    if (this.composing()) return;
    this.draft.set(null);
    this.rejected.set(false);
    this.pending.set(false);
  }

  load(): void {
    this.player.pause();
    const state = this.workspace();
    if (this.source() !== this.opened()) return;
    if (this.editing() || state.contentId !== state.savedId) {
      this.pending.set(true);
      return;
    }
    this.openSource();
  }

  reviseSource(): void {
    this.player.pause();
    const start = currentPage(this.source().drawing).objects[0]!.x;
    this.source.set(this.createSource(start === this.box.x ? this.box.x + 10 : this.box.x));
  }

  continueEditing(input: HTMLInputElement): void {
    this.pending.set(false);
    input.focus();
  }

  openSource(): void {
    if (this.composing()) return;
    const source = this.source();
    this.player.replace(source.playback, 0);
    this.opened.set(source);
    this.workspace.set(source);
    this.discardDraft();
  }

  setX(x: number, frame: PlaybackFrame): boolean {
    if (this.composing() || !Number.isInteger(x) || x < 0 || x > this.limit) return false;
    this.player.seek(frame.timeMs);
    return this.apply({
      type: 'keyframe', frame,
      action: { type: 'update', changes: [{ id: this.box.id, changes: { x } }] },
    });
  }

  apply(intent: PlaybackProjectIntent): boolean {
    if (intent.type === 'undo' || intent.type === 'redo') {
      if (this.editing()) return false;
      this.player.pause();
    }
    const result = applyPlaybackProjectIntent(this.workspace(), intent);
    if (intent.type === 'keyframe') this.rejected.set(!result.accepted);
    if (!result.accepted) return false;
    this.workspace.set(result.state);
    if (this.player.document() !== result.state.playback) this.player.replace(result.state.playback);
    return true;
  }

  ngOnDestroy(): void {
    this.player.destroy();
  }
}
