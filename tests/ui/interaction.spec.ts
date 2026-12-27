import AxeBuilder from '@axe-core/playwright';
import type { Locator, Page } from '@playwright/test';
import { expect, test } from './catalog-test';

const open = async (page: Page) => {
  await page.goto('/catalog/interaction');
  await expect(page.getByRole('separator')).toHaveAttribute('aria-valuenow', '50');
};
const box = async (target: Locator) => (await target.boundingBox())!;
const center = async (target: Locator) => {
  await target.scrollIntoViewIfNeeded();
  const rect = await box(target);
  return {x: Math.round(rect.x + rect.width / 2), y: Math.round(rect.y + rect.height / 2)};
};
const moveBy = async (handle: Locator, dx: number, dy: number) => {
  const page = handle.page();
  const {x, y} = await center(handle);
  const press = await handle.evaluateHandle(element => {
    const sample = {id: -1};
    element.addEventListener('pointerdown', event => sample.id = (event as PointerEvent).pointerId, {once: true});
    return sample;
  });
  await page.mouse.move(x, y);
  await page.mouse.down();
  await expect(handle).toHaveAttribute('data-interaction', 'pointer');
  const {id} = await press.jsonValue();
  await press.dispose();
  expect(id).toBeGreaterThanOrEqual(0);
  await page.mouse.move(x + dx, y + dy, {steps: 4});
  return {id, x: x + dx, y: y + dy};
};
const preview = async (handle: Locator, key: string) => {
  await handle.press('Space');
  await expect(handle).toHaveAttribute('data-interaction', 'keyboard');
  await handle.press(key);
};
const settled = async (handle: Locator) => expect(handle).not.toHaveAttribute('data-interaction', /.+/);

for (const kind of ['move', 'resize'] as const) {
  test(kind + ' previews the same geometry with keys and pointer, and stores each change once', async ({page}) => {
    await open(page);
    await page.locator('#open').click();
    const draft = page.locator('#draft');
    await expect(draft).toBeFocused();
    await draft.fill('復路の金額を確認');
    const handle = page.locator('#' + kind);
    const memo = page.locator('#memo');
    const count = page.locator('#positions');
    const before = await box(memo);
    await preview(handle, 'ArrowRight');
    await expect(memo.locator('.preview-help')).toBeVisible();
    const close = await box(memo.locator('#close'));
    const area = await box(memo);
    expect(close.y).toBeGreaterThanOrEqual(area.y);
    expect(close.y + close.height).toBeLessThanOrEqual(area.y + area.height);
    await handle.press('ArrowDown');
    const byKeys = await box(memo);
    const dx = kind === 'move' ? byKeys.x - before.x : byKeys.width - before.width;
    const dy = kind === 'move' ? byKeys.y - before.y : byKeys.height - before.height;
    expect(dx).toBeGreaterThan(0);
    expect(dy).toBeGreaterThan(0);
    await expect(count).toHaveText('0');
    await handle.press('Escape');
    await settled(handle);
    await expect(handle).toBeFocused();
    await expect(memo.locator('.preview-help')).toBeHidden();
    expect(await box(memo)).toEqual(before);
    const {id} = await moveBy(handle, dx, dy);
    expect(await box(memo)).toEqual(byKeys);
    await handle.dispatchEvent('pointerup', {pointerId: id + 1});
    await handle.dispatchEvent('pointercancel', {pointerId: id + 1});
    await handle.dispatchEvent('lostpointercapture', {pointerId: id + 1});
    await expect(handle).toHaveAttribute('data-interaction', 'pointer');
    await expect(count).toHaveText('0');
    await page.mouse.up();
    await handle.dispatchEvent('pointerup', {pointerId: id});
    await settled(handle);
    await expect(count).toHaveText('1');
    expect(await box(memo)).toEqual(byKeys);
    await preview(handle, 'ArrowLeft');
    await handle.press('ArrowUp');
    await expect(count).toHaveText('1');
    await handle.press('Enter');
    await settled(handle);
    await expect(count).toHaveText('2');
    expect(await box(memo)).toEqual(before);
    await handle.press('Space');
    await handle.press('Enter');
    await expect(count).toHaveText('2');
    await handle.press('ArrowRight');
    await expect(count).toHaveText('3');
    const stored = await box(memo);
    await preview(handle, 'ArrowDown');
    await draft.focus();
    await settled(handle);
    expect(await box(memo)).toEqual(stored);
    await expect(draft).toBeFocused();
    await page.locator('#close').click();
    await expect(page.locator('#open')).toBeFocused();
    await page.locator('#open').press('Enter');
    await expect(draft).toHaveValue('復路の金額を確認');
    expect(await box(memo)).toEqual(stored);
    await expect(count).toHaveText('3');
  });
}

