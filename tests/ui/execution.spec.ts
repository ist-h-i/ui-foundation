import AxeBuilder from '@axe-core/playwright';
import {test as native, type Page} from '@playwright/test';
import {expect, test} from './catalog-test';

async function open(page: Page) {
  const initial = page.waitForRequest(request => request.url().includes('/travel?action=run'));
  await page.goto('/catalog/execution');
  const base = new URL('.', (await initial).url()).href;
  const travel = page.locator('#travel'), receipts = page.locator('#receipts');
  await expect(travel).toHaveAttribute('data-phase', 'review');
  await expect(receipts).toHaveAttribute('data-phase', 'partial');
  const summary = async () => (await page.request.get(base + 'summary')).json();
  return {base, travel, receipts, summary, memo: page.locator('#memo')};
}

// Let the loopback server actually process the command. Delay delivery to
// the browser independently of service completion, without sleeping in the test.
async function hold(page: Page, base: string, action: string) {
  expect((await page.request.put(base + 'hold?action=' + action)).ok()).toBe(true);
  return {
    processed: () => expect.poll(async () => (await (await page.request.get(base + 'summary')).json()).waiting).toBe(action),
    release: async () => expect((await page.request.put(base + 'release')).ok()).toBe(true),
  };
}

test('two streamed jobs retain only increasing snapshots and one decision can settle independently', async ({page}) => {
  const {base, travel, receipts, summary, memo} = await open(page);
  await expect(travel.getByRole('button')).toHaveCount(2);
  await expect(receipts.getByRole('button')).toHaveCount(1);
  await expect(receipts.getByRole('listitem')).toHaveText(['往路', '復路']);
  await page.locator('summary').click();
  const history = page.locator('ol li');
  await expect(history).toHaveCount(6);
  for (const label of ['交通費の申請', '領収書の照合']) {
    await expect(history.filter({hasText: label})).toHaveText([/処理中.*1$/, /処理中.*2$/, /(?:承認待ち|一部失敗).*2$/]);
  }
  const gate = await hold(page, base, 'approve');
  const approve = travel.getByRole('button', {name: /承認する/});
  await approve.focus();
  await page.keyboard.press('Enter');
  await gate.processed();
  await expect(travel).toHaveAttribute('data-phase', 'approving');
  await expect(travel.getByRole('status')).toBeFocused();
  await expect(travel.getByRole('status')).toContainText('承認の確定待ち');
  await expect(travel.getByRole('button')).toHaveCount(0);
  await page.keyboard.press('Enter');
  await memo.fill('経理には往復分を提出');
  await memo.evaluate((el: HTMLInputElement) => el.setSelectionRange(2, 5));
  await page.locator('#dense').dispatchEvent('click');
  await page.locator('#language').dispatchEvent('click');
  await expect(travel.getByRole('status')).toContainText('Awaiting confirmation of approval');
  await gate.release();
  await expect(travel).toHaveAttribute('data-phase', 'succeeded');
  await expect(memo).toBeFocused();
  expect(await memo.evaluate((el: HTMLInputElement) => [el.selectionStart, el.selectionEnd])).toEqual([2, 5]);
  await expect(receipts).toHaveAttribute('data-phase', 'partial');
  await expect(receipts).toContainText('Processed 2 items');
  await expect(page.locator('main')).not.toContainText('処理済み');
  await expect(history.filter({hasText: 'Fare request'}).last()).toContainText('Completed');
  expect(await summary()).toMatchObject({decisions: 1, retries: 0, inspections: 0});
});

