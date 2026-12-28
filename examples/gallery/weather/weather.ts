import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { ReadingPlot, type ReadingPoint } from '../../../.ui/generated/angular/display';
import { Dialog } from '../../../.ui/generated/angular/dialog';
import { shore } from './shore';
import { Glyph } from '../glyph';
import { type Profile, t } from '../shared';

const hourly = [3.5, 4.8, 4.1, 6.4, 5.6, 7.8, 9.2, 8.5, 6.1, 5.9, 4.6, 3.2];
const readings: readonly ReadingPoint[] = hourly.map((value, index) => {
  const hour = index + 8;
  return { value, label: hour + ':00', tick: hour + t('時', ''), description: hour + ':00 · ' + value + ' m/s' };
});
const stationHour = readings.findIndex(item => item.label === '14:00');
// The map numbers identify locations, never their place in the current sort.
const stations = [
  { id: 1, name: t('東の岬', 'East cape'), wind: hourly[stationHour], temp: 24.8, x: 399, y: 160 },
  { id: 2, name: t('白砂の浜', 'White beach'), wind: 7.8, temp: 26.4, x: 100, y: 210 },
  { id: 3, name: t('南灯台', 'South light'), wind: 6.2, temp: 23.1, x: 277, y: 293 },
  { id: 4, name: t('観測所', 'Observatory'), wind: 5.4, temp: 20.2, x: 241, y: 168 },
  { id: 5, name: t('北の入江', 'North inlet'), wind: 4.1, temp: 22.9, x: 177, y: 82 },
];
type Station = typeof stations[number];

export class WeatherState {
  readonly hour = signal(stationHour);
  readonly selected = signal(stations[0]);
  readonly descending = signal(true);
  readonly sorted = computed(() => [...stations].sort((a,b) => (this.descending() ? -1 : 1) * (a.wind - b.wind)));
}

@Component({
  selector: 'island-weather',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReadingPlot, Glyph, Dialog],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
  host: { '[attr.data-style]': 'profile()' },
})
export class Weather {
  readonly profile = input.required<Profile>();
  readonly stationsOnly = input(false);
  readonly open = output<'signal' | 'dense'>();
  readonly state = input.required<WeatherState>();
  protected readonly t = t;
  protected readonly shore = shore;
  protected readonly stations = stations;
  protected readonly readings = readings;
  protected readonly date = t('8月12日','Aug 12');
  protected readonly choosePlace = signal(false);
  protected readonly station = computed(() => this.state().selected());
  protected readonly hourly = computed(() => this.station() === stations[0]);
  protected readonly time = computed(() => this.hourly() ? readings[this.state().hour()].label : '14:00');
  protected readonly speed = computed(() => this.hourly() ? readings[this.state().hour()].value : this.station().wind);
  protected readonly peak = Math.max(...hourly);
  protected readonly mean = (hourly.reduce((sum, wind) => sum + wind, 0) / hourly.length).toFixed(1);
  protected readonly rank = computed(() => 1 + stations.filter(s => s.wind > this.station().wind).length);

  protected select(place: Station) {
    this.state().selected.set(place);
    this.choosePlace.set(false);
  }

  protected detail() {
    this.select(stations[0]);
    this.state().hour.set(stationHour);
    this.open.emit('signal');
  }
}
