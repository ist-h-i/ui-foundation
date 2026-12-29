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
  const picker=field(page,'track'), search=field(page,'track-search');
  for (const id of ['caption','color']) {
    await search.fill(id);
    await expect(picker.locator('option:enabled')).toHaveCount(1);
    await expect(picker.locator('option:enabled')).toHaveJSProperty('value',id);
    await expect(picker).toHaveValue('');
    await expect(action(page,'lock')).toHaveCount(0);
  }
  await search.fill('transfer');
  await expect(picker).toHaveValue('transfer');
  await expect(picker.locator('option')).toHaveCount(1);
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
  await editor(page).locator('ui-playback-track-list summary').press('Enter');
  await expect(field(page,'target')).toHaveCount(0);
  await editor(page).locator('ui-scene-list summary').click();
  await action(page,'add-scene').click();
  await expect(main(page)).toHaveAttribute('data-time','8000');
  await expect(field(page,'target')).toBeVisible();
  await action(page,'add-track').click();
  await expect.poll(async () => (await read(page)).scenes[1].tracks.length).toBe(1);
  const added = (await read(page)).scenes[1].tracks[0];
  expect(added.keys[0].timeMs).toBe(0);
  await expect(field(page,'track')).toHaveValue(added.id);
  if (!await action(page,'remove-track').isVisible()) await editor(page).locator('ui-playback-track-list summary').click();
  await action(page,'remove-track').click();
  await action(page,'confirm-track').click();
  await expect.poll(async () => (await read(page)).scenes[1].tracks.length).toBe(0);
});

test('closed track settings release candidate options and keep the search and selection on reopening',async({page})=>{
  await open(page);
  const settings=editor(page).locator('ui-playback-track-list summary');
  const target=field(page,'target'), search=field(page,'track-search');
  await expect(target).toHaveCount(0);
  await settings.press('Enter');
  await search.fill('transfer');
  await expect(field(page,'track').locator('option')).toHaveCount(1);
  const property=JSON.stringify(['network','node0','y']);
  await target.selectOption(property);
  await settings.press('Space');
  await expect(target).toHaveCount(0);
  await page.locator('[data-seek]').fill('4000');
  await settings.press('Enter');
  await expect(search).toHaveValue('transfer');
  await expect(target).toHaveValue(property);
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await action(page,'add-track').press('Enter');
  await expect(main(page)).toHaveAttribute('data-revision','1');
  const changed=await read(page);
  expect(changed.scenes[0].tracks.at(-1)).toMatchObject({
    pageId:'network',target:'node0',property:'y',keys:[{timeMs:0,value:103}],
  });
  await undo(page);
  await expect(main(page)).toHaveAttribute('data-revision','2');
  expect((await read(page)).scenes[0].tracks).toHaveLength(4);
  await page.locator('header [data-action="redo"]').click();
  await expect(main(page)).toHaveAttribute('data-revision','3');
  expect(await read(page)).toEqual(changed);
});

async function project(page: Page) {
  return JSON.parse((await page.locator('#playback-state').getAttribute('data-value'))!).project;
}
async function load(page: Page, document: unknown) {
  const source=page.locator('[data-json]');
  await page.locator('details').filter({has:source}).locator('summary').click();
  await source.fill(JSON.stringify(document));
  await page.locator('[data-import]').click();
  await expect(main(page)).toHaveAttribute('data-dirty','true');
  await expect(main(page)).toHaveAttribute('data-revision','0');
}