test('partial recovery submits only the missing work, then checks the original operation after a lost result', async ({page}) => {
  const {base, travel, receipts, summary, memo} = await open(page);
  await travel.getByRole('button', {name: /差し戻す/}).click();
  await expect(travel).toHaveAttribute('data-phase', 'returned');
  await memo.fill('明細の差を確認');
  const retry = receipts.getByRole('button', {name: /再試行/});
  // Two activations in one render must still result in a single HTTP request.
  const requests: string[] = [];
  page.on('request', request => {
    if (request.url().includes('/receipts?')) requests.push(request.url());
  });
  await retry.evaluate((el: HTMLButtonElement) => { el.click(); el.click(); });
  await expect(receipts).toHaveAttribute('data-phase', 'unknown');
  await expect(retry).toHaveCount(0);
  await expect(receipts.getByRole('listitem')).toHaveText(['往路', '復路']);
  await expect(receipts.getByRole('button')).toHaveCount(1);
  const gate = await hold(page, base, 'inspect');
  await receipts.getByRole('button', {name: /結果を照会/}).press('Enter');
  await gate.processed();
  await expect(receipts).toHaveAttribute('data-phase', 'checking');
  await expect(receipts.getByRole('button')).toHaveCount(0);
  await expect(receipts.getByRole('status')).toBeFocused();
  await gate.release();
  await expect(receipts).toHaveAttribute('data-phase', 'succeeded');
  await expect(receipts.getByRole('listitem')).toHaveText(['往路', '復路', '宿泊費']);
  await expect(memo).toHaveValue('明細の差を確認');
  await expect(travel).toHaveAttribute('data-phase', 'returned');
  expect(requests.map(url => new URL(url).search)).toEqual([
    '?action=retry&request=2&operation=2', '?action=inspect&request=3&operation=2',
  ]);
  expect(await summary()).toMatchObject({decisions: 1, retries: 1, inspections: 1});
});

test('a contradictory success snapshot keeps the two verified receipts available for inspection', async ({page}) => {
  const {base, receipts, summary, memo} = await open(page);
  await memo.fill('宿泊費の照合待ち');
  await receipts.getByRole('button', {name: /再試行/}).click();
  await expect(receipts).toHaveAttribute('data-phase', 'unknown');
  await page.route(base + 'receipts?action=inspect*', async route => {
    const response = await route.fetch();
    const event = JSON.parse((await response.text()).trim().split('\n').at(-1)!);
    const lines = [
      {...event, sequence: 2, completed: 2},
      {...event, sequence: 1, completed: 2, phase: 'partial'},
    ];
    await route.fulfill({response, body: lines.map(item => JSON.stringify(item)).join('\n') + '\n'});
  }, {times: 1});
  const lookup = receipts.getByRole('button', {name: /結果を照会/});
  await lookup.press('Enter');
  await expect(receipts.getByRole('status')).toBeFocused();
  await expect(receipts).toHaveAttribute('data-phase', 'unknown');
  await expect(receipts.getByRole('listitem')).toHaveText(['往路', '復路']);
  await expect(receipts.getByRole('button')).toHaveCount(1);
  await lookup.press('Enter');
  await expect(receipts).toHaveAttribute('data-phase', 'succeeded');
  await expect(receipts.getByRole('listitem')).toHaveText(['往路', '復路', '宿泊費']);
  await expect(memo).toHaveValue('宿泊費の照合待ち');
  expect(await summary()).toMatchObject({decisions: 0, retries: 1, inspections: 2});
});

test('inconsistent progress cannot add a missing receipt or prevent later recovery', async ({page}) => {
  await page.route('**/receipts?action=run*', async route => {
    const response = await route.fetch();
    const body = (await response.text()).trim().split('\n').map(line => {
      const event = JSON.parse(line);
      if (event.sequence === 4) return JSON.stringify({...event, phase: 'running', completed: 3});
      return line;
    }).join('\n') + '\n';
    await route.fulfill({response, body});
  });
  await page.goto('/catalog/execution');
  const receipts = page.locator('#receipts');
  await expect(receipts).toHaveAttribute('data-phase', 'unknown');
  await expect(receipts.getByRole('listitem')).toHaveText(['往路', '復路']);
  await receipts.getByRole('button', {name: /結果を照会/}).press('Enter');
  await expect(receipts).toHaveAttribute('data-phase', 'partial');
  await expect(receipts.getByRole('button', {name: /再試行/})).toBeVisible();
});

