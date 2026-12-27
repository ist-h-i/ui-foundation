import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, Injector, signal,
} from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideUiLocale } from '../../.ui/generated/angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { RadioGroup, RadioOption } from '../../.ui/generated/angular/form-controls';
import { PlaybackController } from '../../.ui/generated/angular/playback';
import { Select } from '../../.ui/generated/angular/selection';

const params = new URLSearchParams(location.search);
const english = params.get('lang') === 'en';
const t = (ja: string, en: string) => english ? en : ja;
const scenes = [
  { id: 'orbit', title: t('衛星の軌道', 'Satellite'), short: t('衛星', 'Sky') },
  { id: 'journal', title: t('島の手帖', 'Journal'), short: t('手帖', 'Log') },
  { id: 'signal', title: t('風速', 'Wind'), short: t('風速', 'Wind') },
  { id: 'guided', title: t('観測会', 'Visit'), short: t('観測会', 'Visit') },
  { id: 'dense', title: t('観測地点', 'Stations'), short: t('地点', 'Sites') },
] as const;
type Scene = typeof scenes[number];
const initial = scenes.find(scene => scene.id === params.get('scene')) ?? scenes[0];
const readings = [3.5, 4.8, 4.1, 6.4, 5.6, 7.8, 9.2, 8.5, 6.1, 5.9, 4.6, 3.2]
  .map((wind, i) => ({ wind, time: (8+i) + ':00' }));
const stationHour = readings.findIndex(item => item.time === '14:00');

@Component({
  selector: 'island-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, RadioGroup, RadioOption, Select],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
class Gallery {
  readonly t = t;
  readonly scenes = scenes;
  readonly scene = signal<Scene>(initial);
  readonly profile = signal<Scene['id']>(initial.id);
  readonly profiles = scenes.map(({ id }) => ({ value: id, label: id }));
  readonly settings = signal(false);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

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

  readonly chapters = [
    { id: 'dawn', name: t('朝','Dawn'), title: t('光の届く岬', 'First light'),
      body: t('夜が明ける前、東の岬に登った。雲と海のあいだに細い光が差すと、波の輪郭が一つずつ浮かんだ。',
        'Before dawn we climbed the eastern cape. A thin band of sunlight traced the edge of each wave.'),
      alt: t('赤い朝日と灯台の間に、海鳥が三羽。', 'Three seabirds glide between the rising sun and the lighthouse.') },
    { id: 'wind', name: t('昼','Noon'), title: t('午後の風', 'Afternoon wind'),
      body: t('海風が吹き始めると、丘の草は斜面の下から順に揺れた。岬の風速計が一日の最高値を記録した。',
        'The sea breeze moved up the hillside, bending the grass in waves. The cape recorded its strongest wind of the day.'),
      alt: t('風速計の向こうに白波が立ち、灯台の上には大きな入道雲。', 'Whitecaps beyond a wind gauge, with a towering cloud above the lighthouse.') },
    { id: 'ferry', name: t('夕','Dusk'), title: t('灯台の帰り道', 'Last ferry'),
      body: t('沖に小さな灯りがともる。灯台の影を横切って、港に向かう最後の船が長い航跡を残した。',
        'Beyond the lighthouse a light flickered into view. The last ferry turned into the bay, drawing a long wake.'),
      alt: t('細い月の下、灯台の光が夕暮れの海を照らす。', 'Under a crescent moon, the lighthouse beam reaches across the water.') },
  ];
  readonly chapter = signal('dawn');
  readonly story = computed(() => this.chapters.find(item => item.id === this.chapter())!);

  readonly readings = readings;
  readonly ticks = [10, 8, 6, 4, 2, 0];
  readonly hour = signal(stationHour);
  readonly reading = computed(() => readings[this.hour()]);
  readonly peak = readings.reduce((a,b) => b.wind > a.wind ? b : a);
  readonly mean = (readings.reduce((sum, item) => sum + item.wind, 0) / readings.length).toFixed(1);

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

  readonly stations = [
    { name: t('東の岬', 'East cape'), wind: readings[stationHour].wind, temp: 24.8, x: 399, y: 160 },
    { name: t('南灯台', 'South light'), wind: 6.2, temp: 23.1, x: 277, y: 293 },
    { name: t('白砂の浜', 'White beach'), wind: 7.8, temp: 26.4, x: 100, y: 210 },
    { name: t('北の入江', 'North inlet'), wind: 4.1, temp: 22.9, x: 177, y: 82 },
    { name: t('観測所', 'Observatory'), wind: 5.4, temp: 20.2, x: 241, y: 168 },
  ];
  readonly descending = signal(true);
  readonly sorted = computed(() => [...this.stations].sort((a, b) =>
    (this.descending() ? -1 : 1) * (a.wind - b.wind)));
  readonly selected = signal(this.stations[0]);
  readonly windRank = computed(() => 1 + this.stations.filter(item => item.wind > this.selected().wind).length);

  constructor() {
    document.documentElement.lang = english ? 'en' : 'ja';
    document.title = t('島の観測所', 'Island Observatory') + ' · UI Foundation';
    this.clock.seek(4400);
    inject(DestroyRef).onDestroy(() => this.clock.destroy());
  }

  open(scene: Scene) {
    this.clock.pause();
    this.scene.set(scene);
    this.profile.set(scene.id);
  }

  compare(value: string | null) {
    const profile = scenes.find(item => item.id === value);
    if (profile) this.profile.set(profile.id);
  }

  keepHourFocus(event: FocusEvent) {
    // Only a control hidden by the layout switch hands off its focus. Tab and clicks leave normally.
    const from = event.target;
    if (event.relatedTarget || !(from instanceof HTMLElement) || !from.isConnected || from.getClientRects().length) return;
    const next = from instanceof HTMLInputElement ? '.current button' : '.scrub input';
    from.closest('.graph')?.querySelector<HTMLElement>(next)?.focus();
  }

  // Only East cape at 14:00 is present in both data sets. Normal navigation retains the last selection.
  compareReading(destination: 'signal' | 'dense') {
    if (destination === 'signal') this.hour.set(stationHour);
    else this.selected.set(this.stations[0]);
    this.open(scenes.find(item => item.id === destination)!);
    afterNextRender(() => this.host.nativeElement.querySelector('h1')?.focus(), { injector: this.injector });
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