test('a hidden or missing target never falls through to the neighbouring property',async({page})=>{
  await open(page);
  const document=await project(page);
  document.data={version:1,series:{signal:[470,null,470].map((value,i)=>({
    seriesId:'signal',sequence:i+1,timeMs:i*1000,value,
  }))}};
  document.playback.scenes[0].tracks.push(
    {id:'data',pageId:'network',name:'Readings',target:'node1',property:'x',kind:'number',seriesId:'signal',
      keys:[{timeMs:0,value:470}]},
    {id:'show',pageId:'network',name:'Visibility',target:'node0',property:'visible',kind:'boolean',
      keys:[{timeMs:0,value:true},{timeMs:1000,value:false},{timeMs:2000,value:true}]},
    {id:'size',pageId:'network',name:'Diameter',target:'packet',property:'height',kind:'number',
      keys:[{timeMs:0,value:40},{timeMs:2000,value:80}]});
  await load(page,document);
  await editor(page).locator('ui-playback-track-list summary').press('Enter');
  const object=field(page,'target-object'),property=field(page,'target');
  await object.selectOption(JSON.stringify(['network','node2']));
  await property.selectOption(JSON.stringify(['network','node2','y']));
  await page.locator('[data-seek]').fill('1000');
  await expect(object).toHaveValue(JSON.stringify(['network','node2']));
  await expect(property).toHaveValue(JSON.stringify(['network','node2','y']));
  await page.locator('[data-seek]').fill('0');
  await object.selectOption(JSON.stringify(['network','node0']));
  await property.selectOption(JSON.stringify(['network','node0','y']));
  await page.locator('[data-seek]').fill('1000');
  await expect(object).toHaveValue('');
  for(const id of ['node0','node1']){
    await expect(object.locator('option').filter({hasText:'network / '+id})).toHaveCount(0);
  }
  await expect(action(page,'add-track')).toHaveCount(0);
  await page.locator('[data-seek]').fill('2000');
  await expect(object).toHaveValue('');
  await object.selectOption(JSON.stringify(['network','packet']));
  for(const dimension of ['width','height']){
    await expect(property.locator('option').filter({hasText:dimension})).toHaveCount(0);
  }
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await object.selectOption(JSON.stringify(['network','node0']));
  await property.selectOption(JSON.stringify(['network','node0','y']));
  await action(page,'add-track').press('Enter');
  await expect(main(page)).toHaveAttribute('data-revision','1');
  await expect(property).toHaveValue('');
  await expect(action(page,'add-track')).toBeDisabled();
  expect((await read(page)).scenes[0].tracks.at(-1)).toMatchObject({target:'node0',property:'y'});
  await property.selectOption(JSON.stringify(['network','node0','x']));
  await expect(action(page,'add-track')).toBeEnabled();
  await expect(main(page)).toHaveAttribute('data-revision','1');
});

test('losing all candidates requires a fresh selection when the only object returns',async({page})=>{
  await open(page);
  const document=await project(page),drawing=document.drawing.pages[0],scene=document.playback.scenes[0];
  drawing.objects=[drawing.objects[0]];
  drawing.connections=[];
  scene.tracks=[scene.tracks[1],{
    id:'show',pageId:'network',name:'Visibility',target:'node0',property:'visible',kind:'boolean',
    keys:[{timeMs:0,value:true},{timeMs:1000,value:false},{timeMs:2000,value:true}],
  }];
  await load(page,document);
  await editor(page).locator('ui-playback-track-list summary').press('Enter');
  const property=field(page,'target'),object=field(page,'target-object');
  await property.selectOption(JSON.stringify(['network','node0','y']));
  await page.locator('[data-seek]').fill('1000');
  await expect(object).toHaveCount(0);
  await page.locator('[data-seek]').fill('2000');
  await expect(object).toHaveValue('');
  await expect(action(page,'add-track')).toHaveCount(0);
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await object.selectOption(JSON.stringify(['network','node0']));
  await property.selectOption(JSON.stringify(['network','node0','y']));
  await action(page,'add-track').press('Enter');
  await expect(main(page)).toHaveAttribute('data-revision','1');
  expect((await read(page)).scenes[0].tracks.at(-1)).toMatchObject({target:'node0',property:'y'});
});

