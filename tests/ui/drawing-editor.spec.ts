import AxeBuilder from '@axe-core/playwright';
import type {Page} from '@playwright/test';
import {test,expect} from './catalog-test';
import type {DrawingDocument} from '../../templates/angular/drawing-types';

const stage=(page:Page)=>page.locator('[data-surface]');
const item=(page:Page,id:string)=>page.locator('[data-object-id="'+id+'"]');
const read=async(page:Page):Promise<DrawingDocument>=>JSON.parse((await page.locator('#drawing-state').getAttribute('data-value'))!);
async function open(page:Page,query=''){
  await page.goto('/catalog/drawing?probe=1'+query);
  await expect(stage(page)).toBeVisible();
}
async function changeKey(page:Page,key:string){
  const main=page.locator('main');
  const revision=await main.getAttribute('data-revision');
  await stage(page).press(key);
  await expect(main).not.toHaveAttribute('data-revision',revision!);
}
async function noOverflow(page:Page){
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
}

test('保存中の追記・失敗・応答喪失・版競合を区別して復旧する',async({page})=>{
  const requests:string[]=[];
  page.on('request',r=>{if(r.url().includes('/fixture/drawing/'))requests.push(r.method()+' '+new URL(r.url()).pathname);});
  await open(page);
  await item(page,'router').click();
  await changeKey(page,'ArrowRight');
  await page.locator('main > details > summary').click();
  const status=page.locator('#save-status'),save=page.locator('#save');
  await page.locator('#fault').selectOption('slow');
  await save.click();
  await expect(status).toHaveAttribute('data-phase','running');
  await changeKey(page,'ArrowDown');
  await expect(status).toHaveAttribute('data-phase','succeeded');
  await expect(page.locator('main')).toHaveAttribute('data-dirty','true');
  await changeKey(page,'Control+z');
  await expect(page.locator('main')).toHaveAttribute('data-dirty','false');
  await changeKey(page,'Control+Shift+z');
  const second=await read(page);
  await page.locator('#fault').selectOption('fail');
  await save.click();
  await expect(status).toHaveAttribute('data-phase','failed');
  await page.locator('#fault').selectOption('lost');
  await save.click();
  await expect(status).toHaveAttribute('data-phase','unknown');
  await changeKey(page,'ArrowRight');
  await save.click();
  await expect(status).toHaveAttribute('data-phase','succeeded');
  expect(requests).toHaveLength(4);
  expect(requests[3]).toBe(requests[2].replace('POST','GET'));
  await expect(page.locator('main')).toHaveAttribute('data-dirty','true');
  await changeKey(page,'Control+z');
  expect(await read(page)).toEqual(second);
  await expect(page.locator('main')).toHaveAttribute('data-dirty','false');
  await changeKey(page,'ArrowUp');
  const local=await read(page);
  await page.locator('#fault').selectOption('conflict');
  await save.click();
  await expect(page.locator('#overwrite')).toBeVisible();
  expect(await read(page)).toEqual(local);
  await page.locator('#overwrite').click();
  await expect(page.locator('main')).toHaveAttribute('data-dirty','false');
  const url=requests.at(-1)!.split(' ')[1].replace(/\d+$/,'0');
  const result=await page.request.get(url);
  expect((await result.json()).document).toEqual(local);
});

