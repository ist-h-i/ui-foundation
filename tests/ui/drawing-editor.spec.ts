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
  const surface=stage(page);
  await surface.focus();
  await expect(surface).toBeFocused();
  await surface.press(key);
  await expect(main).not.toHaveAttribute('data-revision',revision!);
}
async function noOverflow(page:Page){
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
}

test('狭幅の拡大表示で Tab 移動した図面のフォーカス枠まで見える',async({page})=>{
  await page.setViewportSize({width:320,height:850});
  await open(page);
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  // Press the visible part of the drawing directly. Locator.click would
  // scroll it first, concealing a jump under the pointer on focus.
  const bounds=(await stage(page).boundingBox())!;
  const restingOutline=await stage(page).evaluate(el=>getComputedStyle(el).outline);
  expect(bounds.y+bounds.height).toBeGreaterThan(850);
  await page.mouse.click(bounds.x+bounds.width/2,bounds.y+20);
  await expect(stage(page)).toBeFocused();
  expect((await stage(page).boundingBox())!.y).toBe(bounds.y);
  await page.locator('main nav button').last().press('Tab');
  await expect(stage(page)).toBeFocused();
  await expect.poll(()=>stage(page).evaluate((el,resting)=>{
    const box=el.getBoundingClientRect(),style=getComputedStyle(el);
    const margin=parseFloat(style.outlineWidth)+parseFloat(style.outlineOffset);
    return el.matches(':focus-visible')&&style.outline!==resting&&
      parseFloat(style.outlineWidth)>0&&box.top>=margin&&box.bottom+margin<=innerHeight&&
      box.left>=margin&&box.right+margin<=innerWidth;
  },restingOutline)).toBe(true);
});