test('target ranges, name and ID reach offscreen objects and reload clears the old session selection',async({page})=>{
  await open(page);
  const document=await project(page),objects=document.drawing.pages[0].objects;
  // Six existing objects, then 205 beyond the viewport. The middle page starts at off94.
  for(let i=0;i<205;i++)objects.push({...objects[0],id:'off'+i,name:'部品 '+i,x:2000+i*200});
  await load(page,document);
  const summary=editor(page).locator('ui-playback-track-list summary');
  const search=field(page,'target-search'), object=field(page,'target-object'), property=field(page,'target');
  await summary.press('Enter');
  await expect(object.locator('option')).toHaveCount(100);
  await field(page,'target-range').selectOption(JSON.stringify(['network','off94']));
  await expect(object).toHaveValue(JSON.stringify(['network','off94']));
  await property.selectOption(JSON.stringify(['network','off94','x']));
  await action(page,'add-track').press('Enter');
  await expect(main(page)).toHaveAttribute('data-revision','1');
  expect((await read(page)).scenes[0].tracks.at(-1)).toMatchObject({
    target:'off94',property:'x',keys:[{timeMs:0,value:20800}],
  });

  await search.fill('off204');
  await expect(object.locator('option')).toHaveCount(1);
  await search.dispatchEvent('compositionstart');
  await search.fill('部品 204');
  await search.dispatchEvent('keydown',{key:'Enter',isComposing:true});
  await search.dispatchEvent('compositionend');
  await expect(object).toHaveValue(JSON.stringify(['network','off204']));
  await property.selectOption(JSON.stringify(['network','off204','x']));
  await summary.press('Space');
  await expect(property).toHaveCount(0);
  await summary.press('Enter');
  await expect(search).toHaveValue('部品 204');
  await expect(property).toHaveValue(JSON.stringify(['network','off204','x']));
  await action(page,'add-track').press('Enter');
  await expect(main(page)).toHaveAttribute('data-revision','2');
  const edited=await read(page);
  expect(edited.scenes[0].tracks.at(-1)).toMatchObject({
    target:'off204',property:'x',keys:[{timeMs:0,value:42800}],
  });
  await property.selectOption(JSON.stringify(['network','off204','y']));
  await page.locator('[data-save]').click();
  await expect(main(page)).toHaveAttribute('data-dirty','false');
  const another=await project(page);
  another.drawing.pages[0].objects.at(-1).y=313;
  await page.locator('[data-json]').fill(JSON.stringify(another));
  await page.locator('[data-import]').click();
  await expect(main(page)).toHaveAttribute('data-dirty','true');
  await expect(search).toHaveValue('');
  await expect(object).toHaveValue(JSON.stringify(['network','node0']));
  const addY=async(value:number)=>{
    await search.fill('off204');
    await property.selectOption(JSON.stringify(['network','off204','y']));
    await action(page,'add-track').press('Enter');
    await expect(main(page)).toHaveAttribute('data-revision','1');
    expect((await read(page)).scenes[0].tracks.at(-1)).toMatchObject({
      target:'off204',property:'y',keys:[{timeMs:0,value}],
    });
    await undo(page);
    await expect(main(page)).toHaveAttribute('data-revision','2');
    expect(await read(page)).toEqual(edited);
  };
  await addY(313);
  await property.selectOption(JSON.stringify(['network','off204','y']));
  await page.locator('[data-reload]').click();
  await page.locator('[data-proceed]').click();
  await expect(main(page)).toHaveAttribute('data-dirty','false');
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await expect(search).toHaveValue('');
  await expect(object).toHaveValue(JSON.stringify(['network','node0']));
  await addY(103);
});

test('a preview split at a data gap never impersonates a hidden drawing target',async({page})=>{
  await page.goto('/catalog/playback?example=series&probe=1');
  const document=await project(page),drawing=document.drawing.pages[0];
  document.data.series.A[3].value=null;
  drawing.objects.push({...drawing.objects[2],id:'line0-run-1',name:'Actual',width:35});
  drawing.layers.push({id:'line0-run-2',name:'Another layer',visible:true,locked:false});
  drawing.groups.push({id:'line0-run-3'});
  drawing.connections.push({id:'line0-run-4',from:'line0',to:'line1',layerId:'drawing',start:'auto',end:'auto',
    route:'line',startMarker:'none',endMarker:'none',stroke:'#123456',strokeWidth:1,label:''});
  document.playback.scenes[0].tracks.push({
    id:'show',name:'Visibility',pageId:'network',target:'line0-run-1',property:'visible',kind:'boolean',
    keys:[{timeMs:0,value:false},{timeMs:2000,value:true}],
  });
  await load(page,document);
  await editor(page).locator('ui-playback-track-list summary').press('Enter');
  const object=field(page,'target-object');
  await expect(object.locator('option').filter({hasText:'line0-run-1'})).toHaveCount(0);
  const split=JSON.parse((await page.locator('#playback-state').getAttribute('data-value'))!).page;
  const parts=split.objects.filter((o:{name:string})=>o.name==='A');
  expect(parts).toHaveLength(2);
  expect(['line0-run-1','line0-run-2','line0-run-3','line0-run-4']).not.toContain(parts[1].id);
  await page.locator('[data-seek]').fill('2000');
  await object.selectOption(JSON.stringify(['network','line0-run-1']));
  await field(page,'target').selectOption(JSON.stringify(['network','line0-run-1','width']));
  await action(page,'add-track').press('Enter');
  await expect(main(page)).toHaveAttribute('data-revision','1');
  expect((await read(page)).scenes[0].tracks.at(-1)).toMatchObject({
    target:'line0-run-1',property:'width',keys:[{timeMs:0,value:35}],
  });
  await undo(page);
  await expect(main(page)).toHaveAttribute('data-revision','2');
  expect((await read(page)).scenes[0].tracks).toHaveLength(4);
});

