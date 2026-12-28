import {test, expect, type Page} from '@playwright/test';

const surface=(page:Page)=>page.locator('[data-stage] [data-surface]');
const packet=(page:Page)=>surface(page).locator('[data-object="packet"] path').first();
const main=(page:Page)=>page.locator('main[data-revision]');
const seek=async(page:Page,ms:number)=>{
  await page.locator('[data-seek]').fill(String(ms));
  await expect(main(page)).toHaveAttribute('data-time',String(ms));
};
const position=(page:Page)=>packet(page).evaluate(p=>(p as SVGGraphicsElement).getBBox().x);
const link=(page:Page)=>surface(page).locator('[data-edge="link1"] path').first().getAttribute('d');
const centre=async(page:Page,id:string)=>{
  await surface(page).scrollIntoViewIfNeeded();
  const box=await surface(page).locator('[data-object="'+id+'"] path').first().boundingBox();
  if (!box) throw new Error('Object not visible: '+id);
  return {x:box.x+box.width/2,y:box.y+box.height/2};
};

test.use({viewport:{width:1440,height:1050},reducedMotion:'no-preference'});
test.beforeEach(async({page})=>{
  await page.goto('/catalog/playback?example=product');
  await page.locator('[data-mode="keys"]').click();
  await seek(page,4000);
  await expect.poll(()=>position(page)).toBeCloseTo(450);
});

test('SVG and Canvas select and adjust the projected packet, leaving the static drawing intact',async({page})=>{
  await expect(packet(page)).toHaveAttribute('fill','#007467');
  await page.locator('[data-renderer-toggle]').click();
  await expect(surface(page)).toHaveAttribute('data-renderer','canvas');
  await surface(page).scrollIntoViewIfNeeded();
  const sample=await surface(page).evaluate(stage=>{
    const paper=stage.querySelector('[data-paper]')!.getBoundingClientRect();
    const canvas=stage.querySelector('canvas')!;
    const box=canvas.getBoundingClientRect();
    const x=paper.x+paper.width/2, y=paper.y+paper.height*190/340;
    const pixel=canvas.getContext('2d')!.getImageData(
      Math.floor((x-box.x)*canvas.width/box.width),Math.floor((y-box.y)*canvas.height/box.height),1,1);
    return {x,y,color:Array.from(pixel.data)};
  });
  expect(sample.color).toEqual([0,116,103,255]);
  await page.mouse.click(sample.x,sample.y);
  await expect(surface(page).locator('[data-handle="rotate"]')).toBeVisible();
  await surface(page).press('Space');
  await surface(page).press('Shift+ArrowRight');
  await surface(page).press('Escape');
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await surface(page).press('Space');
  await surface(page).press('Shift+ArrowRight');
  await surface(page).press('Enter');
  await expect(main(page)).toHaveAttribute('data-revision','1');
  // Restore the same projected key, even after a Canvas context failure.
  await surface(page).locator('canvas').dispatchEvent('contextlost');
  await expect(surface(page)).toHaveAttribute('data-renderer','svg');
  await expect.poll(()=>position(page)).toBeCloseTo(460);
  await seek(page,0);
  await expect.poll(()=>position(page)).toBeCloseTo(90);
  await seek(page,4000);
  await expect.poll(()=>position(page)).toBeCloseTo(460);
  await page.locator('[data-mode="base"]').click();
  await expect.poll(()=>position(page)).toBeCloseTo(90);
  await page.locator('[data-mode="keys"]').click();
  await seek(page,4000);
  await expect.poll(()=>position(page)).toBeCloseTo(460);
  await page.locator('[data-action="undo"]').click();
  await expect.poll(()=>position(page)).toBeCloseTo(450);
});

test('A direct drag takes over playback, re-routes the connection, and commits exactly one keyframe edit',async({page})=>{
  const before=await link(page);
  await page.locator('[data-playback-controls] [data-play]').click();
  await expect.poll(async()=>Number(await main(page).getAttribute('data-time'))).toBeGreaterThan(4010);
  const point=await centre(page,'node1');
  await page.mouse.move(point.x,point.y);
  await page.mouse.down();
  await expect(surface(page)).toHaveAttribute('data-preview','true');
  const held=await main(page).getAttribute('data-time');
  await page.mouse.move(point.x,point.y-58,{steps:7});
  await expect.poll(()=>link(page)).not.toBe(before);
  await expect(main(page)).toHaveAttribute('data-time',held!);
  await expect(main(page)).toHaveAttribute('data-revision','0');
  await page.mouse.up();
  await expect(main(page)).toHaveAttribute('data-revision','1');
  await expect.poll(()=>link(page)).not.toBe(before);
  // Use the terminal value for comparison so fractional capture times round consistently.
  await seek(page,8000);
  const moved=await link(page);
  expect(moved).not.toBe(before);
  await seek(page,0);
  await expect.poll(()=>link(page)).toBe(before);
  await seek(page,8000);
  await expect.poll(()=>link(page)).toBe(moved);
  await page.locator('[data-action="undo"]').click();
  await expect.poll(()=>link(page)).toBe(before);
});

test('a project acknowledges relative edits once, and keeps a rejected field across views',async({page})=>{
  await page.locator('[data-mode="base"]').click();
  const list=page.locator('ui-drawing-object-list');
  const inspector=page.locator('ui-drawing-inspector');
  const first=list.locator('button[data-object-id="node0"]');
  await first.click();
  await expect(first).toHaveAttribute('aria-pressed','true');
  const width=inspector.locator('[data-field="width"]');
  await width.fill('-2');
  await width.press('Enter');
  // An uncommitted input value alone does not prove the inspector rejected it.
  await expect(width).toHaveAttribute('aria-invalid','true');
  await page.locator('[data-mode="preview"]').click();
  await expect(width).toBeHidden();
  await page.locator('[data-mode="base"]').click();
  await expect(width).toBeVisible();
  await expect(width).toHaveValue('-2');
  await width.press('Escape');
  await list.locator('button[data-object-id="node1"]').press('Shift+Enter');
  const delta=inspector.locator('[data-field="deltaX"]');
  await delta.fill('10');
  await delta.press('Enter');
  await expect(delta).toHaveValue('0');
  await expect(main(page)).toHaveAttribute('data-revision','1');
  await delta.press('Enter');
  await expect(main(page)).toHaveAttribute('data-revision','1');
  await page.locator('[data-action="undo"]').click();
  await expect(main(page)).toHaveAttribute('data-dirty','false');
});
