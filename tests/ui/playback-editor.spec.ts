import {expect, test, type Page} from '@playwright/test';
import type {PlaybackDocument} from '../../.ui/generated/angular/playback-model';

const editor = (page: Page) => page.locator('ui-playback-editor');
const field = (page: Page, name: string) => editor(page).locator('[data-' + name + ']');
const action = (page: Page, name: string) => editor(page).locator('[data-edit="' + name + '"]');
const lane = (page: Page, id='transfer') => editor(page).locator('[data-lane="' + id + '"]');
const key = (page: Page, time: number, id='transfer') => lane(page,id).locator('[data-key="' + time + '"]');
const main = (page: Page) => page.locator('main[data-revision]');
async function read(page: Page): Promise<PlaybackDocument> {
  return JSON.parse((await page.locator('#playback-state').getAttribute('data-value'))!).project.playback;
}
const times = async (page: Page) => (await read(page)).scenes[0].tracks.find(t => t.id === 'transfer')!.keys.map(k => k.timeMs);
const undo = (page: Page) => page.locator('header [data-action="undo"]').click();
async function open(page: Page) {
  await page.goto('/catalog/playback?example=product&probe=1');
  await expect(key(page,4000)).toBeVisible();
}

test('keyboard scene changes reject truncation and preserve a draft across a language change', async ({page}) => {
  await open(page);
  await editor(page).locator('ui-scene-list summary').press('Enter');
  const duration = field(page,'scene-duration');
  await duration.fill('7000');
  await duration.press('Enter');
  await expect(editor(page).getByRole('alert')).toContainText('移動');
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await page.locator('#lang').click();
  await expect(duration).toHaveValue('7000');
  await expect(editor(page).getByRole('alert')).toContainText('Move');
  await duration.fill('9000');
  await duration.press('Enter');
  await expect.poll(async () => (await read(page)).scenes[0].durationMs).toBe(9000);
  await expect(action(page,'apply-scene')).toHaveCount(0);
  await action(page,'duplicate-scene').press('Enter');
  await expect(main(page)).toHaveAttribute('data-time','9000');
  await expect(field(page,'scene')).not.toHaveValue('intro');
  const copy = (await read(page)).scenes[1];
  expect(copy.tracks).toEqual((await read(page)).scenes[0].tracks);
  await action(page,'earlier').press('Enter');
  await expect(main(page)).toHaveAttribute('data-time','0');
  await expect(field(page,'scene')).toHaveValue(copy.id);
  await action(page,'remove-scene').press('Enter');
  await action(page,'confirm-scene').press('Enter');
  await expect(field(page,'scene')).toHaveValue('intro');
  await expect.poll(async () => (await read(page)).scenes.length).toBe(1);
  await undo(page);
  await expect.poll(async () => (await read(page)).scenes[0].id).toBe(copy.id);
});

test('track search, visibility, locks, ordering and an empty scene with a new target', async ({page}) => {
  await open(page);
  await editor(page).locator('ui-playback-track-list summary').click();
  await field(page,'track-search').fill('transfer');
  await expect(field(page,'track').locator('option')).toHaveCount(1);
  await action(page,'lock').click();
  await expect(action(page,'down')).toBeDisabled();
  await key(page,4000).press('ArrowRight');
  expect(await times(page)).toEqual([0,4000,8000]);
  await action(page,'hide').click();
  await expect.poll(async () => (await read(page)).scenes[0].tracks[0].hidden).toBe(true);
  await action(page,'hide').click();
  await action(page,'lock').click();
  await action(page,'down').click();
  await expect.poll(async () => (await read(page)).scenes[0].tracks[1].id).toBe('transfer');
  await editor(page).locator('ui-scene-list summary').click();
  await action(page,'add-scene').click();
  await expect(main(page)).toHaveAttribute('data-time','8000');
  await expect(field(page,'target')).toBeVisible();
  await action(page,'add-track').click();
  const added = (await read(page)).scenes[1].tracks[0];
  expect(added.keys[0].timeMs).toBe(0);
  await expect(field(page,'track')).toHaveValue(added.id);
  if (!await action(page,'remove-track').isVisible()) await editor(page).locator('ui-playback-track-list summary').click();
  await action(page,'remove-track').click();
  await action(page,'confirm-track').click();
  await expect.poll(async () => (await read(page)).scenes[1].tracks.length).toBe(0);
});