for (const target of ['#move', '#resize', '[role=separator]']) {
  test(target + ' rolls back on capture loss, pointercancel, Escape and disabled state', async ({page}) => {
    await open(page);
    const panel = target.startsWith('#');
    if (panel) await page.locator('#open').click();
    const handle = page.locator(target);
    const count = page.locator(panel ? '#positions' : '#ratios');
    const geometry = async () => panel ? box(page.locator('#memo')) : handle.getAttribute('aria-valuenow');
    const initial = await geometry();
    for (const reason of ['lost', 'cancel', 'escape', 'disabled']) {
      const {id, x, y} = await moveBy(handle, 36, 25);
      expect(await geometry()).not.toEqual(initial);
      if (reason === 'lost') {
        await handle.evaluate((element, pointer) => element.releasePointerCapture(pointer), id);
        await page.mouse.move(x + 1, y);
      } else if (reason === 'cancel') {
        await handle.dispatchEvent('pointercancel', {pointerId: id});
      } else if (reason === 'escape') {
        await page.keyboard.press('Escape');
      } else {
        await page.locator('#lock').dispatchEvent('click');
      }
      await settled(handle);
      await page.mouse.move(x + 40, y + 10);
      await page.mouse.up();
      await expect.poll(geometry).toEqual(initial);
      await expect(count).toHaveText('0');
      if (reason === 'disabled') {
        await page.locator('#lock').dispatchEvent('click');
        if (panel) await expect(handle).toBeEnabled();
        else await expect(handle).toHaveAttribute('aria-disabled', 'false');
      }
    }
    await handle.press('ArrowRight');
    await expect(count).toHaveText('1');
    expect(await geometry()).not.toEqual(initial);
  });
}

test('a removed memo cannot commit the pending pointer gesture when reopened', async ({page}) => {
  await open(page);
  await page.locator('#open').click();
  const memo = page.locator('#memo');
  const initial = await box(memo);
  await moveBy(page.locator('#move'), 80, 50);
  expect((await box(memo)).x).toBeGreaterThan(initial.x);
  await page.locator('#close').dispatchEvent('click');
  await expect(memo).toHaveCount(0);
  await page.mouse.up();
  await page.locator('#open').click();
  await expect(page.locator('#draft')).toBeFocused();
  await expect(page.locator('#positions')).toHaveText('0');
  expect(await box(memo)).toEqual(initial);
});