test('explicit addition reads the current preview property and places it at zero',async({page})=>{
  await page.goto('/catalog/playback?example=series&probe=1');
  await page.locator('[data-mode=base]').click();
  const document=await project(page);
  expect(document.drawing.pages[0].objects[0].width).toBe(600);
  await load(page,document);
  await page.locator('[data-mode=preview]').click();
  await page.locator('[data-seek]').fill('4000');
  await editor(page).locator('ui-playback-track-list summary').press('Enter');
  await field(page,'target-object').selectOption(JSON.stringify(['network','line0']));
  await field(page,'target').selectOption(JSON.stringify(['network','line0','width']));
  const before=JSON.parse((await page.locator('#playback-state').getAttribute('data-value'))!);
  expect(before.page.objects[0].width).toBe(800);
  await action(page,'add-track').press('Enter');
  await expect(main(page)).toHaveAttribute('data-revision','1');
  expect((await read(page)).scenes[0].tracks.at(-1)).toMatchObject({
    target:'line0',property:'width',keys:[{timeMs:0,value:800}],
  });
  await undo(page);
  await expect(main(page)).toHaveAttribute('data-revision','2');
  expect(await project(page)).toEqual(before.project);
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

type MarkerInput = [track:string, time:number, key:string, shift?:boolean];
// Keep the entire sequence in one task so a render cannot hide a stale selection.
function burst(page: Page, commands: MarkerInput[]) {
  return editor(page).locator('ui-playback-timeline').evaluate(async (host,items)=>{
    for(const [track,time,key,shiftKey=false] of items){
      const marker=host.querySelector<HTMLElement>('[data-lane="'+track+'"] [data-key="'+time+'"]');
      if (!marker) throw new Error('Missing marker '+track+' '+time);
      marker.focus({preventScroll:true});
      marker.dispatchEvent(new KeyboardEvent('keydown',{key,shiftKey,bubbles:true,cancelable:true}));
    }
    // Observe state after both the edit and its deferred selection have rendered.
    await new Promise<void>(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  },commands);
}

test('marker keys use the last accepted selection before the next render',async({page})=>{
  await open(page);
  const pressed=editor(page).locator('ui-playback-timeline [data-key][aria-pressed="true"]');
  await burst(page,[['transfer',0,'Enter'],['transfer',4000,'Enter',true]]);
  await expect(pressed).toHaveCount(2);
  await expect(key(page,0)).toHaveAttribute('aria-pressed','true');
  await expect(key(page,4000)).toHaveAttribute('aria-pressed','true');

  await burst(page,[['caption',0,'Enter',true],['caption',1000,' ',true],['caption',0,'Enter',true]]);
  await expect(pressed).toHaveCount(1);
  await expect(key(page,1000,'caption')).toHaveAttribute('aria-pressed','true');
  await expect(main(page)).toHaveAttribute('data-revision','0');

  await burst(page,[['transfer',0,'Enter'],['transfer',4000,'Enter',true],['transfer',4000,'ArrowRight']]);
  await expect.poll(()=>times(page)).toEqual([100,4100,8000]);
  await expect(main(page)).toHaveAttribute('data-revision','1');
  await expect(key(page,100)).toHaveAttribute('aria-pressed','true');
  await expect(key(page,4100)).toHaveAttribute('aria-pressed','true');
  await undo(page);
  await expect.poll(()=>times(page)).toEqual([0,4000,8000]);
});

test('a deferred move respects a newer selection or deselection and its focus', async ({page}) => {
  await open(page);
  const move: MarkerInput[] = [['transfer',0,'Enter'],['transfer',4000,'Enter',true],['transfer',4000,'ArrowRight']];
  await burst(page, [...move,['caption',1000,'Enter']]);
  await expect.poll(()=>times(page)).toEqual([100,4100,8000]);
  await expect(main(page)).toHaveAttribute('data-time','1000');
  await expect(key(page,1000,'caption')).toHaveAttribute('aria-pressed','true');
  await expect(key(page,1000,'caption')).toBeFocused();
  await undo(page);
  await expect.poll(()=>times(page)).toEqual([0,4000,8000]);
  await burst(page, [...move,['transfer',4000,'Enter',true],['transfer',0,'Enter',true]]);
  await expect.poll(()=>times(page)).toEqual([100,4100,8000]);
  await expect(editor(page).locator('[data-key-count]')).toHaveAttribute('data-key-count','0');
  await expect(main(page)).toHaveAttribute('data-time','0');
  await expect(key(page,100)).toBeFocused();
});

test('partial selection follows the original keys when one moves into a former position', async ({page}) => {
  await open(page);
  const document = await project(page);
  const transfer = document.playback.scenes[0].tracks.find((t:{id:string}) => t.id === 'transfer');
  transfer.keys[1].timeMs = 100;
  await load(page,document);
  const move: MarkerInput[] = [['transfer',0,'Enter'],['transfer',100,'Enter',true],['transfer',100,'ArrowRight']];
  await burst(page, [...move,['transfer',0,'Enter',true]]);
  await expect.poll(()=>times(page)).toEqual([100,200,8000]);
  await expect(key(page,100)).toHaveAttribute('aria-pressed','false');
  await expect(key(page,200)).toHaveAttribute('aria-pressed','true');
  await expect(field(page,'key-value')).toHaveValue('450');
  await expect(main(page)).toHaveAttribute('data-time','200');
  await expect(key(page,100)).toBeFocused();
  await undo(page);
  await expect.poll(()=>times(page)).toEqual([0,100,8000]);
  await burst(page, [...move,['transfer',8000,'Enter',true]]);
  await expect.poll(()=>times(page)).toEqual([100,200,8000]);
  await expect(editor(page).locator('[data-key-count]')).toHaveAttribute('data-key-count','3');
  await expect(main(page)).toHaveAttribute('data-time','8000');
  await expect(key(page,8000)).toBeFocused();
  await undo(page);
  await expect.poll(()=>times(page)).toEqual([0,100,8000]);
  for (const action of ['ArrowRight','Delete']) {
    await burst(page,[...move,['caption',1000,'Enter'],['caption',1000,action],['transfer',100,'Enter']]);
    await expect.poll(()=>times(page)).toEqual([100,200,8000]);
    await expect(key(page,1000,'caption')).toHaveCount(0);
    if (action === 'ArrowRight') await expect(key(page,1100,'caption')).toBeVisible();
    await expect(key(page,200)).toHaveAttribute('aria-pressed','true');
    await expect(key(page,200)).toBeFocused();
    await expect(main(page)).toHaveAttribute('data-time','200');
    await undo(page);
    await expect(key(page,1000,'caption')).toBeVisible();
    await undo(page);
    await expect.poll(()=>times(page)).toEqual([0,100,8000]);
  }
  // A queued delete at the reused timestamp must not erase a different key.
  await burst(page, [...move,['transfer',100,'Enter'],['transfer',100,'Delete']]);
  await expect.poll(()=>times(page)).toEqual([100,200,8000]);
  await expect(key(page,200)).toHaveAttribute('aria-pressed','true');
  await expect(key(page,200)).toBeFocused();
  await key(page,200).press('Delete');
  await expect.poll(()=>times(page)).toEqual([100,8000]);
  await expect(key(page,100)).toHaveAccessibleName(/90$/);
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
