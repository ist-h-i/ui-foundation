import type { Page } from '@playwright/test';
import { expect, test } from './catalog-test';

async function openRequestDetail(page: Page): Promise<void> {
  await page.goto('/catalog/composition');
  await page.getByRole('searchbox', { name: '申請名', exact: true }).fill('出張');
  await page.getByRole('button', { name: '詳細を見る' }).click();
}

async function setContextMenu(page: Page, state: { open?: boolean; alternate?: boolean }): Promise<void> {
  await page.evaluate(next => {
    type Fixture = {
      detailMenuTrigger: { set(value: 'context'): void };
      detailMenuOpen: { set(value: boolean): void };
      alternateMenuAnchor: { set(value: boolean): void };
    };
    const { ng } = globalThis as unknown as { ng: { getComponent(element: Element): Fixture } };
    const fixture = ng.getComponent(document.querySelector('fixture-app')!);
    fixture.detailMenuTrigger.set('context');
    if (next.open !== undefined) fixture.detailMenuOpen.set(next.open);
    if (next.alternate !== undefined) fixture.alternateMenuAnchor.set(next.alternate);
  }, state);
}

test('two bottom notifications stay independently reachable at narrow width', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/catalog');
  await page.locator('#max-notices').selectOption('2');
  await page.getByRole('button', { name: '左右に通知を表示' }).click();
  const first = page.getByRole('button', { name: '申請を確認', exact: true });
  const second = page.getByRole('button', { name: '添付を確認', exact: true });
  await expect(first).toBeVisible();
  await expect(second).toBeVisible();
  await expect(first).toBeInViewport();
  await expect(second).toBeInViewport();
  await first.click();
  await expect(first).toHaveCount(0);
  await second.click();
  await expect(second).toHaveCount(0);
  await page.setViewportSize({ width: 2200, height: 900 });
  await page.getByRole('button', { name: '開始側と中央に通知を表示' }).click();
  const center = page.locator('.ui-notification-stack[data-position="bottom-center"]');
  const start = page.locator('.ui-notification-stack[data-position="bottom-start"]');
  await expect(start).toBeVisible();
  for (const width of [2200, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => center.evaluate(el => {
      const rect = el.getBoundingClientRect();
      return Math.abs(rect.x + rect.width / 2 - innerWidth / 2);
    })).toBeLessThan(1);
  }
  const startBox = (await start.boundingBox())!;
  const centerBox = (await center.boundingBox())!;
  expect(centerBox.y).toBeGreaterThanOrEqual(startBox.y + startBox.height);
});

test('three notification positions stay centered and separate across wrapping and RTL', async ({page}) => {
  await page.goto('/catalog');
  await page.locator('#max-notices').selectOption('3');
  await page.getByRole('button',{name:'左右に通知を表示'}).click();
  await page.evaluate(() => {
    type Host = {notifications:{notify(options:object):void}};
    const {ng} = globalThis as unknown as {ng:{getOwningComponent(element:Element):Host}};
    ng.getOwningComponent(document.querySelector('#max-notices')!).notifications.notify({
      message:'中央の通知',position:'bottom-center',autoDismiss:false,
    });
  });
  const stacks = page.locator('.ui-notification-rail[data-edge="bottom"] .ui-notification-stack');
  await expect(stacks).toHaveCount(3);
  for (const width of [1440,2200]) {
    await page.setViewportSize({width,height:900});
    for (const dir of ['ltr','rtl']) {
      await stacks.first().evaluate((stack,dir) => stack.parentElement!.dir = dir, dir);
      await expect.poll(() => stacks.evaluateAll(elements => {
        const [start,center,end] = elements.map(el => el.getBoundingClientRect());
        return Math.abs(center.x + center.width/2 - innerWidth/2)<1 &&
          (innerWidth===1440 ? start.bottom<=center.top && center.bottom<=end.top :
            start.bottom===center.bottom && center.bottom===end.bottom &&
            (start.right<=center.left && center.right<=end.left || end.right<=center.left && center.right<=start.left));
      })).toBe(true);
    }
  }
});

