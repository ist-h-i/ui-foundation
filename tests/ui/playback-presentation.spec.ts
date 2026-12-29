import {expect,test} from './catalog-test';

test('only a read-only figure hides the editing guides and keeps the drawing and keyboard focus', async ({page})=>{
  await page.goto('/catalog/playback?example=product');
  const stage=page.locator('[data-stage]');
  const surface=stage.locator('[data-surface]');
  const paper=stage.locator('[data-paper]'), margin=stage.locator('[data-margin]');
  const packet=stage.locator('[data-object="packet"] path').first();
  await expect(paper).toBeVisible();
  await expect(margin).toBeVisible();
  await stage.evaluate(el=>el.classList.add('ui-drawing-figure'));
  await expect(paper).toBeHidden();
  await expect(margin).toBeHidden();
  await expect(packet).toBeVisible();
  await expect(surface).toHaveCSS('outline-style','none');
  await page.locator('[data-seek]').press('Shift+Tab');
  await expect(surface).toBeFocused();
  await expect(surface).toHaveCSS('outline-style','solid');
  await page.locator('[data-renderer-toggle]').click();
  await expect(surface).toHaveAttribute('data-renderer','canvas');
  await expect(surface.locator('canvas')).toBeVisible();
  await expect(paper).toBeHidden();
  await page.locator('[data-mode=base]').click();
  await expect(paper).toBeVisible();
  await expect(margin).toBeVisible();
});

test('the seek bar and transport retain their hit areas and labels at narrow widths',async({page})=>{
  await page.setViewportSize({width:320,height:900});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/catalog/playback?example=lesson');
  const panel=page.locator('ui-playback-controls');
  const play=panel.getByRole('button',{name:'再生',exact:true});
  const seek=panel.getByRole('slider',{name:'再生位置'});
  await expect(play).toBeEnabled();
  await expect(panel.getByRole('button',{name:'先頭に戻す'})).toBeEnabled();
  await expect(panel.getByRole('button',{name:'逆再生'})).toBeEnabled();
  const previous=panel.getByRole('button',{name:'前の場面'}), next=panel.getByRole('button',{name:'次の場面'});
  await expect(previous).toBeDisabled();
  const previousBox=await previous.boundingBox();
  expect((await next.boundingBox())!.y).toBe(previousBox!.y);
  const width=(await play.boundingBox())!.width;
  await play.press('Enter');
  const pause=panel.getByRole('button',{name:'一時停止',exact:true});
  await expect(pause).toBeVisible();
  expect((await pause.boundingBox())!.width).toBe(width);
  await pause.press('Enter');
  await next.click();
  await expect(seek).toHaveAttribute('aria-valuetext','00:04.000');
  await seek.press('ArrowRight');
  await expect(panel.locator('[data-clock]')).toHaveText('00:04.001');
  await page.locator('#rtl').click();
  await page.locator('#lang').click();
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await expect(panel.locator('[data-play]')).toHaveAccessibleName('Play');
  for(const button of await panel.locator('button,select,label,[data-seek]').all()){
    const box=await button.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.width).toBeGreaterThanOrEqual(44);
  }
  expect(await panel.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
});
