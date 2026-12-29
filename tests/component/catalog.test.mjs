import '@angular/compiler';
import {after, test} from 'node:test';
import assert from 'node:assert/strict';
import {Window} from 'happy-dom';
import {bootstrapApplication, createApplication} from '@angular/platform-browser';
import {createComponent, destroyPlatform, ErrorHandler, signal} from '@angular/core';
import {provideUiIcons} from '../../build/compiled/.ui/generated/angular/icons/defaults.js';
import {shape as folder} from '../../build/compiled/.ui/generated/angular/icons/folder.js';
import {applyPlaybackEdit, PlaybackEditor, PlaybackTimeline} from '../../build/compiled/.ui/generated/angular/playback-editor.js';
import {ChoiceCatalog} from '../../build/compiled/tests/fixture-app/choice-catalog.js';
import {CollectionCatalog} from '../../build/compiled/tests/fixture-app/collection-catalog.js';
import {DisplayCatalog} from '../../build/compiled/tests/fixture-app/display-catalog.js';
import {FloatingCatalog} from '../../build/compiled/tests/fixture-app/floating-catalog.js';
import {SchedulerCatalog} from '../../build/compiled/tests/fixture-app/scheduler-catalog.js';

const window = new Window({url:'http://localhost/'});
// Use the same compiled Angular fixtures as Playwright for state and DOM ownership.
// Layout, trusted input, keyboard navigation and focus stay in Chromium.
for (const key of [
  'window', 'document', 'Node', 'HTMLElement', 'Element', 'Event', 'location',
  'MutationObserver', 'ResizeObserver', 'HTMLInputElement', 'getComputedStyle',
  'requestAnimationFrame', 'cancelAnimationFrame', 'KeyboardEvent', 'MouseEvent',
  'Document', 'SVGElement', 'HTMLButtonElement', 'HTMLSelectElement',
]) {
  globalThis[key] = window[key];
}
after(() => {
  destroyPlatform();
  window.close();
});

function element(selector) {
  const result = document.querySelector(selector);
  assert.ok(result, selector);
  return result;
}

function label(text) {
  const parent = [...document.querySelectorAll('label')].find(item => item.textContent.trim() === text);
  assert.ok(parent, text);
  return parent.querySelector('input');
}

function button(parent, name) {
  const result = [...parent.querySelectorAll('button')].find(item =>
    (item.getAttribute('aria-label') ?? item.textContent).trim() === name);
  assert.ok(result, name);
  assert.equal(result.disabled, false);
  return result;
}

async function mount(t, component) {
  document.body.innerHTML = '<fixture-app></fixture-app>';
  const errors = [];
  const app = await bootstrapApplication(component, {
    providers: [
      provideUiIcons(folder),
      {provide: ErrorHandler, useValue: {handleError(error) { errors.push(error); }}},
    ],
  });
  t.after(() => {
    app.destroy();
    assert.deepEqual(errors, []);
  });
  await app.whenStable();
  return async (target, value) => {
    const control = typeof target === 'string' ? element(target) : target;
    assert.equal(control.disabled, false, control.id || control.outerHTML);
    assert.ok(!control.readOnly, control.id || control.outerHTML);
    if (value === undefined) {
      control.click();
    } else {
      control.value = value;
      control.dispatchEvent(new Event(control.tagName === 'SELECT' ? 'change' : 'input', {bubbles:true}));
    }
    await app.whenStable();
  };
}

for (const condition of ['canProceed', 'branch', 'disabled', 'removed']) {
  test(`wizard invalidates a deferred transition after ${condition} changes`, async t => {
    const act = await mount(t, ChoiceCatalog);
    const wizard = element('#step-draft').closest('ui-wizard');
    await act('#step-draft', '条件変更前の入力');
    await act(button(wizard, '次へ'));
    assert.equal(element('#wizard-request-count').textContent.trim(), '1');
    await act(condition === 'canProceed' ? label('段階を進められる') :
      {branch:'#wizard-branch', disabled:'#wizard-disable', removed:'#wizard-remove'}[condition]);
    await act('#wizard-approve');
    assert.equal(element('#wizard-approved').textContent.trim(), 'false');
    const active = wizard.querySelectorAll('ui-wizard-step:not([hidden])');
    assert.equal(active.length, 1);
    assert.equal(active[0], element('#step-draft').closest('ui-wizard-step'));
    assert.equal(active[0].querySelector('h3').textContent.trim(), '入力');
    assert.equal(element('#step-draft').value, '条件変更前の入力');
  });
}

