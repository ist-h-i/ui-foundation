import type { Locator } from '@playwright/test';
import { expect, test } from './catalog-test';
import { readSelectGeometry } from './select-geometry';

async function checkFit(select: Locator, direction?: 'ltr' | 'rtl') {
  const metrics = await select.evaluate(node => {
    if (!(node instanceof HTMLSelectElement)) throw new Error('Expected select');
    const css = getComputedStyle(node);
    const sample = document.createElement('span');
    Object.assign(sample.style, { position: 'absolute', visibility: 'hidden', whiteSpace: 'pre',
      fontSize: css.fontSize, fontFamily: css.fontFamily, fontWeight: css.fontWeight, letterSpacing: css.letterSpacing });
    document.body.append(sample);
    const longest = Math.max(...Array.from(node.options, option => {
      sample.textContent = option.label;
      return sample.getBoundingClientRect().width;
    }));
    sample.remove();
    return { direction: css.direction === 'rtl' ? 'rtl' as const : 'ltr' as const, longest,
      available: node.clientWidth - parseFloat(css.paddingInlineStart) - parseFloat(css.paddingInlineEnd) };
  });
  if (direction) expect(metrics.direction).toBe(direction);
  const geometry = await select.evaluate(readSelectGeometry, metrics.direction);
  expect(geometry.arrowInset).toBeGreaterThanOrEqual(15);
  expect(geometry.padding).toBeGreaterThanOrEqual(geometry.arrowInset + geometry.arrowWidth);
  expect.soft(metrics.available + 1, select.toString()).toBeGreaterThanOrEqual(metrics.longest);
}

test('connection markers and port names fit beside the common indicator', async ({page}) => {
  await page.setViewportSize({ width: 1280, height: 860 });
  await page.goto('/catalog/drawing?probe=1');
  const main = page.locator('main[data-selected]');
  const connections = async () => JSON.parse((await page.locator('#drawing-state').getAttribute('data-value'))!)
    .pages[0].connections as {id: string}[];
  const objects = page.locator('ui-drawing-object-list');
  await objects.locator('button[data-object-id="router"]').press('Enter');
  await objects.locator('button[data-object-id="switch"]').press('Shift+Enter');
  await expect(main).toHaveAttribute('data-selected', 'router,switch');
  const before = await connections();
  const toolbar = page.locator('ui-drawing-toolbar');
  await toolbar.locator('[data-drawing-edit]').selectOption('connect');
  await toolbar.locator('[data-action="apply"]').press('Enter');
  await expect.poll(async () => (await connections()).length).toBe(before.length + 1);
  const id = (await connections()).find(item => !before.some(old => item.id === old.id))!.id;
  await objects.locator('button[data-object-id="' + id + '"]').click();
  await expect(main).toHaveAttribute('data-selected', id);
  for (const english of [false, true]) {
    if (english) {
      await page.locator('#lang').click();
      await page.locator('#rtl').click();
    }
    const direction = english ? 'rtl' : 'ltr';
    await expect(main).toHaveAttribute('lang', english ? 'en' : 'ja');
    await expect(main).toHaveAttribute('dir', direction);
    await expect(page.locator('#rtl')).toHaveAttribute('aria-pressed', String(english));
    for (const field of ['start', 'end', 'startMarker', 'endMarker']) {
      await checkFit(page.locator('ui-drawing-inspector select[data-field="' + field + '"]'), direction);
    }
  }
});

test('timeline zoom and snapping preserve complete numeric choices when wrapping', async ({page}) => {
  await page.goto('/catalog/playback?example=product&probe=1');
  const timeline = page.locator('ui-playback-timeline');
  const snap = timeline.locator('select[data-snap]');
  await snap.selectOption('1000');
  for (const width of [320, 360, 480]) {
    await page.setViewportSize({ width, height: 820 });
    for (const size of ['100%', '200%']) {
      await page.evaluate(v => document.documentElement.style.fontSize = v, size);
      await checkFit(snap);
      await checkFit(timeline.locator('select[data-zoom]'));
    }
  }
});