test('the inspector keeps rejected times and invalid numbers, then applies time, value and easing together', async ({page}) => {
  await open(page);
  await key(page,4000).press('Enter');
  await expect(main(page)).toHaveAttribute('data-time','4000');
  const time = field(page,'key-time'), value = field(page,'key-value');
  await expect(value).toHaveValue('450');
  await value.fill('Infinity');
  await expect(action(page,'apply-key')).toBeDisabled();
  await value.fill('333');
  await time.fill('8000');
  await action(page,'apply-key').click();
  await expect(editor(page).getByRole('alert')).toContainText('別の時刻');
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await key(page,0).click();
  await expect(value).toHaveValue('90');
  await key(page,4000).click();
  await expect(value).toHaveValue('333');
  await expect(time).toHaveValue('8000');
  await time.fill('4200');
  await field(page,'curve').selectOption('ease');
  await action(page,'apply-key').click();
  await expect(main(page)).toHaveAttribute('data-time','4200');
  await expect(value).toHaveValue('333');
  await expect(action(page,'apply-key')).toHaveCount(0);
  expect((await read(page)).scenes[0].tracks[0].keys[1]).toEqual({timeMs:4200,value:333,curve:'ease'});
  await undo(page);
  await key(page,4000).click();
  await expect(value).toHaveValue('450');
  await expect(time).toHaveValue('4000');
});

test('moving and duplicating a selection commits one edit each and rejects collisions', async ({page}) => {
  await open(page);
  await key(page,0).press('Enter');
  await key(page,4000).press('Shift+Enter');
  await expect(editor(page).locator('[data-key-count]')).toHaveAttribute('data-key-count','2');
  const delta = field(page,'delta');
  await delta.fill('4000');
  await action(page,'move').click();
  await expect(editor(page).getByRole('alert')).toContainText('別の時刻');
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await delta.fill('500');
  await action(page,'move').click();
  await expect.poll(() => times(page)).toEqual([500,4500,8000]);
  await expect(main(page)).toHaveAttribute('data-revision','1');
  await action(page,'duplicate').click();
  await expect.poll(() => times(page)).toEqual([500,1000,4500,5000,8000]);
  await expect(key(page,5000)).toHaveAttribute('aria-pressed','true');
  await action(page,'remove').click();
  await expect.poll(() => times(page)).toEqual([500,4500,8000]);
  await undo(page);
  await expect.poll(() => times(page)).toEqual([500,1000,4500,5000,8000]);
});

test('drag preview is reversible, snapping uses lane geometry, and keyboard nudges keep focus', async ({page}) => {
  await open(page);
  const marker = key(page,4000);
  await marker.scrollIntoViewIfNeeded();
  const rect = (await marker.boundingBox())!, width = (await lane(page).boundingBox())!.width;
  const x = rect.x + rect.width/2, y = rect.y + rect.height/2;
  const preview = async () => {
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(x + width * 0.122,y,{steps:4});
    await expect(field(page,'moving')).toContainText('5000');
    await expect(main(page)).toHaveAttribute('data-revision','0');
  };
  await preview();
  await page.keyboard.press('Escape');
  await expect(field(page,'moving')).toHaveCount(0);
  await page.mouse.up();
  expect(await times(page)).toEqual([0,4000,8000]);
  await preview();
  await page.mouse.up();
  await expect(key(page,5000)).toBeFocused();
  await expect(main(page)).toHaveAttribute('data-revision','1');
  await field(page,'zoom').selectOption('2');
  await field(page,'snap').selectOption('10');
  await key(page,5000).press('ArrowLeft');
  await expect(key(page,4990)).toBeFocused();
  await expect.poll(() => times(page)).toEqual([0,4990,8000]);
  await expect(main(page)).toHaveAttribute('data-time','4990');
});

