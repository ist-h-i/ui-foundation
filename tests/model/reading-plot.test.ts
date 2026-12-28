import { strict as assert } from 'node:assert';
import test from 'node:test';
import { formatPlotTicks, plotGeometry, plotTicks } from '../../templates/angular/reading-plot-model.ts';

const readings = [0, 2.5, 7.5, 10, 9.6, 0].map((value, index) => ({
  value, label: index + ':00', tick: String(index), description: String(value) + ' m/s',
}));

test('the curve passes through every measurement without introducing a new peak', () => {
  const series = plotGeometry(readings, 10);
  assert.ok(series);
  assert.deepEqual(series.percent, [0,25,75,100,96,0]);
  const numbers = series.path.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi)!.map(Number);
  assert.deepEqual(numbers.splice(0,2), [0,100]);
  for (let i = 1; i < readings.length; i++) {
    const [x1,y1,x2,y2,x,y] = numbers.splice(0,6);
    assert.ok(x1 > (i-1)*100 && x1 < x2 && x2 < x);
    assert.equal(x, i*100);
    assert.equal(y, 100 - 10*readings[i].value);
    const previous = 100 - 10*readings[i-1].value;
    assert.ok([y1,y2].every(v => v >= Math.min(previous,y) && v <= Math.max(previous,y)));
  }
  assert.equal(numbers.length, 0);
  assert.deepEqual(plotTicks(10,5),[10,8,6,4,2,0]);
  assert.deepEqual(plotTicks(1,2),[1,0.5,0]);
});

test('incomplete or out-of-scale readings are never drawn as zero or clipped to the chart', () => {
  for (const value of [-0.001, 10.01, Number.NaN, Infinity]) {
    assert.equal(plotGeometry([...readings, {...readings[1], value}], 10), null);
  }
  for (const maximum of [-1,0,NaN,Infinity]) assert.equal(plotGeometry(readings, maximum), null);
  for (const entry of [{label:''}, {description:' '}, {tick:''}]) {
    assert.equal(plotGeometry([{...readings[0],...entry},readings[1]], 10), null);
  }
  assert.equal(plotGeometry([],10), null);
  assert.equal(plotGeometry(readings.slice(0,1),10), null);
  assert.equal(plotGeometry(Array(4),10), null);
});

test('axis labels follow the locale and do not expose binary rounding or collapse small scales to zero', () => {
  assert.deepEqual(formatPlotTicks(7, 5, 'en'), ['7','5.6','4.2','2.8','1.4','0']);
  assert.deepEqual(formatPlotTicks(1.5, 2, 'de-DE'), ['1,5','0,75','0']);
  for (const maximum of [0.000003, 0.01234, 7.16, 1_000_000, Number.MAX_VALUE]) {
    const labels = formatPlotTicks(maximum, 5, 'ja-JP');
    assert.equal(new Set(labels).size, 6);
    assert.equal(labels.at(-1), '0');
    assert.ok(labels.every(label => label.length <= 11 && !label.includes('∞')));
  }
});