test('leaving ends observation without cancelling a decision or silently repeating the job', async ({page}) => {
  const {base, travel, receipts, summary, memo} = await open(page);
  await memo.fill('差し戻しの理由');
  const gate = await hold(page, base, 'return');
  await travel.getByRole('button', {name: /差し戻す/}).click();
  await gate.processed();
  await expect(travel).toHaveAttribute('data-phase', 'returning');
  await page.locator('#view').click();
  await expect(travel).toHaveCount(0);
  expect(await summary()).toMatchObject({decisions: 1, travel: {phase: 'returned'}});
  await page.locator('#view').click();
  await expect(travel).toHaveAttribute('data-phase', 'unknown');
  await expect(travel.getByRole('button')).toHaveCount(1);
  await expect(memo).toHaveValue('差し戻しの理由');
  await gate.release();
  const lookup = await hold(page, base, 'inspect');
  await travel.getByRole('button', {name: /結果を照会/}).click();
  await lookup.processed();
  await expect(travel).toHaveAttribute('data-phase', 'checking');
  await lookup.release();
  await expect(travel).toHaveAttribute('data-phase', 'returned');
  await expect(receipts).toHaveAttribute('data-phase', 'partial');
  expect(await summary()).toMatchObject({decisions: 1, inspections: 1, retries: 0});
});

test('a resumed review waits for current permissions without sending a decision', async ({page}) => {
  const {base, travel, receipts, summary, memo} = await open(page);
  await memo.fill('復帰時も保持');
  const view = page.locator('#view');
  await view.press('Enter');
  await expect(travel).toHaveCount(0);
  expect((await page.request.put(base + 'revoke')).ok()).toBe(true);
  const release = Promise.withResolvers<void>();
  await page.route(base + 'summary', async route => {
    await release.promise;
    await route.continue();
  }, {times: 1});
  try {
    await view.press('Enter');
    await expect(travel).toContainText('権限を確認しています');
    await expect(travel.getByRole('button', {name: /承認する|差し戻す/})).toHaveCount(0);
    await expect(view).toBeFocused();
  } finally {
    release.resolve();
  }
  await expect(travel).toContainText('権限がありません');
  await expect(travel.getByRole('button', {name: /承認する|差し戻す/})).toHaveCount(0);
  await expect(memo).toHaveValue('復帰時も保持');
  await expect(receipts).toHaveAttribute('data-phase', 'partial');
  await view.press('Enter');
  await expect(travel).toHaveCount(0);
  expect((await page.request.put(base + 'grant')).ok()).toBe(true);
  await view.press('Enter');
  await expect(travel.getByRole('button', {name: /承認する/})).toBeVisible();
  await expect(view).toBeFocused();
  await expect(memo).toHaveValue('復帰時も保持');
  expect(await summary()).toMatchObject({decisions: 0, inspections: 0, retries: 0});
});

test('closing before the service receives approval still sends it once and requires a lookup on return', async ({page}) => {
  const {base, travel, summary, memo} = await open(page);
  await memo.fill('申請者の追記を確認');
  const pending = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  const requests: string[] = [];
  page.on('request', request => {
    if (request.url().startsWith(base + 'travel?')) requests.push(request.method() + ' ' + new URL(request.url()).search);
  });
  // Pause before delivery, unlike hold(), which pauses after the service has committed.
  await page.route(base + 'travel?action=approve*', async route => {
    pending.resolve();
    await release.promise;
    await route.continue();
  });
  await travel.getByRole('button', {name: /承認する/}).click();
  await pending.promise;
  try {
    await page.locator('#view').click();
    await expect(travel).toHaveCount(0);
    expect(await summary()).toMatchObject({decisions: 0, travel: {phase: 'review'}});
    await page.locator('#view').click();
    await expect(travel).toHaveAttribute('data-phase', 'unknown');
    const early = page.waitForResponse(base + 'travel?action=inspect*');
    await travel.getByRole('button', {name: /結果を照会/}).click();
    expect((await early).status()).toBe(204);
    await expect(travel).toHaveAttribute('data-phase', 'unknown');
    await expect(travel.getByRole('button')).toHaveCount(1);
  } finally {
    release.resolve();
  }
  await expect.poll(summary).toMatchObject({decisions: 1, inspections: 1, travel: {phase: 'succeeded'}});
  await expect(travel).toHaveAttribute('data-phase', 'unknown');
  await expect(travel.getByRole('button')).toHaveCount(1);
  await expect(memo).toHaveValue('申請者の追記を確認');
  await travel.getByRole('button', {name: /結果を照会/}).click();
  await expect(travel).toHaveAttribute('data-phase', 'succeeded');
  expect(requests).toEqual([
    'POST ?action=approve&request=2&operation=2',
    'GET ?action=inspect&request=3&operation=2',
    'GET ?action=inspect&request=4&operation=2',
  ]);
  expect(await summary()).toMatchObject({decisions: 1, inspections: 2});
});

