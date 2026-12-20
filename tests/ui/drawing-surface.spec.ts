import {expect, test} from './catalog-test';
import type {Locator, Page} from '@playwright/test';
import type {DrawingDocument} from '../../templates/angular/drawing-types';

const main = (page: Page) => page.locator('main[data-selected]');
const surface = (page: Page) => page.locator('ui-drawing-surface [data-surface]');
const snapshot = async (page: Page) => {
  const document: DrawingDocument = JSON.parse((await page.locator('#drawing-state').getAttribute('data-value'))!);
  return document.pages[0];
};
const center = async (element: Locator) => {
  const rect = await element.boundingBox();
  if (!rect) throw new Error('Drawing target is not visible');
  return {x:rect.x + rect.width / 2, y:rect.y + rect.height / 2};
};
const selectTool = async (page: Page, tool: string) => {
  await page.locator('ui-drawing-toolbar select[data-drawing-tool]').selectOption(tool);
  await surface(page).scrollIntoViewIfNeeded();
};
const object = (page: Page, id: string) => surface(page).locator('[data-object="' + id + '"]');

test.beforeEach(async ({page}) => {
  await page.goto('/catalog/drawing?probe=1');
  await expect(object(page,'router')).toBeVisible();
  await surface(page).scrollIntoViewIfNeeded();
});

test('編集領域の調整中は元の値を保持し、確定した差分だけをまとめて戻せる',async ({page}) => {
  const initial = await snapshot(page);
  const router = await center(object(page,'router'));
  await page.mouse.click(router.x,router.y);
  await expect(main(page)).toHaveAttribute('data-selected','router');
  await expect(surface(page)).toBeFocused();
  await page.keyboard.press('Space');
  await page.keyboard.press('Shift+ArrowRight');
  await page.keyboard.press('ArrowDown');
  await expect(surface(page)).toHaveAttribute('data-preview','true');
  await expect.poll(()=>snapshot(page)).toEqual(initial);
  await page.keyboard.press('Escape');
  await expect(surface(page)).toHaveAttribute('data-preview','false');
  await expect.poll(()=>snapshot(page)).toEqual(initial);

  const target = await center(object(page,'switch'));
  await page.keyboard.down('Shift');
  await page.mouse.click(target.x,target.y);
  await page.keyboard.up('Shift');
  await expect(main(page)).toHaveAttribute('data-selected',/^(router,switch|switch,router)$/);
  await page.keyboard.press('Space');
  await page.keyboard.press('Shift+ArrowRight');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect.poll(()=>snapshot(page)).not.toEqual(initial);
  const changed = await snapshot(page);
  for (const id of ['router','switch']) {
    const before = initial.objects.find(o=>o.id===id)!;
    expect(changed.objects.find(o=>o.id===id)).toMatchObject({x:before.x+10,y:before.y+1});
  }
  await page.keyboard.press('Control+z');
  await expect.poll(()=>snapshot(page)).toEqual(initial);
  await page.keyboard.press('Control+Shift+z');
  await expect.poll(()=>snapshot(page)).toEqual(changed);
});

test('SVGの対象を維持し、捕捉喪失とEscでドラッグを取り消す',async ({page}) => {
  const initial = await snapshot(page);
  const router = await center(object(page,'router'));
  const untouched = (await object(page,'switch').elementHandle())!;
  await surface(page).evaluate(host=>{
    host.addEventListener('pointerdown',e=>host.setAttribute('data-test-pointer',String((e as PointerEvent).pointerId)));
  });
  for (const cancel of ['Escape','lostpointercapture','pointercancel','blur']) {
    await page.mouse.move(router.x,router.y);
    await page.mouse.down();
    await page.mouse.move(router.x+27,router.y+22,{steps:3});
    await expect(surface(page)).toHaveAttribute('data-preview','true');
    if (cancel==='Escape') await page.keyboard.press('Escape');
    else if (cancel==='blur') await surface(page).blur();
    else await surface(page).evaluate((host,type)=>{
      const pointerId = Number(host.getAttribute('data-test-pointer'));
      host.dispatchEvent(new PointerEvent(type,{pointerId}));
    },cancel);
    await page.mouse.up();
    await expect(surface(page)).toHaveAttribute('data-preview','false');
    await expect.poll(()=>snapshot(page)).toEqual(initial);
  }
  await page.mouse.move(router.x,router.y);
  await page.mouse.down();
  await page.mouse.move(router.x+42,router.y+20,{steps:4});
  await page.mouse.up();
  await expect.poll(async()=>(await snapshot(page)).objects.find(o=>o.id==='router')!.x).toBeGreaterThan(130);
  expect(await untouched.evaluate(s=>s.isConnected)).toBe(true);
  await page.keyboard.press('Control+z');
  await expect.poll(()=>snapshot(page)).toEqual(initial);
});