test('a draft survives a parent rejection, narrow RTL and display changes without crowding the time scale', async ({page}) => {
  await open(page);
  await key(page,4000).click();
  const value = field(page,'key-value');
  await value.fill('1000001');
  await action(page,'apply-key').click();
  await expect(editor(page).getByRole('alert')).toBeVisible();
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await page.locator('[data-mode="base"]').click();
  await page.locator('[data-mode="preview"]').click();
  await page.locator('#lang').click();
  await page.locator('#dense').click();
  await page.locator('#rtl').click();
  await page.setViewportSize({width:320,height:800});
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  await expect(value).toHaveValue('1000001');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  const gaps = await editor(page).locator('.scale span').evaluateAll(items => items.slice(1).map((el,i) =>
    el.getBoundingClientRect().left - items[i].getBoundingClientRect().right));
  expect(gaps.length).toBeGreaterThan(0);
  expect(gaps.every(gap => gap > 0)).toBe(true);
  await value.press('Escape');
  await expect(value).toHaveValue('450');
});

test('a long track has a bounded marker window and a direct numeric key choice', async ({page}) => {
  await open(page);
  const project = JSON.parse((await page.locator('#playback-state').getAttribute('data-value'))!).project;
  project.playback.scenes[0].tracks[0].keys = Array.from({length:125},(_,i) => ({timeMs:i * 60,value:100 + i}));
  await page.locator('details').filter({has:page.locator('[data-json]')}).locator('summary').click();
  await page.locator('[data-json]').fill(JSON.stringify(project));
  await page.locator('[data-import]').click();
  await expect(lane(page).locator('[data-key]')).toHaveCount(100);
  // Associate real native form controls as a host page would, without moving the Angular view.
  await page.evaluate(()=>{
    const form=document.createElement('form');
    form.id='host-form';form.dataset.submits='0';
    form.append(document.createElement('button'));
    form.onsubmit=event=>{event.preventDefault();form.dataset.submits=String(Number(form.dataset.submits)+1);};
    document.body.append(form);
    for(const control of Array.from(document.querySelectorAll('[data-key-number],[data-track-search]')))
      control.setAttribute('form',form.id);
  });
  await field(page,'key-number').fill('123');
  await field(page,'key-number').dispatchEvent('keydown',{key:'Enter',isComposing:true});
  await expect(main(page)).toHaveAttribute('data-time','0');
  await field(page,'key-number').press('Enter');
  await expect(main(page)).toHaveAttribute('data-time','7320');
  await expect(key(page,7320)).toHaveAttribute('aria-pressed','true');
  await expect(field(page,'key-value')).toHaveValue('222');
  await action(page,'next').click();
  await expect(field(page,'key-time')).toHaveValue('7380');
  await field(page,'delta').evaluate(el=>el.setAttribute('form','host-form'));
  await field(page,'delta').press('Enter');
  await page.locator('ui-playback-track-list summary').click();
  await field(page,'track-search').press('Enter');
  await page.locator('[data-loop]').check();
  const bounds=page.locator('[data-playback-controls] input[type="number"]');
  await bounds.evaluateAll(nodes=>nodes.forEach(el=>el.setAttribute('form','host-form')));
  for (const control of [field(page,'key-number'),field(page,'delta'),field(page,'track-search'),bounds.first(),bounds.last()]) {
    await control.press('Shift+Enter');
  }
  await expect(page.locator('#host-form')).toHaveAttribute('data-submits','0');
});

test('a pending key value cannot be stranded by a marker move',async({page})=>{
  await open(page);
  await key(page,4000).press('Enter');
  const value=field(page,'key-value');
  await value.fill('315');
  await key(page,4000).press('ArrowRight');
  await expect(editor(page).getByRole('alert')).toContainText('対象キー');
  await expect(value).toHaveValue('315');
  expect(await times(page)).toEqual([0,4000,8000]);
  await action(page,'apply-key').click();
  await expect(main(page)).toHaveAttribute('data-revision','1');
  await key(page,4000).press('ArrowRight');
  await expect(key(page,4100)).toBeFocused();
  await expect(value).toHaveValue('315');
});

test('a draft for an undone key never blocks a new history branch',async({page})=>{
  await open(page);
  await page.locator('[data-seek]').fill('3000');
  await action(page,'add-key').click();
  await field(page,'key-value').fill('250');
  await undo(page);
  await expect(key(page,3000)).toHaveCount(0);
  await editor(page).locator('ui-playback-track-list summary').click();
  await action(page,'down').click();
  await action(page,'remove-track').click();
  await action(page,'confirm-track').click();
  await expect(lane(page)).toHaveCount(0);
});
