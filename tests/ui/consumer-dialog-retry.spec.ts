import { expect, test } from '@playwright/test';
import { verifyRegistrationRetry } from '../../skills/ui-development/references/examples/dialog-retry';

test('the distributed example retries a failed save with its draft and restores focus', async ({ page }) => {
  await verifyRegistrationRetry(page);
});

test('the example catches a draft discarded after failure', async ({ page }) => {
  await expect(verifyRegistrationRetry(page, '/catalog/dialog-retry?regression=draft'))
    .rejects.toThrow(/toHaveValue/);
});

test('the example catches missing focus restoration after a successful retry', async ({ page }) => {
  await expect(verifyRegistrationRetry(page, '/catalog/dialog-retry?regression=focus'))
    .rejects.toThrow(/Focus returns to the opener after successful save/);
});

test('enlarged text keeps the failed registration and focused retry action in view', async ({ page }) => {
  await page.setViewportSize({width: 320, height: 568});
  const names: string[] = [];
  await page.route('**/api/registrations', route => {
    names.push(route.request().postDataJSON().name);
    return route.fulfill({status: names.length === 1 ? 503 : 201, json: {}});
  });
  await page.goto('/catalog/dialog-retry');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const opener = page.getByRole('button', {name: 'New registration'});
  await opener.press('Enter');
  const dialog = page.getByRole('dialog');
  const input = dialog.getByRole('textbox');
  await input.fill('Demo');
  await page.keyboard.press('Tab');
  const save = dialog.getByRole('button', {name: 'Save', exact: true});
  await expect(save).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(dialog.getByRole('alert')).toBeInViewport();
  await expect(save).toBeFocused();
  await expect(save).toBeInViewport({ratio: 1});
  await expect(input).toHaveValue('Demo');
  await page.keyboard.press('Enter');
  await expect(opener).toBeFocused();
  expect(names).toEqual(['Demo', 'Demo']);
});
