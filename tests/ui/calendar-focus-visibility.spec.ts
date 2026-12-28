import { test, expect } from './catalog-test';
import type { Locator } from '@playwright/test';

for (const profile of ['guided', 'dense'] as const) {
  test(`Calendar ${profile}: every keyboard destination is visible before it can be committed at 320px and 200%`, async ({ page }) => {
    await page.goto('/catalog');
    await page.getByLabel('表示設定', { exact: true }).selectOption(profile);
    await page.setViewportSize({ width: 320, height: 1000 });
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    // Verify the catalog setting before calendar actions so unrelated native
    // select layout cannot be mistaken for calendar overflow.
    await expect.poll(() => page.getByLabel('表示設定', { exact: true }).evaluate(element => {
      const wrapper = element.parentElement!;
      const box = wrapper.getBoundingClientRect();
      return box.left >= -1 && box.right <= window.innerWidth + 1
        && wrapper.scrollWidth <= wrapper.clientWidth + 1;
    }), { message: `${profile}: the profile selector fits at 320px and 200%` }).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
    const trigger = page.getByRole('button', { name: '予定日のカレンダーを開く', exact: true });
    const dialog = page.getByRole('dialog', { name: '予定日の日付を選択', exact: true });
    const visibleDestination = (date: string) => dialog.evaluate((element, expected) => {
      const focused = element.ownerDocument.activeElement;
      const region = focused?.closest('.ui-calendar__days');
      if (!focused || !region || !element.contains(focused) || focused.getAttribute('data-date') !== expected) return false;
      const box = focused.getBoundingClientRect(), clip = region.getBoundingClientRect();
      const hit = element.ownerDocument.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      const range = element.ownerDocument.createRange();
      range.selectNodeContents(focused);
      const lines = [...range.getClientRects()];
      return !!hit && focused.contains(hit) && lines.length > 0
        && lines.every(text => text.width > 0 && text.height > 0 && text.left >= clip.left - 1 && text.right <= clip.right + 1
          && text.top >= clip.top - 1 && text.bottom <= clip.bottom + 1);
    }, date);
    for (const direction of ['rtl', 'ltr'] as const) {
      await page.getByLabel('RTL', { exact: true }).setChecked(direction === 'rtl');
      await trigger.press('Enter');
      await expect.poll(() => visibleDestination('2026-10-05')).toBe(true);
      // A no-op key would also leave the previous day visible.
      const forward = direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      for (const [key, date] of [
        [forward, '2026-10-06'], [forward, '2026-10-07'], [forward, '2026-10-08'],
        [forward, '2026-10-09'], [forward, '2026-10-10'], [forward, '2026-10-11'], [forward, '2026-10-12'],
        ['ArrowDown', '2026-10-19'], ['ArrowUp', '2026-10-12'], ['Home', '2026-10-11'],
        ['End', '2026-10-17'], ['PageDown', '2026-11-17'], ['PageUp', '2026-10-17'],
      ] as const) {
        await page.keyboard.press(key);
        await expect.poll(() => visibleDestination(date), { message: `${profile} ${direction} ${key}: ${date} is focused and visible` }).toBe(true);
        await expect(page.getByTestId('date-values')).toContainText('"date":"2026-10-05"');
      }
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  });
}

for (const profile of ['guided', 'dense'] as const) {
  test(`Calendar ${profile}: month and year buttons reveal the new tab entry while retaining button focus`, async ({ page }) => {
    await page.goto('/catalog'); await page.getByLabel('表示設定', { exact: true }).selectOption(profile);
    await page.setViewportSize({ width: 320, height: 1000 });
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const trigger = page.getByRole('button', { name: '予定日のカレンダーを開く', exact: true });
    const dialog = page.getByRole('dialog', { name: '予定日の日付を選択', exact: true });
    const visibleEntry = async (button: Locator) => button.evaluate(element => {
      const region = element.closest('.ui-calendar__days')!, clip = region.getBoundingClientRect(), box = element.getBoundingClientRect();
      const range = element.ownerDocument.createRange(); range.selectNodeContents(element);
      const hit = element.ownerDocument.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      return !!hit && element.contains(hit) && [...range.getClientRects()].every(text => text.left >= clip.left - 1 && text.right <= clip.right + 1 && text.top >= clip.top - 1 && text.bottom <= clip.bottom + 1);
    });
    for (const direction of ['ltr', 'rtl'] as const) {
      await page.getByLabel('RTL', { exact: true }).setChecked(direction === 'rtl');
      await trigger.press('Enter'); await expect(dialog).toBeVisible();
      const previous = dialog.getByRole('button', { name: '予定日の日付の前の月', exact: true });
      await previous.focus(); await previous.press('Enter');
      const entry = dialog.locator('button[data-date="2026-09-01"]');
      await expect(entry).toHaveAttribute('tabindex', '0'); await expect(previous).toBeFocused();
      await expect.poll(() => visibleEntry(entry), { message: `${profile} ${direction}: new month tab entry is readable` }).toBe(true);
      await page.keyboard.press('Escape'); await expect(trigger).toBeFocused();
    }
    await page.getByRole('button', { name: '年の月一覧を切替', exact: true }).click();
    const calendar = page.locator('ui-calendar').filter({ has: page.locator('section[aria-label="予定カレンダー"]') });
    for (let month = 1; month <= 12; month++) await expect(calendar.getByRole('button', { name: `${month}月`, exact: true })).toHaveCount(1);
    for (const direction of ['ltr', 'rtl'] as const) {
      await page.getByLabel('RTL', { exact: true }).setChecked(direction === 'rtl');
      const january = calendar.getByRole('button', { name: '1月', exact: true });
      await january.focus(); await january.press('Enter');
      const entry = calendar.locator('button[data-date="2026-01-01"]');
      await expect(entry).toHaveAttribute('tabindex', '0'); await expect(january).toBeFocused();
      await expect.poll(() => visibleEntry(entry), { message: `${profile} ${direction}: new year-view tab entry is readable` }).toBe(true);
    }
    await expect(page.getByTestId('date-values')).toContainText('"date":"2026-10-05"');
  });
}