test('a page frame responds to its container while retaining the active draft', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/catalog/layout');
  const frame = page.locator('ui-page-frame');
  const input = frame.getByRole('textbox', { name: '画面の下書き' });
  await input.fill('内容を保持する');
  await input.focus();
  await frame.evaluate(el => { el.style.inlineSize = '320px'; });
  await expect.poll(() => frame.locator('.ui-page-frame__body').evaluate(el => el.clientWidth)).toBe(320);
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('内容を保持する');
  await frame.evaluate(el => {
    el.style.removeProperty('inline-size');
    const parent = el.parentElement!;
    parent.style.display = 'flex';
    parent.style.inlineSize = '800px';
    const sibling = document.createElement('div');
    sibling.style.flex = '0 0 180px';
    parent.append(sibling);
  });
  await expect.poll(() => frame.locator('.ui-page-frame__body').evaluate(el => el.clientWidth)).toBeGreaterThan(0);
  await expect(input).toBeFocused();
});

test('shared filters and detail survive table-to-card change, a narrow pane and retry', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/catalog/composition');
  const query = page.getByRole('searchbox', { name: '申請名', exact: true });
  const selector = page.getByRole('combobox', { name: '表示形式', exact: true });
  await expect(page.locator('ui-select .ui-form-field-label')).toHaveCount(0);
  await expect(page.getByTestId('workspace-description')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await page.getByRole('button', { name: '未確認の申請' }).click();
  const statusFilter = page.getByRole('button', { name: '確認状況 未確認を削除', exact: true });
  await expect(statusFilter).toBeVisible();
  await query.fill('出張');
  const row = page.getByRole('row', { name: /出張後の精算/ });
  await expect(row).toBeVisible();
  await row.getByRole('checkbox').check();
  await expect(page.getByText('このページで 1件を選択中', { exact: true })).toBeVisible();
  await query.focus();
  await row.getByRole('button', { name: '詳細を見る' }).evaluate(element => (element as HTMLButtonElement).click());
  const draft = page.getByRole('textbox', { name: '確認メモ' });
  await draft.fill('領収書を確認する');
  await selector.selectOption('grid');
  await expect(query).toHaveValue('出張');
  await expect(statusFilter).toBeVisible();
  const card = page.getByRole('button', { name: '出張後の精算' });
  await expect(card).toBeVisible();
  await expect(page.getByRole('checkbox', { name: '出張後の精算を選択', exact: true })).toBeChecked();
  await expect(page.getByRole('button', { name: '会議室の備品購入' })).toHaveCount(0);
  await expect(page.getByRole('tab', { name: 'メモ', exact: true })).toHaveAccessibleDescription('未保存');
  await page.setViewportSize({ width: 320, height: 900 });
  await page.waitForFunction(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
  await expect(query).toBeHidden();
  await expect(page.getByRole('heading', { name: '出張後の精算' })).toBeVisible();
  await expect(draft).toHaveValue('領収書を確認する');
  await page.getByRole('button', { name: 'メモを保存' }).click();
  await expect(page.getByRole('button', { name: '保存を再試行' })).toBeVisible();
  await page.getByRole('button', { name: '保存を再試行' }).click();
  await expect(draft).toHaveValue('領収書を確認する');
  await expect(page.getByRole('tab', { name: 'メモ', exact: true })).not.toHaveAttribute('aria-describedby');
  await expect(page.locator('ui-notification-host')).toContainText('確認メモを保存しました。');
  const menu = page.getByRole('button', { name: '申請の補助操作' });
  await menu.press('ArrowDown');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('menuitem', { name: '詳細を閉じる' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: '詳細を閉じる', exact: true }).click();
  await expect(card).toBeFocused();
  await expect(page.getByRole('checkbox', { name: '出張後の精算を選択', exact: true })).toBeChecked();
  await expect(page.getByRole('button', { name: '未確認の申請' })).toBeVisible();
  await expect(page.locator('ui-data-view').getByRole('button', {name:'リスト表示'})).toHaveCount(0);
  await query.press('Tab');
  await expect(selector).toBeFocused();
  // Native select arrow handling varies by OS. Exercise the change with focus on the shared control.
  await selector.selectOption('list');
  await expect(selector).toHaveValue('list');
  await expect(selector).toBeFocused();
  await expect(row.getByRole('checkbox')).toBeChecked();
  await statusFilter.click();
  await expect(statusFilter).toHaveCount(0);
  await expect(query).toBeFocused();
  await expect(query).toHaveValue('出張');
});

test('external context menus retain their trigger and discard popup state when reanchored', async ({ page }) => {
  await openRequestDetail(page);
  const anchor = page.getByRole('button', { name: '申請の補助操作', exact: true });
  const popup = page.locator('#request-detail-menu');
  const submenu = popup.locator('[data-menu-parent="navigate"]');
  const parent = popup.getByRole('menuitem', { name: 'ほかの表示', exact: true });
  const replacement = page.getByRole('button', { name: 'メモを保存' });
  await page.getByRole('textbox', { name: '確認メモ' }).fill('起点切り替えを確認する');
  await setContextMenu(page, {});
  await anchor.evaluate(element => {
    element.addEventListener('keydown', event => event.preventDefault(), { capture: true, once: true });
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'F10', shiftKey: true, bubbles: true, cancelable: true }));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'ContextMenu', isComposing: true, bubbles: true, cancelable: true }));
  });
  await expect(anchor).toHaveAttribute('aria-expanded', 'false');
  await anchor.press('Shift+F10');
  await expect(popup.getByRole('menuitem', { name: '詳細を閉じる' })).toBeFocused();
  await expect(page.locator('ui-menu .ui-menu__context')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(anchor).toBeFocused();
  await expect(popup).toBeHidden();
  await anchor.click({ button: 'right' });
  await expect(popup).toBeVisible();
  await parent.press('ArrowRight');
  await expect(submenu).toBeVisible();
  await replacement.evaluate(element => {
    Object.assign((element as HTMLElement).style, { position: 'fixed', left: '48px', top: '260px' });
  });
  await setContextMenu(page, { open: false, alternate: true });
  await expect(popup).toBeHidden();
  await expect(submenu).toHaveCount(0);
  await expect(anchor).not.toHaveAttribute('aria-controls');
  await expect(replacement).toHaveAttribute('aria-expanded', 'false');
  await setContextMenu(page, { open: true });
  await expect(popup).toBeVisible();
  await expect.poll(async () => Math.abs((await popup.boundingBox())!.x - (await replacement.boundingBox())!.x)).toBeLessThan(1);
  await parent.press('ArrowRight');
  await expect(submenu).toBeVisible();
  await setContextMenu(page, { open: false });
  await expect(submenu).toHaveCount(1);
  await expect(submenu).toBeHidden();
  await setContextMenu(page, { alternate: false });
  await expect(submenu).toHaveCount(0);
  await setContextMenu(page, { open: true });
  await expect(popup).toBeVisible();
  await expect(submenu).toHaveCount(0);
});

test.describe('external context menu with touch', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 850, height: 920 } });

  test('lifting after a long press neither closes the menu nor invokes a command at the viewport edge', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Native touch event injection uses Chromium CDP.');
    await openRequestDetail(page);
    await setContextMenu(page, {});
    const anchor = page.getByRole('button', { name: '申請の補助操作', exact: true });
    const popup = page.locator('#request-detail-menu');
    const cdp = await page.context().newCDPSession(page);
    for (const [left, top] of [['185px', '880px'], ['630px', '866px']] as const) {
      await anchor.evaluate((element, point) => {
        Object.assign((element as HTMLElement).style, { position: 'fixed', ...point, zIndex: '100', width: '68px', height: '44px' });
      }, { left, top });
      const box = (await anchor.boundingBox())!;
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2) }],
      });
      await expect(popup).toBeVisible();
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
      await expect(anchor).toBeVisible();
      await expect(popup).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(anchor).toBeFocused();
    }
    await anchor.tap();
    await popup.getByRole('menuitem', { name: '詳細を閉じる', exact: true }).tap();
    await expect(popup).toHaveCount(0);
  });
});
