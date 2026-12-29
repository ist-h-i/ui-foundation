import {
  afterNextRender, afterRenderEffect, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, Injector, signal, viewChild,
} from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideUiLocale } from '../../.ui/generated/angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { RadioGroup, RadioOption } from '../../.ui/generated/angular/form-controls';
import { PlaybackController } from '../../.ui/generated/angular/playback';
import { Select } from '../../.ui/generated/angular/selection';

import { Dialog } from '../../.ui/generated/angular/dialog';
import { ApplicationEditor } from './applications/editor';
import { chapters } from './edition/chapters';
import { Glyph } from './glyph';
import { Weather, WeatherState } from './weather/weather';
import { english, profiles, scenes, t, type Profile, type Scene } from './shared';

function requestedView() {
  const params = new URLSearchParams(location.search);
  const scene = scenes.find(item => item.id === params.get('scene'))?.id ?? 'signal';
  const profile = profiles.find(item => item.id === params.get('profile'))?.id ??
    (scene === 'journal' ? 'print' : scene === 'orbit' ? 'flow' : 'coast');
  return { scene, profile };
}

@Component({
  selector: 'island-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, RadioGroup, RadioOption, Select, Dialog, Glyph, Weather, ApplicationEditor],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
  host: { '(window:popstate)': 'restore()', '(document:visibilitychange)': 'visibility()' },
})
class Gallery {
  readonly t = t;
  readonly profiles = profiles;
  readonly scenes = scenes;
  readonly observation = scenes.filter(item => item.id !== 'edit');
  private readonly initial = requestedView();
  readonly scene = signal<Scene>(this.initial.scene);
  readonly profile = signal<Profile>(this.initial.profile);
  readonly openedEditor = signal(this.initial.scene === 'edit');
  private readonly editor = viewChild(ApplicationEditor);
  readonly settings = signal(false);
  private readonly preferences = viewChild.required(Dialog);
  private readonly nativePreferences = viewChild.required(Dialog, {read: ElementRef<HTMLDialogElement>});
  private reopenSettings = false;
  readonly weather = new WeatherState();
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly edition = computed(() => `journal-${this.profile()}-${t('ja','en')}.html`);
  readonly translation = computed(() =>
    `gallery.html?scene=${this.scene()}&profile=${this.profile()}&lang=${t('en','ja')}`);
  readonly directory = 'samples' + t('', '-en') + '.html';

  readonly clock = new PlaybackController({
    version: 1, scenes: [{ id: 'sky', name: 'Night sky', durationMs: 12000, tracks: [{
      id: 'pass', name: 'Pass', target: 'satellite', property: 'progress', kind: 'number',
      keys: [{ timeMs: 0, value: 0 }, { timeMs: 12000, value: 1 }],
    }] }],
  });
  readonly peakAngle = 62;
  readonly pass = computed(() => {
    const f = Number(this.clock.frame().samples[0].value);
    const seconds = Math.round(720 * f);
    const time = '21:' + String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
    // The same parabola drives the marker, the travelled arc and the readout.
    const height = 4 * f * (1 - f);
    const x = 100 * f, y = 100 * (1 - height);
    return { x, y, time, elevation: Math.round(this.peakAngle * height),
      arc: 'M0 100 Q' + (x / 2) + ' ' + (100 - 2*x) + ' ' + x + ' ' + y };
  });

  readonly chapters = chapters(t);
  readonly chapter = signal('dawn');
  readonly story = computed(() => this.chapters.find(item => item.id === this.chapter())!);

  private readonly visitDays = [12, 13, 14];
  readonly schedule = t('8月' + this.visitDays.join('・') + '日', 'Aug ' + this.visitDays.join(', '));
  readonly dates = this.visitDays.map(day => ({ value: '08/' + day, label: t('8月' + day + '日', 'Aug ' + day) }));
  readonly date = signal(this.dates[0].value);
  readonly dateLabel = computed(() => this.dates.find(day => day.value === this.date())!.label);
  readonly sizes = ['1', '2', '3', '4'].map(value => ({
    value, label: value + t('名', value === '1' ? ' guest' : ' guests'),
  }));
  readonly visitors = signal('2');
  readonly review = signal(false);