test('長い文字と接続ラベル、再配置、ページ切替と不正データの拒否',async({page})=>{
  await open(page,'&example=flow');
  const first=await read(page);
  await page.locator('main > details > summary').click();
  const json=page.locator('#json');
  await page.locator('#export').click();
  expect(JSON.parse(await json.inputValue())).toEqual(first);
  for(const raw of ['{','{"version":2}',JSON.stringify({...first,pages:[{...first.pages[0],objects:[]}]})]){
    await json.fill(raw);await page.locator('#import').click();
    await expect(page.locator('#notice')).toContainText('読み込めません');
    expect(await read(page)).toEqual(first);
  }
  const p=first.pages[0];
  const long={...first,pages:[{...p,objects:p.objects.map(o=>o.id!=='review'?o:{...o,text:'見積と合計金額を確認する'.repeat(6)}),
    connections:p.connections.map(e=>({...e,label:e.label+'を確認する'.repeat(4)}))}]};
  await json.fill(JSON.stringify(long));await page.locator('#import').click();
  await expect(page.locator('[data-object="review"] text')).toContainText('見積');
  await item(page,'review').click();
  for(const dir of ['lr','tb']){
    await page.locator('#layout-'+dir).click();
    const before=long.pages[0],after=(await read(page)).pages[0];
    expect(after.connections).toEqual(before.connections);
    expect(after.objects).not.toEqual(before.objects);
    const nodes=after.objects.filter(o=>o.kind==='node');
    for(const a of nodes)for(const b of nodes)if(a!==b)
      expect(a.x+a.width<=b.x||b.x+b.width<=a.x||a.y+a.height<=b.y||b.y+b.height<=a.y).toBe(true);
    await expect(page.locator('main')).toHaveAttribute('data-selected','review');
    await page.locator('[data-action="undo"]').click();
    await expect.poll(()=>read(page)).toEqual(long);
  }
  await page.locator('#example').selectOption('form');
  expect((await read(page)).pages[0].width).toBeCloseTo(210*96/25.4);
  await page.locator('#example').selectOption('board');
  expect((await read(page)).pages[0].objects.map(o=>o.kind)).toContain('freehand');
  await page.locator('#example').selectOption('layout');
  await item(page,'panel-0').click();
  expect((await page.locator('main').getAttribute('data-selected'))!.split(',')).toHaveLength(4);
  await page.locator('#example').selectOption('flow');
  await expect.poll(()=>read(page)).toEqual(long);
});

test('320px と200%でパネル切替後も未確定入力を維持し、言語、RTL、密度を変更できる',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.emulateMedia({reducedMotion:'reduce'});
  await open(page);
  const nav=page.locator('nav button');
  await noOverflow(page);
  await nav.nth(0).click();
  await item(page,'router').click();
  await nav.nth(2).click();
  const field=page.locator('[data-field=name]');
  await field.fill('   ');await field.press('Tab');
  await expect(field).toHaveAttribute('aria-invalid','true');
  await page.locator('#lang').click();await page.locator('#rtl').click();await page.locator('#dense').click();
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  for(const index of [0,1,2]){
    await nav.nth(index).click();await noOverflow(page);
  }
  await expect(field).toHaveValue('   ');
  await field.press('Escape');await expect(field).toHaveValue('ルーター');
  await expect(page.locator('main')).toHaveAttribute('data-ui-profile','dense');
  await expect(page.locator('main')).toHaveAttribute('dir','rtl');
  await expect(page.locator('[data-action=undo]')).toContainText('Undo');
});

test('操作を制限した状態では文書を変更しない。SVGとCanvasを自動アクセシビリティ検査する',async({page},info)=>{
  await open(page);
  await item(page,'router').click();
  const original=await read(page);
  await page.locator('main > details > summary').click();
  for(const selector of ['#readonly','#busy','#disabled']){
    await page.locator(selector).check();
    await expect(page.locator('[data-field=name]')).toBeDisabled();
    await stage(page).dispatchEvent('keydown',{key:'Delete'});
    await expect(page.locator('#layout-lr')).toBeDisabled();
    expect(await read(page)).toEqual(original);
    await page.locator(selector).uncheck();
  }
  await page.locator('main > details > summary').click();
  for(const mode of ['svg','canvas']){
    if(mode==='canvas'){await page.locator('#dense').click();await page.locator('#canvas-toggle').click();}
    await expect(stage(page)).toHaveAttribute('data-renderer',mode);
    const result=await new AxeBuilder({page}).include('main').analyze();
    await info.attach('axe-'+mode,{contentType:'application/json',body:JSON.stringify(result.violations)});
    expect(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
  }
});
