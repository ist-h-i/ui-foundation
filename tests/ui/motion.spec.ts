import AxeBuilder from '@axe-core/playwright';
import type { Locator, Page } from '@playwright/test';
import { expect, test } from './catalog-test';

const panel = 'ui-disclosure .ui-disclosure-viewport';
const row = (id: number) => '#applications > li[data-item-key="' + id + '"]';
const change = (page: Page, id: string) => page.locator('#' + id).dispatchEvent('click');
const frames = (page: Page, count = 3) => page.evaluate(async n => {
  for (let i = 0; i < n; i++) await new Promise(requestAnimationFrame);
}, count);
const idle = async (page: Page) => expect.poll(() => page.locator(panel + ', #applications > li')
  .evaluateAll(nodes => nodes.reduce((n, node) => n + node.getAnimations().length, 0))).toBe(0);
const movedOnce = async (page: Page) => {
  await expect(page.locator('#changes')).toHaveText('1');
  await expect(page.locator('#moves')).toHaveText('1');
  await expect(page.locator('#requests')).toHaveText('1');
  await expect(page.locator('#request')).toContainText('要求番号 1');
};
const open = async (page: Page) => {
  await page.goto('/catalog/motion');
  await expect(page.locator('#order')).toHaveText('1,2,3');
};
// A long profile time allows deterministic sampling of *real* WAAPI effects.
// Production timings and natural completion are exercised separately.
const slow = (page: Page) => page.addStyleTag({
  content: 'ui-disclosure, ui-sortable-list { --ui-motion-duration: 5s; --ui-motion-easing: ease-in-out; }',
});
async function sample(locator: Locator, fraction: number) {
  await expect.poll(() => locator.evaluate(e => e.getAnimations().length)).toBe(1);
  return locator.evaluate(async (e, offset) => {
    const animation = e.getAnimations()[0];
    animation.pause();
    await animation.ready;
    const effect = animation.effect as KeyframeEffect;
    const duration = Number(effect.getTiming().duration);
    animation.currentTime = offset * duration;
    const rect = e.getBoundingClientRect();
    return {height: rect.height, top: rect.top, duration, easing: effect.getTiming().easing,
      steps: effect.getKeyframes().length, start: effect.getKeyframes()[0].height};
  }, fraction);
}

test('native disclosure reverses at the painted height and returns focus before hiding an input', async ({page}) => {
  await open(page);
  await slow(page);
  const summary = page.locator('summary');
  const viewport = page.locator(panel);
  const note = page.locator('#note');
  await idle(page);
  await summary.press('Enter');
  const first = await sample(viewport, .4);
  expect(first.duration).toBe(5000);
  expect(first.easing).toBe('ease-in-out');
  expect(first.height).toBeGreaterThan(1);
  const natural = await page.locator('.ui-disclosure-content').evaluate(e => e.getBoundingClientRect().height);
  expect(first.height).toBeLessThan(natural);
  await expect(page.locator('#toggles')).toHaveText('1');
  await summary.press('Space');
  await expect(page.locator('details')).not.toHaveAttribute('open');
  await expect(viewport).toHaveAttribute('inert', '');
  const closing = await sample(viewport, .25);
  // Pixels remain visible during closing. A role-based client should already
  // see the same controls as a keyboard user can reach.
  const field = page.getByRole('textbox', {name: /担当者への補足/});
  await expect(field).toHaveCount(0);
  expect(Math.abs(parseFloat(String(closing.start)) - first.height)).toBeLessThan(1);
  expect(closing.height).toBeLessThan(first.height);
  expect(closing.height).toBeGreaterThan(0);
  await expect(page.locator('#toggles')).toHaveText('2');
  await summary.press('Enter');
  const resumed = await sample(viewport, .25);
  expect(Math.abs(parseFloat(String(resumed.start)) - closing.height)).toBeLessThan(1);
  await expect(page.locator('#toggles')).toHaveText('3');
  await expect(field).toHaveCount(1);
  await note.focus();
  await idle(page);
  await note.fill('金額を確認中');
  await change(page, 'external');
  await expect(summary).toBeFocused();
  await expect(page.locator('#toggles')).toHaveText('4');
  await page.emulateMedia({reducedMotion: 'reduce'});
  await idle(page);
  await expect(note).toBeHidden();
  await expect(page.locator('details')).not.toHaveAttribute('data-ui-reveal');
  await expect(viewport).not.toHaveAttribute('inert');
  await expect(viewport).not.toHaveAttribute('aria-hidden');
  await summary.press('Enter');
  await expect(note).toHaveValue('金額を確認中');
  await expect(page.locator('#toggles')).toHaveText('5');
  await idle(page);
});

test('spring and inertia use the profile time, settle naturally and never commit business state', async ({page}) => {
  await open(page);
  await change(page, 'physical');
  await slow(page);
  await page.locator('summary').press('Enter');
  const spring = await sample(page.locator(panel), .35);
  expect(spring.steps).toBeGreaterThan(2);
  expect(spring.height).toBeGreaterThan(await page.locator('.ui-disclosure-content').evaluate(e => e.getBoundingClientRect().height));
  await change(page, 'rotate');
  const coast = await sample(page.locator(row(1)), .5);
  expect(coast.steps).toBeGreaterThan(2);
  expect(coast.duration).toBe(5000);
  const distances = await page.locator(row(1)).evaluate(el =>
    (el.getAnimations()[0].effect as KeyframeEffect).getKeyframes().map(k => Math.abs(parseFloat(String(k.translate).split(' ')[1] ?? '0'))));
  expect(distances[0]).toBeGreaterThan(1);
  expect(distances.at(-1)).toBe(0);
  expect(distances.every((d, i) => !i || d <= distances[i - 1])).toBe(true);
  await change(page, 'motion');
  await idle(page);
  await expect(page.locator('#order')).toHaveText('2,3,1');
  await expect(page.locator('#moves')).toHaveText('0');
  await expect(page.locator('#changes')).toHaveText('0');
  await page.reload();
  await change(page, 'physical');
  await page.locator('summary').press('Enter');
  await change(page, 'rotate');
  await frames(page);
  await idle(page);
  await expect(page.locator('#note')).toBeVisible();
  await expect(page.locator('#order')).toHaveText('2,3,1');
  await expect(page.locator('#request')).toHaveCount(0);
});

test('a keyed reorder keeps the editor and takes over from each visible row position', async ({page}) => {
  await open(page);
  await slow(page);
  const first = page.locator(row(1));
  const field = first.locator('input');
  await field.fill('一時保存は未確認');
  await field.evaluate((input: HTMLInputElement) => input.setSelectionRange(2, 5));
  const original = await first.elementHandle();
  const before = await first.evaluate(e => e.getBoundingClientRect().top);
  await change(page, 'rotate');
  await expect(page.locator('#order')).toHaveText('2,3,1');
  const inFlight = await sample(first, .4);
  expect(inFlight.top).toBeGreaterThan(before + 1);
  expect(await first.evaluate((current, old) => current === old, original)).toBe(true);
  await expect(field).toBeFocused();
  await change(page, 'reset');
  await expect(page.locator('#order')).toHaveText('1,2,3');
  const start = await sample(first, 0);
  expect(Math.abs(start.top - inFlight.top)).toBeLessThan(1);
  await page.emulateMedia({reducedMotion: 'reduce'});
  await idle(page);
  expect(Math.abs(await first.evaluate(e => e.getBoundingClientRect().top) - before)).toBeLessThan(1);
  await change(page, 'rtl');
  await change(page, 'dense');
  await change(page, 'rotate');
  await expect(page.locator('#order')).toHaveText('2,3,1');
  await idle(page);
  await expect(field).toBeFocused();
  await expect(field).toHaveValue('一時保存は未確認');
  expect(await field.evaluate((i: HTMLInputElement) => [i.selectionStart, i.selectionEnd])).toEqual([2, 5]);
  await expect(page.locator('#moves')).toHaveText('0');
});

