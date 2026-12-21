import {expect, test} from './catalog-test';

test.use({viewport: {width: 1280, height: 800}, reducedMotion: 'no-preference'});
test.use({trace:{mode:'retain-on-failure',snapshots:false}});

test('End reaches the last short chapter even just after a padded jump',async({page})=>{
  await page.goto('/catalog/integration/site?pane=1');
  const pane=page.locator('article');
  await pane.evaluate(el=>{
    el.style.cssText='height:320px;min-height:0;max-height:none;overflow:auto;scroll-padding-top:80px;display:block;padding:0;border:0';
    for(const [i,section] of [...el.querySelectorAll('section')].entries()){
      section.style.cssText='height:'+(i===0?400:70)+'px;min-height:0;overflow:hidden;display:block;margin:0;padding:0;border:0';
      section.querySelector('h2')!.style.cssText='height:20px;line-height:20px;margin:0;padding:0';
    }
  });
  const current=page.locator('[data-chapter][aria-current]');
  await page.locator('[data-chapter=cloud]').press('Enter');
  await expect(current).toHaveAttribute('data-chapter','cloud');
  await pane.focus();
  expect(await pane.evaluate(el=>el.scrollHeight-el.clientHeight-el.scrollTop)).toBeGreaterThan(0);
  await page.keyboard.press('End');
  await expect.poll(()=>pane.evaluate(el=>el.scrollHeight-el.clientHeight-el.scrollTop)).toBeLessThanOrEqual(1);
  await expect(current).toHaveAttribute('data-chapter','rain');
  await expect(pane).toBeFocused();
  await expect(page).toHaveURL(/#cloud$/);
});

for (const local of [false, true]) {
  const variant = local ? 'in a reading pane' : 'in the document';
  test('Home changes the current chapter without repeating a jump or rewriting history '+variant, async ({page})=>{
    await page.setViewportSize({width:320,height:850});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/catalog/integration/site?static=1'+(local?'&pane=1':''));
    const link=page.locator('[data-chapter=cloud]');
    const current=page.locator('[data-chapter][aria-current]');
    const heading=page.locator('#cloud');
    const pane=page.locator('article');
    await link.waitFor();
    await expect(current).toHaveAttribute('data-chapter','sea');
    await expect(current).toHaveAttribute('aria-current',local?'location':'page');
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    await link.press('Enter');
    await expect(heading).toBeFocused();
    await expect(current).toHaveAttribute('data-chapter','cloud');
    await expect(current).toHaveAttribute('aria-current',local?'location':'page');
    await expect(heading).toBeInViewport();
    const depth=await page.evaluate(()=>history.length);
    const top=()=>pane.evaluate((el,local)=>local?el.scrollTop:window.scrollY,local);
    await expect.poll(top).toBeGreaterThan(0);
    if(local)await pane.focus();
    const focus=local?pane:heading;
    await expect(focus).toBeFocused();
    await page.keyboard.press('Home');
    await expect.poll(top).toBe(0);
    await expect(current).toHaveAttribute('data-chapter','sea');
    await expect(page.locator('figcaption')).toHaveText('海から空へ');
    await expect(focus).toBeFocused();
    await page.setViewportSize({width:490,height:850});
    await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    expect(await top()).toBe(0);
    await expect(page).toHaveURL(/#cloud$/);
    await expect(current).toHaveAttribute('data-chapter','sea');
    await expect(focus).toBeFocused();

    // Revisit the same fragment without adding a duplicate to browser history.
    await link.press('Enter');
    await expect(current).toHaveAttribute('data-chapter','cloud');
    await expect(heading).toBeFocused();
    await expect(heading).toBeInViewport();
    expect(await page.evaluate(()=>history.length)).toBe(depth);
  });
}

for (const local of [false, true]) {
  test('a chapter jump and Back stay visible through reflow '+(local?'in a reading pane':'in the document'),async({page})=>{
    await page.goto('/catalog/integration/site'+(local?'?pane=1':''));
    const link=page.locator('[data-chapter=cloud]');
    const current=page.locator('[data-chapter][aria-current]');
    const target=page.locator('#cloud');
    await page.locator('[data-chapter=sea]').press('Enter');
    await expect(page.locator('#sea')).toBeFocused();
    await link.press('Enter');
    await expect(target).toBeFocused();
    await expect(page.locator('[data-progress]')).toHaveText('50');
    await page.setViewportSize({width:320,height:850});
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    await expect(target).toBeInViewport({ratio:1});
    await expect(target).toBeFocused();
    await expect(current).toHaveAttribute('data-chapter','cloud');
    await expect(page).toHaveURL(/#cloud$/);

    // An intentional scroll, even without a click or keydown, ends reflow
    // tracking. It must not drive playback or jump back to the previous link.
    const pane=page.locator('article');
    const scroll=async()=>pane.evaluate((el,local)=>{
      if(local)el.scrollTo({top:0,behavior:'instant'});
      else window.scrollTo({top:0,behavior:'instant'});
    },local);
    await scroll();
    await expect(current).toHaveAttribute('data-chapter','sea');
    await page.setViewportSize({width:490,height:850});
    await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    expect(await pane.evaluate((el,local)=>local?el.scrollTop:window.scrollY,local)).toBe(0);
    await expect(current).toHaveAttribute('data-chapter','sea');
    await expect(page.locator('[data-progress]')).toHaveText('50');
    await expect(page).toHaveURL(/#cloud$/);
    await expect(target).toBeFocused();
    await page.goBack();
    await expect(page).toHaveURL(/#sea$/);
    await expect(page.locator('#sea')).toBeFocused();
    await expect(page.locator('#sea')).toBeInViewport({ratio:1});
    await expect(page.locator('[data-progress]')).toHaveText('0');
  });
}

test('chapter links preserve the active route and leave modified clicks to the browser',async({page})=>{
  const route='/catalog/integration/site?dir=rtl&lang=en&profile=dense';
  await page.goto(route);
  const link=page.locator('[data-chapter=cloud]');
  await link.waitFor();
  const intercepted=await link.evaluate(el=>{
    const base=document.createElement('base');
    base.href='/';
    document.head.prepend(base);
    let prevented=false;
    document.addEventListener('click',event=>{
      prevented=event.defaultPrevented;
      // Suppress the browser's new-window action after the directive has seen it.
      event.preventDefault();
    },{once:true});
    el.dispatchEvent(new MouseEvent('click',{ctrlKey:true,bubbles:true,cancelable:true}));
    return prevented;
  });
  expect(intercepted).toBe(false);
  await expect(page).toHaveURL(route);
  await link.press('Enter');
  await expect(page).toHaveURL(route+'#cloud');
  await expect(page.locator('#cloud')).toBeFocused();
});
