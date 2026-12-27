import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './catalog-test';
import { readSelectGeometry } from './select-geometry';

// Option+Tab includes all native controls with the default macOS WebKit preferences.
const nextControl = (browserName: string) =>
  browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';

test('狭幅で文字を拡大しても、読む前に日程・章・架空の値を見分けられる', async ({page}) => {
  await page.setViewportSize({width:320, height:890});
  await page.goto('/gallery.html?scene=guided');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const context = page.locator('section .kicker');
  await expect(context).toHaveText('8月12・13・14日');
  await expect(context).toBeInViewport({ratio:1});
  const place = page.getByText('観測ドーム前に集合', {exact:true});
  await expect(place).toBeVisible();
  expect(await place.evaluate(el => {
    const text = document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode();
    if (!text?.textContent?.startsWith('観測ドーム')) return false;
    const word = document.createRange();
    word.setStart(text, 0);
    word.setEnd(text, '観測ドーム'.length);
    return word.getClientRects().length === 1;
  })).toBe(true);
  await page.getByRole('button', {name:'島の手帖'}).click();
  await expect(context).toContainText('朝（全三話）');
  await expect(context).toBeInViewport({ratio:1});
  await page.getByRole('radio', {name:'朝'}).press('ArrowDown');
  await expect(context).toContainText('昼（全三話）');
  await expect(page.getByRole('heading', {name:'午後の風'})).toBeVisible();
  for (const name of ['観測地点', '風速']) {
    await page.getByRole('navigation').getByRole('button', {name}).click();
    await expect(context).toContainText('架空データ');
    await expect(context).toBeInViewport({ratio:1});
  }
});