test('a keyboard preview can return or commit once and preserves an outstanding request', async ({page}) => {
  await open(page);
  await slow(page);
  const first = page.locator(row(1));
  const handle = first.locator('button').first();
  await handle.press('Enter');
  await handle.press('End');
  await expect(handle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#order')).toHaveText('1,2,3');
  await handle.press('Escape');
  await sample(first, .35);
  await expect(page.locator('#moves')).toHaveText('0');
  await expect(page.locator('#changes')).toHaveText('0');
  await expect(handle).toBeFocused();
  await handle.press('Enter');
  await idle(page);
  await handle.press('ArrowDown');
  await handle.press('Enter');
  await expect(page.locator('#order')).toHaveText('2,1,3');
  await movedOnce(page);
  await change(page, 'external');
  await sample(page.locator(panel), .3);
  await change(page, 'dense');
  await change(page, 'rtl');
  await page.emulateMedia({reducedMotion: 'reduce'});
  await change(page, 'external');
  await expect(page.locator('details')).not.toHaveAttribute('open');
  await idle(page);
  await movedOnce(page);
});

test('row removal, explicit disable and destruction clean pending moves without emitting', async ({page}) => {
  await open(page);
  await slow(page);
  const first = page.locator(row(1));
  await first.locator('button').last().press('Enter');
  await expect(page.locator('#order')).toHaveText('2,1,3');
  await sample(first, .25);
  await movedOnce(page);
  await change(page, 'reset');
  await change(page, 'rotate');
  await sample(first, .15);
  const removed = await first.elementHandle();
  await change(page, 'remove');
  await expect(first).toHaveCount(0);
  expect(await removed!.evaluate(node => node.getAnimations().length)).toBe(0);
  await change(page, 'motion');
  await idle(page);
  await change(page, 'reset');
  await change(page, 'motion');
  await change(page, 'rotate');
  await change(page, 'external');
  await sample(first, .25);
  await sample(page.locator(panel), .25);
  const animations = await page.evaluateHandle(() => document.getAnimations());
  await change(page, 'mount');
  await expect(page.locator('ui-sortable-list')).toHaveCount(0);
  await frames(page);
  expect(await animations.evaluate(list => list.every(a => a.playState === 'idle'))).toBe(true);
  await change(page, 'mount');
  await expect(page.locator('#order')).toHaveText('2,3,1');
  await idle(page);
  await movedOnce(page);
});

test('motion is optional under disabled preferences, invalid timing or unavailable browser features', async ({page}) => {
  await page.addInitScript(() => { Object.defineProperty(Element.prototype, 'animate', {value: undefined}); });
  await open(page);
  await page.locator('summary').press('Enter');
  await expect(page.locator('#note')).toBeVisible();
  await page.locator(row(1)).locator('button').last().press('Enter');
  await movedOnce(page);
  await expect(page.locator('#order')).toHaveText('2,1,3');
  await expect(page.locator('details')).not.toHaveAttribute('data-ui-reveal');
  await idle(page);
});

test('invalid or zero timing and a partially rejected effect batch leave the committed result usable', async ({page}) => {
  await open(page);
  for (const duration of ['invalid', '0ms']) {
    const style = await page.addStyleTag({content: 'ui-disclosure,ui-sortable-list{--ui-motion-duration:'+duration+'}'});
    await page.locator('summary').press('Enter');
    await page.locator('#rotate').press('Enter');
    await frames(page);
    await idle(page);
    await expect(page.locator('details')).not.toHaveAttribute('data-ui-reveal');
    await style.evaluate(node => node.parentNode?.removeChild(node));
  }
  await slow(page);
  await page.locator(row(2)).evaluate(node => {
    Object.defineProperty(node, 'animate', {value: () => { throw new Error('Unsupported keyframe'); }});
  });
  await change(page, 'rotate');
  await expect(page.locator('#order')).toHaveText('1,2,3');
  await idle(page);
  await expect(page.locator('#changes')).toHaveText('0');
  await expect(page.locator('#request')).toHaveCount(0);
});

async function drag(page: Page, interruption?: 'escape' | 'capture' | 'cancel' | 'reorder') {
  const handle = page.locator(row(1)).locator('button').first();
  await handle.scrollIntoViewIfNeeded();
  const start = (await handle.boundingBox())!;
  const target = (await page.locator(row(2)).boundingBox())!;
  await handle.evaluate(e => e.addEventListener('pointerdown', (p: Event) => {
    document.documentElement.dataset.pointerId = String((p as PointerEvent).pointerId);
  }, {once: true}));
  const x = start.x + start.width / 2;
  await page.mouse.move(x, start.y + start.height / 2);
  await page.mouse.down();
  try {
    await page.mouse.move(x, target.y + target.height * .65, {steps: 14});
    await expect(page.locator('.cdk-drag-preview')).toHaveCount(1);
    if (interruption === 'escape') await page.keyboard.press('Escape');
    if (interruption === 'reorder') {
      await change(page, 'rotate');
      await expect(page.locator('#order')).toHaveText('2,3,1');
      await frames(page);
    }
    if (interruption === 'capture' || interruption === 'cancel') {
      // CDK uses mouse events. Reproduce a lost capture or pointer cancellation
      // during that real drag with the same pointer ID, before native mouseup.
      await page.evaluate(type => {
        const pointerId = Number(document.documentElement.dataset.pointerId);
        if (!Number.isFinite(pointerId)) throw Error('Pointer did not start on the handle');
        document.dispatchEvent(new PointerEvent(type, {pointerId, buttons: 1, bubbles: true}));
      }, interruption === 'capture' ? 'lostpointercapture' : 'pointercancel');
    }
  } finally { await page.mouse.up(); }
  await expect(page.locator('.cdk-drag-preview')).toHaveCount(0);
  await frames(page);
}

test('Escape and loss of a pointer return the preview, then a genuine drop commits once', async ({page}) => {
  await open(page);
  await slow(page);
  for (const interruption of ['escape','capture','cancel'] as const) {
    await drag(page, interruption);
    await expect(page.locator('#order')).toHaveText('1,2,3');
    await expect(page.locator('#changes')).toHaveText('0');
    await expect(page.locator('#moves')).toHaveText('0');
    await sample(page.locator(row(1)), .5);
    await page.emulateMedia({reducedMotion:'reduce'});
    await idle(page);
    await page.emulateMedia({reducedMotion:'no-preference'});
  }
  await drag(page);
  await expect(page.locator('#order')).toHaveText('2,1,3');
  await movedOnce(page);
  await page.emulateMedia({reducedMotion:'reduce'});
  await idle(page);
  await movedOnce(page);
});

test('a hidden page and a later completion from the old run cannot overwrite the new order', async ({page}) => {
  await open(page);
  await slow(page);
  // Keep the viewport over the animated content when sampling a stretched
  // five-second profile. Scrolling to a control below it triggers scroll anchoring.
  await change(page, 'rotate');
  await change(page, 'external');
  await sample(page.locator(row(1)), .5);
  await sample(page.locator(panel), .5);
  const completeOld = await page.evaluateHandle(() => {
    const handlers = Array.from(document.querySelectorAll('#applications > li')).flatMap(row =>
      row.getAnimations().map(a => a.onfinish?.bind(a)));
    return () => handlers.forEach(handler => handler?.(new AnimationPlaybackEvent('finish')));
  });
  // Dispatch the persisted-page lifecycle signal without navigating to a server.
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', {persisted:true})));
  await idle(page);
  await expect(page.locator('#order')).toHaveText('2,3,1');
  await expect(page.locator('#note')).toBeVisible();
  await change(page, 'reset');
  await sample(page.locator(row(1)), .35);
  await completeOld.evaluate(finish => finish());
  await expect(page.locator('ui-sortable-list')).toHaveAttribute('data-ui-moving');
  await sample(page.locator(row(1)), .6);
  await page.emulateMedia({reducedMotion:'reduce'});
  await idle(page);
  await expect(page.locator('#order')).toHaveText('1,2,3');
  await expect(page.locator('#changes')).toHaveText('0');
  await expect(page.locator('#moves')).toHaveText('0');
  await expect(page.locator('#requests')).toHaveText('0');
  await expect(page.locator('#toggles')).toHaveText('1');
});

test('RTL horizontal movement uses logical keys and preserves the active field after profile changes', async ({page}) => {
  await open(page);
  await page.locator('#horizontal').press('Enter');
  await page.locator('#rtl').press('Enter');
  await page.locator('#dense').press('Enter');
  await frames(page);
  const handle = page.locator(row(1)).locator('button').first();
  await handle.press('Enter');
  await handle.press('ArrowLeft');
  await handle.press('Enter');
  await expect(page.locator('#order')).toHaveText('2,1,3');
  await expect(handle).toBeFocused();
  await movedOnce(page);
  const field = page.locator(row(1)).locator('input');
  await field.fill('確認メモ');
  await change(page, 'dense');
  await change(page, 'rtl');
  await frames(page);
  await expect(field).toBeFocused();
  await expect(field).toHaveValue('確認メモ');
});

test('closed fields are outside the focus order, and both profiles work at 320px and 200% text', async ({page}) => {
  await page.setViewportSize({width:320,height:900});
  await open(page);
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const dense of [false,true]) {
    if (dense) { await change(page,'dense'); await change(page,'rtl'); }
    await frames(page);
    const summary = page.locator('summary');
    const toggles = page.locator('#toggles');
    const offset = dense ? 4 : 0;
    const ratio = await summary.evaluate(e => {
      const root = document.documentElement;
      root.style.fontSize = '';
      const before = parseFloat(getComputedStyle(e).fontSize);
      root.style.fontSize = '200%';
      return parseFloat(getComputedStyle(e).fontSize) / before;
    });
    expect(ratio).toBeCloseTo(2, 2);
    await summary.press('Enter');
    await expect(page.locator('#note')).toBeVisible();
    await expect(toggles).toHaveText(String(offset + 1));
    await page.locator('#note').fill('下書きを確認中');
    await expect(page.locator('#note')).toBeFocused();
    await change(page,'external');
    await expect(page.locator('details')).not.toHaveAttribute('open');
    await expect(toggles).toHaveText(String(offset + 2));
    await expect(summary).toBeFocused();
    await expect(page.locator('#note')).toBeHidden();
    await summary.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('.ui-disclosure-content'))).toBe(false);
    await summary.press('Enter');
    await expect(toggles).toHaveText(String(offset + 3));
    await expect(page.locator('#note')).toBeVisible();
    await expect(page.locator('#note')).toHaveValue('下書きを確認中');
    await frames(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const violations = (await new AxeBuilder({page}).analyze()).violations;
    expect(violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([]);
    await summary.press('Space');
    await expect(toggles).toHaveText(String(offset + 4));
    await expect(page.locator('#note')).toBeHidden();
  }
});