for (const action of ['approve', 'return'] as const) {
  test('a review line cannot replace the outcome of ' + action + ' or permit another decision', async ({page}) => {
    const {base, travel, summary, memo} = await open(page);
    const approve = action === 'approve';
    const outcome = approve ? 'succeeded' : 'returned';
    await memo.fill('処理済みか照会');
    const requests: string[] = [];
    page.on('request', request => {
      if (request.url().startsWith(base + 'travel?')) requests.push(request.method() + ' ' + new URL(request.url()).search);
    });
    await page.route(base + 'travel?action=' + action + '*', async route => {
      const response = await route.fetch();
      const confirmed = JSON.parse((await response.text()).trim());
      expect(confirmed.phase).toBe(outcome);
      const lines = [{...confirmed, phase: 'review', permitted: true, rejected: !approve}, {...confirmed, sequence: 2}];
      await route.fulfill({response, body: lines.map(line => JSON.stringify(line)).join('\n') + '\n'});
    }, {times: 1});
    await travel.getByRole('button', {name: approve ? /承認する/ : /差し戻す/}).press('Enter');
    await expect(travel).toHaveAttribute('data-phase', 'unknown');
    await expect(travel.getByRole('button')).toHaveCount(1);
    const lookup = travel.getByRole('button', {name: /結果を照会/});
    // A lookup must identify this operation and confirm that it was rejected.
    // A new request ID alone proves neither.
    await page.route(base + 'travel?action=inspect*', async route => {
      const response = await route.fetch();
      const confirmed = JSON.parse((await response.text()).trim().split('\n').at(-1)!);
      const event = {...confirmed, phase: 'review', permitted: true, rejected: !approve, operationId: approve ? 2 : 1};
      await route.fulfill({response, body: JSON.stringify(event) + '\n'});
    }, {times: 1});
    await lookup.press('Enter');
    await expect(travel).toHaveAttribute('data-phase', 'unknown');
    await expect(travel.getByRole('button')).toHaveCount(1);
    await lookup.press('Enter');
    await expect(travel).toHaveAttribute('data-phase', outcome);
    expect(requests).toEqual([
      'POST ?action=' + action + '&request=2&operation=2',
      'GET ?action=inspect&request=3&operation=2',
      'GET ?action=inspect&request=4&operation=2',
    ]);
    expect(await summary()).toMatchObject({decisions: 1, inspections: 2, travel: {operation: 2, phase: outcome}});
    await expect(memo).toHaveValue('処理済みか照会');
  });
}