  constructor() {
    document.documentElement.lang = english ? 'en' : 'ja';
    this.present();
    this.clock.seek(4400);
    afterRenderEffect(() => {
      if (!this.preferences().open() && this.reopenSettings) {
        this.reopenSettings = false;
        this.settings.set(true);
      }
    });
    inject(DestroyRef).onDestroy(() => this.clock.destroy());
  }

  private present() {
    document.documentElement.dataset['uiProfile'] = this.profile();
    const title = scenes.find(item => item.id === this.scene())!.title;
    const context = this.scene() === 'edit' ? 'UI Foundation' : t('島の観測所', 'Island Observatory');
    document.title = title + ' · ' + context;
  }

  private route(change: 'push' | 'replace') {
    this.present();
    // A downloaded copy may be opened directly from disk. No History API
    // permissions, origin storage or network connection are needed there.
    if (location.protocol === 'file:') return;
    const url = new URL(location.href);
    url.searchParams.set('scene', this.scene());
    url.searchParams.set('profile', this.profile());
    if (change === 'push') history.pushState(null, '', url);
    else history.replaceState(null, '', url);
  }

  restore() {
    const page = requestedView();
    this.profile.set(page.profile);
    this.display(page.scene);
    this.present();
  }

  open(scene: Scene) {
    const changed = scene !== this.scene();
    this.display(scene);
    this.route(changed ? 'push' : 'replace');
  }

  private display(scene: Scene) {
    this.clock.pause();
    this.reopenSettings = false;
    this.settings.set(false);
    if (scene === 'edit') this.openedEditor.set(true);
    else this.editor()?.dismissOverlays();
    this.scene.set(scene);
    afterNextRender(() => {
      const headings = this.host.nativeElement.querySelectorAll<HTMLElement>('h1');
      const heading = Array.from(headings).find(el => el.getClientRects().length);
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      window.scrollTo(0,0);
    }, { injector: this.injector });
  }

  openSettings() {
    this.clock.pause();
    if (this.nativePreferences().nativeElement.open) return;
    // Escape and native close can return focus before openChange arrives.
    // Keep this activation until the closed input has reached the dialog.
    if (this.preferences().open()) this.reopenSettings = true;
    else this.settings.set(true);
  }

  closed() {
    // Escape can return focus to the mobile shortcut just before a profile
    // change removes it. Check the new layout without overriding a later move.
    afterNextRender(() => {
      const active = document.activeElement;
      // Some engines still report a control in the closed dialog until blur.
      if (this.settings() || this.reopenSettings || (active && active !== document.body &&
          !active.closest('#settings:not([open])'))) return;
      const choices = this.host.nativeElement.querySelectorAll<HTMLElement>(
        'application-editor .more, application-editor .request-list footer button, button.settings');
      Array.from(choices).find(el => el.getClientRects().length)?.focus({ preventScroll: true });
    }, { injector: this.injector });
  }

  compare(value: string) {
    const profile = profiles.find(item => item.id === value);
    if (!profile || profile.id === this.profile()) return;
    this.profile.set(profile.id);
    this.route('replace');
  }

  visibility() {
    if (document.hidden) this.clock.pause();
  }

  toggleReview() {
    this.review.update(value => !value);
    afterNextRender(() => {
      const target = this.review() ? '.visit [role=status]' : '.visit input:checked';
      this.host.nativeElement.querySelector<HTMLElement>(target)?.focus();
    }, { injector: this.injector });
  }

  toggle() {
    if (this.clock.state().playing) return this.clock.pause();
    if (this.clock.state().timeMs >= this.clock.duration()) this.clock.stop();
    this.clock.play();
  }

  scrub(time: number) {
    this.clock.pause();
    this.clock.seek(time);
  }
}

bootstrapApplication(Gallery, { providers: provideUiLocale({ locale: english ? 'en-US' : 'ja-JP' }) })
  .catch(error => console.error(error));