for (const timing of ['before', 'during'] as const) {
  test('closing a focused memo ' + timing + ' native toggle delivery preserves the draft', async ({page}) => {
    await open(page);
    await page.emulateMedia({reducedMotion:'reduce'});
    const details = page.locator('details');
    const summary = details.locator('summary');
    const note = page.locator('#note');
    for (const command of ['external', 'close-inside']) {
      // In either order the user can already reach the field. Do not wait for
      // Angular's next render before directing the second action to the catalog.
      const focused = await page.evaluate(({timing, command}) => {
        const details = document.querySelector('details')!;
        const note = document.querySelector<HTMLInputElement>('#note')!;
        return new Promise<boolean>(resolve => {
          const close = () => {
            note.focus();
            const active = document.activeElement === note;
            note.value = '確認中 ' + command;
            note.dispatchEvent(new Event('input', {bubbles: true}));
            document.getElementById(command)!.click();
            resolve(active);
          };
          if (timing === 'during') details.addEventListener('toggle', close, {once:true});
          details.querySelector('summary')!.click();
          if (timing === 'before') close();
        });
      }, {timing, command});
      expect(focused).toBe(true);
      await expect(details).not.toHaveAttribute('open');
      await expect(summary).toBeFocused();
      await expect(note).toBeHidden();
      // Native toggles can coalesce within a task. Verify synchronization by
      // opening again via the controlled input, then closing from the summary.
      await change(page, 'external');
      await expect(note).toBeVisible();
      await expect(note).toHaveValue('確認中 ' + command);
      await summary.press('Space');
      await expect(note).toBeHidden();
      await frames(page);
    }
  });
}

test('spring closure stops at zero, and changing the content height releases the viewport', async ({page}) => {
  await open(page);
  await slow(page);
  await change(page, 'physical');
  await frames(page);
  const viewport = page.locator(panel);
  await change(page, 'external');
  await sample(viewport, .9);
  // Change the content while the parent is still playing. A finished effect
  // must not leave a stale pixel height or an invisible focused editor.
  await page.locator('.ui-disclosure-content').evaluate(el => {
    el.append(document.createTextNode('担当者からの追記'.repeat(60)));
  });
  await idle(page);
  await expect(page.locator('details')).not.toHaveAttribute('data-ui-reveal');
  const natural = await viewport.evaluate(e => e.firstElementChild!.getBoundingClientRect().height);
  expect(Math.abs(await viewport.evaluate(e => e.getBoundingClientRect().height) - natural)).toBeLessThan(1);
  await change(page, 'external');
  const closed = await sample(viewport, .7);
  expect(closed.height).toBe(0);
  const heights = await viewport.evaluate(e =>
    (e.getAnimations()[0].effect as KeyframeEffect).getKeyframes().map(frame => parseFloat(String(frame.height))));
  expect(heights[0]).toBeGreaterThan(1);
  expect(heights.at(-1)).toBe(0);
  expect(heights.every((height, i) => height >= 0 && (!i || height <= heights[i - 1]))).toBe(true);
  await change(page, 'motion');
  await expect(viewport).not.toHaveAttribute('inert');
  await expect(page.locator('#note')).toBeHidden();
});

test.describe('emulated touch', () => {
  test.use({hasTouch: true, viewport: {width: 850, height: 980}});
  test('touch activation can reverse a panel and reposition a retained row', async ({page, browserName}) => {
    await open(page);
    const summary = page.locator('summary');
    await summary.tap();
    await expect(page.locator('#note')).toBeVisible();
    await page.locator('#note').fill('入力済み');
    await summary.tap();
    await expect(page.locator('#note')).toBeHidden();
    await summary.tap();
    await expect(page.locator('#note')).toHaveValue('入力済み');
    await page.emulateMedia({reducedMotion:'reduce'});
    await idle(page);
    const down = page.locator(row(1)).locator('button').last();
    await down.tap();
    await expect(page.locator('#order')).toHaveText('2,1,3');
    await movedOnce(page);
    if (browserName !== 'chromium') return;

    // Chromium also supports browser-level touch injection for CDK's drag
    // delay and touchcancel. Taps above run in every engine.
    const cdp = await page.context().newCDPSession(page);
    try {
      for (const termination of ['touchCancel', 'touchEnd'] as const) {
        const handle = page.locator(row(1)).locator('button').first();
        await handle.scrollIntoViewIfNeeded();
        const start = (await handle.boundingBox())!;
        const target = (await page.locator(row(2)).boundingBox())!;
        const x = start.x + start.width / 2;
        const y = start.y + start.height / 2;
        await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x,y}]});
        // CDK intentionally ignores a gesture started during the 150ms hold.
        await page.waitForTimeout(200);
        for (let i = 1; i <= 8; i++) {
          await cdp.send('Input.dispatchTouchEvent', {
            type:'touchMove', touchPoints:[{x, y: y + (target.y + target.height * .35 - y) * i / 8}],
          });
        }
        await expect(page.locator('.cdk-drag-preview')).toHaveCount(1);
        await cdp.send('Input.dispatchTouchEvent', {type:termination, touchPoints:[]});
        await expect(page.locator('.cdk-drag-preview')).toHaveCount(0);
        await frames(page);
        if (termination === 'touchCancel') {
          await expect(page.locator('#order')).toHaveText('2,1,3');
          await movedOnce(page);
        } else {
          await expect(page.locator('#order')).toHaveText('1,2,3');
          await expect(page.locator('#changes')).toHaveText('2');
          await expect(page.locator('#moves')).toHaveText('2');
        }
      }
    } finally {
      await cdp.detach();
    }
  });
});

test('the focused editor stays visible and hit-testable when two moving rows cross', async ({page}) => {
  await open(page);
  await page.emulateMedia({reducedMotion: 'reduce'});
  const first = page.locator(row(1));
  await first.locator('button').last().press('Enter');
  await expect(page.locator('#order')).toHaveText('2,1,3');
  await idle(page);
  const editor = first.locator('input');
  await editor.fill('提出前');
  await slow(page);
  await page.emulateMedia({reducedMotion: 'no-preference'});
  await change(page, 'reset');
  await expect(page.locator('#order')).toHaveText('1,2,3');
  await sample(first, .5);
  await sample(page.locator(row(2)), .5);
  await expect(editor).toBeFocused();
  expect(await editor.evaluate(e => {
    const box = e.getBoundingClientRect();
    return document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) === e;
  })).toBe(true);
  await page.emulateMedia({reducedMotion: 'reduce'});
  await idle(page);
  await expect(page.locator('ui-sortable-list')).not.toHaveAttribute('data-ui-moving');
  await expect(editor).toHaveValue('提出前');
  await movedOnce(page);
});

test('a tall disclosure keeps the bounce proportional to the screen and settles at the measured height', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await open(page);
  await slow(page);
  await change(page, 'physical');
  await page.addStyleTag({content: '.ui-disclosure-content { min-block-size: 3662px; }'});
  await frames(page);
  await page.locator('summary').press('Enter');
  const viewport = page.locator(panel);
  const peak = await sample(viewport, .35);
  const full = await page.locator('.ui-disclosure-content').evaluate(e => e.getBoundingClientRect().height);
  expect(full).toBeGreaterThanOrEqual(3662);
  expect(peak.height).toBeGreaterThan(full);
  expect(peak.height - full).toBeLessThan(844 * .06);
  const penultimate = await sample(viewport, 47 / 48);
  await viewport.evaluate(el => el.getAnimations()[0].finish());
  await idle(page);
  const settled = await viewport.evaluate(e => e.getBoundingClientRect().height);
  expect(Math.abs(penultimate.height - settled)).toBeLessThan(.25);
  expect(settled).toBe(full);
});