test('Escape cancels the nested handle before the enclosing modal', async ({page}) => {
  await page.goto('/catalog');
  const opener = page.getByRole('button', {name: '編集Dialogを開く', exact: true});
  // Dialog returns to the element focused at entry. A WebKit mouse click alone need not focus a button.
  await opener.press('Enter');
  const dialog = page.getByRole('dialog', {name: '申請の編集'});
  const handle = dialog.getByRole('button', {name: 'ダイアログを移動', exact: true});
  const draft = dialog.getByRole('textbox', {name: 'Dialogの入力'});
  await draft.fill('修正中');
  const original = await box(dialog);
  await preview(handle, 'ArrowRight');
  expect((await box(dialog)).x).toBeGreaterThan(original.x);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeVisible();
  await expect(handle).toBeFocused();
  await expect(draft).toHaveValue('修正中');
  expect((await box(dialog)).x).toBeCloseTo(original.x, 0);
  await page.setViewportSize({width: 360, height: 800});
  await expect.poll(async () => {
    const {x, width} = await box(dialog);
    return x >= 0 && x + width <= 361;
  }).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test('cancelling a dialog preview restores placement before a new key or a different handle takes over', async ({page}) => {
  await page.setViewportSize({width: 1300, height: 900});
  await page.goto('/catalog');
  await page.getByRole('button', {name: '編集Dialogを開く', exact: true}).press('Enter');
  const dialog = page.getByRole('dialog', {name: '申請の編集'});
  const move = dialog.getByRole('button', {name: 'ダイアログを移動', exact: true});
  const resize = dialog.getByRole('button', {name: 'ダイアログのサイズを変更', exact: true});
  const initial = await box(dialog);
  await preview(move, 'ArrowRight');
  await expect.poll(async () => (await box(dialog)).x).toBeGreaterThan(initial.x);
  await move.evaluate(element => {
    for (const key of ['Escape', 'ArrowDown']) {
      element.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}));
    }
  });
  const down = await box(dialog);
  expect(down.x).toBeCloseTo(initial.x, 0);
  expect(down.y).toBeGreaterThan(initial.y);
  await preview(move, 'ArrowRight');
  await expect.poll(async () => (await box(dialog)).x).toBeGreaterThan(down.x);
  await moveBy(resize, 45, 0);
  await page.mouse.up();
  await settled(resize);
  await expect.poll(async () => (await box(dialog)).width).toBeCloseTo(down.width + 45, 0);
  expect((await box(dialog)).x).toBeCloseTo(down.x, 0);
});

test('a return to the origin never drops the next key in the same frame', async ({page}) => {
  await page.setViewportSize({width: 1440, height: 1100});
  await page.goto('/catalog');
  await page.getByRole('button', {name: '編集Dialogを開く', exact: true}).press('Enter');
  const dialog = page.getByRole('dialog', {name: '申請の編集'});
  for (const move of [true, false]) {
    const name = move ? 'ダイアログを移動' : 'ダイアログのサイズを変更';
    const handle = dialog.getByRole('button', {name, exact: true});
    const horizontal = move ? 'x' : 'width', vertical = move ? 'y' : 'height';
    for (const finish of ['Escape', 'Enter']) {
      const start = await box(dialog);
      await preview(handle, 'ArrowRight');
      await expect.poll(async () => (await box(dialog))[horizontal]).toBeGreaterThan(start[horizontal]);
      await handle.evaluate((element, finish) => {
        for (const key of ['ArrowLeft', finish, 'ArrowDown']) {
          element.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}));
        }
      }, finish);
      await settled(handle);
      await expect.poll(async () => (await box(dialog))[vertical]).toBeGreaterThan(start[vertical]);
      expect((await box(dialog))[horizontal]).toBeCloseTo(start[horizontal], 0);
      await expect(handle).toBeFocused();
    }
  }
});

test('dialog resize stays in preview at the border-box minimum until cancelled or committed', async ({page}) => {
  await page.setViewportSize({width: 1300, height: 900});
  await page.goto('/catalog');
  await page.getByRole('button', {name: '編集Dialogを開く', exact: true}).press('Enter');
  const dialog = page.getByRole('dialog', {name: '申請の編集'});
  const resize = dialog.getByRole('button', {name: 'ダイアログのサイズを変更', exact: true});
  const initial = await box(dialog);
  const minimum = await dialog.evaluate(element => {
    const style = getComputedStyle(element);
    return Math.max(parseFloat(style.minHeight), parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) +
      parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth));
  });
  await resize.press('Space');
  for (let i = 0; i < 10; i++) await page.keyboard.press('Shift+ArrowUp');
  await expect(resize).toHaveAttribute('data-interaction', 'keyboard');
  await expect.poll(async () => (await box(dialog)).height).toBeCloseTo(minimum, 0);
  await page.keyboard.press('Escape');
  await settled(resize);
  await expect.poll(async () => (await box(dialog)).height).toBeCloseTo(initial.height, 0);
  await moveBy(resize, 0, -initial.height);
  await expect(resize).toHaveAttribute('data-interaction', 'pointer');
  await expect.poll(async () => (await box(dialog)).height).toBeCloseTo(minimum, 0);
  await page.keyboard.press('Escape');
  await page.mouse.up();
  await expect.poll(async () => (await box(dialog)).height).toBeCloseTo(initial.height, 0);
  await resize.press('Space');
  for (let i = 0; i < 10; i++) await page.keyboard.press('Shift+ArrowUp');
  await page.keyboard.press('Enter');
  await settled(resize);
  await expect.poll(async () => (await box(dialog)).height).toBeCloseTo(minimum, 0);
});

