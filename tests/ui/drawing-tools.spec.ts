import type { Locator, Page } from '@playwright/test';
import type { DrawingDocument } from '../../templates/angular/drawing-types';
import { expect, test } from './catalog-test';

const tools = (page: Page) => page.locator('ui-drawing-toolbar');
const list = (page: Page) => page.locator('ui-drawing-object-list');
const layers = (page: Page) => page.locator('ui-drawing-layers');
const inspector = (page: Page) => page.locator('ui-drawing-inspector');
const action = (root: Locator, name: string) => root.locator('[data-action="' + name + '"]');
const field = (root: Locator, name: string) => root.locator('[data-field="' + name + '"]');
const item = (page: Page, id: string) => list(page).locator('button[data-object-id="' + id + '"]');
const open = async (page: Page) => {
  await page.goto('/catalog/drawing?probe=1');
  await expect(item(page, 'router')).toBeVisible();
};
const documentOf = async (page: Page): Promise<DrawingDocument> =>
  JSON.parse((await page.locator('#drawing-state').getAttribute('data-value'))!);
const commit = async (input: Locator, value: string) => {
  await input.fill(value);
  await input.press('Enter');
};
const edit = async (page: Page, name: string) => {
  await tools(page).locator('[data-drawing-edit]').selectOption(name);
  await expect(action(tools(page), 'apply')).toBeEnabled();
  await action(tools(page), 'apply').press('Enter');
  await expect(tools(page).locator('[data-drawing-edit]')).toHaveValue('');
};

test('keyboard insertion, alignment, grouping and undo share the surface selection', async ({page}) => {
  await open(page);
  const zoom = tools(page).locator('input[data-drawing-zoom]');
  await expect(zoom).toHaveValue(/^\d+(\.\d)?$/);
  await expect(zoom.evaluate(input => input.scrollWidth - input.clientWidth)).resolves.toBeLessThanOrEqual(1);
  const tool = tools(page).locator('[data-drawing-tool]');
  await tool.selectOption('rect');
  await action(tools(page), 'add').press('Enter');
  const main = page.locator('main[data-selected]');
  await expect(main).toHaveAttribute('data-selected', /.+/);
  const first = (await main.getAttribute('data-selected'))!;
  await expect(item(page, first)).toHaveAttribute('aria-pressed', 'true');
  await commit(field(inspector(page), 'x'), '16');
  await tool.selectOption('ellipse');
  await action(tools(page), 'add').press('Enter');
  await expect(main).not.toHaveAttribute('data-selected', first);
  const second = (await main.getAttribute('data-selected'))!;
  await commit(field(inspector(page), 'x'), '156');
  await item(page, first).press('Shift+Enter');
  await edit(page, 'left');
  const objects = async () => (await documentOf(page)).pages[0].objects.filter(o => [first, second].includes(o.id));
  expect((await objects()).map(o => o.x)).toEqual([16, 16]);
  await edit(page, 'group');
  const grouped = await objects();
  expect(grouped[0].groupId).toBeTruthy();
  expect(grouped[1].groupId).toBe(grouped[0].groupId);
  await edit(page, 'copy');
  const before = (await documentOf(page)).pages[0].objects.length;
  await edit(page, 'paste');
  await expect.poll(async () => (await documentOf(page)).pages[0].objects.length).toBe(before + 2);
  await action(tools(page), 'undo').press('Enter');
  await expect.poll(async () => (await documentOf(page)).pages[0].objects.length).toBe(before);
  await action(tools(page), 'redo').press('Enter');
  await expect.poll(async () => (await documentOf(page)).pages[0].objects.length).toBe(before + 2);
});

test('inspector rejects empty names and invalid measures, converts units once and defers IME', async ({page}) => {
  await open(page);
  await item(page, 'router').click();
  const name = field(inspector(page), 'name');
  const router = async () => (await documentOf(page)).pages[0].objects.find(o => o.id === 'router')!;
  await commit(name, '   ');
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  expect((await router()).name).toBe('ルーター');
  await name.press('Escape');
  await expect(name).toHaveValue('ルーター');
  // Firefox's fill() sends its own compositionend before Enter. Keep this composition open explicitly.
  await name.evaluate((input: HTMLInputElement) => {
    input.dispatchEvent(new CompositionEvent('compositionstart', {bubbles:true}));
    input.value = '接続機器';
    input.dispatchEvent(new InputEvent('input',{data:input.value,inputType:'insertCompositionText',isComposing:true,bubbles:true}));
  });
  await name.press('Enter');
  await name.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  expect((await router()).name).toBe('ルーター');
  await name.evaluate((input:HTMLInputElement)=>input.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:input.value})));
  await name.press('Tab');
  await expect.poll(async () => (await router()).name).toBe('接続機器');
  await field(inspector(page), 'unit').selectOption('mm');
  const width = field(inspector(page), 'width');
  const original = (await router()).width;
  await commit(width, '-3');
  await expect(width).toHaveAttribute('aria-invalid', 'true');
  await expect.poll(async () => (await router()).width).toBe(original);
  await commit(width, '25.4');
  await expect.poll(async () => (await router()).width).toBeCloseTo(96);
  await field(inspector(page), 'unit').selectOption('px');
  await expect(width).toHaveValue('96');
  await action(tools(page), 'undo').click();
  await expect.poll(async () => (await router()).width).toBe(original);
  await expect(name).toHaveValue('接続機器');
});