test('narrow vertical rows leave long projected descriptions readable above the actions', async ({page}) => {
  await page.setViewportSize({width:390, height:844});
  await open(page);
  const item = page.locator(row(1));
  const content = item.locator('.ui-sortable-content');
  await content.evaluate(e => {
    const text = document.createElement('span');
    text.textContent = '入口画面で申請の説明と必要な添付書類の内容を確認してください。';
    e.append(text);
  });
  for (const dense of [false,true]) {
    if (dense) { await page.locator('#dense').press('Enter'); await page.locator('#rtl').press('Enter'); }
    await frames(page);
    const box = (await content.boundingBox())!;
    const actions = (await item.locator('.ui-sortable-actions').boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(actions.y);
    expect(await content.evaluate(e => e.scrollWidth <= e.clientWidth)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }
});

test('a field focused in the opening task is immediately reachable', async ({page}) => {
  await open(page);
  await slow(page);
  await page.evaluate(() => {
    document.querySelector('summary')!.click();
    document.getElementById('note')!.focus();
  });
  await frames(page);
  const note = page.locator('#note');
  await expect(note).toBeFocused();
  const bounds = (await page.locator(panel).boundingBox())!;
  const input = (await note.boundingBox())!;
  expect(input.y + input.height).toBeLessThanOrEqual(bounds.y + bounds.height);
  await expect(page.locator('details')).not.toHaveAttribute('data-ui-reveal');
  await idle(page);
});

test('removing the dragged row frees keyboard and button operations on the surviving list', async ({page}) => {
  await open(page);
  const handle = page.locator(row(3)).locator('button').first();
  await handle.scrollIntoViewIfNeeded();
  const start = (await handle.boundingBox())!;
  const target = (await page.locator(row(2)).boundingBox())!;
  const x = start.x + start.width / 2;
  await page.mouse.move(x, start.y + start.height / 2);
  await page.mouse.down();
  try {
    await page.mouse.move(x, target.y + target.height * .3, {steps: 12});
    await expect(page.locator('.cdk-drag-preview')).toHaveCount(1);
    await change(page, 'remove');
    await expect(page.locator('.cdk-drag-preview')).toHaveCount(0);
  } finally { await page.mouse.up(); }
  await expect(page.locator('#order')).toHaveText('1,2');
  await expect(page.locator('#moves')).toHaveText('0');
  await expect(page.locator('#requests')).toHaveText('0');
  const survivor = page.locator(row(1)).locator('button').first();
  await survivor.press('Enter');
  await expect(survivor).toHaveAttribute('aria-pressed', 'true');
  await survivor.press('ArrowDown');
  await survivor.press('Enter');
  await expect(page.locator('#order')).toHaveText('2,1');
  await movedOnce(page);
  // The keyboard commit can still be animating if both keys land in one
  // frame. Let it finish before measuring the reverse move from the button.
  await idle(page);
  await slow(page);
  await page.locator(row(2)).locator('button').last().press('Enter');
  await expect(page.locator('#order')).toHaveText('1,2');
  expect((await sample(page.locator(row(2)), .4)).duration).toBe(5000);
  await expect(page.locator('#changes')).toHaveText('2');
  await expect(page.locator('#moves')).toHaveText('2');
  await expect(page.locator('#requests')).toHaveText('2');
});

test('a press on a moving handle holds its painted position until the click starts a draft', async ({page}) => {
  await open(page);
  await slow(page);
  await change(page, 'rotate');
  await expect(page.locator('#order')).toHaveText('2,3,1');
  const first = page.locator(row(1));
  const handle = first.locator('button').first();
  // Freeze playback near its start so that a premature reset puts a
  // different row at the pointer coordinates regardless of machine load.
  for (const id of [1, 2, 3]) await sample(page.locator(row(id)), .02);
  const position = (await handle.boundingBox())!;
  await page.mouse.click(position.x + position.width / 2, position.y + position.height / 2);
  await expect(handle).toHaveAttribute('aria-pressed', 'true');
  await idle(page);
  await handle.press('Escape');
  await expect(page.locator('#moves')).toHaveText('0');
  await expect(page.locator('#requests')).toHaveText('0');
});

test('pressing a running row holds motion only during contact and releases it on pointerup', async ({page}) => {
  await open(page);
  await page.addStyleTag({content:'ui-sortable-list {--ui-motion-duration:30s;--ui-motion-easing:linear}'});
  await change(page, 'rotate');
  const first = page.locator(row(1));
  await expect.poll(() => first.evaluate(e => e.getAnimations()[0]?.playState)).toBe('running');
  const box = (await first.locator('input').boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  try {
    await expect.poll(() => first.evaluate(e => e.getAnimations()[0]?.playState)).toBe('paused');
    const start = (await first.boundingBox())!;
    await frames(page, 4);
    expect(Math.abs((await first.boundingBox())!.y - start.y)).toBeLessThan(1);
  } finally { await page.mouse.up(); }
  await expect.poll(() => first.evaluate(e => e.getAnimations()[0]?.playState)).toBe('running');
  await page.emulateMedia({reducedMotion:'reduce'});
  await idle(page);
  await expect(page.locator('#moves')).toHaveText('0');
  await expect(page.locator('#requests')).toHaveText('0');
});

test('reopening mid-close accepts synchronous focus through both native and input changes', async ({page}) => {
  await open(page);
  await slow(page);
  const summary = page.locator('summary');
  const viewport = page.locator(panel);
  const note = page.locator('#note');
  await summary.press('Enter');
  await note.fill('承認待ち');
  await expect(page.locator('#toggles')).toHaveText('1');
  for (const viaInput of [false, true]) {
    await change(page, 'external');
    await expect(page.locator('#toggles')).toHaveText(viaInput ? '4' : '2');
    await expect(summary).toBeFocused();
    await expect(viewport).toHaveAttribute('inert', '');
    await sample(viewport, .35);
    // A cancelled activation must leave the closing fields unreachable.
    await summary.evaluate(button => {
      button.addEventListener('click', event => event.preventDefault(), {once: true});
      (button as HTMLElement).click();
    });
    await expect(viewport).toHaveAttribute('inert', '');
    await expect(viewport).toHaveAttribute('aria-hidden', 'true');
    expect(await page.evaluate(input => {
      if (input) {
        type Fixture = {expanded: {set(open: boolean): void}};
        const {ng} = globalThis as unknown as {ng: {getComponent(el: Element): Fixture; applyChanges(instance: Fixture): void}};
        const instance = ng.getComponent(document.querySelector('fixture-app')!);
        instance.expanded.set(true);
        ng.applyChanges(instance);
      } else document.querySelector('summary')!.click();
      const field = document.getElementById('note')!;
      field.focus();
      return document.activeElement === field && !field.closest('[aria-hidden="true"]');
    }, viaInput)).toBe(true);
    await idle(page);
    await expect(note).toBeFocused();
    await expect(note).toHaveValue('承認待ち');
    await expect(page.locator('#toggles')).toHaveText(viaInput ? '5' : '3');
    await expect(viewport).not.toHaveAttribute('inert');
    await expect(page.locator('details')).not.toHaveAttribute('data-ui-reveal');
  }
});

test('a running handle stays at its exact contact position through the next frame', async ({page}) => {
  await open(page);
  const first = page.locator(row(1));
  const handle = first.locator('button').first();
  // Slow only the approach so the real pointer can target a running row.
  // Restore the profile rate in document capture, before the list sees contact.
  await page.locator('ui-sortable-list').evaluate(list => {
    const rows = Array.from(list.querySelectorAll('#applications > li'));
    const observer = new MutationObserver(() => {
      observer.disconnect();
      const effects = rows.flatMap(r => r.getAnimations());
      for (const effect of effects) effect.playbackRate = .001;
      document.addEventListener('pointerdown', () => {
        // Measure the hit-tested position before changing the test clock.
        // WebKit can resample the geometry during a playbackRate assignment.
        list.setAttribute('data-contact-top', String(rows[0].getBoundingClientRect().top));
        list.setAttribute('data-contact-time', String(effects[0].currentTime));
        for (const effect of effects) effect.playbackRate = 1;
      }, {once:true, capture:true});
    });
    observer.observe(list, {attributes:true, attributeFilter:['data-ui-moving']});
  });
  await change(page, 'rotate');
  await expect.poll(() => first.evaluate(e => e.getAnimations()[0]?.playState)).toBe('running');
  const position = (await handle.boundingBox())!;
  await page.mouse.move(position.x + position.width / 2, position.y + position.height / 2);
  await page.mouse.down();
  try {
    await expect.poll(() => first.evaluate(e => e.getAnimations()[0]?.playState)).toBe('paused');
    const pause = await first.evaluate(async e => {
      const effect = e.getAnimations()[0];
      await effect.ready;
      const list = e.closest('ui-sortable-list')!;
      return {initial: Number(list.getAttribute('data-contact-top')), top: e.getBoundingClientRect().top,
        elapsed: Number(effect.currentTime) - Number(list.getAttribute('data-contact-time')),
        duration: effect.effect!.getTiming().duration};
    });
    expect(pause.duration).toBe(180);
    expect(Math.abs(pause.elapsed)).toBeLessThan(.1);
    expect(Math.abs(pause.top - pause.initial)).toBeLessThan(.5);
  } finally { await page.mouse.up(); }
  await expect(handle).toHaveAttribute('aria-pressed', 'true');
  await handle.press('Escape');
  await idle(page);
  await expect(page.locator('#moves')).toHaveText('0');
  await expect(page.locator('#requests')).toHaveText('0');
});

test('cancelling a draft keeps the projected editor, selection and any outside focus', async ({page}) => {
  await open(page);
  const first = page.locator(row(1));
  const handle = first.locator('button').first();
  const field = first.locator('input');
  for (const motion of [true, false]) {
    if (!motion) await change(page, 'motion');
    await handle.press('Enter');
    await handle.press('End');
    await expect(page.locator('#applications > li').last()).toHaveAttribute('data-item-key', '1');
    await field.fill('入力途中のメモ');
    await field.evaluate((el: HTMLInputElement) => el.setSelectionRange(1, 3));
    await page.keyboard.press('Escape');
    await expect(page.locator('#applications > li').first()).toHaveAttribute('data-item-key', '1');
    await idle(page);
    await expect(field).toBeFocused();
    await expect(field).toHaveValue('入力途中のメモ');
    expect(await field.evaluate((el: HTMLInputElement) => [el.selectionStart, el.selectionEnd])).toEqual([1, 3]);
    await expect(handle).toHaveAttribute('aria-pressed', 'false');
  }
  await handle.press('Enter');
  await handle.press('End');
  const outside = page.locator('#dense');
  await outside.focus();
  await change(page, 'rotate');
  await expect(handle).toHaveAttribute('aria-pressed', 'false');
  await expect(outside).toBeFocused();
  await expect(page.locator('#changes, #moves, #requests')).toHaveText(['0', '0', '0']);
});

// The second rotation would detach row 2 and only move row 1's neighbours.
for (const key of [1, 2]) test('a replacement order during a press keeps the handle on row ' + key, async ({page}) => {
  await open(page);
  await page.addStyleTag({content:'ui-sortable-list {--ui-motion-duration:30s;--ui-motion-easing:linear}'});
  await change(page, 'rotate');
  const first = page.locator(row(key));
  const handle = first.locator('button').first();
  await expect.poll(() => first.evaluate(e => e.getAnimations()[0]?.playState)).toBe('running');
  const box = (await handle.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  try {
    await expect.poll(() => first.evaluate(e => e.getAnimations()[0]?.playState)).toBe('paused');
    const contact = (await handle.boundingBox())!;
    await change(page, 'rotate');
    await expect(page.locator('#order')).toHaveText('3,1,2');
    await frames(page, 4);
    expect(await first.evaluate(e => e.getAnimations()[0]?.playState)).toBe('paused');
    expect(Math.abs((await handle.boundingBox())!.y - contact.y)).toBeLessThan(1);
  } finally { await page.mouse.up(); }
  await expect(handle).toHaveAttribute('aria-pressed', 'true');
  await idle(page);
  await handle.press('Escape');
  await expect(page.locator('#changes, #moves, #requests')).toHaveText(['0', '0', '0']);
  await change(page, 'rotate');
  await expect.poll(() => first.evaluate(e => e.getAnimations()[0]?.playState)).toBe('running');
  await page.emulateMedia({reducedMotion:'reduce'});
  await idle(page);
});

test('the control below the list keeps keyboard focus when the panel opens above it at profile speed', async ({page}) => {
  await open(page);
  await page.setViewportSize({width: 1050, height: 540});
  const control = page.locator('#external');
  const starts = await page.locator(panel).evaluateHandle(node => {
    const animate = node.animate.bind(node);
    const runs: boolean[] = [];
    node.animate = (...args) => {
      runs.push(node.closest('details')!.open);
      return animate(...args);
    };
    return runs;
  });
  await control.scrollIntoViewIfNeeded();
  await expect(page.locator('summary')).not.toBeInViewport();
  await control.press('Enter');
  await expect(page.locator('details')).toHaveAttribute('open');
  await idle(page);
  await expect(control).toBeFocused();
  await expect(control).toBeInViewport();
  await expect(page.locator('#note')).toBeVisible();
  await control.press('Enter');
  await expect(page.locator('details')).not.toHaveAttribute('open');
  await idle(page);
  await expect(control).toBeFocused();
  await expect(control).toBeInViewport();
  await expect(page.locator('#note')).toBeHidden();
  await expect(page.locator('#toggles')).toHaveText('2');
  expect(await starts.jsonValue()).toEqual([]);
  // The same panel should still animate once the user scrolls back to it.
  const summary = page.locator('summary');
  await summary.scrollIntoViewIfNeeded();
  await summary.press('Enter');
  await expect.poll(() => starts.jsonValue()).toEqual([true]);
  await idle(page);
  await expect(summary).toBeFocused();
});

test('a reordered drag source reconciles after release and the next button moves the correct row', async ({page}) => {
  await open(page);
  const visible = () => page.locator('#applications > li').evaluateAll(rows =>
    rows.map(element => element.getAttribute('data-item-key')).join(','));
  await drag(page, 'reorder');
  await idle(page);
  await expect(page.locator('#order')).toHaveText('2,3,1');
  expect(await visible()).toBe('2,3,1');
  await expect(page.locator('#changes, #moves, #requests')).toHaveText(['0', '0', '0']);
  await page.locator(row(2)).locator('button').last().press('Enter');
  await expect(page.locator('#order')).toHaveText('3,2,1');
  await idle(page);
  expect(await visible()).toBe('3,2,1');
  await movedOnce(page);
});

test('pressing a move button before an external reorder never moves a different item', async ({page}) => {
  await open(page);
  // Initially row 2 has index 1. After a rotation, its move down is 0 → 1.
  const button = page.locator(row(2)).locator('button').last();
  await button.scrollIntoViewIfNeeded();
  const rect = (await button.boundingBox())!;
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
  await page.mouse.down();
  try {
    await change(page, 'rotate');
    await expect(page.locator('#order')).toHaveText('2,3,1');
    await frames(page, 4);
  } finally { await page.mouse.up(); }
  await expect(page.locator('#order')).toHaveText('3,2,1');
  await idle(page);
  await movedOnce(page);
});

test('releasing an editor after a replacement order keeps its value and caret', async ({page}) => {
  await open(page);
  const field = page.locator(row(1)).locator('input');
  await field.fill('編集中の申請');
  const rect = (await field.boundingBox())!;
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
  await page.mouse.down();
  try {
    await change(page, 'rotate');
    await expect(page.locator('#order')).toHaveText('2,3,1');
    await expect(field).toBeFocused();
  } finally { await page.mouse.up(); }
  await expect(page.locator('#applications > li').last()).toHaveAttribute('data-item-key','1');
  await idle(page);
  await expect(field).toBeFocused();
  await expect(field).toHaveValue('編集中の申請');
  expect(await field.evaluate((el: HTMLInputElement) => [el.selectionStart, el.selectionEnd])).toEqual([6, 6]);
  await expect(page.locator('#changes, #moves, #requests')).toHaveText(['0', '0', '0']);
});

const renderedOrder = (page: Page) => page.locator('#applications > li').evaluateAll(
  nodes => nodes.map(node => node.getAttribute('data-item-key')).join(','),
);
for (const replace of [false, true]) {
  test('add during a mixed drag ' + (replace ? 'with' : 'without') + ' removal of its source', async ({page}) => {
    await page.setViewportSize({width: 1600, height: 1100});
    await page.emulateMedia({reducedMotion: 'reduce'});
    await open(page);
    await change(page, 'horizontal');
    await frames(page);
    const handle = page.locator(row(1)).locator('button').first();
    const start = (await handle.boundingBox())!;
    const target = (await page.locator(row(2)).boundingBox())!;
    await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
    await page.mouse.down();
    const order = replace ? '2,3,4' : '1,2,3,4';
    try {
      await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2, {steps: 14});
      await expect(page.locator('.cdk-drag-preview')).toHaveCount(1);
      await page.evaluate(removeSource => {
        if (removeSource) {
          document.getElementById('rotate')!.click();
          document.getElementById('remove')!.click();
        }
        document.getElementById('add')!.click();
      }, replace);
      await expect(page.locator('#order')).toHaveText(order);
      await frames(page);
    } finally { await page.mouse.up(); }
    await expect(page.locator('.cdk-drag-preview')).toHaveCount(0);
    await frames(page);
    expect(await renderedOrder(page)).toBe(order);
    for (const id of ['changes', 'moves', 'requests']) await expect(page.locator('#' + id)).toHaveText('0');
    await page.locator(row(2)).locator('button').last().press('Enter');
    const next = replace ? '3,2,4' : '1,3,2,4';
    await expect(page.locator('#order')).toHaveText(next);
    expect(await renderedOrder(page)).toBe(next);
    await movedOnce(page);
  });
}

test('deleting a pressed editor releases surviving rows before pointerup', async ({page}) => {
  await open(page);
  await page.addStyleTag({content: 'ui-sortable-list { --ui-motion-duration: 30s; --ui-motion-easing: linear; }'});
  await change(page, 'rotate');
  await expect(page.locator('#order')).toHaveText('2,3,1');
  const pressed = page.locator(row(1)).locator('input');
  const at = (await pressed.boundingBox())!;
  const paused = () => page.locator('#applications > li').evaluateAll(nodes =>
    nodes.filter(node => node.getAnimations().some(animation => animation.playState === 'paused')).length);
  await page.mouse.move(at.x + at.width / 2, at.y + at.height / 2);
  await page.mouse.down();
  try {
    await expect.poll(paused).toBe(3);
    await change(page, 'remove');
    await expect(page.locator(row(1))).toHaveCount(0);
    await frames(page);
    expect(await paused()).toBe(0);
  } finally { await page.mouse.up(); }
  await page.emulateMedia({reducedMotion: 'reduce'});
  await idle(page);
  expect(await renderedOrder(page)).toBe('2,3');
  await expect(page.locator('#moves')).toHaveText('0');
});

for (const interleave of ['keep', 'remove', 'mount']) {
  test('consecutive button commands before render with ' + interleave, async ({page}) => {
    await open(page);
    // Both buttons are initially enabled. No render separates these actions.
    await page.locator(row(2)).evaluate((item, operation) => {
      const buttons = item.querySelectorAll('button');
      buttons[2].click();
      if (operation !== 'keep') document.getElementById(operation)!.click();
      buttons[1].click();
    }, interleave);
    if (interleave === 'mount') {
      await expect(page.locator('#applications')).toHaveCount(0);
      await change(page, 'mount');
      await expect(page.locator('#applications')).toHaveCount(1);
    }
    await frames(page);
    const expected = interleave === 'remove' ? '1,3' : interleave === 'mount' ? '1,3,2' : '1,2,3';
    await expect(page.locator('#order')).toHaveText(expected);
    expect(await renderedOrder(page)).toBe(expected);
    for (const id of ['changes', 'moves', 'requests']) {
      await expect(page.locator('#' + id)).toHaveText(interleave === 'keep' ? '2' : '1');
    }
  });
}

test('consecutive button commands recheck the boundary and keep later valid moves', async ({page}) => {
  await open(page);
  await page.locator(row(2)).evaluate(item => {
    const [, up, down] = Array.from(item.querySelectorAll('button'));
    down.click();
    down.click(); // Last row after the first move.
    up.click();
    up.click();
    down.click();
  });
  await expect(page.locator('#requests')).toHaveText('4');
  await expect(page.locator('#changes')).toHaveText('4');
  await expect(page.locator('#moves')).toHaveText('4');
  await expect(page.locator('#order')).toHaveText('1,2,3');
  expect(await renderedOrder(page)).toBe('1,2,3');
});

for (const horizontal of [false, true]) {
  test('a removed key returning before ' + (horizontal ? 'mixed' : 'vertical') + ' drag release waits for CDK', async ({page}) => {
    await page.setViewportSize({width: 1600, height: 1100});
    await page.emulateMedia({reducedMotion: 'reduce'});
    await open(page);
    if (horizontal) await change(page, 'horizontal');
    await frames(page);
    const kept = page.locator(row(3)).locator('input');
    await kept.fill('保留の理由');
    const start = (await page.locator(row(2)).locator('button').first().boundingBox())!;
    const target = (await page.locator(row(3)).boundingBox())!;
    await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
    await page.mouse.down();
    try {
      await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2, {steps: 14});
      await expect(page.locator('.cdk-drag-preview')).toHaveCount(1);
      await page.evaluate(() => {
        document.getElementById('rotate')!.click();
        document.getElementById('remove')!.click();
      });
      await expect(page.locator('#order')).toHaveText('2,3');
      await expect(page.locator(row(1))).toHaveCount(0);
      await change(page, 'reset');
      await frames(page);
      // Even if the parent supplies the original array again, CDK still
      // owns row 2. Angular cannot use that row as an insertion anchor.
      await expect(page.locator(row(1))).toHaveCount(0);
    } finally { await page.mouse.up(); }
    await expect(page.locator('.cdk-drag-preview')).toHaveCount(0);
    await expect(page.locator('#order')).toHaveText('1,2,3');
    await frames(page);
    expect(await renderedOrder(page)).toBe('1,2,3');
    await expect(kept).toHaveValue('保留の理由');
    await expect(page.locator('#changes, #moves, #requests')).toHaveText(['0', '0', '0']);
    await page.locator(row(1)).locator('button').last().press('Enter');
    await expect(page.locator('#order')).toHaveText('2,1,3');
    await movedOnce(page);
  });
}

for (const horizontal of [false, true]) {
  test('a changed press cannot start a valid ' + (horizontal ? 'mixed' : 'vertical') + ' drop on a partial list', async ({page}) => {
    await page.setViewportSize({width: 1600, height: 1100});
    await page.emulateMedia({reducedMotion: 'reduce'});
    await open(page);
    if (horizontal) await change(page, 'horizontal');
    await frames(page);
    const handle = page.locator(row(1)).locator('button').first();
    const start = (await handle.boundingBox())!;
    await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
    await page.mouse.down();
    try {
      // Remove row 2 and restore the original array before crossing CDK's
      // drag threshold. Visible indices now differ from the input indices.
      await page.evaluate(() => {
        for (const id of ['rotate', 'rotate', 'remove']) document.getElementById(id)!.click();
      });
      await expect(page.locator('#order')).toHaveText('3,1');
      await expect(page.locator(row(2))).toHaveCount(0);
      await change(page, 'reset');
      await expect(page.locator('#order')).toHaveText('1,2,3');
      expect(await renderedOrder(page)).toBe('1,3');
      const target = (await page.locator(row(3)).boundingBox())!;
      await page.mouse.move(target.x + target.width / 2, target.y + target.height * .7, {steps: 16});
      await expect(page.locator('.cdk-drag-preview')).toHaveCount(1);
    } finally { await page.mouse.up(); }
    await expect(page.locator('.cdk-drag-preview')).toHaveCount(0);
    await frames(page);
    expect(await renderedOrder(page)).toBe('1,2,3');
    await expect(page.locator('#order')).toHaveText('1,2,3');
    await expect(page.locator('#changes, #moves, #requests')).toHaveText(['0', '0', '0']);
    await page.locator(row(1)).locator('button').last().press('Enter');
    await expect(page.locator('#order')).toHaveText('2,1,3');
    await movedOnce(page);
  });
}

test('early microtask draining during a click cannot prevent focus on immediate reopen', async ({page}) => {
  await open(page);
  await slow(page);
  const note = page.locator('#note');
  await page.locator('summary').press('Enter');
  await note.fill('金額を照会中');
  // Establish two distinct native toggles before the same-stack click and
  // focus below. Opening and closing in one task can coalesce into one event.
  await expect(page.locator('#toggles')).toHaveText('1');
  await change(page, 'external');
  await expect(page.locator('#toggles')).toHaveText('2');
  await expect(page.locator(panel)).toHaveAttribute('inert', '');
  await sample(page.locator(panel), .25);
  const focused = await page.evaluate(() => {
    const summary = document.querySelector('summary')!;
    const field = document.getElementById('note')!;
    // A patched event loop can drain the click handler's queued work
    // before the native details activation runs. Limit this to one click.
    const original = window.queueMicrotask;
    const tasks: VoidFunction[] = [];
    const drain = () => {
      window.queueMicrotask = original;
      for (const task of tasks) task();
    };
    summary.addEventListener('click', drain, {once: true});
    try {
      window.queueMicrotask = task => tasks.push(task);
      summary.click();
      field.focus();
      return document.activeElement === field && !field.closest('[aria-hidden="true"],[inert]');
    } finally {
      window.queueMicrotask = original;
      summary.removeEventListener('click', drain);
    }
  });
  expect(focused).toBe(true);
  await idle(page);
  await expect(note).toBeFocused();
  await expect(note).toHaveValue('金額を照会中');
  await expect(page.locator('#toggles')).toHaveText('3');
});

test('queued moves forget a removed key even if it returns before its turn', async ({page}) => {
  await open(page);
  const history = await page.evaluateHandle(() => {
    type Row = {id:number};
    type Fixture = {
      items: {(): readonly Row[]; set(rows: readonly Row[]): void};
      moved(event: {item: Row}): void;
    };
    const {ng} = globalThis as unknown as {ng: {getComponent(element: Element): Fixture}};
    const app = ng.getComponent(document.querySelector('fixture-app')!);
    const initial = app.items();
    const moved = app.moved.bind(app);
    const keys: number[] = [];
    app.moved = event => {
      moved(event);
      keys.push(event.item.id);
      // The parent accepts the move but removes row 1 for one render.
      if (keys.length === 1) app.items.set(app.items().filter(row => row.id !== 1));
      if (keys.length === 2) app.items.set(initial);
    };
    const button = (id: number, down: boolean) =>
      document.querySelectorAll<HTMLButtonElement>('#applications > li[data-item-key="' + id + '"] button')[down ? 2 : 1];
    // All actions precede the first render. Row 3 remains eligible throughout.
    button(2, true).click();
    button(2, false).click();
    button(1, true).click();
    button(3, false).click();
    return keys;
  });
  await expect.poll(() => history.jsonValue()).toContain(3);
  await frames(page);
  expect(await history.jsonValue()).toEqual([2, 2, 3]);
  await expect(page.locator('#changes')).toHaveText('3');
  await expect(page.locator('#moves')).toHaveText('3');
  await expect(page.locator('#requests')).toHaveText('3');
  await expect(page.locator('#order')).toHaveText('1,3,2');
  await idle(page);
});

test('a row with an unreadable key clears queued operations and allows recovery', async ({page}) => {
  await open(page);
  const restore = await page.evaluateHandle(() => {
    type Fixture = {
      items: {(): readonly {id:number}[]; set(rows: readonly {id:number}[]): void};
      order(): string;
      added(): boolean;
    };
    const {ng} = globalThis as unknown as {ng: {getComponent(element: Element): Fixture}};
    const app = ng.getComponent(document.querySelector('fixture-app')!);
    const {order, added} = app;
    const initial = app.items();
    const controls = document.querySelectorAll<HTMLButtonElement>('#applications > li[data-item-key="2"] button');
    controls[2].click();
    controls[1].click();
    // Remove the catalog's own reads of the broken key. Only the real list
    // should evaluate it, using its ordinary input validation.
    app.order = () => '';
    app.added = () => false;
    app.items.set([{get id(): number {throw new Error('key unavailable');}}]);
    return () => {
      app.order = order;
      app.added = added;
      app.items.set(initial);
    };
  });
  await expect(page.locator('ui-sortable-list [role=alert]')).toBeVisible();
  await movedOnce(page);
  await restore.evaluate(reset => reset());
  await expect(page.locator('#order')).toHaveText('1,2,3');
  await frames(page);
  await movedOnce(page);
  await page.locator(row(1)).locator('button').last().press('Enter');
  await expect(page.locator('#order')).toHaveText('2,1,3');
  await expect(page.locator('#requests')).toHaveText('2');
});

test('the five comparison buttons show the mode that they announce', async ({page}) => {
  await open(page);
  for (const id of ['motion', 'physical', 'dense', 'rtl', 'horizontal']) {
    const button = page.locator('#' + id);
    for (const checked of [id === 'motion', id !== 'motion']) {
      await expect(button).toHaveAttribute('aria-pressed', String(checked));
      await expect(button.getByText(checked ? 'オン' : 'オフ', {exact: true})).toBeVisible();
      await button.press('Enter');
    }
  }
  await expect(page.locator('#requests')).toHaveText('0');
});

test('RTL keeps Japanese list instructions, position and punctuation together during a keyboard move', async ({page}) => {
  await page.setViewportSize({width: 1440, height: 1000});
  await page.emulateMedia({reducedMotion: 'reduce'});
  await open(page);
  await change(page, 'rtl');
  await change(page, 'dense');
  await frames(page);
  const handle = page.locator(row(1)).locator('button').first();
  const status = page.locator('ui-sortable-list [role="status"]');
  const instructions = page.locator('#applications-instructions');
  const checkEnding = async (line: Locator) => {
    await expect(line).toHaveText(/。$/);
    // The Japanese full stop must follow the last character, even in an RTL container.
    const end = await line.evaluate(el => {
      const text = document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode() as Text;
      const glyph = (at: number) => {
        const range = document.createRange();
        range.setStart(text, at);
        range.setEnd(text, at + 1);
        return range.getBoundingClientRect().left;
      };
      return [glyph(text.length - 2), glyph(text.length - 1)];
    });
    expect.soft(end[1]).toBeGreaterThan(end[0]);
  };
  await expect(instructions).toHaveCSS('direction', 'rtl');
  await checkEnding(instructions);
  await handle.press('Enter');
  await expect(handle).toHaveAttribute('aria-pressed', 'true');
  expect.soft(await handle.evaluate(el => getComputedStyle(el).boxShadow)).toContain('inset');
  await checkEnding(instructions);
  await handle.press('ArrowDown');
  await handle.press('Enter');
  await expect(handle).toHaveAttribute('aria-pressed', 'false');
  await expect(status).toContainText('2番目');
  await checkEnding(status);
  await movedOnce(page);
});

test('horizontal rows wrap buttons before hiding projected text, in both directions', async ({page}) => {
  await open(page);
  await change(page, 'horizontal');
  const field = page.locator(row(1)).locator('input');
  await field.fill('納品日を確認');
  for (const dense of [false, true]) {
    if (dense) { await change(page, 'dense'); await change(page, 'rtl'); }
    for (const width of [320, 375, 400, 430, 480, 640, 1280]) {
      await page.setViewportSize({width, height: 860});
      await frames(page, 1);
      const metrics = await field.evaluate(input => {
        const style = getComputedStyle(input);
        const usable = input.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        const item = input.closest('li')!;
        const content = item.querySelector('.ui-sortable-content')!.getBoundingClientRect();
        const overlap = Array.from(item.querySelectorAll('button')).some(button => {
          const rect = button.getBoundingClientRect();
          return rect.right > content.left && rect.left < content.right &&
            rect.top < content.bottom && rect.bottom > content.top;
        });
        return {characters: usable / parseFloat(style.fontSize), overlap, page: document.documentElement.scrollWidth};
      });
      expect.soft(metrics.characters, 'readable input at ' + width).toBeGreaterThan(3);
      expect.soft(metrics.overlap, 'separate actions at ' + width).toBe(false);
      expect(metrics.page).toBeLessThanOrEqual(width);
    }
    await expect(field).toHaveValue('納品日を確認');
  }
  // Wide, compact rows can still sit side by side.
  const first = (await page.locator(row(1)).boundingBox())!;
  const second = (await page.locator(row(2)).boundingBox())!;
  expect(first.y).toBeCloseTo(second.y, 0);
  expect(first.x).toBeGreaterThan(second.x);
});

for (const mixed of [false, true]) {
  test('keyboard movement keeps the focused handle in view in a ' + (mixed ? 'wrapped RTL list' : 'vertical list'), async ({page}) => {
    await page.setViewportSize({width: 360, height: 540});
    await open(page);
    if (mixed) {
      await change(page, 'horizontal');
      await change(page, 'rtl');
      await change(page, 'dense');
      await page.emulateMedia({reducedMotion: 'reduce'});
      await page.locator('ui-sortable-list').evaluate(list => {
        list.style.maxBlockSize = '220px';
        list.style.overflow = 'auto';
      });
    }
    await frames(page);
    const handle = page.locator(row(1)).locator('button').first();
    await handle.focus();
    const key = async (key: string) => {
      await page.keyboard.press(key);
      await frames(page);
      await expect(handle).toBeFocused();
      await expect(handle).toBeInViewport({ratio: .99});
    };
    await key('Enter');
    await key('End');
    await expect(page.locator('#applications > li').last()).toHaveAttribute('data-item-key', '1');
    await key('Escape');
    await idle(page);
    await expect(handle).toBeInViewport({ratio: .99});
    await expect(page.locator('#requests')).toHaveText('0');
    await key('Enter');
    await key(mixed ? 'ArrowLeft' : 'ArrowDown');
    await key(mixed ? 'ArrowLeft' : 'ArrowDown');
    await key('Enter');
    await expect(page.locator('#order')).toHaveText('2,3,1');
    await movedOnce(page);
  });
}

test('confirming the same keyboard position ends the draft without requesting a save', async ({page}) => {
  await open(page);
  const handle = page.locator(row(1)).locator('button').first();
  await handle.press('Enter');
  await handle.press('Enter');
  await expect(handle).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('ui-sortable-list [role="status"]')).toHaveText('位置は変わりませんでした。');
  await expect(page.locator('#changes, #moves, #requests')).toHaveText(['0', '0', '0']);
  await expect(page.locator('#order')).toHaveText('1,2,3');
});

test('the example preserves each application draft across removal and remounting', async ({page}) => {
  await open(page);
  const field = (id: number) => page.locator(row(id)).locator('input');
  for (const id of [1, 2, 3]) await field(id).fill('下書き' + id);
  await change(page, 'rotate');
  await expect(page.locator('#order')).toHaveText('2,3,1');
  await change(page, 'mount');
  await expect(page.locator('#applications')).toHaveCount(0);
  await change(page, 'mount');
  await expect(page.locator('#order')).toHaveText('2,3,1');
  for (const id of [1, 2, 3]) await expect(field(id)).toHaveValue('下書き' + id);
  await change(page, 'remove');
  await expect(field(1)).toHaveCount(0);
  await change(page, 'add');
  await expect(field(4)).toHaveValue('');
  await change(page, 'reset');
  await expect(field(1)).toHaveValue('下書き1');
  await expect(page.locator('#requests')).toHaveText('0');
});

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test('keyboard buttons and Home reveal the moved row only for local actions with ' + reducedMotion, async ({page}) => {
    await page.setViewportSize({width: 360, height: 640});
    await page.emulateMedia({reducedMotion});
    await open(page);
    const item = page.locator(row(1));
    const down = item.locator('button').last();
    const handle = item.locator('button').first();
    await down.focus();
    await down.evaluate(button => button.scrollIntoView({block: 'end'}));
    await page.keyboard.press('Enter');
    await expect(page.locator('#order')).toHaveText('2,1,3');
    await idle(page);
    await expect(down).toBeFocused();
    await expect(item).toBeInViewport({ratio: .99});
    await movedOnce(page);

    await handle.focus();
    for (const key of ['Enter', 'End', 'Home', 'Escape']) {
      await page.keyboard.press(key);
      await frames(page);
      await idle(page);
      await expect(handle).toBeFocused();
      await expect(item).toBeInViewport({ratio: .99});
    }
    await movedOnce(page);
    await down.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#order')).toHaveText('2,3,1');
    await idle(page);
    await expect(item).toBeInViewport({ratio: .99});
    await expect(down).toBeDisabled();
    await expect(page.locator('#requests')).toHaveText('2');

    // A later update from the parent must not pull the viewport back.
    await handle.focus();
    await page.evaluate(() => window.scrollTo(0, 0));
    await change(page, 'rotate');
    await expect(page.locator('#order')).toHaveText('3,1,2');
    await idle(page);
    await expect(handle).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test('a complete keyboard move before the next render reveals the committed row with ' + reducedMotion, async ({page}) => {
    await page.setViewportSize({width: 360, height: 640});
    await page.emulateMedia({reducedMotion});
    await open(page);
    const item = page.locator(row(1));
    const handle = item.locator('button').first();
    await handle.focus();
    await page.evaluate(() => window.scrollTo(0, 0));
    // The draft can start and finish within one frame, before any view sees it.
    await handle.evaluate(button => {
      if (!(button instanceof HTMLButtonElement)) throw new Error('Expected the move handle to be a button');
      button.click();
      for (const key of ['End', 'Enter']) {
        button.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}));
      }
    });
    await expect(page.locator('#order')).toHaveText('2,3,1');
    await frames(page);
    await idle(page);
    await expect(handle).toBeFocused();
    await movedOnce(page);
    await expect(item).toBeInViewport({ratio: .99});
  });
}