test('保存中の追記・失敗・応答喪失・版競合を区別して復旧する',async({page})=>{
  const requests:string[]=[];
  page.on('request',r=>{if(r.url().includes('/fixture/drawing/'))requests.push(r.method()+' '+new URL(r.url()).pathname);});
  await open(page);
  await item(page,'router').click();
  await expect(page.locator('main')).toHaveAttribute('data-selected','router');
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
  await expect(json).toHaveValue(/^\s*\{/);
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
    const main=page.locator('main');
    const revision=await main.getAttribute('data-revision');
    await page.locator('#layout-'+dir).click();
    await expect(main).not.toHaveAttribute('data-revision',revision!);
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
  await expect.poll(async()=>(await read(page)).pages[0].width).toBeCloseTo(210*96/25.4);
  await page.locator('#example').selectOption('board');
  await expect.poll(async()=>(await read(page)).pages[0].objects.map(o=>o.kind)).toContain('freehand');
  await page.locator('#example').selectOption('layout');
  await item(page,'panel-0').click();
  await expect.poll(async()=>(await page.locator('main').getAttribute('data-selected'))!.split(',')).toHaveLength(4);
  await page.locator('#example').selectOption('flow');
  await expect.poll(()=>read(page)).toEqual(long);
});

test('320px と200%でパネル切替後も未確定入力を維持し、言語、RTL、密度を変更できる',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.emulateMedia({reducedMotion:'reduce'});
  await open(page);
  const nav=page.locator('nav button');
  await expect(page.locator('#show-tools')).toHaveAttribute('aria-expanded','false');
  expect((await stage(page).boundingBox())!.y).toBeLessThan(360);
  await noOverflow(page);
  await nav.nth(0).click();
  await item(page,'router').click();
  await nav.nth(2).click();
  const field=page.locator('[data-field=name]');
  await field.fill('   ');await field.press('Tab');
  await expect(field).toHaveAttribute('aria-invalid','true');
  await page.locator('#show-tools').click();
  await page.locator('#lang').click();await page.locator('#rtl').click();await page.locator('#dense').click();
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  for(const index of [0,1,2]){
    await nav.nth(index).click();await noOverflow(page);
  }
  await expect(field).toHaveValue('   ');
  await expect(field).toHaveAttribute('aria-invalid','true');
  await field.focus();
  await expect(field).toBeFocused();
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

test('細い文字の削除後はCanvasに描き残しがなく、復元後は元の図形を表示する',async({page})=>{
  await open(page);
  const initial=await read(page), p=initial.pages[0];
  const label={...p.objects[0],x:370,y:180,width:14,height:96,fontSize:64,text:'W',kind:'text',id:'narrow'};
  await page.locator('main > details > summary').click();
  await page.locator('#json').fill(JSON.stringify({...initial,pages:[{...p,objects:[label],connections:[]}]}));
  await page.locator('#import').click();
  await item(page,'narrow').click();
  await page.locator('#canvas-toggle').click();
  const ink=()=>stage(page).locator('canvas').evaluate((canvas:HTMLCanvasElement)=>{
    const copy=document.createElement('canvas');
    copy.width=canvas.width;
    copy.height=canvas.height;
    const ctx=copy.getContext('2d',{willReadFrequently:true})!;
    ctx.drawImage(canvas,0,0);
    const data=ctx.getImageData(0,0,copy.width,copy.height).data;
    let count=0;
    for(let i=3;i<data.length;i+=4)if(data[i])count++;
    return count;
  });
  await expect.poll(ink).toBeGreaterThan(0);
  const original=await ink();
  await changeKey(page,'Delete');
  await expect.poll(ink).toBe(0);
  await changeKey(page,'Control+z');
  await expect.poll(ink).toBe(original);
});

test('全体表示は用紙の外の図形、線、ラベルまで含める',async({page})=>{
  await open(page);
  const doc=await read(page),p=doc.pages[0];
  await page.locator('main > details > summary').click();
  await page.locator('#json').fill(JSON.stringify({...doc,pages:[{...p,width:550,
    objects:p.objects.map(o=>o.id==='server'?{...o,y:-90}:o)}]}));
  await page.locator('#import').click();
  await expect(page.locator('main')).toHaveAttribute('data-count',String(p.objects.length));
  await page.locator('[data-action=fit-page]').click();
  const stageBox=(await stage(page).boundingBox())!;
  const object=stage(page).locator('[data-object=server]');
  await expect.poll(async()=>{
    const box=await object.boundingBox();
    return !!box && box.y>=stageBox.y && box.x+box.width<=stageBox.x+stageBox.width;
  }).toBe(true);
  expect((await read(page)).pages[0].width).toBe(550);
});

test('一覧が前面でも選択範囲の表示は図面を開いて対象に合わせる',async({page})=>{
  await page.setViewportSize({width:360,height:820});
  await open(page);
  await page.locator('nav button').first().click();
  await item(page,'server').click();
  const zoom=Number(await page.locator('main').getAttribute('data-zoom'));
  await page.locator('#show-tools').click();
  await page.locator('[data-action=fit-selection]').click();
  await expect(stage(page)).toBeVisible();
  await expect.poll(async()=>Number(await page.locator('main').getAttribute('data-zoom'))).toBeGreaterThan(zoom);
  const frame=(await stage(page).boundingBox())!;
  const box=(await stage(page).locator('[data-object=server]').boundingBox())!;
  expect(Math.abs(box.x+box.width/2-frame.x-frame.width/2)).toBeLessThan(2);
  expect(Math.abs(box.y+box.height/2-frame.y-frame.height/2)).toBeLessThan(2);
});

test('接続線を選択しても強調線がラベルに重ならない',async({page})=>{
  await open(page);
  const edge='router-switch';
  const label=page.locator('[data-edge="'+edge+'"] rect');
  await expect(label).toBeVisible();
  const box=(await label.boundingBox())!;
  const clip={x:Math.ceil(box.x)+2,y:Math.ceil(box.y)+2,width:Math.floor(box.width)-5,height:Math.floor(box.height)-5};
  expect(clip.width).toBeGreaterThan(5);
  expect(clip.height).toBeGreaterThan(5);
  for(const mode of ['svg','canvas']){
    if(mode==='canvas'){
      await page.locator('#canvas-toggle').click();
      await expect(stage(page)).toHaveAttribute('data-renderer','canvas');
    }
    const line={...clip,x:Math.floor(box.x)-14,width:10};
    const before=await page.screenshot({clip});
    const normal=await page.screenshot({clip:line});
    await item(page,edge).click();
    await expect(page.locator('main')).toHaveAttribute('data-selected',edge);
    await expect(stage(page).locator('svg:last-child path[stroke]').first()).toBeAttached();
    const after=await page.screenshot({clip});
    expect(after.equals(before),mode).toBe(true);
    expect((await page.screenshot({clip:line})).equals(normal),mode).toBe(false);
    if(mode==='svg'){
      const router=(await page.locator('[data-object="router"]').boundingBox())!;
      const x=router.x+router.width/2,y=router.y+router.height/2;
      // Read both bounds in one browser task. The frame may replace the
      // SVG nodes between separate Playwright calls during the gesture.
      const aligned=(moved:boolean)=>stage(page).evaluate((element,{edge,start,moved})=>{
        const label=element.querySelector('[data-edge="'+edge+'"] rect')?.getBoundingClientRect();
        const outline=element.querySelector('svg:last-child rect')?.getBoundingClientRect();
        if(!label || !outline || !label.height || !outline.height)return false;
        const delta=Math.abs(label.y-start);
        return (moved?delta>3:delta<1) && Math.abs(label.y-outline.y)<1;
      },{edge,start:box.y,moved});
      await page.keyboard.down('Alt');
      await page.mouse.move(x,y);
      await page.mouse.down();
      await page.mouse.move(x,y+24,{steps:3});
      await expect.poll(()=>aligned(true)).toBe(true);
      await page.keyboard.up('Alt');
      await page.keyboard.press('Escape');
      await expect.poll(()=>aligned(false)).toBe(true);
      await page.mouse.up();
      await expect(page.locator('main')).toHaveAttribute('data-revision','0');
    }
    await item(page,'router').click();
    await expect(page.locator('main')).toHaveAttribute('data-selected','router');
  }
});

test('a failed allocation offers reconnection without losing the drawing',async({page})=>{
  await open(page);
  await item(page,'router').click();
  await changeKey(page,'ArrowRight');
  const edited=await read(page);
  await page.route('**/drawing/issue',r=>r.fulfill({json:{}}),{times:1});
  await page.locator('#save').click();
  await expect(page.locator('[data-resume]')).toBeVisible();
  expect(await read(page)).toEqual(edited);
  await page.locator('[data-resume]').click();
  await page.locator('#save').click();
  await expect(page.locator('#save-status')).toHaveAttribute('data-phase','succeeded');
  await expect(page.locator('main')).toHaveAttribute('data-dirty','false');
  expect(await read(page)).toEqual(edited);
});