test('keyboard connection editing, layer locking and page settings round-trip', async ({page}) => {
  await open(page);
  await item(page, 'router').press('Enter');
  await item(page, 'switch').press('Shift+Enter');
  const count = (await documentOf(page)).pages[0].connections.length;
  await edit(page, 'connect');
  const edges = async () => (await documentOf(page)).pages[0].connections;
  await expect.poll(async () => (await edges()).length).toBe(count + 1);
  const edge = (await edges()).at(-1)!;
  expect([edge.from, edge.to].sort()).toEqual(['router', 'switch']);
  await item(page, edge.id).click();
  await field(inspector(page), 'route').selectOption('curve');
  await field(inspector(page), 'endMarker').selectOption('dot');
  await field(inspector(page), 'label').fill('上り線');
  await field(inspector(page), 'label').press('Tab');
  await expect.poll(async () => (await edges()).at(-1)).toMatchObject({route: 'curve', endMarker: 'dot', label: '上り線'});
  const summary = layers(page).locator('summary');
  await expect(summary).toContainText('機器');
  await expect(action(layers(page), 'lock-layer')).toBeHidden();
  await summary.press('Enter');
  await action(layers(page), 'lock-layer').press('Enter');
  await expect(summary).toContainText('ロック中');
  await expect(page.locator('main[data-selected]')).toHaveAttribute('data-selected', '');
  await expect(item(page, 'router')).toBeDisabled();
  await action(layers(page), 'lock-layer').press('Enter');
  await expect(item(page, 'router')).toBeEnabled();
  const previousLayer = await field(layers(page), 'layer').inputValue();
  await action(layers(page), 'add-layer').press('Enter');
  await expect(field(layers(page), 'layer')).not.toHaveValue(previousLayer);
  const layerName = field(layers(page), 'layerName');
  await commit(layerName, '   ');
  await expect(layerName).toHaveAttribute('aria-invalid', 'true');
  await summary.press('Enter');
  await expect(layerName).toBeHidden();
  await summary.press('Enter');
  await expect(layerName).toHaveValue('   ');
  await commit(layerName, '追記');
  await expect(summary).toContainText('追記');
  await expect.poll(async () => (await documentOf(page)).pages[0].layers.some(layer => layer.name === '追記')).toBe(true);
  const previousPage = await field(layers(page), 'page').inputValue();
  await action(layers(page), 'add-page').press('Enter');
  await expect(field(layers(page), 'page')).not.toHaveValue(previousPage);
  await commit(field(inspector(page), 'grid'), '12');
  await commit(field(inspector(page), 'pageName'), '図面 2');
  await expect.poll(async () => (await documentOf(page)).pages.at(-1)).toMatchObject({grid: 12, name: '図面 2'});
});

test('a large document is searchable and paged without instantiating every option', async ({page}) => {
  await page.goto('/catalog/drawing?count=10000&probe=1');
  await expect(list(page).locator('button[data-object-id]')).toHaveCount(20);
  const objects = (await documentOf(page)).pages[0].objects;
  const target = objects.at(-1)!;
  await action(list(page), 'next').press('Enter');
  await expect(item(page, objects[0].id)).toHaveCount(0);
  await field(list(page), 'search').fill(target.id);
  await item(page, target.id).click();
  await expect(item(page, target.id)).toHaveAttribute('aria-pressed', 'true');
  await expect(field(inspector(page), 'name')).toHaveValue(target.name);
  await edit(page, 'connect');
  await expect(inspector(page).locator('option').count()).resolves.toBeLessThan(150);
});

