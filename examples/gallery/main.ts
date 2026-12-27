import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideUiLocale } from '../../.ui/generated/angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { PlaybackController } from '../../.ui/generated/angular/playback';
import { Select } from '../../.ui/generated/angular/selection';

const english = new URLSearchParams(location.search).get('lang') === 'en';
const t = (ja: string, en: string) => english ? en : ja;
const scenes = [
  { id: 'orbit', title: t('星の軌道', 'Orbit'), type: t('動く図解', 'Motion') },
  { id: 'journal', title: t('島の手帖', 'Field notes'), type: t('読み物', 'Editorial') },
  { id: 'signal', title: t('風の記録', 'Wind log'), type: t('データ分析', 'Analytics') },
  { id: 'guided', title: t('見学予約', 'Plan a visit'), type: t('段階入力', 'Form') },
  { id: 'dense', title: t('観測一覧', 'Stations'), type: t('業務一覧', 'Operations') },
] as const;
type Profile = typeof scenes[number]['id'];
const requested = new URLSearchParams(location.search).get('scene');
const initial = scenes.find(scene => scene.id === requested) ?? scenes[0];

@Component({
  selector: 'island-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, Select],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
class Gallery {
  readonly t = t;
  readonly scenes = scenes;
  readonly scene = signal<typeof scenes[number]>(initial);
  readonly profile = signal<Profile>(initial.id);
  readonly profiles = scenes.map(({ id }) => ({ value: id, label: id }));
  readonly dates = ['08/12', '08/13', '08/14'].map(value => ({ value, label: value }));
  readonly sizes = ['1', '2', '3', '4'].map(value => ({ value, label: value }));
  readonly clock = new PlaybackController({
    version: 1, scenes: [{ id: 'sky', name: 'Night sky', durationMs: 12000, tracks: [{
      id: 'pass', name: 'Pass', target: 'satellite', property: 'progress', kind: 'number',
      keys: [{ timeMs: 0, value: 0 }, { timeMs: 12000, value: 1 }],
    }] }],
  });
  readonly pass = computed(() => {
    const f = Number(this.clock.frame().samples[0].value);
    const seconds = Math.round(720 * f);
    return { x: 50 + 580 * f, y: 289 - 864 * f * (1 - f), elevation: Math.round(62 * 4 * f * (1 - f)),
      minute: String(Math.floor(seconds / 60)).padStart(2, '0'), second: String(seconds % 60).padStart(2, '0') };
  });
  readonly stars = Array.from({ length: 70 }, (_, i) => ({
    x: (i * 93 + i * i * 17) % 680, y: (i * 73 + i * i * 11) % 302, r: i % 5 === 0 ? 1.75 : 0.85,
  }));
  readonly chapters = [
    { title: t('光の届く岬', 'First light'), body: t('夜が明ける前、東の岬に登った。雲と海のあいだに細い光が差すと、波の輪郭が一つずつ浮かんだ。', 'At first light we climbed the eastern cape. A thin band of sunlight traced the edge of each wave.') },
    { title: t('午後の風', 'Afternoon wind'), body: t('海風が吹き始めると、丘の草は斜面の下から順に揺れた。岬の風速計が一日の最高値を記録した。', 'The sea breeze moved up the hillside, bending the grass in waves. The cape recorded its strongest gust of the day.') },
    { title: t('灯台の帰り道', 'Last ferry'), body: t('沖に小さな灯りがともる。灯台の影を横切って、港に向かう最後の船が長い航跡を残した。', 'Beyond the lighthouse a light flickered into view. The last ferry turned into the bay, drawing a long wake.') },
  ];
  readonly chapter = signal(0);
  readonly readings = [3.5, 4.8, 4.1, 6.4, 5.6, 7.8, 9.2, 8.5, 6.1, 5.9, 4.6, 3.2];
  readonly hour = signal(6);
  readonly date = signal('08/12');
  readonly visitors = signal('2');
  readonly review = signal(false);
  readonly stations = [
    { name: t('東の岬', 'East cape'), wind: 9.2, temp: 24.8 },
    { name: t('南灯台', 'South light'), wind: 6.2, temp: 23.1 },
    { name: t('白砂の浜', 'White beach'), wind: 7.8, temp: 26.4 },
    { name: t('北の入江', 'North inlet'), wind: 4.1, temp: 22.9 },
    { name: t('観測所', 'Observatory'), wind: 5.4, temp: 20.2 },
  ];
  readonly descending = signal(true);
  readonly sorted = computed(() => [...this.stations].sort((a, b) =>
    (this.descending() ? -1 : 1) * (a.wind - b.wind)));
  readonly selected = signal(this.stations[0]);

  constructor() {
    document.documentElement.lang = english ? 'en' : 'ja';
    document.title = t('島の観測所', 'Island Observatory') + ' · UI Foundation';
    this.clock.seek(4400);
    inject(DestroyRef).onDestroy(() => this.clock.destroy());
  }
  open(scene: typeof scenes[number]) {
    this.clock.pause();
    this.scene.set(scene);
    this.profile.set(scene.id);
  }
  compare(value: string | null) {
    const profile = scenes.find(item => item.id === value);
    if (profile) this.profile.set(profile.id);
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

bootstrapApplication(Gallery, { providers: provideUiLocale({locale: english ? 'en-US' : 'ja-JP'}) }).catch(error => console.error(error));
