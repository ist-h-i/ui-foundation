import {expect, test} from './catalog-test';

test('headings and the current profile stay legible when the application reflows', async ({page}) => {
  await page.setViewportSize({width: 320, height: 800});
  await page.goto('/');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const profile = page.getByRole('combobox', {name: '表示設定', exact: true});
  for (const id of ['guided', 'dense']) {
    await profile.selectOption(id);
    const active = await profile.locator('option:checked').innerText();
    await expect.soft(page.getByTestId('profile-utility')).toContainText(active, {timeout: 1000});
    const sizes = await page.locator('ui-page-frame').first().evaluate(frame =>
      ['h1', '#editor-title', '#saved-title', '#name-policy'].map(selector =>
        parseFloat(getComputedStyle(frame.querySelector(selector)!).fontSize)));
    expect.soft(sizes.every((size, i) => i === 0 || size < sizes[i-1]), sizes.join(' > ')).toBe(true);
  }

  await page.goto('/catalog/display');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const id = page.getByTestId('inline-nowrap');
  await expect(id).toHaveCSS('white-space', 'nowrap');
  expect(await id.evaluate(el => el.getBoundingClientRect().right <= el.parentElement!.getBoundingClientRect().right)).toBe(true);
});

test('the editor uses a full control gap between labels, inputs, and action groups', async ({page}) => {
  for (const [path, selectors] of [
    ['/catalog/drawing', ['ui-drawing-object-list ol', 'ui-drawing-object-list label', 'ui-drawing-object-list .row']],
    ['/catalog/playback?example=product', ['ui-playback-controls label', 'ui-playback-timeline .bar', 'ui-playback-timeline label.short']],
  ] as const) {
    await page.goto(path);
    for (const selector of selectors) {
      const [gap, expected] = await page.locator(selector).first().evaluate(el => {
        const style = getComputedStyle(el);
        return [style.rowGap, style.getPropertyValue('--ui-space-control-gap').trim()];
      });
      expect.soft(gap, selector).toBe(expected);
    }
  }
});

for (const lang of ['ja', 'en']) {
  test(`gallery keeps times and readings intact in every profile at 320px, 200% text (${lang})`, async ({page}) => {
    await page.setViewportSize({width: 320, height: 800});
    await page.goto('/gallery.html?lang=' + lang);
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    const scenes = page.getByRole('navigation').getByRole('button');
    for (let i = 0; i < 5; i++) {
      await scenes.nth(i).press('Enter');
      for (const profile of ['guided', 'dense', 'orbit', 'journal', 'signal']) {
        await page.locator('#display-profile').selectOption(profile);
        await expect(page.getByRole('main')).toHaveAttribute('data-ui-profile', profile);
        const issues = await page.evaluate(() => {
          const errors: string[] = [];
          if (document.documentElement.scrollWidth > innerWidth) errors.push('page overflow');
          for (const el of document.querySelectorAll('.metrics strong, .readout, .bars button, td')) {
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            for (let text = walker.nextNode(); text; text = walker.nextNode()) {
              for (const match of text.textContent!.matchAll(/\d+(?:[:.]\d+)*°?/g)) {
                const range = document.createRange();
                range.setStart(text, match.index);
                range.setEnd(text, match.index + match[0].length);
                if (range.getClientRects().length !== 1) errors.push('split ' + match[0]);
              }
            }
          }
          const stations = document.querySelector('.station-table');
          if (stations && stations.scrollWidth > stations.clientWidth) errors.push('hidden readings');
          for (const bar of document.querySelectorAll('.bars button')) {
            if (bar.getBoundingClientRect().width < 44) errors.push('small target');
          }
          return Array.from(new Set(errors));
        });
        expect.soft(issues, `scene ${i + 1}, ${profile}`).toEqual([]);
      }
    }
  });
}
