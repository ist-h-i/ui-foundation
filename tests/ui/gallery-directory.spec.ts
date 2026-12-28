import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, test } from './catalog-test';

const local = (name: string) => pathToFileURL(resolve('dist/samples', name)).href;
const profiles = ['coast', 'flow', 'print'];

for (const lang of ['ja', 'en']) {
  test(`一覧から全画面と同じ設定ファイルを開ける (${lang})`, async ({page}) => {
    await page.goto(lang === 'ja' ? '/samples.html' : '/samples-en.html');
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    const examples = page.locator('main a');
    await expect(examples).toHaveCount(21);
    const hrefs = await examples.evaluateAll(list => list.map(a => a.getAttribute('href')));
    for (const profile of profiles) {
      for (const scene of ['signal', 'edit', 'orbit', 'dense', 'guided', 'journal']) {
        expect(hrefs).toContain(`gallery.html?scene=${scene}&profile=${profile}&lang=${lang}`);
      }
      expect(hrefs).toContain(`journal-${profile}-${lang}.html`);
    }
    const settings = page.locator('a[download]');
    const [file] = await Promise.all([page.waitForEvent('download'), settings.click()]);
    expect(file.suggestedFilename()).toBe('ui.config.showcase.yaml');
    expect(await readFile(await file.path(), 'utf8')).toEqual(await readFile('examples/ui.config.showcase.yaml', 'utf8'));
    for (const [width, zoom] of [[1360,100], [390,100], [320,200]]) {
      await page.setViewportSize({width,height:900});
      await page.evaluate(value => document.documentElement.style.fontSize = value + '%', zoom);
      const issues = await page.evaluate(async () => {
        await Promise.all(Array.from(document.images, img => img.decode()));
        return Array.from(document.links).filter(link => {
          const rect = link.getBoundingClientRect();
          return rect.left < 0 || rect.right > innerWidth || rect.height < 44 || rect.width < 44 ||
            link.scrollWidth > link.clientWidth + 1;
        }).map(link => link.innerText);
      });
      expect(issues, `${width}px / ${zoom}%`).toEqual([]);
    }
    expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
  });
}

test('オフラインの一覧から静的版、風速、アニメーション、申請を直接開いて操作できる', async ({page}) => {
  const network: string[] = [];
  await page.route(/^https?:/, route => {
    network.push(route.request().url());
    return route.abort();
  });
  await page.setViewportSize({width:390,height:844});
  await page.goto(local('index.html'));
  await page.locator('a[href="journal-print-ja.html"]').click();
  await page.waitForURL(local('journal-print-ja.html'), {waitUntil:'load'});
  await expect(page.locator('main .chapter')).toHaveCount(3);
  await page.getByRole('link', {name:'サンプル一覧'}).click();
  await page.waitForURL(local('samples.html'), {waitUntil:'load'});
  await page.locator('.covers a[data-ui-profile="coast"]').click();
  await page.waitForURL(/gallery\.html\?/, {waitUntil:'load'});
  const hour = page.getByRole('slider',{name:'観測時刻'});
  await hour.press('End');
  await expect(hour).toHaveAttribute('aria-valuetext', '19:00 · 3.2 m/s');
  await page.getByRole('button',{name:'衛星の軌道'}).click();
  await page.getByRole('button',{name:'再生',exact:true}).click();
  const time = page.getByRole('slider',{name:'軌道上の時刻'});
  await expect.poll(async () => Number(await time.inputValue())).toBeGreaterThan(4400);
  await page.getByRole('button',{name:'一時停止'}).click();
  await page.getByRole('button',{name:'表示設定'}).click();
  await page.getByRole('dialog').getByRole('button',{name:'申請の編集'}).click();
  const field = page.getByRole('textbox',{name:/申請名/});
  await field.fill('会場の備品');
  await page.getByRole('button',{name:'変更を保存'}).click();
  await expect(field).toHaveValue('会場の備品');
  expect(network).toEqual([]);
});

test.describe('JavaScript 無効', () => {
  test.use({javaScriptEnabled:false});
  test('操作画面から日本語と英語の静的な読み物に進める', async ({page}) => {
    for (const lang of ['ja', 'en']) {
      await page.goto(local('gallery.html'));
      await page.locator(`noscript a[href="journal-print-${lang}.html"]`).click();
      await page.waitForURL(local(`journal-print-${lang}.html`), {waitUntil:'load'});
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('script')).toHaveCount(0);
      await expect(page.locator('main .chapter')).toHaveCount(3);
    }
  });
});
