import {ChangeDetectionStrategy, Component, input, signal} from '@angular/core';
import {ActionControl} from '../../.ui/generated/angular/action-control';
import {Disclosure} from '../../.ui/generated/angular/disclosure';
import {MediaPlayer, type MediaCaption} from '../../.ui/generated/angular/media';
import {MediaPlaybackSync, type PlaybackMediaStatus} from '../../.ui/generated/angular/playback-media';
import type {PlaybackController} from '../../.ui/generated/angular/playback';

type Mode = 'off' | 'video' | 'audio';
const labels: Record<PlaybackMediaStatus, readonly [string, string]> = {
  detached: ['連動なし', 'Independent'],
  loading: ['読み込み中', 'Loading'],
  ready: ['再生できます', 'Ready'],
  playing: ['連動中', 'Following media'],
  paused: ['一時停止', 'Paused'],
  waiting: ['読み込み待ち', 'Buffering'],
  seeking: ['移動中', 'Seeking'],
  ended: ['再生終了', 'Ended'],
  'load-error': ['読み込めませんでした。再読み込みするか別の媒体を選んでください。', 'Unable to load. Retry or choose another source.'],
  'play-rejected': ['再生できませんでした。再生ボタンで再試行できます。', 'Playback blocked. Press Play to try again.'],
  'seek-rejected': ['この位置には移動できません。別の位置を選んでください。', 'Cannot seek here. Choose another position.'],
};

@Component({
  selector: 'playback-media-demo', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, Disclosure, MediaPlayer, MediaPlaybackSync],
  styles: `
    :host {display:block;min-inline-size:0;overflow-wrap:anywhere}
    .sources {display:flex;flex-wrap:wrap;align-items:center;gap:var(--ui-space-control-gap)}
    .sources button {max-inline-size:100%}
    .clock {margin-inline-start:auto;font-variant-numeric:tabular-nums}
    p {margin-block:var(--ui-space-field)}
  `,
  template: `
    <ui-disclosure [title]="t('動画・音声に合わせる','Follow video or audio')" [open]="opened()" (openChange)="expand($event)">
      <div class="sources" role="group" [attr.aria-label]="t('再生時刻の基準','Time source')">
        @for (source of modes; track source.id) {
          <button uiAction [attr.data-source]="source.id" [attr.aria-pressed]="source.id===mode()"
            [emphasis]="source.id===mode()?'primary':'secondary'" (click)="select(source.id)">
            {{english()?source.en:source.ja}}
          </button>
        }
        <span class="clock" dir="ltr"><span [attr.data-media-clock]="controller().state().timeMs">{{round(controller().state().timeMs)}}</span> ms</span>
      </div>
      @if(mode()!=='off') {
        <p role="status" [attr.data-sync]="sync()">{{labels[sync()][english()?1:0]}}</p>
        <ui-video-player [kind]="mode()==='video'?'video':'audio'" [uiPlaybackMedia]="controller()"
          (mediaSyncChange)="observe($event)" [src]="mode()==='video'?video:audio" controls="custom" preload="auto"
          [label]="mode()==='video'?t('通信の流れとフレーム番号','Packet path and frame number'):t('時刻確認用の音','Timing tone')"
          [captions]="captions" [transcript]="t('送信元を出たデータは4秒後に中継点へ、8秒後に受信先へ到着します。','The packet reaches the relay at 4 seconds and the destination at 8 seconds.')" />
      } @else {
        <p>{{t('動画または音声を選ぶと、図と送信件数がその再生位置に連動します。','Choose a video or audio source to synchronize the diagram and packet count.')}}</p>
      }
    </ui-disclosure>
  `,
})
export class PlaybackMediaDemo {
  readonly controller = input.required<PlaybackController>();
  readonly english = input(false);
  readonly opened = signal(false);
  readonly mode = signal<Mode>('off');
  readonly sync = signal<PlaybackMediaStatus>('detached');
  readonly labels = labels;
  readonly round = Math.round;
  readonly modes = [
    {id:'off',ja:'連動なし',en:'Independent'},
    {id:'video',ja:'動画',en:'Video'},
    {id:'audio',ja:'音声',en:'Audio'},
  ] as const;
  readonly video = '/assets/media/playback-link.webm';
  readonly audio = '/assets/media/tone.wav';
  readonly captions: readonly MediaCaption[] = [
    {id:'ja',language:'ja',label:'日本語',src:'/assets/media/playback-link.ja.vtt'},
    {id:'en',language:'en',label:'English',src:'/assets/media/playback-link.en.vtt'},
  ];
  t(ja:string, en:string) {return this.english() ? en : ja;}
  expand(value:boolean) {
    this.opened.set(value);
    if (!value) this.select('off');
  }
  select(mode:Mode) {
    if (this.mode() === mode) return;
    this.mode.set(mode);
    this.sync.set(mode === 'off' ? 'detached' : 'loading');
  }
  observe(phase:PlaybackMediaStatus) {
    this.sync.set(phase);
    if (phase === 'detached') this.mode.set('off');
  }
}
