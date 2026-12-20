import {afterRenderEffect, Directive, ElementRef, inject, input, output, untracked} from '@angular/core';
import {MediaPlayer} from './media-player';
import {isMediaVisible} from './media-dom';
import type {PlaybackController, PlaybackMediaConnection} from './playback';

// A compositor can deliver a picture before currentTime catches up. Allow
// one 30 Hz display interval of lead, scaled to media time at the actual rate.
// This bounds acceptance only. The clock always uses the decoded timestamp.
const presentationLeadSeconds = 1 / 30;

export type PlaybackMediaStatus =
  | 'detached' | 'loading' | 'ready' | 'playing' | 'paused' | 'seeking' | 'waiting' | 'ended'
  | 'load-error' | 'play-rejected' | 'seek-rejected';

/** Bind a single native player as the source of time. Never advance between observations. */
@Directive({
  selector: 'ui-audio-player[uiPlaybackMedia],ui-video-player[uiPlaybackMedia]',
  standalone: true,
})
export class MediaPlaybackSync {
  readonly uiPlaybackMedia = input.required<PlaybackController | null>();
  readonly mediaSyncChange = output<PlaybackMediaStatus>();
  private readonly player = inject(MediaPlayer);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    afterRenderEffect(cleanup => {
      const controller = this.uiPlaybackMedia();
      const kind = this.player.kind();
      const source = this.player.src();
      const disabled = this.player.disabled();
      untracked(() => {
        const media = this.host.querySelector(kind);
        if (!controller || !media || disabled) {
          this.mediaSyncChange.emit('detached');
          return;
        }
        cleanup(observePlayback(controller, this.player, media, source, this.host,
          status => this.mediaSyncChange.emit(status)));
      });
    });
  }
}