for (const handler of ['update', 'moved'] as const) {
  test('a keyboard move may unmount the list synchronously in ' + handler, async ({page}) => {
    await open(page);
    const removed = await page.evaluateHandle(name => {
      type Fixture = {shown: {set(shown: boolean): void}; update(event: unknown): void; moved(event: unknown): void};
      const {ng} = globalThis as unknown as {
        ng: {getComponent(el: Element): Fixture; applyChanges(instance: Fixture): void};
      };
      const app = ng.getComponent(document.querySelector('fixture-app')!);
      const accept = app[name].bind(app);
      const result = {synchronous: false};
      app[name] = event => {
        accept(event);
        app.shown.set(false);
        ng.applyChanges(app);
        result.synchronous = !document.querySelector('ui-sortable-list');
        app[name] = accept;
      };
      return result;
    }, handler);
    const down = page.locator(row(1)).locator('button').last();
    await down.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('ui-sortable-list')).toHaveCount(0);
    expect(await removed.jsonValue()).toEqual({synchronous: true});
    const commits = handler === 'moved' ? '1' : '0';
    const counters = page.locator('#changes, #moves, #requests');
    await expect(counters).toHaveText(['1', commits, commits]);
    await change(page, 'mount');
    await expect(page.locator('#order')).toHaveText('2,1,3');
    await frames(page);
    await idle(page);
    await expect(counters).toHaveText(['1', commits, commits]);
    if (handler === 'moved') await movedOnce(page);
    await expect(down).toBeEnabled();
  });
}

