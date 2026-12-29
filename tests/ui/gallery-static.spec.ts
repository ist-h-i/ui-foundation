import AxeBuilder from '@axe-core/playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, test } from './catalog-test';

const chapters = {
  ja: ['光の届く岬', '午後の風', '灯台の帰り道'],
  en: ['First light', 'Sea breeze', 'Last ferry'],
};
const openings = {
  ja: ['夜が明ける前', '海風が吹き始めると', '沖に小さな灯り'],
  en: ['Before dawn', 'The sea breeze', 'Beyond the lighthouse'],
};
const profiles = ['coast', 'flow', 'print'] as const;

test.describe('島の手帖を JavaScript なしで読む', () => {
  test.use({ javaScriptEnabled: false });

  test('直接開いた紙面から、配色と言語を互いに保って全6版を読める', async ({ page }) => {
    const url = (name: string) => pathToFileURL(resolve('dist/fixture-app', name)).href;
    const unexpected: string[] = [];
    page.on('request', request => {
      if (request.resourceType() === 'script' || !request.url().startsWith('file:')) unexpected.push(request.url());
    });
    await page.goto(url('journal-print-ja.html'));
    const backgrounds = new Set<string>();
    for (const lang of ['ja', 'en'] as const) {
      for (const profile of profiles) {
        const name = `journal-${profile}-${lang}.html`;
        await page.locator(`a[href="${name}"]`).press('Enter');
        await expect(page).toHaveURL(url(name));
        await page.waitForLoadState('load');
        const root = page.locator('html');
        await expect(root).toHaveAttribute('lang', lang);
        await expect(root).toHaveAttribute('data-ui-profile', profile);
        backgrounds.add(await root.evaluate(element => getComputedStyle(element).backgroundColor));
        await expect(page.locator('a[aria-current="page"]')).toHaveAttribute('href', name);
        await expect(page.locator('footer a[href^="gallery.html"]')).toHaveAttribute('href',
          `gallery.html?scene=journal&profile=${profile}&lang=${lang}`);
        await expect(page.locator('script')).toHaveCount(0);
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
        await expect(page.getByRole('heading', { level: 2 })).toContainText(chapters[lang]);
        await expect(page.locator('main section')).toContainText(openings[lang]);
        await expect(page.getByRole('img')).toHaveCount(3);
        expect(await page.locator('main img').evaluateAll(images => images.every(image =>
          image instanceof HTMLImageElement && image.alt && image.complete && image.naturalWidth > 0))).toBe(true);
      }
      if (lang === 'ja') {
        await page.getByRole('link', { name: 'English' }).press('Enter');
        await expect(page).toHaveURL(url('journal-print-en.html'));
        await page.waitForLoadState('load');
      }
    }
    await page.getByRole('link', { name: '日本語' }).press('Enter');
    await expect(page).toHaveURL(url('journal-print-ja.html'));
    expect(backgrounds.size).toBe(3);
    expect(unexpected).toEqual([]);
  });

  test('目次と各章をキーボードと履歴で行き来できる', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/journal-print-ja.html');
    const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
    const entries = ['dawn', 'wind', 'ferry'];
    // Return to the original contents entry between jumps. Focusing an off-screen
    // link first would scroll to it and store that new offset in the history entry.
    for (const [index, id] of entries.entries()) {
      await page.locator('a[hreflang]').focus();
      for (let step = 0; step <= index; step++) await page.keyboard.press(tab);
      const link = page.locator(`a[href="#${id}"]`);
      await expect(link).toBeFocused();
      await expect(link).toBeInViewport({ ratio: 1 });
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp('#' + id + '$'));
      const heading = page.locator(`h2#${id}`);
      await expect(heading).toBeFocused();
      await expect(heading).toBeInViewport({ ratio: 1 });
      await page.goBack();
      await expect(page).toHaveURL(/journal-print-ja\.html$/);
      await expect(link).toBeInViewport({ ratio: 1 });
    }
    await page.goForward();
    await expect(page).toHaveURL(/#ferry$/);
    await expect(page.locator('h2#ferry')).toBeInViewport({ ratio: 1 });
  });
});

for (const lang of ['ja', 'en'] as const) {
  test(`手帖の3配色で画面幅、拡大、アクセシビリティと印刷表示を確かめる（${lang}）`, async ({ page }) => {
    for (const profile of profiles) {
      await page.emulateMedia({ media: 'screen' });
      await page.goto(`/journal-${profile}-${lang}.html`);
      for (const [width, height, scale] of [[1360, 900, 100], [390, 844, 100], [320, 844, 200]]) {
        await page.setViewportSize({ width, height });
        await page.evaluate(size => document.documentElement.style.fontSize = size + '%', scale);
        const issues = await page.evaluate(() => {
          const clipped = [...document.querySelectorAll('a, h1, h2, p, img')].filter(element => {
            const bounds = element.getBoundingClientRect();
            return bounds.left < -1 || bounds.right > document.documentElement.clientWidth + 1 ||
              (element.matches('a') && (bounds.height < 44 || bounds.width < 44));
          });
          return { overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
            clipped: clipped.map(element => element.outerHTML) };
        });
        expect(issues, `${profile} ${width}px ${scale}%`).toEqual({ overflow: false, clipped: [] });
      }
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
      await page.emulateMedia({ media: 'print' });
      await expect(page.getByRole('heading', { level: 2 })).toContainText(chapters[lang]);
      await expect(page.getByRole('img')).toHaveCount(3);
      await expect(page.locator('main p')).toContainText(openings[lang]);
      for (const text of await page.locator('main p').all()) await expect(text).toBeVisible();
    }
  });
}
