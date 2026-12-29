import AxeBuilder from '@axe-core/playwright';
import {test,expect} from './catalog-test';
import {contrast} from './tree-axe-contract-helpers';

test.use({viewport:{width:1280,height:800}, reducedMotion:'no-preference'});

test('pin a reading, reconcile a gap and reject a late stream across A→B→A',async({page})=>{
  await page.goto('/catalog/integration/analysis');
  const value=page.locator('[data-reading]');
  await page.locator('[data-point="2000"]').click();
  await expect(value).toHaveText('32');
  await page.locator('[data-annotation]').fill('keep me');
  await page.locator('[data-correct]').click();
  await expect(value).toHaveText('32');
  await expect(page.locator('[data-live]')).toBeEnabled();
  await page.locator('[data-live]').click();
  await expect(value).toHaveText('53');
  await page.locator('[data-point="2000"]').click();
  await expect(value).toHaveText('39');
  await page.locator('[data-gap]').click();
  await page.locator('[data-live]').click();
  await page.locator('[data-point="2000"]').click();
  await expect(value).toHaveText('—');
  await expect(page.locator('[data-recorded]')).toHaveText('0');
  await page.locator('[data-capture]').click();
  await expect(page.locator('[data-recorded]')).toHaveText('1');
  await page.locator('[data-series="B"]').click();
  await page.locator('[data-series="A"]').click();
  await page.locator('[data-late]').click();
  await expect(page.locator('[data-rejected]')).toHaveText('1');
  await page.locator('[data-point="2000"]').click();
  await expect(value).toHaveText('—');
  await expect(page.locator('[data-annotation]')).toHaveValue('keep me');
  await expect(page.locator('[data-recorded]')).toHaveText('1');
});

test('a late pre-correction stream cannot roll back the selected row or its bar',async({page})=>{
  await page.goto('/catalog/integration/analysis');
  const point=page.locator('[data-point="2000"]');
  const cell=page.getByRole('row').filter({has:point}).getByRole('cell');
  const bar=page.locator('[data-object="bar2000"]');
  const height=()=>bar.evaluate((el:SVGGraphicsElement)=>el.getBBox().height);
  await point.click();
  await expect(cell).toHaveText('32');
  const initial=await height();
  await page.locator('[data-series="B"]').click();
  await page.locator('[data-series="A"]').click();
  await page.locator('[data-correct]').click();
  await page.locator('[data-live]').click();
  await point.click();
  await expect(point).toHaveAttribute('aria-pressed','true');
  await expect(cell).toHaveText('39');
  await expect.poll(height).toBeGreaterThan(initial);
  const corrected=await height();
  await page.locator('[data-late]').click();
  await expect(page.locator('[data-rejected]')).toHaveText('1');
  await expect(point).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('[data-reading]')).toHaveText('39');
  await expect(cell).toHaveText('39');
  await expect.poll(height).toBe(corrected);
  // A pinned snapshot can hide a stale write to the live series.
  await page.locator('[data-live]').click();
  await point.click();
  await expect(cell).toHaveText('39');
  await expect.poll(height).toBe(corrected);
});

test('chapter takes over from scrolling, back restores focus, motion reduction stops tracking',async({page})=>{
  await page.goto('/catalog/integration/site');
  const scroller=page.locator('[data-story-scroll]'), progress=page.locator('[data-progress]');
  await scroller.press('End');
  await expect(progress).toHaveText('100');
  await page.locator('[data-chapter="cloud"]').click();
  await expect(page).toHaveURL(/#cloud$/);
  await expect(page.locator('#cloud')).toBeFocused();
  await expect(progress).toHaveText('50');
  await scroller.evaluate(node=>{node.scrollTop=0;});
  await expect(progress).toHaveText('50');
  await page.locator('[data-chapter="rain"]').click();
  await page.goBack();
  await expect(page.locator('#cloud')).toBeFocused();
  await scroller.press('End');
  await expect(scroller).toBeFocused();
  await expect(progress).toHaveText('100');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(scroller).toHaveCount(0);
  await expect(page.locator('#cloud')).toBeFocused();
  await expect(page).toHaveURL(/#cloud$/);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(scroller).toBeVisible();
  await expect.poll(()=>scroller.evaluate(el=>el.scrollHeight-el.clientHeight-el.scrollTop)).toBeLessThanOrEqual(1);
  await scroller.press('ArrowDown');
  await expect(progress).toHaveText('100');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(scroller).toHaveCount(0);
  await page.locator('[data-chapter="sea"]').click();
  await expect(page.locator('#sea')).toBeFocused();
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(progress).toHaveText('0');
  await expect(scroller).toBeVisible();
  const rainLink=page.locator('[data-chapter="rain"]');
  await rainLink.focus();
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(scroller).toHaveCount(0);
  await expect(rainLink).toBeFocused();
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/catalog/integration/site?static=1#rain');
  await expect(page.locator('#rain')).toBeFocused();
  await expect(scroller).toHaveCount(0);
  await expect(page.locator('[data-progress]')).toHaveCount(0);
  await expect(page.locator('article h2')).toHaveCount(3);
  await page.locator('[data-chapter="cloud"]').click();
  await expect(page.locator('#cloud')).toBeFocused();
  await page.goBack();
  await expect(page).toHaveURL(/#rain$/);
  await expect(page.locator('#rain')).toBeFocused();
});

test('U2 keeps the run label readable as soon as restored permissions enable it',async({page})=>{
  let release!:()=>void;
  const restored=new Promise<void>(resolve=>{release=resolve;});
  await page.route('**/fixture/integration/**',async route=>{
    await restored;
    await route.continue();
  });
  const run=page.locator('[data-run]');
  try{
    await page.goto('/catalog/integration/agents',{waitUntil:'domcontentloaded'});
    await expect(run).toBeDisabled();
    // Keep the transition observable even on a slow browser. Do not wait for it to finish.
    await page.addStyleTag({content:'[data-run] { --ui-motion-duration: 5s; }'});
    await run.evaluate(el=>getComputedStyle(el).backgroundColor);
  }finally{release();}
  await expect(run).toBeEnabled();
  const colors=await run.evaluate(el=>{
    const rgb=(color:string):[number,number,number]=>{
      const match=/^rgb\((\d+), (\d+), (\d+)\)$/.exec(color);
      if(!match)throw new Error('Expected opaque sRGB, got '+color);
      return [Number(match[1]),Number(match[2]),Number(match[3])];
    };
    return {
      foreground:rgb(getComputedStyle(el.querySelector('.ui-action-label')!).color),
      background:rgb(getComputedStyle(el).backgroundColor),
    };
  });
  expect(contrast(colors.foreground,colors.background)).toBeGreaterThanOrEqual(4.5);
});

for(const screen of ['analysis','site','business','agents','editor']) {
  test(screen+' accessible initial screen and narrow, reduced presentation',async({page})=>{
    await page.goto('/catalog/integration/'+screen);
    await expect(page.locator('main h1').first()).toBeVisible();
    const result=await new AxeBuilder({page}).include('main').analyze();
    expect(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
    await page.setViewportSize({width:320,height:850});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/catalog/integration/'+screen+'?lang=en&dir=rtl&profile=dense');
    await expect(page.locator('main h1').first()).toBeVisible();
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  });
}