test('path handles and colours are editable without a pointer', async ({page}) => {
  await open(page);
  await tools(page).locator('[data-drawing-tool]').selectOption('bezier');
  const objects = async () => (await documentOf(page)).pages[0].objects;
  const count = (await objects()).length;
  await action(tools(page), 'add').press('Enter');
  await expect.poll(async () => (await objects()).length).toBe(count + 1);
  const added = (await objects()).at(-1)!;
  expect(added.kind).toBe('bezier');
  await expect(page.locator('main')).toHaveAttribute('data-selected', added.id);
  const shape = async () => (await objects()).find(object => object.id === added.id)!;
  await commit(field(inspector(page), 'pointIndex'), '2');
  // The index field itself can still show a draft before the inspector switches vertices.
  const x = field(inspector(page), 'pointX');
  await expect(x).toHaveValue('25');
  await commit(x, '45');
  await expect.poll(async () => (await shape()).points?.[1]?.x).toBeCloseTo(.45);
  await commit(field(inspector(page), 'stroke'), 'blue?');
  await expect(field(inspector(page), 'stroke')).toHaveAttribute('aria-invalid', 'true');
  await commit(field(inspector(page), 'stroke'), '#008877');
  expect((await shape()).points![1].x).toBeCloseTo(.45);
  await expect.poll(async () => (await shape()).stroke).toBe('#008877');
});

test('rejected text stays editable and a rejected choice keeps the last accepted alignment',async({page})=>{
  await page.goto('/catalog/drawing?probe=1&reject=1');
  await item(page,'router').click();
  const original=await documentOf(page);
  const name=field(inspector(page),'name'), align=field(inspector(page),'align');
  const before=await name.inputValue();
  await commit(name,'Proposed name');
  await expect(page.locator('#notice')).toContainText('拒否');
  await expect(name).toHaveValue('Proposed name');
  await name.press('Escape');
  await expect(name).toHaveValue(before);
  await align.selectOption('left');
  await expect(align).toHaveValue('center');
  expect(await documentOf(page)).toEqual(original);
});

test('a rejected blur belongs to the original object and allows an explicit retry', async ({page}) => {
  await page.goto('/catalog/drawing?probe=1&reject=once');
  const name = field(inspector(page), 'name');
  const original = await documentOf(page);
  const router = async () => (await documentOf(page)).pages[0].objects.find(o => o.id === 'router')!;
  await item(page, 'router').click();
  await name.fill('再送する名前');
  await item(page, 'switch').click();
  await expect(page.locator('#notice')).toContainText('拒否');
  await expect(name).toHaveValue('スイッチ');
  expect(await documentOf(page)).toEqual(original);

  // The single-object controls are destroyed during multi-selection.
  await item(page, 'router').press('Shift+Enter');
  await expect(name).toHaveCount(0);
  await item(page, 'router').click();
  await expect(name).toHaveValue('再送する名前');
  await name.focus();
  await name.press('Tab');
  expect(await documentOf(page)).toEqual(original);
  await name.press('Enter');
  await expect.poll(async () => (await router()).name).toBe('再送する名前');
  await action(tools(page), 'undo').click();
  await expect(name).toHaveValue('ルーター');
  expect(await documentOf(page)).toEqual(original);
});

test('drafts are isolated by object, unit and document even when IDs are reused', async ({page}) => {
  await page.goto('/catalog/drawing?probe=1&reject=1');
  const name = field(inspector(page), 'name');
  const width = field(inspector(page), 'width');
  const unit = field(inspector(page), 'unit');
  const original = await documentOf(page);
  await item(page, 'router').click();
  // The page and the selected object both expose a width field.
  await expect(name).toHaveValue('ルーター');
  await commit(width, '344');
  await unit.selectOption('mm');
  await expect(width).not.toHaveValue('344');
  await commit(width, '91');
  await item(page, 'switch').click();
  await expect(width).not.toHaveValue('91');
  await name.fill('下書き');
  await item(page, 'router').click();
  await expect(name).toHaveValue('ルーター');
  await expect(width).toHaveValue('91');
  await unit.selectOption('px');
  await expect(width).toHaveValue('344');
  await width.press('Escape');
  await expect(width).toHaveValue('148');
  await item(page, 'switch').click();
  await expect(name).toHaveValue('下書き');
  await page.locator('main > details > summary').click();
  await page.locator('#json').fill(JSON.stringify(original));
  await page.locator('#import').click();
  await expect(page.locator('main')).toHaveAttribute('data-selected', '');
  await item(page, 'switch').click();
  await expect(name).toHaveValue('スイッチ');
  await item(page, 'router').click();
  await unit.selectOption('mm');
  await expect(width).not.toHaveValue('91');
  expect(await documentOf(page)).toEqual(original);
});

test('Enter and blur in the same frame commit a group delta exactly once', async ({page}) => {
  await open(page);
  await item(page, 'router').click();
  await item(page, 'switch').press('Shift+Enter');
  const positions = async () => (await documentOf(page)).pages[0].objects
    .filter(o => o.id === 'router' || o.id === 'switch').map(o => o.x);
  const before = await positions();
  const delta = field(inspector(page), 'deltaX');
  await delta.fill('10');
  await delta.evaluate((entry: HTMLInputElement) => {
    entry.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true}));
    entry.blur();
  });
  await expect(delta).toHaveValue('0');
  expect(await positions()).toEqual(before.map(x => x + 10));
  await action(tools(page), 'undo').click();
  await expect.poll(positions).toEqual(before);
});