test('removing just the move handle discards a preview but keeps the last settled dialog placement', async ({page}) => {
  await page.goto('/catalog');
  await page.getByRole('button', {name: '編集Dialogを開く', exact: true}).press('Enter');
  const dialog = page.getByRole('dialog', {name: '申請の編集'});
  const handle = dialog.getByRole('button', {name: 'ダイアログを移動', exact: true});
  const toggle = page.getByLabel('Dialog移動可', {exact: true});
  const centered = await box(dialog);
  for (const committed of [false, true]) {
    if (committed) {
      await toggle.dispatchEvent('click');
      await handle.press('ArrowRight');
      await expect.poll(async () => (await box(dialog)).x).toBeGreaterThan(centered.x);
    }
    const original = await box(dialog);
    await preview(handle, 'ArrowRight');
    await expect.poll(async () => (await box(dialog)).x).toBeGreaterThan(original.x);
    await toggle.dispatchEvent('click');
    await expect(handle).toHaveCount(0);
    await expect.poll(() => box(dialog)).toEqual(original);
    // A fixed rectangle and automatic centering coincide until the viewport changes.
    const viewport = page.viewportSize()!;
    await page.setViewportSize({...viewport, width: viewport.width + 120});
    await expect.poll(async () => (await box(dialog)).x).toBeCloseTo(original.x + (committed ? 0 : 60), 0);
    await page.setViewportSize(viewport);
    await expect.poll(async () => (await box(dialog)).x).toBeCloseTo(original.x, 0);
  }
});

test('a new placement supersedes the active preview of the same dialog', async ({page}) => {
  await page.setViewportSize({width: 1440, height: 1100});
  await page.goto('/catalog');
  await page.getByRole('button', {name: '編集Dialogを開く', exact: true}).press('Enter');
  const dialog = page.getByRole('dialog', {name: '申請の編集'});
  const handle = dialog.getByRole('button', {name: 'ダイアログを移動', exact: true});
  const centered = await box(dialog);
  await preview(handle, 'ArrowRight');
  await expect.poll(async () => (await box(dialog)).x).toBeGreaterThan(centered.x);
  await page.locator('#dialog-position').evaluate(element => {
    (element as HTMLSelectElement).value = 'top';
    element.dispatchEvent(new Event('change', {bubbles: true}));
  });
  await settled(handle);
  await handle.press('Enter');
  await expect.poll(async () => (await box(dialog)).y).toBeLessThan(centered.y);
  expect((await box(dialog)).x).toBeCloseTo(centered.x, 0);
});

for (const kind of ['move', 'resize']) {
  test(kind + ' respects a parent reset and a replacement rectangle on the same target', async ({page}) => {
    await open(page);
    await page.locator('#open').click();
    const memo = page.locator('#memo');
    const handle = page.locator('#' + kind);
    const initial = await box(memo);
    await preview(handle, 'ArrowRight');
    await page.locator('#reset').dispatchEvent('click');
    await settled(handle);
    await handle.press('Enter');
    await expect(page.locator('#positions')).toHaveText('0');
    expect(await box(memo)).toEqual(initial);
    await handle.press('ArrowRight');
    await preview(handle, 'ArrowDown');
    await page.locator('#reset').dispatchEvent('click');
    await settled(handle);
    expect(await box(memo)).toEqual(initial);
    const {x, y} = await moveBy(handle, 54, 32);
    await memo.evaluate(element => { element.style.left = '99px'; });
    await page.mouse.move(x + 10, y);
    await page.mouse.up();
    await settled(handle);
    await expect(page.locator('#positions')).toHaveText('1');
    expect((await box(memo)).x).toBeCloseTo(99);
  });
}

