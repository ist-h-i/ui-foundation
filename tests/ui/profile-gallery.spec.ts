import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './catalog-test';
import { readSelectGeometry } from './select-geometry';

test('同じ予約フォームの配色と書体を切り替え、画面を移動しても日付と人数を保持する', async ({ page }) => {
  await page.goto('/gallery.html?scene=guided');
  const profile = page.getByRole('combobox', { name: '表示設定' });
  const date = page.getByRole('combobox', { name: '参加日' });
  const guests = page.getByRole('combobox', { name: '参加人数' });
  const review = page.getByRole('button', { name: '内容を確認' });
  await date.selectOption('08/14');
  await guests.selectOption('4');

  const colors = new Set<string>();
  const fonts = new Set<string>();
  for (const id of ['guided', 'dense', 'orbit', 'journal', 'signal']) {
    await profile.selectOption(id);
    await expect(page.getByRole('main')).toHaveAttribute('data-ui-profile', id);
    await expect(date).toHaveValue('08/14');
    await expect(guests).toHaveValue('4');
    for (const select of [profile, date, guests]) {
      const box = await select.evaluate(readSelectGeometry, 'ltr' as const);
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.arrowInset).toBeGreaterThanOrEqual(id === 'signal' ? 12 : id === 'dense' ? 16 : 24);
      expect(box.padding).toBeGreaterThanOrEqual(box.arrowInset + box.arrowWidth + 4);
    }
    await expect(profile.locator('option[value=""]')).toHaveText('未選択');
    const style = await review.evaluate(button => {
      const { backgroundColor, fontFamily } = getComputedStyle(button);
      return { backgroundColor, fontFamily };
    });
    colors.add(style.backgroundColor);
    fonts.add(style.fontFamily);
  }
  expect(colors.size).toBe(5);
  expect(fonts.size).toBe(5);
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(profile).toHaveCSS('appearance', 'auto');
  await page.emulateMedia({ forcedColors: 'none' });

  await page.getByRole('button', { name: '読み物' }).click();
  await page.getByRole('button', { name: '昼' }).press('Enter');
  await expect(page.getByRole('heading', { name: '午後の風' })).toBeVisible();
  await page.getByRole('button', { name: '段階入力' }).click();
  await expect(profile).toHaveValue('guided');
  await review.click();
  await expect(page.getByRole('status')).toContainText('08/14 19:00 · 4 名');
  await page.getByRole('button', { name: '選び直す' }).click();
  await expect(date).toHaveValue('08/14');
  await expect(guests).toHaveValue('4');
});

test('衛星と観測時刻が再生に合わせて進み、一時停止で止まる', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/gallery.html');
  const time = page.getByRole('slider', { name: '軌道上の時刻' });
  const satellite = page.getByTestId('satellite');
  const play = page.getByRole('button', { name: '再生', exact: true });
  await time.press('Home');
  await expect(time).toHaveAttribute('aria-valuetext', '21:00:00, 0°');
  await time.press('ArrowRight');
  await expect(time).toHaveAttribute('aria-valuetext', '21:00:06, 2°');
  await time.press('Home');
  await expect(satellite).toBeVisible();
  const start = await satellite.boundingBox();
  await page.clock.install({ time: new Date('2026-12-01T12:00:00Z') });
  await page.clock.pauseAt(new Date('2026-12-01T12:01:00Z'));
  await play.press('Enter');
  await page.clock.runFor(800);
  await expect(page.getByText(/^21:00:4[6-8]$/)).toBeVisible();
  await page.getByRole('button', { name: '一時停止' }).press('Enter');
  await page.clock.runFor(32);
  await expect(play).toBeVisible();
  const paused = await satellite.boundingBox();
  expect(paused!.x).toBeGreaterThan(start!.x);
  expect(paused!.y).toBeLessThan(start!.y);
  const position = await time.inputValue();
  await page.clock.runFor(800);
  await expect(time).toHaveValue(position);
  expect(await satellite.boundingBox()).toEqual(paused);
});

test('動き低減時もキーボードで時刻を指定し、風速を比較して観測地点を選べる', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/gallery.html');
  const time = page.getByRole('slider', { name: '軌道上の時刻' });
  const stations = page.getByRole('button', { name: '業務一覧' });
  await stations.press('Tab');
  await expect(time).toBeFocused();
  await expect(page.getByRole('button', { name: /^(再生|一時停止)$/ })).toHaveCount(0);
  await page.keyboard.press('End');
  await expect(time).toHaveAttribute('aria-valuetext', '21:12:00, 0°');
  await expect(page.getByText('0°', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'データ分析' }).press('Enter');
  const bar = page.getByRole('button', { name: '8:00 · 3.5 m/s', exact: true });
  await expect(bar).toBeVisible();
  await stations.press('Tab');
  await expect(bar).toBeFocused();
  await page.keyboard.press('Space');
  await expect(bar).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText(/^8:00\s*3\.5 m\/s$/)).toBeVisible();

  await stations.press('Enter');
  const wind = page.getByRole('columnheader', { name: '風速' });
  await expect(wind).toHaveAttribute('aria-sort', 'descending');
  await page.keyboard.press('Tab');
  await expect(wind.getByRole('button')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(wind).toHaveAttribute('aria-sort', 'ascending');
  await expect(page.getByRole('rowheader')).toHaveText(['北の入江', '観測所', '南灯台', '白砂の浜', '東の岬']);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: '北の入江' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toContainText('北の入江 4.1 m/s 22.9 °C');
  await page.getByRole('button', { name: '動く図解' }).press('Enter');
  await expect(time).toHaveAttribute('aria-valuetext', '21:12:00, 0°');
});

test('英語の5画面は幅320pxでページが横にはみ出さず、axeの重大な違反がない', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/gallery.html?lang=en');
  const scenes = page.getByRole('navigation', { name: 'Scenes' });
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  for (const [name, title, profile] of [
    ['Motion', 'Over the island', 'orbit'],
    ['Editorial', 'First light', 'journal'],
    ['Analytics', 'Hourly wind', 'signal'],
    ['Form', 'Observatory night', 'guided'],
    ['Operations', 'Observation stations', 'dense'],
  ]) {
    await test.step(name, async () => {
      await scenes.getByRole('button', { name }).press('Enter');
      await expect(page.getByRole('heading', { name: title })).toBeVisible();
      await expect(page.getByRole('combobox', { name: 'Profile' })).toHaveValue(profile);
      for (const placeholder of await page.locator('select option[value=""]').all()) {
        await expect(placeholder).toHaveText('No selection');
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.filter(v => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
    });
  }
});