test('同じ予約フォームの配色と書体を切り替え、画面を移動しても日付と人数を保持する', async ({ page }) => {
  await page.goto('/gallery.html?scene=guided');
  const profile = page.getByRole('combobox', { name: '表示設定' });
  const date = page.getByRole('radio', { name: '8月14日' });
  const guests = page.getByRole('combobox', { name: '参加人数' });
  const review = page.getByRole('button', { name: '内容を確認' });
  await expect(page.getByText('19:00', {exact: true})).toBeVisible();
  await page.getByRole('radio', {name:'8月12日'}).press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(date).toBeChecked();
  await guests.selectOption('4');
  const settings = page.getByRole('button', {name:'表示設定'});
  await expect(settings).toHaveAttribute('aria-expanded', 'false');
  await settings.press('Enter');
  await settings.press('Escape');
  await expect(settings).toHaveAttribute('aria-expanded', 'false');
  await settings.press('Enter');

  const colors = new Set<string>();
  const fonts = new Set<string>();
  for (const id of ['guided', 'dense', 'orbit', 'journal', 'signal']) {
    await profile.selectOption(id);
    await expect(page.getByRole('main')).toHaveAttribute('data-ui-profile', id);
    await expect(date).toBeChecked();
    await expect(guests).toHaveValue('4');
    for (const select of [profile, guests]) {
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

  await profile.press('Escape');
  await expect(settings).toBeFocused();
  await expect(profile).toBeHidden();
  await page.getByRole('button', { name: '島の手帖' }).click();
  await page.getByRole('radio', { name: '昼' }).press('Space');
  await expect(page.getByRole('heading', { name: '午後の風' })).toBeVisible();
  await page.getByRole('button', { name: '観測会' }).click();
  await settings.click();
  await expect(profile).toHaveValue('guided');
  await settings.click();
  await review.click();
  await expect(page.locator('.visit .kicker')).toHaveText('8月14日');
  await expect(page.getByRole('status')).toContainText(/8月14日.*19:00.*4名/);
  await expect(page.getByText(/予約は送信されません/)).toBeVisible();
  await page.getByRole('button', { name: '選び直す' }).click();
  await expect(date).toBeChecked();
  await expect(date).toBeFocused();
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

test('動き低減時もキーボードで時刻を指定し、風速を比較して観測地点を選べる', async ({ page, browserName }) => {
  const tab = nextControl(browserName);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/gallery.html');
  const time = page.getByRole('slider', { name: '軌道上の時刻' });
  const stations = page.getByRole('button', { name: '観測地点' });
  const settings = page.getByRole('button', { name: '表示設定' });
  await settings.press(tab);
  await expect(time).toBeFocused();
  await expect(page.getByRole('button', { name: /^(再生|一時停止)$/ })).toHaveCount(0);
  await page.keyboard.press('End');
  await expect(time).toHaveAttribute('aria-valuetext', '21:12:00, 0°');
  await expect(page.locator('.metrics').getByText('0°', { exact: true })).toBeVisible();
  await expect(page.locator('.altitudes').getByText('0°', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: '風速' }).press('Enter');
  const hour = page.getByRole('slider', {name:'観測時刻'});
  await settings.press(tab);
  await expect(hour).toBeFocused();
  await hour.press('Home');
  await expect(hour).toHaveAttribute('aria-valuetext', '8:00 · 3.5 m/s');
  await expect(page.locator('.readout')).toContainText('3.5 m/s');
  await expect(page.locator('.readout')).toContainText('8:00');

  await stations.press('Enter');
  const wind = page.getByRole('columnheader', { name: '風速' });
  await expect(wind).toHaveAttribute('aria-sort', 'descending');
  await settings.press(tab);
  await expect(wind.getByRole('button')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(wind).toHaveAttribute('aria-sort', 'ascending');
  await expect(page.getByRole('rowheader')).toHaveText(['北の入江', '観測所', '南灯台', '白砂の浜', '東の岬']);
  await page.keyboard.press(tab);
  await expect(page.getByRole('table').getByRole('button', { name: '北の入江' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toContainText(/北の入江.*4\.1 m\/s.*22\.9 °C/);
  await page.getByRole('button', { name: '衛星' }).press('Enter');
  await expect(time).toHaveAttribute('aria-valuetext', '21:12:00, 0°');
});

test('英語の見出しと目次は幅320px・文字200%でも単語の途中で折り返さない', async ({page}) => {
  await page.setViewportSize({width:320, height:890});
  await page.goto('/gallery.html?lang=en');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const scenes = page.getByRole('navigation', {name:'Scenes'});
  const checkWords = async (name: string) => {
    const split = await page.locator('h1, .chapter').evaluateAll(elements => {
      const words: string[] = [];
      for (const element of elements) {
        const text = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        while (text.nextNode()) {
          const node = text.currentNode;
          for (const match of (node.textContent ?? '').matchAll(/[a-z]+/gi)) {
            range.setStart(node, match.index);
            range.setEnd(node, match.index + match[0].length);
            if (range.getClientRects().length > 1) words.push(match[0]);
          }
        }
      }
      return words;
    });
    expect.soft(split, name).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  };
  const open = async (name: string, title: string) => {
    await scenes.getByRole('button', {name}).press('Enter');
    await expect(page.locator('h1')).toHaveText(title);
    await checkWords(name);
  };
  await open('Visit', 'Star party');
  await open('Stations', 'Station readings');
  await page.getByRole('button', {name:'Profile'}).press('Enter');
  await page.getByRole('combobox', {name:'Profile'}).selectOption('journal');
  await expect(page.locator('main')).toHaveAttribute('data-ui-profile', 'journal');
  await checkWords('Stations / journal');

  await open('Journal', 'First light');
  const day = page.getByRole('radio', {name:'Day Sea breeze', exact:true});
  await day.press('Space');
  await expect(day).toBeChecked();
  await expect(page.locator('h1')).toHaveText('Sea breeze');
  await checkWords('Journal / Day');
});

test('英語の5画面は幅320pxでページが横にはみ出さず、axeの重大な違反がない', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/gallery.html?lang=en');
  const scenes = page.getByRole('navigation', { name: 'Scenes' });
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  for (const [name, title, profile] of [
    ['Satellite', 'Over the island', 'orbit'],
    ['Journal', 'First light', 'journal'],
    ['Wind', 'Hourly wind', 'signal'],
    ['Visit', 'Star party', 'guided'],
    ['Stations', 'Station readings', 'dense'],
  ]) {
    await test.step(name, async () => {
      await scenes.getByRole('button', { name }).press('Enter');
      await expect(page.getByRole('heading', { name: title })).toBeVisible();
      const settings = page.getByRole('button', {name:'Profile'});
      await settings.press('Enter');
      await expect(page.getByRole('combobox', { name: 'Profile' })).toHaveValue(profile);
      for (const placeholder of await page.locator('select option[value=""]').all()) {
        await expect(placeholder).toHaveText('No selection');
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      await settings.press('Enter');
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.filter(v => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
    });
  }
});

test('衛星の両端と最高点を前後しても、軌跡の先端と仰角が一致する', async ({ page }) => {
  await page.goto('/gallery.html?scene=orbit');
  const time = page.getByRole('slider');
  for (const [fraction, altitude, reading] of [
    [0, 0, '21:00:00, 0°'], [0.5, 1, '21:06:00, 62°'], [1, 0, '21:12:00, 0°'],
    [0.75, 0.75, '21:09:00, 47°'], [0.25, 0.75, '21:03:00, 47°'],
    [0.5, 1, '21:06:00, 62°'], [0, 0, '21:00:00, 0°'],
  ] as const) {
    if (fraction === 0 || fraction === 1) await time.press(fraction ? 'End' : 'Home');
    else await time.evaluate((el: HTMLInputElement, progress) => {
      el.valueAsNumber = Number(el.max) * progress;
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }, fraction);
    await expect(time).toHaveAttribute('aria-valuetext', reading);
    const graph = (await page.locator('.trajectory').boundingBox())!;
    const dot = (await page.getByTestId('satellite').boundingBox())!;
    const tip = await page.locator('.trajectory > svg path').nth(2).evaluate((path: SVGPathElement) => {
      const end = path.getPointAtLength(path.getTotalLength()).matrixTransform(path.getScreenCTM()!);
      return { x: end.x, y: end.y };
    });
    expect(Math.abs(dot.x + dot.width / 2 - (graph.x + graph.width * fraction))).toBeLessThan(1);
    expect(Math.abs(dot.y + dot.height / 2 - (graph.y + graph.height * (1 - altitude)))).toBeLessThan(1);
    expect(Math.abs(dot.x + dot.width / 2 - tip.x)).toBeLessThan(1);
    expect(Math.abs(dot.y + dot.height / 2 - tip.y)).toBeLessThan(1);
  }
});

test('予約の日付は拡大時に行を分け、強制色でもラジオとフォーカスが見える', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/gallery.html?scene=guided');
  const choices = page.locator('label.ui-radio-option--choice');
  await expect(choices).toHaveCount(3);
  for (const zoom of [100, 200]) {
    await page.evaluate(z => document.documentElement.style.fontSize = z + '%', zoom);
    const targets = await choices.evaluateAll(labels => labels.map(label => {
      const { top, height, width } = label.getBoundingClientRect();
      return { top, height, width };
    }));
    expect(targets.every(r => r.width >= 44 && r.height >= 44)).toBe(true);
    expect(new Set(targets.map(r => r.top)).size).toBe(zoom === 100 ? 1 : 3);
  }
  await page.getByRole('radio', { name: '8月12日' }).press('ArrowRight');
  const date = page.getByRole('radio', { name: '8月13日' });
  await expect(date).toBeVisible();
  await expect(date).toBeFocused();
  await expect(date).toBeChecked();
  await expect(choices.nth(1)).toHaveCSS('outline-style', 'solid');
  await page.emulateMedia({ forcedColors: 'active' });
  await date.press('ArrowRight');
  await expect(choices.last()).toHaveCSS('outline-style', 'solid');
  await page.getByRole('combobox', { name: '参加人数' }).focus();
  await expect(choices.last()).toHaveCSS('outline-style', 'dashed');
  await page.getByRole('button', { name: '島の手帖' }).press('Enter');
  await page.getByRole('radio', { name: '朝' }).press('ArrowDown');
  const noon = page.getByRole('radio', { name: '昼' });
  await expect(noon).toBeChecked();
  await expect(noon).toBeFocused();
  await expect(noon).toHaveCSS('outline-style', 'solid');
});

test('予約と同じ選択肢を狭い親の中に置いても最終行だけが伸びない', async ({page}) => {
  await page.goto('/gallery.html?scene=guided');
  // Outside .visit the group receives only its shared layout, with no scene breakpoint.
  const group = page.locator('ui-radio-group');
  await group.evaluate(el => {
    document.body.append(el);
    el.querySelectorAll('label span').forEach((label,i) => label.textContent = String.fromCharCode(65+i));
  });
  for (const width of [144, 155, 280]) {
    await group.evaluate((el, width) => el.style.width = width + 'px', width);
    const sizes = await group.locator('label').evaluateAll(labels => labels.map(el => el.getBoundingClientRect().width));
    expect(sizes).toHaveLength(3);
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(44);
    expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThan(1);
    expect(await group.evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('風速の切り替え中は幅が変わってもキーボードで続けられ、グラフの外からはフォーカスを奪わない', async ({page, browserName}) => {
  const resize = (width: number) => page.setViewportSize({width, height:800});
  await resize(769);
  await page.goto('/gallery.html?scene=signal');
  await page.getByRole('button', {name:'15:00 · 8.5 m/s'}).press('Space');
  await resize(768);
  const slider = page.getByRole('slider', {name:'観測時刻'});
  await expect(slider).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveAttribute('aria-valuetext','16:00 · 6.1 m/s');
  await resize(769);
  await expect(page.getByRole('button', {name:'16:00 · 6.1 m/s'})).toBeFocused();
  await page.keyboard.press(nextControl(browserName));
  await expect(page.getByRole('button', {name:'17:00 · 5.9 m/s'})).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.locator('.readout .time')).toHaveText('17:00');
  const compare = page.getByRole('button', {name:/5地点を比べる/});
  await compare.focus();
  await resize(320);
  await expect(slider).toBeVisible();
  await expect(compare).toBeFocused();
});

test('風速は文字200%でも値と単位を同じ行で読める', async ({page}) => {
  await page.setViewportSize({width:320, height:800});
  await page.goto('/gallery.html?scene=signal');
  await page.evaluate(() => document.documentElement.style.fontSize='200%');
  const values = page.locator('.statistics strong');
  await expect(values).toHaveCount(3);
  for (const value of await values.all()) {
    const gap = await value.evaluate(el => {
      const number = document.createRange();
      number.selectNodeContents(el.firstChild!);
      return el.querySelector('span')!.getBoundingClientRect().top - number.getBoundingClientRect().bottom;
    });
    expect(gap).toBeLessThan(0);
  }
});

test('風速の12本は幅を変えてもゼロを揃え、時刻と選択値を保つ', async ({page}) => {
  await page.goto('/gallery.html?scene=signal');
  const bar = page.getByRole('button', { name: '8:00 · 3.5 m/s', exact: true });
  await bar.press('Space');
  await expect(bar).toHaveAttribute('aria-pressed', 'true');
  for (const width of [1024, 320, 768, 769]) {
    await page.setViewportSize({width,height:800});
    const marks = await page.locator('.bars .mark').evaluateAll(bars => bars.map(el => {
      const {left, bottom, height} = el.getBoundingClientRect();
      return {left,bottom,height};
    }));
    expect(marks).toHaveLength(12);
    expect(marks[0].height).toBeGreaterThan(0);
    expect(marks[0].height / marks[6].height).toBeCloseTo(3.5 / 9.2, 2);
    for (let i = 1; i < marks.length; i++) {
      expect(marks[i].bottom).toBeCloseTo(marks[0].bottom, 0);
      expect(marks[i].left).toBeGreaterThan(marks[i-1].left);
    }
    await expect(page.locator('.readout')).toContainText('3.5 m/s');
    if (width <= 768) {
      const slider = page.getByRole('slider', {name:'観測時刻'});
      await expect(slider).toHaveAttribute('aria-valuetext', '8:00 · 3.5 m/s');
      await slider.press('End');
      await expect(page.locator('.readout')).toContainText('3.2 m/s');
      await slider.press('Home');
    } else await expect(bar).toHaveAttribute('aria-pressed','true');
  }
});

test('地点の行と地図は同じ選択を示し、記録のある岬だけ14時の前後をたどれる', async ({page}) => {
  await page.goto('/gallery.html?scene=dense');
  const map = page.getByRole('group', {name:'観測地点の略図'});
  const table = page.getByRole('table');
  const bodySize = await page.locator('section').evaluate(section => getComputedStyle(section).fontSize);
  await expect(table.getByRole('cell').first()).toHaveCSS('font-size', bodySize);
  await map.getByText('白砂の浜', { exact: true }).click();
  await expect(table.getByRole('button', {name:'白砂の浜'})).toHaveAttribute('aria-pressed', 'true');
  await map.getByRole('button', {name:'北の入江'}).click();
  await expect(table.getByRole('button', {name:'北の入江'})).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('status')).toContainText('4.1 m/s');
  const detail = page.getByRole('button', {name:'14時の前後を見る'});
  await expect(detail).toHaveCount(0);
  await table.getByRole('button', {name:'風速'}).click();
  await expect(map.getByRole('button', {name:'北の入江'})).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('北の入江 · 風速5位')).toBeVisible();
  await table.getByRole('button', {name:'東の岬'}).press('Space');
  await expect(map.getByRole('button', {name:'東の岬'})).toHaveAttribute('aria-pressed', 'true');
  await detail.press('Enter');
  await expect(page.getByRole('heading', {name:'毎時の風速'})).toBeFocused();
  await expect(page.getByRole('heading', {name:'毎時の風速'})).toHaveAccessibleDescription(/東の岬.*架空データ/);
  await expect(page.getByRole('button', {name:'14:00 · 9.2 m/s'})).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', {name:'14時の5地点を比べる'}).press('Enter');
  await expect(page.getByRole('heading', {name:'観測地点'})).toBeFocused();
  await expect(page.getByRole('heading', {name:'観測地点'})).toHaveAccessibleDescription(/5地点.*架空データ/);
  await expect(table.getByRole('columnheader', {name:'風速'})).toHaveAttribute('aria-sort', 'ascending');
  await expect(page.getByRole('status')).toContainText('9.2 m/s');
});

test('グラフの各棒の真下を押すと、対応する時刻を選べる', async ({page}) => {
  await page.setViewportSize({width:390, height:844});
  await page.goto('/gallery.html?scene=signal');
  const track = page.getByRole('slider', {name:'観測時刻'});
  await track.scrollIntoViewIfNeeded();
  const {y, height} = (await track.boundingBox())!;
  const bars = await page.locator('.bars .mark').all();
  expect(bars).toHaveLength(12);
  for (const i of [0, 11, 6, 5, 8, 3, 2, 9, 4, 10, 1, 7]) {
    const {x, width} = (await bars[i].boundingBox())!;
    await page.mouse.click(x + width/2, y + height/2);
    await expect(track).toHaveValue(String(i));
    await expect(page.locator('.readout .time')).toHaveText((8+i) + ':00');
  }
});

test('5画面でナビの位置は揃い、章を選ぶと挿絵・代替文と見出しも切り替わる', async ({page}) => {
  for (const width of [1240,390]) {
    await page.setViewportSize({width,height:844});
    await page.goto('/gallery.html?scene=guided');
    const nav = page.getByRole('navigation');
    await expect(nav).toBeVisible();
    const origin = await nav.boundingBox();
    for (const scene of await nav.getByRole('button').all()) {
      await scene.click();
      await expect(scene).toHaveAttribute('aria-pressed','true');
      expect(await nav.boundingBox()).toEqual(origin);
    }
    await nav.getByRole('button',{name:'島の手帖'}).click();
    const print = page.getByRole('img');
    const alts = new Set();
    for (const [name,title,id] of [['朝','光の届く岬','dawn'],['昼','午後の風','wind'],['夕','灯台の帰り道','ferry']]) {
      await page.getByRole('radio',{name}).press('Space');
      await expect(page.getByRole('heading', {name:title})).toBeVisible();
      await expect(print).toHaveAttribute('src','assets/observatory/'+id+'.webp');
      await print.evaluate((img: HTMLImageElement) => img.decode());
      alts.add(await print.getAttribute('alt'));
    }
    expect(alts.size).toBe(3);
  }
});