test('Canvasでも同じ座標で選択・編集し、SVGに戻しても選択と履歴を保持する',async ({page}) => {
  const initial = await snapshot(page);
  const router = await center(object(page,'router'));
  const box = (await surface(page).boundingBox())!;
  await page.locator('#canvas-toggle').click();
  await expect(surface(page)).toHaveAttribute('data-renderer','canvas');
  await surface(page).click({position:{x:router.x-box.x,y:router.y-box.y}});
  await expect(main(page)).toHaveAttribute('data-selected','router');
  await page.keyboard.press('ArrowRight');
  await page.locator('#canvas-toggle').click();
  await expect(surface(page)).toHaveAttribute('data-renderer','svg');
  await expect(main(page)).toHaveAttribute('data-selected','router');
  await expect.poll(async()=>(await snapshot(page)).objects.find(o=>o.id==='router')!.x).toBe(131);
  await surface(page).press('Control+z');
  await expect.poll(()=>snapshot(page)).toEqual(initial);
});

test('Canvasが利用できないときもSVGと確定済みの内容を維持する',async ({page}) => {
  await surface(page).press('Home');
  await expect(main(page)).not.toHaveAttribute('data-selected','');
  const selected = await main(page).getAttribute('data-selected');
  const initial = await snapshot(page);
  await page.evaluate(()=>{
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.locator('#canvas-toggle').click();
  await expect(surface(page)).toHaveAttribute('data-renderer','svg');
  await expect(object(page,'router')).toBeVisible();
  await expect(main(page)).toHaveAttribute('data-selected',selected!);
  await expect.poll(()=>snapshot(page)).toEqual(initial);
});

test('ベジェ制御点と手書きの追加はそれぞれ一操作として履歴に残す',async ({page}) => {
  const initial = await snapshot(page);
  for (const kind of ['bezier','freehand']) {
    await selectTool(page,kind);
    const rect = (await surface(page).boundingBox())!;
    const x = rect.x+rect.width*.32, y = rect.y+rect.height*.28;
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(x+40,y-27,{steps:8});
    await page.mouse.move(x+110,y+25,{steps:8});
    await page.mouse.up();
    await expect(main(page)).toHaveAttribute('data-count',String(initial.objects.length+1));
    const added = (await snapshot(page)).objects.find(o=>o.kind===kind&&!initial.objects.some(b=>o.id===b.id))!;
    expect(added.kind).toBe(kind);
    if (kind==='bezier') {
      await selectTool(page,'select');
      const point = await center(surface(page).locator('[data-handle="point-1"]'));
      await page.mouse.move(point.x,point.y);
      await page.mouse.down();
      await page.mouse.move(point.x+18,point.y+6,{steps:3});
      await page.mouse.up();
      await expect.poll(async()=>(await snapshot(page)).objects.find(o=>o.id===added.id)?.points).not.toEqual(added.points);
      await page.keyboard.press('Control+z');
    } else expect(added.points!.length).toBeGreaterThan(2);
    await page.keyboard.press('Control+z');
    await expect.poll(()=>snapshot(page)).toEqual(initial);
  }
});

test('角・辺・回転ハンドルは反対側の位置と比率指定を守る',async ({page})=>{
  const initial=await snapshot(page);
  const router=await center(object(page,'router'));
  await page.mouse.click(router.x,router.y);
  const handle=async (name: string,dx: number,dy: number,ratio=false)=>{
    const p=await center(surface(page).locator('[data-handle="'+name+'"]'));
    await page.mouse.move(p.x,p.y);
    if (ratio) await page.keyboard.down('Shift');
    await page.mouse.down();
    await page.mouse.move(p.x+dx,p.y+dy,{steps:4});
    await page.mouse.up();
    if (ratio) await page.keyboard.up('Shift');
    await expect.poll(()=>snapshot(page)).not.toEqual(initial);
    const updated=(await snapshot(page)).objects.find(o=>o.id==='router')!;
    await page.keyboard.press('Control+z');
    await expect.poll(()=>snapshot(page)).toEqual(initial);
    return updated;
  };
  const corner=await handle('se',36,8,true);
  expect(corner.width).toBeGreaterThan(148);
  expect(corner.width/corner.height).toBeCloseTo(148/88);
  expect(corner.x).toBeCloseTo(130);
  expect(corner.y).toBeCloseTo(225);
  const edge=await handle('w',-25,0);
  expect(edge.width).toBeGreaterThan(148);
  expect(edge.x+edge.width).toBeCloseTo(278);
  expect(edge.height).toBe(88);
  const rotated=await handle('rotate',60,55,true);
  expect(rotated.rotation%15).toBeCloseTo(0);
  expect(rotated.rotation).toBeGreaterThan(0);
});

test('矩形選択と接続をRTLでも同じ文書座標で行い、旧文書の仮調整を破棄する',async ({page})=>{
  await page.locator('#rtl').click();
  await surface(page).scrollIntoViewIfNeeded();
  const router=await object(page,'router').boundingBox();
  const target=await object(page,'switch').boundingBox();
  await page.mouse.move(router!.x-10,router!.y-10);
  await page.mouse.down();
  await page.mouse.move(target!.x+target!.width+12,target!.y+target!.height+10,{steps:4});
  await page.mouse.up();
  await expect(main(page)).toHaveAttribute('data-selected',/^(router,switch|switch,router)$/);
  await selectTool(page,'connect');
  const from=await center(object(page,'router')),to=await center(object(page,'pc'));
  const initial=await snapshot(page);
  await page.mouse.click(from.x,from.y);
  await page.keyboard.press('Escape');
  await expect.poll(()=>snapshot(page)).toEqual(initial);
  await page.mouse.move(from.x,from.y);
  await page.mouse.down();
  await page.mouse.move(to.x,to.y,{steps:4});
  await page.mouse.up();
  await expect.poll(async()=>(await snapshot(page)).connections.length).toBe(initial.connections.length+1);
  const added=(await snapshot(page)).connections.at(-1);
  expect(added).toMatchObject({from:'router',to:'pc'});
  await page.keyboard.press('Control+z');
  await expect.poll(()=>snapshot(page)).toEqual(initial);

  await selectTool(page,'select');
  await page.mouse.move(from.x,from.y);
  await page.mouse.down();
  await page.mouse.move(from.x+30,from.y+20,{steps:3});
  await expect(surface(page)).toHaveAttribute('data-preview','true');
  await page.locator('#example').selectOption('board');
  await expect(surface(page)).toHaveAttribute('data-preview','false');
  await page.mouse.up();
  await page.locator('#example').selectOption('network');
  await expect.poll(()=>snapshot(page)).toEqual(initial);
});

test('IMEと操作不可状態で編集を発行せず、読み取り専用でも選択を許可する',async ({page})=>{
  const initial=await snapshot(page);
  const el=surface(page);
  await el.press('Home');
  await expect(main(page)).not.toHaveAttribute('data-selected','');
  await el.dispatchEvent('keydown',{key:'Delete',isComposing:true});
  await expect.poll(()=>snapshot(page)).toEqual(initial);
  await page.locator('main > details > summary').click();
  await page.locator('#readonly').check();
  const prev=await main(page).getAttribute('data-selected');
  await el.press('PageDown');
  await expect(main(page)).not.toHaveAttribute('data-selected',prev!);
  await el.press('Delete');
  await el.press('ArrowRight');
  await expect.poll(()=>snapshot(page)).toEqual(initial);
  await page.locator('#readonly').uncheck();
  for (const id of ['busy','disabled']) {
    await page.locator('#'+id).check();
    await expect(el).toHaveAttribute('aria-disabled','true');
    await el.dispatchEvent('keydown',{key:'Delete'});
    await page.locator('#'+id).uncheck();
    await expect.poll(()=>snapshot(page)).toEqual(initial);
  }
});

test.describe('タッチと高解像度表示',()=>{
  test.use({hasTouch:true,deviceScaleFactor:2});
  test('タップ選択とポインター位置を固定した拡大後、同じ位置にCanvasの画素を描く',async ({page})=>{
    const el=surface(page);
    const router=await center(object(page,'router'));
    await page.touchscreen.tap(router.x,router.y);
    await expect(main(page)).toHaveAttribute('data-selected','router');
    const zoom=Number(await main(page).getAttribute('data-zoom'));
    await el.dispatchEvent('wheel',{ctrlKey:true,deltaY:-85,clientX:router.x,clientY:router.y});
    await expect.poll(async()=>Number(await main(page).getAttribute('data-zoom'))).toBeGreaterThan(zoom);
    const scaled=await center(object(page,'router'));
    expect(Math.abs(scaled.x-router.x)).toBeLessThan(1);
    expect(Math.abs(scaled.y-router.y)).toBeLessThan(1);
    const box=(await el.boundingBox())!;
    const shape=(await object(page,'router').boundingBox())!;
    await page.locator('#canvas-toggle').click();
    await expect(el).toHaveAttribute('data-renderer','canvas');
    const sample=await el.locator('canvas').evaluate((canvas: HTMLCanvasElement,p)=>{
      const dpr=window.devicePixelRatio,rect=canvas.getBoundingClientRect();
      return {
        scaled:canvas.width===Math.ceil(rect.width*dpr)&&canvas.height===Math.ceil(rect.height*dpr),
        rgba:Array.from(canvas.getContext('2d')!.getImageData(p.x*dpr,p.y*dpr,1,1).data),
      };
    },{x:shape.x-box.x+shape.width/4,y:shape.y-box.y+shape.height/4});
    expect(sample).toEqual({scaled:true,rgba:[223,235,255,255]});
  });
});

for (const mode of ['ドラッグ','キー調整']) {
  test('保存応答が'+mode+'中に届いても仮調整を維持し、確定後の変更を未保存にする',async ({page})=>{
    const el=surface(page);
    const router=await center(object(page,'router'));
    await page.mouse.click(router.x,router.y);
    await expect(main(page)).toHaveAttribute('data-selected','router');
    await el.press('ArrowRight');
    await expect(main(page)).toHaveAttribute('data-dirty','true');
    const saved=await snapshot(page);
    // Each document allocates its own actor. Arm that actor's delivery gate
    // before issuing the operation, then let the browser send both POST and ack.
    let service='';
    const control=async(data:object)=>expect((await page.request.put(service+'/control',{data})).ok()).toBe(true);
    const summary=async()=> (await page.request.get(service+'/summary')).json();
    await page.route('**/fixture/integration/*/drawing/issue',async route=>{
      service=new URL('.',route.request().url()).href.slice(0,-1);
      await control({hold:'delivery'});
      await route.continue();
    });
    const status=page.locator('#save-status');
    try {
      await page.locator('#save').click();
      await expect(status).toHaveAttribute('data-phase','running');
      await expect.poll(async()=>service && (await summary()).waiting).toBe('delivery');
      await el.scrollIntoViewIfNeeded();
      if (mode==='ドラッグ') {
        const p=await center(object(page,'router'));
        await page.mouse.move(p.x,p.y);
        await page.mouse.down();
        await page.mouse.move(p.x+40,p.y,{steps:4});
      } else {
        await el.press('Space');
        await page.keyboard.press('Shift+ArrowRight');
      }
      await expect(el).toHaveAttribute('data-preview','true');
    } finally { if(service)await control({release:true}); }
    await expect(status).toHaveAttribute('data-phase','succeeded');
    const receipt=await summary();
    expect(receipt).toMatchObject({posts:1,effects:1,pending:null});
    expect(receipt.document.pages[0]).toEqual(saved);
    await expect(main(page)).toHaveAttribute('data-dirty','false');
    await expect(el).toHaveAttribute('data-preview','true');
    expect(await snapshot(page)).toEqual(saved);
    if (mode==='ドラッグ') await page.mouse.up();
    else await page.keyboard.press('Enter');
    await expect(main(page)).toHaveAttribute('data-dirty','true');
    expect((await snapshot(page)).objects.find(o=>o.id==='router')!.x).toBeGreaterThan(131);
    await page.keyboard.press('Control+z');
    await expect.poll(()=>snapshot(page)).toEqual(saved);
    await expect(main(page)).toHaveAttribute('data-dirty','false');
  });
}

test('属性入力のフォーカスを図面に移したクリックで、入力確定と次の選択を両立する',async ({page})=>{
  const name=page.locator('ui-drawing-inspector input[data-field="name"]');
  const select=async (id:string)=>{
    const point=await center(object(page,id));
    await page.mouse.click(point.x,point.y);
    await expect(main(page)).toHaveAttribute('data-selected',id);
  };
  await select('router');
  await name.fill('本社ルーター');
  const p=await center(object(page,'switch'));
  await page.mouse.move(p.x,p.y);
  await page.mouse.down();
  await page.evaluate(()=>new Promise<void>(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  await page.mouse.up();
  await expect(main(page)).toHaveAttribute('data-selected','switch');
  expect((await snapshot(page)).objects.find(o=>o.id==='router')?.name).toBe('本社ルーター');
  // A quick click may release the capture before Angular has rendered the blur commit.
  await name.fill('本社スイッチ');
  await select('router');
  expect((await snapshot(page)).objects.find(o=>o.id==='switch')?.name).toBe('本社スイッチ');
});

test('PageUpとPageDownはグループを一つの対象として両方向に移動する',async ({page})=>{
  const item=(id:string)=>page.locator('ui-drawing-object-list button[data-object-id="'+id+'"]');
  const el=surface(page);
  await item('router').press('Enter');
  await item('switch').press('Shift+Enter');
  await expect(main(page)).toHaveAttribute('data-selected','router,switch');
  await el.press('Control+g');
  await expect.poll(async()=>(await snapshot(page)).groups.length).toBe(1);
  await item('server').press('Enter');
  await expect(main(page)).toHaveAttribute('data-selected','server');
  for(const [key,selection] of [['PageUp','router,switch'],['PageUp','region'],
    ['PageDown','router,switch'],['PageDown','server']]) {
    await el.press(key);
    await expect(main(page)).toHaveAttribute('data-selected',selection);
  }
});
