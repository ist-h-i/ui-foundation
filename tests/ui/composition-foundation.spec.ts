import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

// Include links and buttons with macOS WebKit's native keyboard preferences.
const tab = (engine: string) => engine === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';

test('a generated workspace follows its host width, preserves selection, and uses semantic type and focus roles', async ({page, browserName}) => {
  const css = await Promise.all(['tokens.css', 'angular/styles.css', 'angular/composition.css']
    .map(name => readFile('.ui/generated/' + name, 'utf8')));
  await page.setViewportSize({ width: 1500, height: 850 });
  await page.setContent(`<style>${css.join('\n')}</style>
    <section class="ui-composition" data-ui-profile="dense">
      <div class="ui-workspace">
        <main><h1 class="ui-title">観測記録</h1>
          <div class="ui-reading"><strong>9.2</strong><span>m/s</span></div>
          <div class="ui-toolbar">
            <button class="ui-action ui-quiet" data-variant="secondary">場所を選ぶ</button>
            <button class="ui-action ui-quiet" disabled data-variant="secondary">利用不可</button>
          </div>
        </main>
        <aside class="ui-panel"><button class="ui-entry" aria-current="true">東の岬</button></aside>
      </div>
    </section>`);
  const layout = () => page.evaluate(() => {
    const main = document.querySelector('main')!.getBoundingClientRect();
    const aside = document.querySelector('aside')!.getBoundingClientRect();
    return { side: aside.left >= main.right, below: aside.top >= main.bottom,
      fits: document.querySelector('.ui-composition')!.scrollWidth <= document.querySelector('.ui-composition')!.clientWidth };
  });
  expect(await layout()).toMatchObject({side:true, fits:true});
  const scope = page.locator('section');
  const current = page.getByRole('button', {name:'東の岬'});
  const reading = page.locator('strong');
  await expect(current).toHaveCSS('color', 'rgb(0, 104, 83)');
  await expect(current).toHaveCSS('background-color', 'rgb(229, 242, 238)');
  await expect(reading).toHaveCSS('font-size','111px');
  await scope.evaluate(host => {
    host.style.inlineSize = '320px';
    host.dataset.uiProfile = 'guided';
  });
  expect(await layout()).toMatchObject({below:true, fits:true});
  await expect(current).toHaveCSS('color', 'rgb(0, 92, 233)');
  await expect(current).toHaveCSS('background-color','rgb(234, 242, 255)');
  await expect(reading).toHaveCSS('font-size','82px');
  await page.keyboard.press(tab(browserName));
  const button = page.getByRole('button', {name:'場所を選ぶ'});
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS('outline-style', 'solid');
  expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await expect(page.getByRole('button', {name:'利用不可'})).toHaveCSS('background-color','rgb(229, 233, 239)');
  await page.emulateMedia({forcedColors:'active'});
  await expect(current).toHaveCSS('outline-style', 'solid');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  expect(await layout()).toMatchObject({below:true, fits:true});
});

test('the starter puts editing ahead of the secondary settings example on a phone', async ({page, browserName}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  const notes = page.locator('#application-notes');
  await expect(notes).toBeVisible();
  const start = (await notes.boundingBox())!;
  expect(start.y + 44).toBeLessThanOrEqual(844);
  const demo = page.getByTestId('profile-utility');
  await expect(demo).toBeVisible();
  expect((await demo.boundingBox())!.y).toBeGreaterThan(start.y + start.height);
  await page.getByRole('combobox', {name:'表示設定',exact:true}).focus();
  await page.keyboard.press(tab(browserName));
  await expect(page.locator('#application-name')).toBeFocused();
});