for (const mode of ['horizontal', 'rtl', 'vertical']) {
  test('controlled ' + mode + ' splitter delivers the same ratio by pointer, keyboard and button', async ({page}) => {
    if (mode === 'vertical') await page.setViewportSize({width: 390, height: 844});
    await open(page);
    if (mode !== 'horizontal') await page.locator('#dense').click();
    if (mode === 'rtl') await page.locator('#rtl').click();
    const field = page.locator('#reference');
    await field.fill('出張-12');
    const handle = page.getByRole('separator');
    const count = page.locator('#ratios');
    const confirmed = page.locator('#confirmed');
    const pane = page.getByRole('region', {name: '申請内容', exact: true});
    const vertical = mode === 'vertical';
    const dimension = vertical ? 'height' : 'width';
    const direction = mode === 'rtl' ? 'ArrowLeft' : vertical ? 'ArrowDown' : 'ArrowRight';
    const initial = (await box(pane))[dimension];
    await preview(handle, direction);
    await expect(handle).toHaveAttribute('aria-valuenow', '55');
    const delta = (await box(pane))[dimension] - initial;
    expect(delta).toBeGreaterThan(0);
    await expect(confirmed).toHaveText('50');
    await handle.press('Escape');
    await expect(handle).toBeFocused();
    await expect(handle).toHaveAttribute('aria-valuenow', '50');
    await expect(count).toHaveText('0');
    await preview(handle, direction);
    await field.focus();
    await expect(handle).toHaveAttribute('aria-valuenow', '50');
    await expect(field).toBeFocused();
    await expect(count).toHaveText('0');
    await preview(handle, direction);
    await handle.press('Enter');
    await expect(confirmed).toHaveText('55');
    await expect(count).toHaveText('1');
    await page.locator('#reset').click();
    await expect(handle).toHaveAttribute('aria-valuenow', '50');
    const travel = Math.round(delta);
    const {id} = await moveBy(handle, vertical ? 0 : mode === 'rtl' ? -travel : travel, vertical ? travel : 0);
    await handle.dispatchEvent('pointerup', {pointerId: id + 1});
    await expect(handle).toHaveAttribute('data-interaction', 'pointer');
    await expect(confirmed).toHaveText('50');
    await expect(count).toHaveText('1');
    await page.mouse.up();
    await settled(handle);
    await expect(count).toHaveText('2');
    expect(Math.abs(Number(await confirmed.textContent()) - 55)).toBeLessThan(.3);
    expect(Math.abs((await box(pane))[dimension] - initial - delta)).toBeLessThan(1);
    await page.locator('#reset').click();
    await page.getByRole('button', {name: '申請内容を拡大', exact: true}).click();
    await expect(confirmed).toHaveText('55');
    await expect(count).toHaveText('3');
    await expect(field).toHaveValue('出張-12');
  });
}

test('a keyboard round trip after a fractional drag is not an extra splitter commit', async ({page}) => {
  await page.setViewportSize({width: 1300, height: 900});
  await open(page);
  const handle = page.getByRole('separator');
  await moveBy(handle, 96, 0);
  await page.mouse.up();
  await expect(page.locator('#ratios')).toHaveText('1');
  const fraction = await handle.getAttribute('aria-valuenow');
  expect(Number.isInteger(Number(fraction))).toBe(false);
  await preview(handle, 'ArrowRight');
  await handle.press('ArrowLeft');
  await handle.press('Enter');
  await settled(handle);
  await expect(handle).toHaveAttribute('aria-valuenow', fraction!);
  await expect(page.locator('#ratios')).toHaveText('1');
});

