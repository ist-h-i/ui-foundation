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

test('orbit keeps the clock inside the text column as the diagram moves alongside it', async ({page}) => {
  await page.goto('/gallery.html?scene=orbit&lang=en');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  for (const width of [736, 737, 768, 1024]) {
    await page.setViewportSize({width, height: 850});
    const clock = await page.locator('.metrics strong').first().evaluate(el => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const column = el.closest('.intro')!.getBoundingClientRect();
      const text = range.getBoundingClientRect();
      return {lines: range.getClientRects().length, fits: text.left >= column.left && text.right <= column.right};
    });
    expect.soft(clock, `width ${width}`).toEqual({lines: 1, fits: true});
  }
});

test('the selected key time and offset remain readable beside their actions', async ({page}) => {
  await page.setViewportSize({width: 320, height: 850});
  await page.goto('/catalog/playback?example=product&probe=1');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  await page.locator('[data-mode=keys]').press('Enter');
  await page.locator('button[data-key="4000"]').first().press('Enter');
  for (const selector of ['input[data-key-time]', 'input[data-delta]']) {
    const input = page.locator(selector);
    await expect(input).toBeVisible();
    expect(await input.evaluate(el => el.scrollWidth <= el.clientWidth), selector).toBe(true);
  }
});

test('a keyboard save keeps the result and the next action together on narrow screens', async ({page}) => {
  await page.setViewportSize({width: 340, height: 720});
  await page.goto('/');
  const save = page.getByRole('button', {name: '変更を保存'});
  const feedback = page.getByTestId('save-feedback');
  const check = feedback.getByRole('button', {name: '保存先を確認'});
  for (const outcome of ['error', 'unknown']) {
    await page.locator('#save-outcome').selectOption(outcome);
    await page.getByLabel('申請名', {exact: false}).fill('編集中の申請');
    await save.focus();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.keyboard.press('Enter');
    await expect(feedback).toHaveAttribute('data-state', outcome);
    await expect(feedback).toBeInViewport({ratio: 1});
    await expect(outcome === 'unknown' ? check : save).toBeFocused();
  }
  await page.keyboard.press('Enter');
  await expect(feedback).toHaveAttribute('data-state', 'success');
  await expect(page.getByTestId('save-count')).toHaveText('保存要求: 2');
});

test('an uncertain response does not take focus back from another field', async ({page}) => {
  await page.goto('/');
  await page.locator('#save-outcome').selectOption('unknown');
  const save = page.getByRole('button', {name: '変更を保存'});
  await save.press('Enter');
  const notes = page.locator('#application-form').getByLabel('補足', {exact: false});
  await notes.focus();
  await expect(page.getByTestId('save-feedback')).toHaveAttribute('data-state', 'unknown');
  await expect(notes).toBeFocused();
});