function observePlayback(controller: PlaybackController, player: MediaPlayer, media: HTMLMediaElement,
    source: string, host: HTMLElement, report: (status: PlaybackMediaStatus) => void): () => void {
  const url = media.src;
  const view = media.ownerDocument.defaultView!;
  const video = media instanceof HTMLVideoElement && typeof media.requestVideoFrameCallback === 'function'
    && typeof media.cancelVideoFrameCallback === 'function' ? media : null;
  const life = new AbortController();
  let status: PlaybackMediaStatus | undefined;
  let subscription: PlaybackMediaConnection;
  let queuedSeek: number | null = null;
  let last = controller.state().timeMs;
  let videoFloor = 0;
  let frameId: number | null = null;
  let generation = 0;
  const sameSource = () => !life.signal.aborted && source === player.src() && media.src === url
    && host.contains(media) && !player.disabled();
  const current = () => sameSource() && media.currentSrc === url;
  const notify = (next: PlaybackMediaStatus) => {
    if (status === next || life.signal.aborted) return;
    status = next;
    report(next);
  };
  const cancel = () => {
    ++generation;
    if (frameId === null) return;
    if (video) video.cancelVideoFrameCallback(frameId);
    else view.cancelAnimationFrame(frameId);
    frameId = null;
  };
  const hold = (next: PlaybackMediaStatus) => {
    cancel();
    subscription.sample(last, next === 'waiting' && !media.paused, media.playbackRate);
    notify(next);
  };
  const sample = (seconds: number, next: PlaybackMediaStatus) => {
    if (!Number.isFinite(seconds) || seconds < 0 || !current()) return;
    if (media.paused || !controller.reduced()) last = seconds * 1000;
    subscription.sample(last, next === 'playing' || (next === 'waiting' && !media.paused), media.playbackRate);
    notify(next);
  };
  function schedule() {
    // Keep observing a natively playing video across preference changes. The controller
    // suppresses scene updates while motion is reduced, then accepts the next real frame.
    if (!current() || frameId !== null || status !== 'playing') return;
    const version = generation;
    const draw = (seconds: number) => {
      if (version !== generation || !current()) return;
      frameId = null;
      if (media.paused || media.ended || media.seeking || media.readyState < 2) return;
      if (video) {
        // Pictures may arrive out of order, even after a valid first frame.
        // A long callback gap does not widen the presentation window.
        const ceiling = media.currentTime + media.playbackRate * presentationLeadSeconds;
        if (!Number.isFinite(seconds) || !Number.isFinite(ceiling) || seconds < videoFloor || seconds > ceiling) {
          schedule();
          return;
        }
        videoFloor = seconds;
      }
      sample(seconds, 'playing');
      schedule();
    };
    frameId = video ? video.requestVideoFrameCallback((_, frame) => draw(frame.mediaTime))
      : view.requestAnimationFrame(() => draw(media.currentTime));
  }

  // The native element owns readiness. currentTime can change while the previous
  // picture is still visible, so seeking must not publish the requested position.
  function settled(newInterval = false) {
    if (!current() || media.error || media.seeking || media.readyState < 2 || queuedSeek !== null) return;
    cancel();
    const phase = media.ended ? 'ended' : media.paused ? (status === 'loading' ? 'ready' : 'paused')
      : media.readyState < 3 ? 'waiting' : 'playing';
    // A speed change, pause or resume can occur between the compositor's
    // notification and currentTime catching up. Only a seek, stop or load
    // establishes a new interval, even when the UI clock is frozen.
    const position = video && !newInterval ? Math.max(videoFloor, media.currentTime) : media.currentTime;
    if (video && Number.isFinite(position)) videoFloor = position;
    sample(position, phase);
    schedule();
  }
  function seek(timeMs: number) {
    if (!sameSource()) return;
    if (media.readyState < 1 || !current()) {
      queuedSeek = timeMs;
      hold('loading');
      return;
    }
    queuedSeek = null;
    hold('seeking');
    const target = Math.min(timeMs / 1000, media.duration);
    if (video && video.paused) {
      // Request the paused picture before moving. A decoder can otherwise
      // skip to a later keyframe even when currentTime reaches the target.
      const version = generation;
      try {
        frameId = video.requestVideoFrameCallback((_, frame) => {
          if (version !== generation || !current()) return;
          frameId = null;
          // Only an exact, completed observation can settle ahead of seeked.
          if (video.paused && !video.seeking && video.currentTime === target && frame.mediaTime === target) {
            settled(true);
          }
        });
      } catch {
        // A player that rejects paused callbacks can still seek normally.
      }
    }
    try {
      if (!player.seek(target)) hold('seek-rejected');
      else if (!media.seeking) settled(true);
    } catch {
      hold('seek-rejected');
    }
  }
  function listen(event: string, handler: () => void) {
    media.addEventListener(event, () => { if (sameSource()) handler(); }, {signal: life.signal});
  }
  function dispose() {
    if (life.signal.aborted) return;
    const owned = sameSource();
    life.abort();
    failures.unsubscribe();
    stops.unsubscribe();
    cancel();
    if (owned) player.pause();
  }

  const stops = player.stopped.subscribe(() => {
    if (!sameSource()) return;
    queuedSeek = null;
    controller.pause();
    cancel();
    if (media.readyState < 1) hold('loading');
    else settled(true);
  });
  const failures = player.playbackFailed.subscribe(reason => {
    if (!sameSource() || reason === 'fullscreen') return;
    if (reason === 'play') hold('play-rejected');
    else if (media.error) hold('load-error');
  });
  subscription = controller.attachMedia({
    play() {
      if (sameSource() && isMediaVisible(host)) void player.play();
    },
    pause() {
      if (!sameSource()) return;
      player.pause();
      settled();
    },
    setSpeed(speed) {
      if (sameSource()) player.setPlaybackRate(speed);
    },
    seek,
    disconnected() {
      if (life.signal.aborted) return;
      dispose();
      report('detached');
    },
  });
  listen('loadstart', () => { if (media.readyState < 2) hold('loading'); });
  listen('loadedmetadata', () => { if (queuedSeek !== null) seek(queuedSeek); });
  // The controller already entered seeking before requesting its paused picture.
  listen('seeking', () => { if (media.seeking && status !== 'seeking') hold('seeking'); });
  listen('waiting', () => {
    if (!media.seeking && !media.paused && media.readyState < 3) hold('waiting');
  });
  // Some audio decoders expose time in discrete steps. Accept a fresh native
  // sample immediately, even if the next animation frame has not arrived yet.
  if (!video) listen('timeupdate', () => {
    if (status === 'playing' && !media.seeking && !media.paused && !media.ended && media.readyState >= 3) {
      sample(media.currentTime, 'playing');
    }
  });
  for (const event of ['loadeddata', 'seeked']) listen(event, () => settled(true));
  for (const event of ['playing', 'pause', 'ended', 'ratechange']) {
    listen(event, settled);
  }
  if (media.error) hold('load-error');
  else if (media.seeking) hold('seeking');
  else {
    hold('loading');
    settled();
  }
  return () => {
    dispose();
    subscription.detach();
  };
}