for (const upper of [false, true]) {
  test('two separate drags reach the exact ' + (upper ? 'upper' : 'lower') + ' bound and hide the empty pane', async ({page}) => {
    await page.setViewportSize({width: 1300, height: 900});
    await page.goto('/catalog/layout');
    await page.getByRole('button', {name: '0から100の境界を使用'}).click();
    const splitter = page.locator('ui-splitter');
    const handle = splitter.getByRole('separator');
    await expect(handle).toHaveAttribute('aria-valuemax', '100');
    await expect(handle).toHaveAttribute('aria-valuenow', '40');
    const extent = await handle.evaluate(element => element.parentElement!.clientWidth - element.getBoundingClientRect().width);
    const first = upper ? 292 : -36;
    const distance = upper ? Math.ceil(.6 * extent) : -Math.ceil(.4 * extent);
    for (const dx of [first, distance - first]) {
      await moveBy(handle, dx, 0);
      await page.mouse.up();
      await settled(handle);
    }
    await expect(handle).toHaveAttribute('aria-valuenow', upper ? '100' : '0');
    const pane = splitter.locator('.ui-splitter-pane').nth(upper ? 1 : 0);
    await expect(pane).toHaveJSProperty('hidden', true);
    await handle.press(upper ? 'Tab' : 'Shift+Tab');
    expect(await pane.evaluate(element => element.contains(element.ownerDocument.activeElement))).toBe(false);
    await handle.press(upper ? 'ArrowLeft' : 'ArrowRight');
    await expect(pane).toHaveJSProperty('hidden', false);
    await handle.press(upper ? 'End' : 'Home');
    await expect(pane).toHaveJSProperty('hidden', true);
  });
}

test('a sequence of small drags cannot strand focus in an empty pane', async ({page}) => {
  await page.setViewportSize({width: 1300, height: 900});
  await page.goto('/catalog/layout');
  await page.getByRole('button', {name: '0から100の境界を使用'}).click();
  await page.getByRole('button', {name: '外部比率70へ変更'}).click();
  const splitter = page.locator('ui-splitter');
  const handle = splitter.getByRole('separator');
  await expect(handle).toHaveAttribute('aria-valuenow', '70');
  const extent = await handle.evaluate(element => element.parentElement!.clientWidth - element.getBoundingClientRect().width);
  const increments = Array<number>(30).fill(4);
  for (const dx of [...increments, Math.ceil(.3 * extent) - 4 * increments.length]) {
    const {x, y} = await center(handle);
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y);
    await page.mouse.up();
    await settled(handle);
  }
  await expect(handle).toHaveAttribute('aria-valuenow', '100');
  const pane = splitter.locator('.ui-splitter-pane').last();
  await expect(pane).toHaveJSProperty('hidden', true);
  await handle.press('Tab');
  expect(await pane.evaluate(element => element.contains(element.ownerDocument.activeElement))).toBe(false);
});

test('parent reset supersedes a stale preview even after all pointer events arrive', async ({page}) => {
  await open(page);
  const handle = page.getByRole('separator');
  await handle.press('End');
  await expect(handle).toHaveAttribute('aria-valuenow', '75');
  const {x, y} = await moveBy(handle, -70, 0);
  await expect(handle).not.toHaveAttribute('aria-valuenow', '75');
  await page.locator('#reset').dispatchEvent('click');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');
  await page.mouse.move(x + 30, y);
  await page.mouse.up();
  await expect(handle).toHaveAttribute('aria-valuenow', '50');
  await expect(page.locator('#ratios')).toHaveText('1');
  await expect(page.locator('#confirmed')).toHaveText('50');
});