test('an edit typed before the previous render remains editable', async ({page}) => {
  await open(page);
  await item(page, 'router').click();
  const name = field(inspector(page), 'name');
  const routerName = async () => (await documentOf(page)).pages[0].objects.find(o => o.id === 'router')!.name;
  await name.fill('最初の名前');
  await name.evaluate((entry: HTMLInputElement) => {
    entry.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true}));
    entry.value = '次の名前';
    entry.dispatchEvent(new InputEvent('input', {data: entry.value, bubbles: true}));
  });
  await expect.poll(routerName).toBe('最初の名前');
  await expect(name).toHaveValue('次の名前');
  await name.press('Enter');
  await expect.poll(routerName).toBe('次の名前');
});

test('a rejected draft survives the first drag selection and switching open documents',async({page})=>{
  await page.goto('/catalog/drawing?probe=1&reject=1');
  await item(page,'router').click();
  const name=field(inspector(page),'name');
  await commit(name,'Draft for router');
  await expect(page.locator('#notice')).toContainText('拒否');
  const other=page.locator('[data-object=switch]');
  const box=(await other.boundingBox())!;
  await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
  await page.mouse.down();
  await page.mouse.move(box.x+box.width/2+30,box.y+box.height/2,{steps:4});
  await page.mouse.up();
  await expect(page.locator('main')).toHaveAttribute('data-revision','1');
  await expect(name).toHaveValue('スイッチ');
  await item(page,'router').click();
  await expect(name).toHaveValue('Draft for router');
  await page.locator('#example').selectOption('board');
  await page.locator('#example').selectOption('network');
  await expect(name).toHaveValue('Draft for router');
  await name.press('Escape');
  await expect(name).toHaveValue('ルーター');
});

async function leaveFor(field:Locator,example:string) {
  await field.evaluate((element,example)=>{
    element.blur();
    const other=document.querySelector<HTMLSelectElement>('#example')!;
    other.value=example;
    other.dispatchEvent(new Event('change',{bubbles:true}));
  },example);
}

test('an edit and a document switch in one turn preserve the original acknowledgement',async({page})=>{
  for(const reject of [true,false]){
    await page.goto('/catalog/drawing?probe=1'+(reject?'&reject=once':''));
    await item(page,'router').click();
    const name=field(inspector(page),'name');
    await name.fill('Edited before switching');
    await leaveFor(name,'board');
    await expect(item(page,'router')).toHaveCount(0);
    await page.locator('#example').selectOption('network');
    await expect(name).toHaveValue('Edited before switching');
    const main=page.locator('main');
    await expect(main).toHaveAttribute('data-revision',reject?'0':'1');
    await name.press('Enter');
    await expect(main).toHaveAttribute('data-revision','1');
    await name.press('Escape');
    await expect(name).toHaveValue('Edited before switching');
  }
});

test('a relative movement on blur is applied once when switching documents',async({page})=>{
  await open(page);
  await item(page,'router').click();
  await item(page,'switch').press('Shift+Enter');
  const delta=field(inspector(page),'deltaX');
  const positions=async()=>(await documentOf(page)).pages[0].objects.filter(o=>['router','switch'].includes(o.id)).map(o=>o.x);
  const original=await positions();
  await delta.fill('10');
  await leaveFor(delta,'board');
  await expect(item(page,'router')).toHaveCount(0);
  await page.locator('#example').selectOption('network');
  await expect(delta).toHaveValue('0');
  await delta.press('Enter');
  await expect(page.locator('main')).toHaveAttribute('data-revision','1');
  expect(await positions()).toEqual(original.map(x=>x+10));
});

test('point number and zoom follow the current view when switching documents on blur',async({page})=>{
  await page.goto('/catalog/drawing?probe=1&example=board');
  await item(page,'underline').click();
  const index=field(inspector(page),'pointIndex');
  await index.fill('2');
  await leaveFor(index,'form');
  await item(page,'rule').click();
  await expect(index).toHaveValue('1');
  await page.locator('#example').selectOption('board');
  await expect(index).toHaveValue('1');
  await expect(field(inspector(page),'pointX')).toHaveValue('0');
  const zoom=field(tools(page),'zoom');
  await zoom.fill('140');
  await leaveFor(zoom,'form');
  await expect(item(page,'rule')).toBeVisible();
  await page.locator('#example').selectOption('board');
  await expect(item(page,'underline')).toBeVisible();
  await expect(page.locator('main')).toHaveAttribute('data-zoom','1.4');
  await action(tools(page),'fit-page').click();
  await expect(page.locator('main')).not.toHaveAttribute('data-zoom','1.4');
  await expect.poll(async()=>Number(await zoom.inputValue())/100).toBeCloseTo(Number(await page.locator('main').getAttribute('data-zoom')),3);
});