test('data view normalizes pages and retains an inactive query', async t => {
  const act = await mount(t, CollectionCatalog);
  const state = () => JSON.parse(element('#view-state').textContent);
  const view = element('ui-data-view');
  await act('#view-bad-page');
  assert.equal(state().page, 3);
  assert.equal(view.querySelectorAll('li').length, 1);
  await act('#view-remove');
  assert.equal(state().page, 1);
  await act('#view-reset');
  await act(element('ui-data-view input[type=search]'), 'missing');
  assert.match(view.textContent, /条件に一致する項目はありません。/);
  await act('#view-features');
  await act('#view-pager');
  assert.equal(view.querySelectorAll('li').length, 5);
  assert.equal(state().query, 'missing');
  assert.equal(view.querySelector('[role=alert]'), null);
});

test('metric distinguishes zero, unavailable comparison, missing data and locale formats', async t => {
  const act = await mount(t, DisplayCatalog);
  const metric = element('ui-metric-card');
  assert.match(metric.textContent, /1,250 件/);
  assert.match(metric.textContent, /前回: 1,000/);
  assert.match(metric.textContent, /増減: \+250/);
  await act(label('増減を百分率で表示'));
  assert.match(metric.textContent, /増減: \+25%/);
  await act(label('比較値'), '0');
  assert.match(metric.textContent, /比較できません/);
  await act(label('統計値'), '0');
  assert.equal(element('.ui-metric-value').textContent.trim(), '0 件');
  await act(label('統計値が未取得'));
  assert.equal(element('.ui-metric-value').textContent.trim(), '未取得');
  await act(label('統計値が未取得'));
  await act(label('統計値'), '1250.5');
  await act('select[aria-label="表示言語"]', 'de-DE');
  assert.match(metric.textContent, /1\.250,5 件/);
  await act('select[aria-label="数値表示"]', 'currency');
  assert.match(metric.textContent, /¥/);
});

test('tooltip transfers only its own description and releases it on destroy', async t => {
  const act = await mount(t, FloatingCatalog);
  const anchor = element('[data-testid=tooltip-anchor]');
  const other = element('[data-testid=tooltip-other]');
  assert.equal(anchor.getAttribute('aria-describedby'), 'permanent-description floating-tooltip');
  await act('[data-testid=tooltip-external-description]');
  await act('[data-testid=tooltip-target]');
  assert.equal(anchor.getAttribute('aria-describedby'), 'permanent-description extra-description');
  assert.equal(other.getAttribute('aria-describedby'), 'floating-tooltip');
  await act('[data-testid=tooltip-destroy]');
  assert.equal(other.getAttribute('aria-describedby'), null);
  assert.equal(anchor.getAttribute('aria-describedby'), 'permanent-description extra-description');
});

test('destroyed scheduler rejects its old move response', async t => {
  const act = await mount(t, SchedulerCatalog);
  await act('#schedule-view', 'day');
  const card = element('ui-scheduler [data-scheduler-event="fold"]');
  await act(button(card, '重複する時刻の会議と長い予約名ABCDEFGHIJKLMNOPQRSTUVWXYZの移動先を編集'));
  element('#schedule-start-fold');
  await act(button(card, '移動を要求'));
  assert.equal(element('#request-count').textContent.trim(), '1');
  await act('#destroy');
  assert.equal(document.querySelector('ui-scheduler'), null);
  await act('#move-old');
  assert.equal(element('#result').textContent.trim(), 'false');
  assert.equal(element('#cancel-count').textContent.trim(), '0');
});