test('generated navigation moves with its pane without duplicating focus or covering the last control', async ({page, browserName}) => {
  const css = await Promise.all(['tokens.css', 'angular/composition.css']
    .map(name => readFile('.ui/generated/' + name, 'utf8')));
  await page.setViewportSize({width:1440,height:720});
  await page.setContent(`<style>body{margin:0}*{box-sizing:border-box}${css.join('\n')}</style>
    <main class="ui-composition" data-ui-profile="dense">
      <div class="ui-scene">
        <header class="ui-scene-header">
          <b class="ui-scene-brand">記録</b>
          <div class="ui-view-dock">
            <nav class="ui-view-links" aria-label="記録の種類">
              <a class="ui-entry" aria-current="page" href="#day">日別</a>
              <button class="ui-entry" aria-pressed="false">月別</button>
              <button class="ui-entry" disabled>年別</button>
            </nav>
          </div>
          <button class="ui-scene-tools">設定</button>
        </header>
        <section id="day"><p style="height:1200px">日別の記録</p><button>次の日</button></section>
      </div>
    </main>`);
  const viewport = page.getByRole('main');
  const current = page.getByRole('link');
  const nav = page.getByRole('navigation');
  const tools = page.getByRole('button',{name:'設定'});
  await current.focus();
  const before = (await nav.boundingBox())!;
  expect(before.x).toBeGreaterThan((await page.getByText('記録',{exact:true}).boundingBox())!.x);
  expect(before.y + before.height).toBeLessThan(100);
  await viewport.evaluate(el => el.style.inlineSize = '360px');
  await expect(current).toBeFocused();
  await expect(current).toHaveAttribute('aria-current','page');
  await expect(current).toHaveCSS('outline-style','solid');
  await expect(nav).toHaveCount(1);
  const compact = (await nav.boundingBox())!;
  expect(compact.y).toBeGreaterThan(580);
  expect(compact.y + compact.height).toBeLessThanOrEqual(720);
  for (const item of await nav.locator('.ui-entry').all()) {
    const box = (await item.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  }
  await page.keyboard.press(tab(browserName));
  await expect(page.getByRole('button',{name:'月別'})).toBeFocused();
  await page.keyboard.press(tab(browserName));
  await expect(tools).toBeFocused();
  await page.keyboard.press(tab(browserName));
  const last = page.getByRole('button',{name:'次の日'});
  await expect(last).toBeFocused();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const bottom = (await last.boundingBox())!;
  expect(bottom.y + bottom.height).toBeLessThanOrEqual((await nav.boundingBox())!.y);
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  expect(await viewport.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await expect(page.locator('.ui-view-dock')).toHaveCSS('position','static');
});

test('keyboard focus is visible above or clear of the dock before reaching the last control', async ({page,browserName}) => {
  const css = await Promise.all(['tokens.css', 'angular/styles.css', 'angular/composition.css']
    .map(name => readFile('.ui/generated/' + name, 'utf8')));
  await page.setViewportSize({width:390,height:720});
  await page.setContent(`<style>body{margin:0}*{box-sizing:border-box}${css.join('\n')}</style>
    <main class="ui-composition" data-ui-profile="dense">
      <div class="ui-scene">
        <header class="ui-scene-header">
          <b class="ui-scene-brand">記録</b>
          <div class="ui-view-dock">
            <nav class="ui-view-links" aria-label="種類"><a class="ui-entry" href="#day">日別</a></nav>
          </div>
          <button class="ui-scene-tools">設定</button>
        </header>
        <section id="day"><p style="height:550px">日別の記録</p><button class="ui-action">次の日</button>
          <p style="height:790px">次の日の記録</p><button>戻る</button></section>
      </div>
    </main>`);
  const next = page.getByRole('button',{name:'次の日'});
  await page.getByRole('button',{name:'設定'}).focus();
  await page.keyboard.press(tab(browserName));
  await expect(next).toBeFocused();
  await expect(next).toBeInViewport({ratio:1});
  await expect.poll(()=>next.evaluate(control=>{
    const {left,top,bottom,width}=control.getBoundingClientRect();
    return [top + 1, (top+bottom)/2, bottom - 1].every(y =>
      control.contains(document.elementFromPoint(left + width/2,y)));
  })).toBe(true);
});

test('hidden scene regions stay out of layout and navigation without an app reset', async ({page}) => {
  const css = await Promise.all(['tokens.css','angular/composition.css']
    .map(name=>readFile('.ui/generated/' + name,'utf8')));
  await page.setContent(`<style>${css.join('\n')}</style>
    <main class="ui-composition">
      <div class="ui-scene">
        <header class="ui-scene-header">
          <div class="ui-scene-brand"><a href="#home">記録</a></div>
          <div class="ui-view-dock">
            <nav class="ui-view-links"><a class="ui-entry" href="#day">日別</a></nav>
          </div>
          <div class="ui-scene-tools"><button>設定</button></div>
        </header>
      </div>
    </main>`);
  for (const width of [1360,390]) {
    await page.setViewportSize({width,height:720});
    for(const part of ['scene','scene-header','scene-brand','scene-tools','view-dock','view-links']){
      const region=page.locator('.ui-'+part);
      const child=region.locator('a,button').first();
      await expect(child).toBeVisible();
      await region.evaluate(el=>(el as HTMLElement).hidden=true);
      expect.soft(await child.isVisible(),part+' at '+width).toBe(false);
      await region.evaluate(el=>(el as HTMLElement).hidden=false);
    }
  }
});

test('find-in-page can reveal scene content hidden until a match',async({page,browserName})=>{
  test.skip(browserName!=='chromium','Uses the Chromium beforematch and window.find implementation.');
  const css=await readFile('.ui/generated/angular/composition.css','utf8');
  await page.setContent(`<style>${css}</style><main class="ui-composition">
    <div class="ui-scene" hidden="until-found"><section>Searchable details</section></div>
  </main>`);
  expect(await page.evaluate(()=>'find' in window && typeof window.find==='function' &&
    window.find('Searchable details'))).toBe(true);
});

test('a hidden scene header stays out of navigation until its fragment is revealed', async ({page, browserName}) => {
  const css = await Promise.all(['tokens.css','angular/composition.css']
    .map(name => readFile('.ui/generated/' + name,'utf8')));
  for (const width of [390, 1360]) {
    await page.setViewportSize({width, height: 780});
    await page.goto('about:blank');
    await page.setContent(`<style>${css.join('\n')}</style><main class="ui-composition">
      <div class="ui-scene">
        <header class="ui-scene-header" hidden="until-found">
          <div class="ui-scene-brand"><a id="place" href="#details">Searchable place</a></div>
          <div class="ui-scene-tools"><button>Settings</button></div>
        </header>
        <section id="details">
          <span class="ui-view-links" hidden="until-found"><a href="#details">Hidden link</a></span>
          <button>Details</button>
        </section>
      </div>
    </main>`);
    const header = page.locator('header');
    await header.evaluate(element => element.addEventListener('beforematch', () => element.setAttribute('data-revealed', 'yes')));
    await page.keyboard.press(tab(browserName));
    expect.soft(await page.evaluate(() => document.activeElement?.textContent), `${width}px initial Tab`).toBe('Details');
    expect.soft(await header.evaluate(node => node.getBoundingClientRect().height), `${width}px hidden height`).toBe(0);
    if (browserName === 'chromium') {
      expect(await page.evaluate(() => 'find' in window && typeof window.find === 'function' &&
        window.find('Searchable place'))).toBe(true);
    }
    await page.evaluate(() => { location.hash = 'place'; });
    await expect(header).toHaveAttribute('data-revealed', 'yes');
    await expect(header).not.toHaveAttribute('hidden');
    await expect(page.locator('#place')).toBeFocused();
    await page.keyboard.press(tab(browserName));
    await expect(page.getByRole('button', {name: 'Settings'})).toBeFocused();
    await page.locator('#place').click();
    expect(await page.evaluate(() => location.hash)).toBe('#details');
  }
});

test('hidden tool buttons and brand links cannot be focused or activated before a match',async({page,browserName})=>{
  const css=await Promise.all(['tokens.css','angular/styles.css','angular/composition.css']
    .map(file=>readFile('.ui/generated/'+file,'utf8')));
  for(const width of [390,1360]){
    await page.setViewportSize({width,height:790});
    await page.goto('about:blank');
    await page.setContent(`<style>${css.join('\n')}</style><main class="ui-composition">
      <button id="start">Start</button>
      <div class="ui-scene">
        <header class="ui-scene-header">
          <a class="ui-scene-brand" id="brand" href="#end" hidden="until-found"><span>Find station</span></a>
          <button class="ui-scene-tools" id="tools" hidden="until-found">Settings</button>
        </header>
        <button id="end">Next</button>
      </div>
    </main>`);
    const start=page.locator('#start'),end=page.locator('#end'),button=page.locator('#tools');
    await button.evaluate(node=>node.addEventListener('click',()=>node.setAttribute('data-activated','yes')));
    await start.focus();
    await page.keyboard.press(tab(browserName));
    expect.soft(await page.evaluate(()=>document.activeElement?.id),String(width)).toBe('end');
    for(const id of ['#brand','#tools']){
      await end.focus();
      await page.locator(id).evaluate(el=>(el as HTMLElement).focus());
      expect.soft(await page.evaluate(()=>document.activeElement?.id),id).toBe('end');
    }
    await page.keyboard.press('Enter');
    await expect(button).not.toHaveAttribute('data-activated');
    if(browserName==='chromium'){
      expect(await page.evaluate(()=>'find' in window && typeof window.find==='function' && window.find('Find station'))).toBe(true);
    }
    await page.evaluate(()=>{location.hash='tools'});
    await expect(button).not.toHaveAttribute('hidden');
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('data-activated','yes');
  }
});
