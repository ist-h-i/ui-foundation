import { expect, test } from './catalog-test';

test('時刻の点・折れ線・左右の目盛りが同じ実座標を使い、端まで選べる', async ({page}) => {
  await page.goto('/gallery.html?scene=signal&profile=coast');
  const series = [3.5,4.8,4.1,6.4,5.6,7.8,9.2,8.5,6.1,5.9,4.6,3.2];
  const plot = page.locator('ui-reading-plot');
  for (const [width, zoom] of [[1360,100], [1024,100], [390,100], [320,200]]) {
    await page.setViewportSize({width,height:900});
    await page.evaluate(zoom => document.documentElement.style.fontSize = zoom + '%', zoom);
    const {points, labels, widthError} = await plot.evaluate((plot, values) => {
      const svg = plot.querySelector('svg.line')!;
      const curve = svg.getBoundingClientRect();
      const marks = Array.from(plot.querySelectorAll('.mark'));
      const points = marks.map((mark,i) => {
        const box = mark.getBoundingClientRect();
        return {
          dx: box.left + box.width/2 - (curve.left + curve.width * i / (marks.length-1)),
          dy: box.top - (curve.bottom - curve.height * values[i] / 10),
        };
      });
      const labels = Array.from(plot.querySelectorAll('.grid-line span'))
        .filter(el => el.getClientRects().length).map(el => {
          const box = el.getBoundingClientRect();
          const value = Number(el.textContent);
          return {value, dy: box.top + box.height/2 - (curve.bottom - curve.height * value / 10),
            inside: box.left >= 0 && box.right <= innerWidth &&
              (box.right <= curve.left || box.left >= curve.right)};
        });
      return {points, labels, widthError: document.documentElement.scrollWidth - innerWidth};
    }, series);
    expect(widthError).toBe(0);
    expect(points).toHaveLength(12);
    for (const {dx,dy} of points) expect(Math.max(Math.abs(dx),Math.abs(dy)), `${width}px mark${dx},${dy}`).toBeLessThan(1);
    expect(labels.map(item => item.value)).toEqual(width === 1360 ? [10,8,6,4,2,0] : [10,5,0]);
    for (const label of labels) {
      expect(label.inside).toBe(true);
      expect(Math.abs(label.dy), `${width}px axis ${label.value}`).toBeLessThan(1);
    }
  }
  const time = plot.getByRole('slider');
  for (const key of ['Home','End']) {
    await time.press(key);
    const tick = plot.locator('.current .tick bdi');
    await expect(tick).toHaveText(key === 'Home' ? '8:00' : '19:00');
    expect(await tick.evaluate(el => {
      const rect = el.getBoundingClientRect();
      const area = el.closest('.plot')!.getBoundingClientRect();
      return rect.left >= area.left && rect.right <= area.right;
    })).toBe(true);
  }
});

test('幅390pxで5地点を一度に比較でき、地図のピンと表が同じ観測地点を指す', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/gallery.html?scene=dense');
  const nav = page.getByRole('navigation');
  const bottom = page.getByRole('row').last();
  const map = page.getByRole('group',{name:'観測地点の略図'});
  await expect(map.getByRole('button')).toHaveCount(5);
  for (const pin of await map.getByRole('button').all()) {
    const point = (await pin.boundingBox())!;
    expect(Math.min(point.width,point.height)).toBeGreaterThanOrEqual(44);
    await pin.click();
    const label = (await pin.getAttribute('aria-label'))!;
    await expect(page.getByRole('table').getByRole('button',{name:label})).toHaveAttribute('aria-pressed','true');
    const row = (await bottom.boundingBox())!;
    expect(row.y + row.height).toBeLessThanOrEqual((await nav.boundingBox())!.y);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  }
});