for (const dense of [false, true]) {
  test((dense ? 'dense' : 'guided') + ' wraps in narrow RTL and preserves the active draft on profile changes', async ({page}) => {
    await page.setViewportSize({width: 320, height: 860});
    await page.emulateMedia({reducedMotion: 'reduce'});
    await open(page);
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    await page.locator('#open').click();
    const draft = page.locator('#draft');
    await draft.fill('チェック中');
    await draft.evaluate((node: HTMLTextAreaElement) => node.setSelectionRange(2, 4));
    await page.locator('#rtl').dispatchEvent('click');
    await page.locator('#dense').dispatchEvent('click');
    if (!dense) await page.locator('#dense').dispatchEvent('click');
    await expect(page.locator('main')).toHaveAttribute('data-ui-profile', dense ? 'dense' : 'guided');
    await expect(page.locator('main')).toHaveAttribute('dir', 'rtl');
    await expect(draft).toBeFocused();
    await expect(draft).toHaveValue('チェック中');
    expect(await draft.evaluate((node: HTMLTextAreaElement) => [node.selectionStart, node.selectionEnd])).toEqual([2, 4]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    expect(await page.locator('#memo').evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect((await new AxeBuilder({page}).include('main').analyze()).violations).toEqual([]);
    await page.locator('#close').click();
    await expect(page.locator('#open')).toBeFocused();
    expect((await new AxeBuilder({page}).include('main').analyze()).violations).toEqual([]);
  });
}

test.describe('touch input', () => {
  test.use({hasTouch: true, viewport: {width: 390, height: 760}});
  test('taps keep the draft, and emulated touch scrolls outside the drag handle', async ({page, browserName}) => {
    await open(page);
    await page.locator('#open').tap();
    await page.locator('#draft').fill('領収書を照合');
    await page.locator('#close').tap();
    await page.getByRole('button', {name: '申請内容を拡大', exact: true}).tap();
    await expect(page.locator('#confirmed')).toHaveText('55');
    await page.locator('#open').tap();
    await expect(page.locator('#draft')).toHaveValue('領収書を照合');
    await page.locator('#close').tap();
    if (browserName !== 'chromium') return;
    // CDP adds touch drags and cancellation in Chromium. The other engines cover taps.
    const cdp = await page.context().newCDPSession(page);
    try {
      const handle = page.getByRole('separator');
      for (const finish of ['touchCancel', 'touchEnd'] as const) {
        const {x, y} = await center(handle);
        const startScroll = await page.evaluate(() => scrollY);
        await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x, y}]});
        for (let step = 1; step <= 4; step++) {
          await cdp.send('Input.dispatchTouchEvent', {type: 'touchMove', touchPoints: [{x, y: y - step * 12}]});
        }
        await expect(handle).not.toHaveAttribute('aria-valuenow', '55');
        await expect(page.locator('#ratios')).toHaveText('1');
        await cdp.send('Input.dispatchTouchEvent', {type: finish, touchPoints: []});
        await settled(handle);
        expect(await page.evaluate(() => scrollY)).toBe(startScroll);
        if (finish === 'touchCancel') {
          await expect(handle).toHaveAttribute('aria-valuenow', '55');
          await expect(page.locator('#ratios')).toHaveText('1');
        } else {
          await expect(page.locator('#ratios')).toHaveText('2');
        }
      }
      await page.evaluate(() => scrollTo(0, 0));
      const {x, y} = await center(page.locator('header p').last());
      await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x, y}]});
      for (let step = 1; step <= 5; step++) {
        await cdp.send('Input.dispatchTouchEvent', {type: 'touchMove', touchPoints: [{x, y: y - step * 12}]});
      }
      await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
      await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
      await expect(page.locator('#ratios')).toHaveText('2');
    } finally { await cdp.detach(); }
  });
});


test('restoring a collapsed splitter observes the last commit before the next render', async ({page}) => {
  await page.goto('/catalog/layout');
  await page.getByRole('button', {name: '0から100の境界を使用'}).click();
  const handle = page.locator('ui-splitter').getByRole('separator');
  await expect(handle).toHaveAttribute('aria-valuemax', '100');
  await handle.focus();
  await handle.evaluate(element => {
    for (const key of ['ArrowRight', 'Home', 'Enter']) {
      element.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}));
    }
  });
  await expect(handle).toHaveAttribute('aria-valuenow', '50');
  await expect(page.getByTestId('split-state')).toContainText('比率: 50');
});