test('a tall spring close still has visible travel after two 30 Hz frame intervals', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await open(page);
  await slow(page);
  await change(page, 'physical');
  await page.addStyleTag({content: '.ui-disclosure-content { min-block-size: 3662px; }'});
  await frames(page);
  const summary = page.locator('summary');
  const viewport = page.locator(panel);
  await summary.press('Enter');
  await sample(viewport, .5);
  await viewport.evaluate(el => el.getAnimations()[0].finish());
  await idle(page);
  const height = await viewport.evaluate(el => el.getBoundingClientRect().height);
  expect(height).toBeGreaterThanOrEqual(3662);
  await summary.press('Enter');
  // Use the same fraction as two 30 Hz intervals on a 180 ms profile.
  // Pausing and sampling removes host scheduling from this geometry check.
  const mid = await sample(viewport, (2000 / 30) / 180);
  expect(mid.height).toBeGreaterThan(height * .05);
  expect(mid.height).toBeLessThan(height * .5);
  await expect(viewport).toHaveAttribute('inert', '');
  await expect(summary).toBeFocused();
  const later = await sample(viewport, .5);
  expect(later.height).toBeGreaterThan(0);
  expect(later.height).toBeLessThan(mid.height);
  await summary.press('Enter');
  const reopened = await sample(viewport, 0);
  expect(Math.abs(reopened.height - later.height)).toBeLessThan(1);
  await expect(viewport).not.toHaveAttribute('inert');
  await expect(page.locator('#toggles')).toHaveText('3');
  await expect(page.locator('#requests')).toHaveText('0');
});

