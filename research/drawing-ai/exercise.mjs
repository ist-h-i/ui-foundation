import assert from 'node:assert/strict';
import {resolve} from 'node:path';

const texts = items => items.map(o => o.text);
const near = (value, expected) => assert.ok(Math.abs(value - expected) < .001, value + ' != ' + expected);

function verifyMove(before, after, index, dx, dy) {
  const start = before.objs[index], end = after.objs[index];
  assert.equal(start.id, end.id);
  near(end.x - start.x, dx);
  near(end.y - start.y, dy);
}

async function drag(page, x, y, dx, dy) {
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx, y + dy, {steps: 9});
  await page.mouse.up();
}

async function tabTo(page, selector) {
  for (let n = 0; n < 55; n++) {
    if (await page.evaluate(sel => document.activeElement.matches(sel), selector)) return n;
    await page.keyboard.press('Tab');
  }
  throw Error('Could not reach ' + selector + ' with Tab');
}

export async function exercise(page, {task, round}, snap, initial, report, root) {
  const second = round === 'second';
  const button = name => page.getByRole('button', {name});
  const action = key => page.locator('[data-action="' + key + '"]').click();
  const row = item => '[data-object-id="' + item.id + '"]';
  const path = item => page.locator('[data-object="' + item.id + '"] > path').first();
  const surface = page.locator('[data-surface]');
  const move = async (object, dx, dy) => {
    const b = await path(object).boundingBox();
    await drag(page, b.x + b.width / 2, b.y + b.height / 2, dx, dy);
  };
  if (task === 'network') {
    assert.deepEqual(texts(initial.objs), ['ルーター', '端末1', '端末2']);
    assert.equal(initial.edges.length, 2);
    for (const number of [1, 2]) {
      assert.ok(initial.rows.some(o => o.text.includes('始点 ルーター → 終点 端末' + number)));
    }
    await move(initial.objs[1], 48, 24);
    const moved = await snap('drag');
    assert.ok(moved.rows[1].selected && moved.objs[1].x > initial.objs[1].x);
    assert.notEqual(initial.edges[0].path, moved.edges[0].path);
    assert.deepEqual(initial.edges[1], moved.edges[1]);
    if (second) {
      await button(/上から下/).click();
      const {objs} = await snap('tb');
      assert.ok(objs[0].y < objs[1].y && objs[2].y === objs[1].y);
      await action('undo');
      const undo = await snap('undo');
      assert.deepEqual(undo.objs, moved.objs);
      assert.deepEqual(undo.edges, moved.edges);
    }
  } else if (task === 'board') {
    assert.deepEqual(texts(initial.objs), ['次の企画を決める', '必要な資料を集める']);
    const tools = page.locator('[data-drawing-tool]');
    report.toolLabel = await tools.locator('option[value=freehand]').innerText();
    report.guide = await page.locator('main > p').first().innerText();
    if (!report.guide.includes(report.toolLabel.trim())) {
      report.findings.push('Freehand tool label differs from the instructions');
    }
    await tools.selectOption('freehand');
    const b = await surface.boundingBox();
    await drag(page, b.x + 310, b.y + 140, 100, 60);
    const ink = await snap('ink');
    assert.equal(ink.objs.length, 3);
    assert.ok(ink.rows.some(o => o.text.includes('フリーハンド')));
    report.toNote = await tabTo(page, row(initial.objs[0]));
    await page.keyboard.press('Enter');
    await page.locator('[data-field=text]').waitFor();
    report.toText = await tabTo(page, '[data-field=text]');
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.type('Agenda');
    await page.keyboard.press('Tab');
    const edited = await snap('typed');
    assert.equal(edited.objs[0].text, 'Agenda');
    if (second) {
      await action('fit-page');
      const fit = await snap('fit');
      assert.ok(fit.zoom < initial.zoom);
      await action('fit-selection');
      assert.ok((await snap('focus')).zoom > fit.zoom);
      await button(/Canvas 表示/).click();
      await page.locator('[data-renderer=canvas]').waitFor();
      assert.ok((await snap('canvas')).rows[0].selected);
      assert.equal(await page.locator('[data-field=text]').inputValue(), 'Agenda');
      report.hasPixels = await page.locator('canvas').evaluate(canvas =>
        canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data.some((b, i) => i % 4 === 3 && b > 0));
      assert.ok(report.hasPixels);
      await button(/Canvas 表示/).click();
      await action('fit-page');
      const restored = await snap('svg');
      assert.equal(restored.mode, 'svg');
      assert.ok(restored.rows[0].selected);
      assert.deepEqual(restored.objs, edited.objs);
    }
  } else if (task === 'flow') {
    assert.deepEqual(texts(initial.objs), ['申請', '審査', '承認', '差し戻し']);
    const links = ['申請 → 終点 審査', '審査 → 終点 承認', '審査 → 終点 差し戻し'];
    if (second) links.push('差し戻し → 終点 申請');
    assert.equal(initial.edges.length, links.length);
    for (const link of links) assert.ok(initial.rows.some(o => o.text.includes('始点 ' + link)));
    await page.locator(row(initial.edges[2])).click();
    const label = page.locator('[data-field=label]');
    await label.fill('再確認');
    await label.press('Tab');
    const edited = await snap('edited');
    assert.equal(edited.edges[2].text, '再確認');
    if (second) {
      await button(/左から右/).click();
      const {objs, edges} = await snap('lr');
      const area = await surface.boundingBox(), approval = await path(initial.objs[2]).boundingBox();
      report.cut = {area, approval, dx: approval.x + approval.width - area.x - area.width};
      if (report.cut.dx > 0) report.findings.push('Approval node clipped by ' + report.cut.dx + ' CSS px');
      await surface.screenshot({path: resolve(root, 'flow.png')});
      assert.deepEqual(texts(edited.edges), texts(edges));
      assert.ok(objs[0].x < objs[1].x && objs[1].x < objs[2].x && objs[1].x < objs[3].x);
    }
  } else if (task === 'layout') {
    assert.deepEqual(texts(initial.objs), ['', 'お知らせ', '', '最近の活動']);
    for (const n of [0, 2]) {
      const before = n === 0 ? initial : report.card0;
      // Drag the first background and the second title. Exercise the keyboard even when the drag failed.
      await move(initial.objs[n === 0 ? 0 : 3], 0, 52);
      const dragged = await snap('drag' + n);
      const dy = dragged.objs[n].y - before.objs[n].y;
      report['dragConfirmed' + n] = dy > 0;
      if (dy <= 0) report.findings.push('Card ' + (1 + n / 2) + ' did not move on drop');
      await button(n === 0 ? 'お知らせ' : '最近の活動').click();
      await snap('selected' + n);
      await surface.press('Shift+ArrowDown');
      const moved = await snap('card' + n);
      for (let index = 0; index < 4; index++) {
        const inGroup = index === n || index === n + 1;
        verifyMove(before, dragged, index, 0, inGroup ? dy : 0);
        verifyMove(dragged, moved, index, 0, inGroup ? 10 : 0);
      }
    }
    if (second) {
      const lock = page.getByRole('checkbox', {name: 'お知らせをロック'});
      const visibility = page.getByRole('checkbox', {name: '最近の活動を表示'});
      await lock.check();
      await snap('lockOn');
      assert.ok(await button('お知らせ').isDisabled());
      await move(initial.objs[0], 0, 45);
      await surface.press('Shift+ArrowDown');
      const locked = await snap('locked');
      assert.deepEqual(locked.objs, report.card2.objs);
      await visibility.uncheck();
      assert.deepEqual((await snap('hidden')).objs, locked.objs.slice(0, 2));
      await visibility.check();
      assert.deepEqual((await snap('shown')).objs, locked.objs);
      await lock.uncheck();
      await snap('lockOff');
      await button('お知らせ').click();
      await snap('reselected');
      await surface.press('Shift+ArrowDown');
      assert.ok((await snap('unlocked')).objs[0].y > locked.objs[0].y);
    }
  } else if (task === 'form') {
    const mm = 96 / 25.4;
    near(initial.paper.w / mm, 210);
    near(initial.paper.h / mm, 297);
    near(initial.margin.x / mm, 20);
    near(initial.margin.y / mm, 20);
    near(initial.margin.w / mm, 170);
    near(initial.margin.h / mm, 257);
    assert.deepEqual(texts(initial.objs), ['氏名', '', '日付', '']);
    await button(/氏名欄/).press('ArrowRight');
    await button(/日付欄/).press('ArrowDown');
    const moved = await snap('moved');
    for (let index = 0; index < 4; index++) {
      verifyMove(initial, moved, index, index < 2 ? mm : 0, index < 2 ? 0 : mm);
    }
    if (second) {
      await button('2ページ目').click();
      const page2 = await snap('page2');
      assert.notEqual(page2.objs[0].id, moved.objs[0].id);
      near(page2.objs[0].x, initial.objs[0].x);
      await button(/氏名欄/).press('ArrowLeft');
      const moved2 = await snap('moved2');
      verifyMove(page2, moved2, 0, -mm, 0);
      await button('1ページ目').click();
      assert.deepEqual((await snap('restored1')).objs, moved.objs);
      await button('2ページ目').click();
      assert.deepEqual((await snap('restored2')).objs, moved2.objs);
    }
    for (let n = 0; n < 13; n++) await button(/氏名欄/).press('ArrowRight');
    const end = await snap('limit');
    near((end.objs[1].x + end.objs[1].w) / mm, 190);
    assert.ok(end.statuses.some(t => t.includes('余白')));
  } else {
    throw Error('Unknown task ' + task);
  }
}