async function mountPlayback(t, component) {
  const errors = [];
  const app = await createApplication({providers: [
    provideUiIcons(folder),
    {provide: ErrorHandler, useValue: {handleError(error) { errors.push(error); }}},
  ]});
  const ref = createComponent(component, {environmentInjector: app.injector});
  const host = ref.location.nativeElement;
  app.attachView(ref.hostView);
  t.after(() => {
    app.detachView(ref.hostView);
    ref.destroy();
    host.remove();
    app.destroy();
    assert.deepEqual(errors, []);
  });
  document.body.replaceChildren(host);
  return {ref, render: () => app.tick()};
}

test('a standalone timeline follows value inputs and only accepted signal changes', async t => {
  const {ref, render} = await mountPlayback(t, PlaybackTimeline);
  const track = signal('wind');
  const times = signal([0]);
  ref.setInput('scene', {id:'day', name:'Day', durationMs:2000, tracks:[
    {id:'wind', name:'Wind', target:'flag', property:'x', kind:'number',
      keys:[0,1000,2000].map(timeMs => ({timeMs, value:timeMs / 100}))},
  ]});
  ref.setInput('timeMs', 0);
  ref.setInput('selectedTrack', track());
  ref.setInput('selection', times());
  render();
  const changes = [];
  ref.instance.keysSelected.subscribe(event => changes.push(event));
  const toggle = time => element('[data-lane="wind"] [data-key="' + time + '"]').dispatchEvent(
    new KeyboardEvent('keydown', {key:'Enter', shiftKey:true, bubbles:true, cancelable:true}));
  toggle(1000);
  assert.deepEqual(changes.pop(), {trackId:'wind', times:[1000,0]});
  assert.deepEqual(ref.instance.selection(), [0]);

  ref.setInput('selectedTrack', track.asReadonly());
  ref.setInput('selection', times.asReadonly());
  render();
  toggle(1000); // Parent rejects this request.
  toggle(2000);
  assert.deepEqual(changes.splice(0), [
    {trackId:'wind', times:[1000,0]}, {trackId:'wind', times:[2000,0]},
  ]);
  times.set([2000,0]); // Parent accepts the second request before the next render.
  toggle(0);
  track.set(null);
  toggle(1000);
  assert.deepEqual(changes, [{trackId:'wind', times:[2000]}, {trackId:'wind', times:[1000]}]);
});

test('rejected moves cannot borrow a different edit’s change to the document', async t => {
  const {ref, render} = await mountPlayback(t, PlaybackEditor);
  let state = {version:1, scenes:[{id:'day', name:'Day', durationMs:2000, tracks:
    ['wind','rain'].map(id => ({id, name:id, target:id, property:'x', kind:'number',
      keys:[0,1000,2000].map(timeMs => ({timeMs, value:timeMs / 100}))}))}]};
  let selected = 'wind', time = 0;
  const commands = [];
  ref.instance.trackSelected.subscribe(id => selected = id);
  ref.instance.seek.subscribe(ms => time = ms);
  ref.instance.edit.subscribe(edit => {
    commands.push(edit.trackId);
    if (edit.trackId === 'wind') state = applyPlaybackEdit(state, edit);
  });
  const update = () => {
    ref.setInput('document', state);
    ref.setInput('selectedTrack', selected);
    ref.setInput('timeMs', time);
    render();
  };
  update();
  const key = (lane, ms, key, shiftKey = false) => {
    const marker = element('[data-lane="' + lane + '"] [data-key="' + ms + '"]');
    marker.dispatchEvent(new KeyboardEvent('keydown', {key, shiftKey, bubbles:true, cancelable:true}));
  };
  key('wind', 0, 'Enter');
  key('wind', 1000, 'Enter', true);
  key('wind', 1000, 'ArrowRight');
  key('rain', 1000, 'Enter');
  key('rain', 1000, 'ArrowRight');
  update();
  update();
  assert.deepEqual(commands, ['wind','rain']);
  assert.deepEqual(state.scenes[0].tracks.map(track => track.keys.map(k => k.timeMs)),
    [[100,1100,2000], [0,1000,2000]]);
  assert.equal(selected, 'rain');
  assert.equal(time, 1000);
  assert.equal(element('[data-lane="rain"] [data-key="1000"]').getAttribute('aria-pressed'), 'true');
  assert.equal(element('[data-key-count]').dataset.keyCount, '1');
});