for (const missing of [false, true]) {
  test('a lost rejection keeps decisions blocked when lookup permissions are ' + (missing ? 'missing' : 'revoked'), async ({page}) => {
    const {base, travel, summary, memo} = await open(page);
    await memo.fill('担当者の確認待ち');
    expect((await page.request.put(base + 'revoke')).ok()).toBe(true);
    // Send the original decision to the service, then drop its rejection before the app can observe it.
    let status: number | undefined;
    await page.route(base + 'travel?action=approve*', async route => {
      status = (await route.fetch()).status();
      await route.fulfill({status: 204});
    }, {times: 1});
    await travel.getByRole('button', {name: /承認する/}).click();
    await expect(travel).toHaveAttribute('data-phase', 'unknown');
    expect(status).toBe(403);
    await expect(travel.getByRole('button')).toHaveCount(1);
    if (missing) {
      await page.route(base + 'travel?action=inspect*', async route => {
        const response = await route.fetch();
        const lines = (await response.text()).trim().split('\n').map(line => {
          const event = JSON.parse(line);
          delete event.permitted;
          return JSON.stringify(event);
        });
        await route.fulfill({response, body: lines.join('\n') + '\n'});
      }, {times: 1});
    }
    await travel.getByRole('button', {name: /結果を照会/}).press('Enter');
    await expect(travel).toHaveAttribute('data-phase', 'review');
    await expect(travel).toContainText(missing ? '権限を確認できません' : '権限がありません');
    await expect(travel.getByRole('button')).toHaveCount(1);
    const recheck = travel.getByRole('button', {name: '権限を再確認'});
    const permission = page.waitForResponse(base + 'summary');
    await recheck.press('Enter');
    expect(await (await permission).json()).toMatchObject({permitted: false});
    await expect(recheck).toBeEnabled();
    await expect(travel).toContainText('権限がありません');
    await expect(travel.getByRole('button')).toHaveCount(1);
    expect((await page.request.put(base + 'grant')).ok()).toBe(true);
    await recheck.press('Enter');
    await expect(travel.getByRole('button', {name: /承認する/})).toBeVisible();
    await expect(travel.getByRole('button', {name: /差し戻す/})).toBeVisible();
    await expect(memo).toHaveValue('担当者の確認待ち');
    expect(await summary()).toMatchObject({decisions: 0, inspections: 1});
  });
}

// These tests deliver HTTP 403 to the browser. Retain all other runtime diagnostics.
function watchDecisionErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', entry => {
    if ((entry.type() === 'error' || entry.type() === 'warning') &&
        !(entry.text().includes('403') && entry.location().url.includes('/travel?action=approve'))) errors.push(entry.text());
  });
  return errors;
}

for (const stale of [true, false]) {
  native('a ' + (stale ? 'stale' : 'contradictory') + ' rejection cannot reopen a completed approval', async ({page}) => {
    const errors = watchDecisionErrors(page);
    const {base, travel, summary, memo} = await open(page);
    await memo.fill('処理結果を照会');
    await page.route(base + 'travel?action=approve*', async route => {
      // The actual service accepted the decision. Only the response reaching the view is wrong.
      const response = await route.fetch();
      expect(response.ok()).toBe(true);
      await route.fulfill({status: 403, json: {
        key: 'travel', requestId: stale ? 1 : 2, operationId: 2, sequence: 1, phase: 'review',
        completed: 2, permitted: !stale, rejected: true,
      }});
    }, {times: 1});
    await travel.getByRole('button', {name: /承認する/}).press('Enter');
    await expect(travel).toHaveAttribute('data-phase', 'unknown');
    await expect(travel.getByRole('button')).toHaveCount(1);
    await travel.getByRole('button', {name: /結果を照会/}).press('Enter');
    await expect(travel).toHaveAttribute('data-phase', 'succeeded');
    await expect(memo).toHaveValue('処理結果を照会');
    expect(await summary()).toMatchObject({decisions: 1, inspections: 1});
    expect(errors).toEqual([]);
  });
}

native('a revoked decision is rejected by the service and recovery requires explicit authorization', async ({page}) => {
  const errors = watchDecisionErrors(page);
  const {base, travel, summary, memo} = await open(page);
  await memo.fill('承認に必要な証憑');
  expect((await page.request.put(base + 'revoke')).ok()).toBe(true);
  const denied = page.waitForResponse(r => r.status() === 403 && r.url().includes('/travel?action=approve'));
  await travel.getByRole('button', {name: /承認する/}).press('Enter');
  await denied;
  await expect(travel).toContainText('権限がありません');
  await expect(travel).toHaveAttribute('data-phase', 'review');
  await expect(travel.getByRole('status')).toBeFocused();
  await expect(travel.getByRole('button')).toHaveCount(1);
  expect(await summary()).toMatchObject({decisions: 0});
  expect((await page.request.put(base + 'grant')).ok()).toBe(true);
  await travel.getByRole('button', {name: '権限を再確認'}).press('Enter');
  const approve = travel.getByRole('button', {name: /承認する/});
  await expect(approve).toBeVisible();
  await expect(travel.locator('.evidence')).toBeFocused();
  await expect(memo).toHaveValue('承認に必要な証憑');
  expect(await summary()).toMatchObject({decisions: 0});
  await approve.click();
  await expect(travel).toHaveAttribute('data-phase', 'succeeded');
  expect(await summary()).toMatchObject({decisions: 1});
  expect(errors).toEqual([]);
});