test('画面を行き来しても申請の下書きと観測時刻を保ち、履歴では前の配色に戻る', async ({page}) => {
  await page.setViewportSize({width:1360,height:900});
  await page.goto('/gallery.html?profile=coast&scene=signal');
  const plot = page.locator('ui-reading-plot');
  await plot.getByRole('button',{name:/17:00/}).press('Space');
  const preferences = page.getByRole('button',{name:'表示設定',exact:true});
  const panel = page.getByRole('dialog',{name:'表示設定'});
  await preferences.press('Enter');
  await panel.getByRole('button',{name:'申請の編集'}).press('Enter');
  const draft = page.getByRole('textbox',{name:/申請名/});
  await draft.fill('打ち合わせ用の机');
  const notes = page.getByRole('textbox',{name:'補足'});
  await notes.fill('この下書きは保存しない');
  await preferences.press('Enter');
  await panel.getByRole('radio',{name:'風の軌跡'}).press('Space');
  await expect(page.getByRole('main')).toHaveAttribute('data-ui-profile','flow');
  await panel.getByRole('button',{name:'風速'}).press('Enter');
  await expect(panel).toBeHidden();
  await expect(page.locator('.readout .time')).toHaveText('17:00');
  await expect(plot.getByRole('button',{name:/17:00/})).toHaveAttribute('aria-pressed','true');
  await expect(page.getByRole('heading',{name:'毎時の風速'})).toBeFocused();
  await page.goBack();
  await expect(page.getByRole('main')).toHaveAttribute('data-scene','edit');
  await expect(page.getByRole('main')).toHaveAttribute('data-ui-profile','flow');
  await expect(draft).toHaveValue('打ち合わせ用の机');
  await expect(notes).toHaveValue('この下書きは保存しない');
  await page.goBack();
  await expect(page.getByRole('main')).toHaveAttribute('data-ui-profile','coast');
  await expect(page.locator('.readout .time')).toHaveText('17:00');
  await page.goForward();
  await expect(draft).toHaveValue('打ち合わせ用の机');
});

test('申請の設定ボタンが配色変更で消えても操作を続けられる', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/gallery.html?scene=edit&profile=coast');
  const settings = page.getByRole('button',{name:'表示設定',exact:true});
  await settings.press('Enter');
  const panel = page.getByRole('dialog',{name:'表示設定'});
  await panel.getByRole('radio',{name:'風の軌跡'}).press('Space');
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  const more = page.getByRole('button',{name:'その他の操作'});
  await expect(more).toBeFocused();
  await more.press('Enter');
  await page.getByRole('menuitem',{name:'表示設定'}).press('Enter');
  await expect(panel).toBeVisible();
  await panel.getByRole('radio',{name:'光と余白'}).press('Space');
  await panel.getByRole('button',{name:'閉じる'}).press('Enter');
  await expect(settings).toBeVisible();
  await expect(more).toBeFocused();
});

test('大きな文字でも風速の地点名と表示設定の操作領域が重ならない', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  for (const profile of ['coast', 'flow', 'print']) {
    await page.goto('/gallery.html?lang=en&scene=signal&profile=' + profile);
    const station = page.locator('button.location');
    const settings = page.locator('button.settings');
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await station.click();
    await page.getByRole('dialog').getByRole('button', { name: /Observatory/ }).click();
    await expect(station).toContainText('Observatory');
    await expect(settings).toBeVisible();
    await expect.poll(() => station.evaluate(button => {
      const next = document.querySelector('button.settings')!.getBoundingClientRect();
      return next.left - button.getBoundingClientRect().right;
    }), { message: profile }).toBeGreaterThanOrEqual(8);
    await settings.click();
    await expect(page.locator('#settings')).toBeVisible();
  }
});

test('版画の鳥に単位が重ならず、風の軌跡では親が地点と数値の間隔を決める',async({page})=>{
  await page.goto('/gallery.html?scene=signal&profile=print');
  const unit=page.locator('.landscape .ui-reading > span');
  for(const [width,zoom] of [[390,100],[375,110],[390,120],[390,150],[375,200]]){
    await page.setViewportSize({width,height:844});
    await page.evaluate(z=>document.documentElement.style.fontSize=z+'%',zoom);
    // The upper edge of the second bird lies at y=169 in the portrait viewBox.
    const clearance=await unit.evaluate(el=>{
      const art=document.querySelector<SVGSVGElement>('.art svg.portrait')!;
      const bird=new DOMPoint(160,169).matrixTransform(art.getScreenCTM()!);
      return bird.y-el.getBoundingClientRect().bottom;
    });
    expect.soft(clearance,width+'px '+zoom+'%').toBeGreaterThan(0);
  }
  await page.goto('/gallery.html?scene=signal&profile=flow');
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  const space=await page.locator('.landscape').evaluate(el=>({
    actual:el.querySelector('.readout')!.getBoundingClientRect().top-
      el.querySelector('button.location')!.getBoundingClientRect().bottom,
    expected:parseFloat(getComputedStyle(el).getPropertyValue('--ui-space-field')),
  }));
  expect(space.actual).toBeCloseTo(space.expected,1);
});