test('the move button below a long panel stays under its last visible center as the spring rests', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await open(page);
  await slow(page);
  await change(page, 'physical');
  await page.addStyleTag({content: '.ui-disclosure-content { min-block-size: 3662.125px; }'});
  await frames(page);
  const summary = page.locator('summary');
  const viewport = page.locator(panel);
  await summary.press('Enter');
  await sample(viewport, .8);
  await viewport.evaluate(el => el.getAnimations()[0].finish());
  await idle(page);
  await summary.press('Enter');
  // Reproduce the 100 and 133 ms samples of a 180 ms close at about 30 Hz.
  const before = await sample(viewport, 100 / 180);
  expect(before.height).toBeGreaterThan(0);
  const handle = page.locator(row(1)).locator('button').first();
  const center = await handle.evaluate(button => {
    const r = button.getBoundingClientRect();
    return {x: r.x + r.width / 2, y: r.y + r.height / 2};
  });
  const hit = () => handle.evaluate((button, at) => button.contains(document.elementFromPoint(at.x, at.y)), center);
  expect(await hit()).toBe(true);
  expect((await sample(viewport, 133 / 180)).height).toBe(0);
  expect(await hit()).toBe(true);
  await viewport.evaluate(el => el.getAnimations()[0].finish());
  await idle(page);
  expect(await hit()).toBe(true);
  await expect(summary).toBeFocused();
  await expect(page.locator('#requests')).toHaveText('0');
});