for (const dense of [false, true]) {
  test((dense ? 'dense' : 'guided') + ' keeps local recovery and evidence readable at 320px and 200% in RTL', async ({page}) => {
    await page.setViewportSize({width: 320, height: 720});
    await page.emulateMedia({reducedMotion: 'reduce'});
    const {receipts, travel, memo} = await open(page);
    await page.addStyleTag({content: 'html {font-size: 200%}'});
    await page.locator('#rtl').click();
    if (dense) await page.locator('#dense').click();
    await expect(page.locator('main')).toHaveAttribute('data-ui-profile', dense ? 'dense' : 'guided');
    await memo.fill('添付資料');
    for (const english of [false, true]) {
      if (english) {
        await page.locator('#language').click();
        await expect(page.locator('main')).toHaveAttribute('lang', 'en-US');
        await expect(travel.getByRole('button', {name: 'Approve Fare request'})).toBeVisible();
        await expect(receipts).not.toContainText(/[ぁ-んァ-ン一-龯]/u);
        await expect(travel).not.toContainText(/[ぁ-んァ-ン一-龯]/u);
        await receipts.getByRole('button', {name: /Retry/}).click();
        await expect(receipts).toHaveAttribute('data-phase', 'unknown');
        await expect(receipts.getByRole('button', {name: /Check result/})).toBeVisible();
      }
      await expect(memo).toHaveValue('添付資料');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      expect(await page.locator('ui-execution-status button').evaluateAll(buttons =>
        buttons.every(button => button.scrollWidth <= button.clientWidth + 1))).toBe(true);
      const scan = await new AxeBuilder({page}).include('main').analyze();
      expect(scan.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([]);
    }
  });
}

test('both status labels keep measurable contrast during loading, approval and recovery', async ({page}) => {
  // Hold requests at the transport boundary so even short-lived states are
  // observable. The server still receives the real requests and generates the results.
  const gates = new Map(['run', 'approve', 'retry', 'inspect'].map(action => [action, Promise.withResolvers<void>()]));
  await page.route('**/fixture/execution/**', async route => {
    const action = new URL(route.request().url()).searchParams.get('action');
    if (action) await gates.get(action)?.promise;
    await route.continue();
  });
  const travel = page.locator('#travel'), receipts = page.locator('#receipts');
  const check = async (fare: string, documents: string) => {
    await expect(travel).toHaveAttribute('data-phase', fare);
    await expect(receipts).toHaveAttribute('data-phase', documents);
    const result = await new AxeBuilder({page}).include('ui-execution-status').withRules(['color-contrast']).analyze();
    const phase = fare + ' / ' + documents;
    expect(result.violations, phase).toEqual([]);
    expect(result.incomplete, phase).toEqual([]);
    const passed = result.passes.flatMap(rule => rule.nodes).filter(node => node.html.includes('role="status"'));
    expect(passed, phase).toHaveLength(2);
  };
  try {
    await page.goto('/catalog/execution', {waitUntil: 'domcontentloaded'});
    await check('running', 'running');
    gates.get('run')!.resolve();
    await check('review', 'partial');
    await travel.getByRole('button', {name: /承認する/}).click();
    await check('approving', 'partial');
    gates.get('approve')!.resolve();
    await check('succeeded', 'partial');
    await receipts.getByRole('button', {name: /再試行/}).click();
    await check('succeeded', 'retrying');
    gates.get('retry')!.resolve();
    await check('succeeded', 'unknown');
    await receipts.getByRole('button', {name: /結果を照会/}).click();
    await check('succeeded', 'checking');
    gates.get('inspect')!.resolve();
    await check('succeeded', 'succeeded');
  } finally {
    for (const gate of gates.values()) gate.resolve();
  }
});
