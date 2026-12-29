import {expect, test} from './catalog-test';

test('catalog and integration pages reserve the narrow frame for content, including the header', async ({page}) => {
  for (const [path, selector, wide] of [
    ['/catalog', 'fixture-app > main', '--ui-space-page'],
    ['/catalog/foundation', 'fixture-app > main', '--ui-space-page'],
    ['/catalog/integration', 'fixture-app > .frame > :is(header,main)', '--ui-space-field'],
  ] as const) {
    await page.goto(path);
    const region = page.locator(selector);
    await expect(region).toHaveCount(path === '/catalog/integration' ? 2 : 1);
    for (const width of [737, 736, 320]) {
      await page.setViewportSize({width, height: 830});
      const role = width > 736 ? wide : '--ui-space-frame-narrow';
      const padding = await region.evaluateAll((elements, role) => elements.map(element => {
        const css = getComputedStyle(element);
        return [css.paddingInlineStart, css.paddingInlineEnd, css.getPropertyValue(role).trim()];
      }), role);
      for (const [start, end, expected] of padding) {
        expect.soft([start, end], path + ' ' + width).toEqual([expected, expected]);
      }
    }
  }
});

test('the calendar and context menu expose named groups around their actions', async ({page}) => {
  await page.goto('/catalog');
  await page.getByRole('button', {name: '年の月一覧を切替', exact: true}).click();
  const months = page.getByRole('group', {name: '予定カレンダーの月を選択', exact: true});
  await expect.soft(months.getByRole('button')).toHaveCount(12, {timeout: 2000});
  const target = page.getByRole('group', {name: 'ファイル操作の対象', exact: true});
  await expect(target).toBeVisible();
  await target.press('Shift+F10');
  await expect(page.getByRole('menu', {name: 'ファイル操作', exact: true})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(target).toBeFocused();
});

test('an accordion names each expanded group and reserves landmarks for opted-in panels', async ({page}) => {
  await page.goto('/catalog/layout');
  const draft = page.getByRole('group', {name: '申請内容', exact: true});
  const history = page.getByRole('region', {name: '履歴', exact: true});
  await expect.soft(draft.getByRole('textbox', {name: 'Accordionの下書き'})).toBeVisible({timeout: 2000});
  await expect(history).toHaveCount(0);
  await page.getByRole('button', {name: '履歴', exact: true}).press('Enter');
  await expect(draft).toHaveCount(0);
  await expect(history.getByRole('group', {name: '詳細履歴', exact: true})).toHaveText('内側の領域');
});

test('headings and the current profile stay legible when the application reflows', async ({page}) => {
  await page.setViewportSize({width: 320, height: 800});
  await page.goto('/');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const profile = page.getByRole('combobox', {name: '表示設定', exact: true});
  for (const id of ['guided', 'dense']) {
    await profile.selectOption(id);
    const active = await profile.locator('option:checked').innerText();
    await expect.soft(page.getByTestId('profile-utility')).toContainText(active, {timeout: 1000});
    const sizes = await page.locator('ui-page-frame').first().evaluate(frame =>
      ['h1', '#editor-title', '#saved-title', '#name-policy'].map(selector =>
        parseFloat(getComputedStyle(frame.querySelector(selector)!).fontSize)));
    expect.soft(sizes.every((size, i) => i === 0 || size < sizes[i-1]), sizes.join(' > ')).toBe(true);
  }

  await page.goto('/catalog/display');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const id = page.getByTestId('inline-nowrap');
  await expect(id).toHaveCSS('white-space', 'nowrap');
  expect(await id.evaluate(el => el.getBoundingClientRect().right <= el.parentElement!.getBoundingClientRect().right)).toBe(true);
});

test('the editor uses a full control gap between labels, inputs, and action groups', async ({page}) => {
  for (const [path, selectors] of [
    ['/catalog/drawing', ['ui-drawing-object-list ol', 'ui-drawing-object-list label', 'ui-drawing-object-list .row']],
    ['/catalog/playback?example=product', ['ui-playback-controls label', 'ui-playback-timeline .bar', 'ui-playback-timeline label.short']],
  ] as const) {
    await page.goto(path);
    for (const selector of selectors) {
      const [gap, expected] = await page.locator(selector).first().evaluate(el => {
        const style = getComputedStyle(el);
        return [style.rowGap, style.getPropertyValue('--ui-space-control-gap').trim()];
      });
      expect.soft(gap, selector).toBe(expected);
    }
  }
});

for (const lang of ['ja', 'en']) {
  test(`gallery keeps times and readings intact in every profile at 320px, 200% text (${lang})`, async ({page}) => {
    await page.setViewportSize({width: 320, height: 800});
    await page.goto('/gallery.html?lang=' + lang);
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    const settings = page.getByRole('button', {name:lang === 'en' ? 'Profile' : '表示設定'});
    const scenes = page.getByRole('navigation').getByRole('button');
    await expect(scenes).toHaveCount(5);
    for (let i = 0; i < 5; i++) {
      await scenes.nth(i).press('Enter');
      for (const [index, profile] of ['coast', 'flow', 'print'].entries()) {
        await settings.press('Enter');
        const dialog = page.getByRole('dialog');
        const choice = dialog.getByRole('radio').nth(index);
        await choice.press('Space');
        await expect(choice).toBeChecked();
        await dialog.locator('.dismiss').press('Enter');
        await expect(dialog).toBeHidden();
        await expect(page.getByRole('main')).toHaveAttribute('data-ui-profile', profile);
        const issues = await page.evaluate(() => {
          const errors: string[] = [];
          if (document.documentElement.scrollWidth > innerWidth) errors.push('page overflow');
          for (const el of document.querySelectorAll('.metrics strong, .readout .day, .date, .ui-reading, .benchmarks, .bars button, .time, .ui-radio-option span, td')) {
            if (!el.getClientRects().length) continue;
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            for (let text = walker.nextNode(); text; text = walker.nextNode()) {
              for (const match of text.textContent!.matchAll(/\d+(?:[:.]\d+)*°?/g)) {
                const range = document.createRange();
                range.setStart(text, match.index);
                range.setEnd(text, match.index + match[0].length);
                if (range.getClientRects().length !== 1) errors.push('split ' + match[0]);
              }
            }
          }
          const stations = document.querySelector('.station-table');
          if (stations && stations.scrollWidth > stations.clientWidth) errors.push('hidden readings');
          const plot = document.querySelector('.sky')?.getBoundingClientRect();
          if (plot) {
            for (const label of document.querySelectorAll('.times span, .altitudes span')) {
              if (getComputedStyle(label).visibility === 'hidden') continue;
              const rect = label.getBoundingClientRect();
              if (rect.left < plot.left || rect.right > plot.right) errors.push('clipped ' + label.textContent);
            }
          }
          for (const control of document.querySelectorAll('main button, .ui-radio-option, input[type=range], main select, main a')) {
            if (!control.getClientRects().length) continue;
            const {width,height} = control.getBoundingClientRect();
            if (width < 44 || height < 44) errors.push('small target ' + control.className + ' ' + control.textContent?.trim());
          }
          return Array.from(new Set(errors));
        });
        expect.soft(issues, `scene ${i + 1}, ${profile}`).toEqual([]);
      }
    }
  });
}

test('orbit keeps the clock inside its reading area as the width changes', async ({page}) => {
  await page.goto('/gallery.html?scene=orbit&lang=en');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const reading = page.locator('.metrics strong').first();
  const slider = page.getByRole('slider', {name: 'Time on path'});
  for (const [key, value] of [['', '21:04:24'], ['Home', '21:00:00'], ['End', '21:12:00']] as const) {
    if (key) await slider.press(key);
    await expect(reading).toHaveText(value);
    for (const width of [736, 737, 768, 1024]) {
      await page.setViewportSize({width, height: 850});
      const clock = await reading.evaluate(el => {
        // An inline wrapper reserves the changing value's width. Count only the
        // text fragments, not both the wrapper's box and its text.
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        const rects: DOMRect[] = [];
        for (let text = walker.nextNode(); text; text = walker.nextNode()) {
          if (!text.textContent?.trim()) continue;
          range.selectNodeContents(text);
          rects.push(...Array.from(range.getClientRects()));
        }
        const column = el.closest('.intro')!.getBoundingClientRect();
        return {
          value: (el as HTMLElement).innerText,
          lines: new Set(rects.map(rect => rect.top)).size,
          fits: rects.every(rect => rect.width > 0 && rect.left >= column.left && rect.right <= column.right),
        };
      });
      expect.soft(clock, `${value} at width ${width}`).toEqual({value, lines: 1, fits: true});
    }
  }
});

test('the selected key time and offset remain readable beside their actions', async ({page}) => {
  await page.setViewportSize({width: 320, height: 850});
  await page.goto('/catalog/playback?example=product&probe=1');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  await page.locator('[data-mode=keys]').press('Enter');
  await page.locator('button[data-key="4000"]').first().press('Enter');
  for (const selector of ['input[data-key-time]', 'input[data-delta]']) {
    const input = page.locator(selector);
    await expect(input).toBeVisible();
    expect(await input.evaluate(el => el.scrollWidth <= el.clientWidth), selector).toBe(true);
  }
});

test('a keyboard save keeps the result and the next action together on narrow screens', async ({page}) => {
  await page.setViewportSize({width: 340, height: 720});
  await page.goto('/');
  const save = page.getByRole('button', {name: '変更を保存'});
  const feedback = page.getByTestId('save-feedback');
  const check = feedback.getByRole('button', {name: '保存先を確認'});
  for (const outcome of ['error', 'unknown']) {
    await page.locator('#save-outcome').selectOption(outcome);
    await page.getByLabel('申請名', {exact: false}).fill('編集中の申請');
    await save.focus();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.keyboard.press('Enter');
    await expect(feedback).toHaveAttribute('data-state', outcome);
    await expect(feedback).toBeInViewport({ratio: 1});
    await expect(outcome === 'unknown' ? check : save).toBeFocused();
  }
  await page.keyboard.press('Enter');
  await expect(feedback).toHaveAttribute('data-state', 'success');
  await expect(page.getByTestId('save-count')).toHaveText('保存要求: 2');
});

test('an uncertain response keeps the new input focused and in view', async ({page}) => {
  await page.setViewportSize({width: 320, height: 568});
  await page.goto('/');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  await page.locator('#save-outcome').selectOption('unknown');
  const time = new Date('2026-10-05T00:00:00Z');
  await page.clock.install({time: time.getTime() - 60_000});
  await page.clock.pauseAt(time);
  const save = page.getByRole('button', {name: '変更を保存'});
  await save.press('Enter');
  await page.clock.runFor(20);
  const notes = page.locator('#application-form').getByLabel('補足', {exact: false});
  await notes.click();
  await notes.fill('保存待ちに追記');
  await expect(save).toHaveAttribute('aria-busy', 'true');
  await expect(notes).toBeInViewport({ratio: 1});
  await page.clock.runFor(600);
  await expect(page.getByTestId('save-feedback')).toHaveAttribute('data-state', 'unknown');
  await expect(notes).toBeFocused();
  await expect(notes).toHaveValue('保存待ちに追記');
  await expect(notes).toBeInViewport({ratio: 1});
});

test('a long saved title does not push the focused action off screen', async ({page}) => {
  await page.setViewportSize({width: 320, height: 568});
  await page.goto('/');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  await page.getByLabel('申請名', {exact: false}).fill('本社会議室用モニターの購入計画および修繕の件（第二案に関する中間報告）・社内追加資料と関連部署向け資料を含む予算と発注・設計費の確認');
  const save = page.getByRole('button', {name: '変更を保存'});
  await save.press('Enter');
  await expect(page.getByTestId('save-feedback')).toHaveAttribute('data-state', 'success');
  await expect(save).toBeFocused();
  await expect(save).toBeInViewport({ratio: 1});
});

test('stacked actions and the attachment picker leave room for focus at 200% text', async ({page}) => {
  await page.setViewportSize({width: 320, height: 568});
  for (const [path, first, next] of [
    ['/catalog/content-composition', '初回取得', '一覧を更新'],
    ['/catalog/foundation', 'input[type=file]', 'button[type=submit]'],
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    const control = (name: string) => path.endsWith('foundation')
      ? page.locator('#raw-composer').locator(name) : page.getByRole('button', {name, exact: true});
    const from = control(first);
    const to = control(next);
    await from.focus();
    const bottom = await from.evaluate(el => el.getBoundingClientRect().bottom);
    const top = await to.evaluate(el => el.getBoundingClientRect().top);
    const gap = await from.evaluate(el => parseFloat(getComputedStyle(el).getPropertyValue('--ui-space-control-gap')));
    expect.soft(top - bottom, path).toBeGreaterThanOrEqual(gap - 0.5);
  }
});

test('scrolling an enlarged field to the viewport edge leaves its focus outline visible', async ({page}) => {
  await page.setViewportSize({width: 320, height: 568});
  await page.goto('/');
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const notes = page.locator('#application-notes');
  await notes.focus();
  const edge = await notes.evaluate(el => {
    el.scrollIntoView({block: 'end', behavior: 'instant'});
    const style = getComputedStyle(el);
    return {
      room: window.innerHeight - el.getBoundingClientRect().bottom,
      outline: parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset),
    };
  });
  expect(edge.outline).toBeGreaterThan(0);
  expect(edge.room).toBeGreaterThanOrEqual(edge.outline - 0.5);
});

for (const {modal, width, height} of [
  {modal:false, width:320, height:850},
  {modal:false, width:568, height:320},
  {modal:true, width:320, height:568},
  {modal:true, width:568, height:320},
]) {
  test(`scoped notices keep the focused trigger visible and return to it on dismissal (${modal ? 'dialog' : 'queue'}, ${width}×${height})`, async ({page, browserName}) => {
    // Option+Tab includes native buttons with the default macOS WebKit preferences.
    const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
    await page.setViewportSize({width, height});
    await page.goto('/catalog');
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    const button = (name: string) => page.getByRole('button', {name, exact:true});
    if (modal) await button('DynamicDialogを開く').press('Enter');
    const trigger = button(modal ? 'Dialog内通知を表示' : '同じ通知を追加');
    await trigger.evaluate(node => node.scrollIntoView({block:'end'}));
    await trigger.press('Enter');

    const host = page.locator('ui-notification-host').filter({hasText:modal ? 'Dialog内の通知' : '重複通知'});
    const action = host.getByRole('button', {name:modal ? '確認を記録' : '置換して保持'});
    const buttonVisible = (button: typeof trigger) => button.evaluate(element => {
      const box = element.getBoundingClientRect();
      const dialog = element.closest('dialog');
      const edge = dialog?.getBoundingClientRect();
      const css = getComputedStyle(element);
      const ring = (parseFloat(css.outlineWidth) || 0) + (parseFloat(css.outlineOffset) || 0);
      if (!element.matches(':focus-visible') || css.outlineStyle === 'none' || !(parseFloat(css.outlineWidth) > 0)) return false;
      const top = (edge?.top ?? 0) + (dialog?.clientTop ?? 0);
      const bottom = top + (dialog?.clientHeight ?? innerHeight);
      if (box.top - ring < top - 1 || box.bottom + ring > bottom + 1) return false;
      return [box.top + 2, box.top + box.height / 2, box.bottom - 2].every(y =>
        element.contains(document.elementFromPoint(box.left + box.width / 2, y)));
    });
    await expect(host.getByRole('status')).toBeInViewport();
    await expect(trigger).toBeFocused();
    await expect.poll(() => buttonVisible(trigger)).toBe(true);
    await expect.poll(() => host.evaluate(root => {
      const box = root.querySelector('.ui-snackbar')!.getBoundingClientRect();
      const source = document.activeElement!.getBoundingClientRect();
      return box.top >= source.bottom || box.bottom <= source.top;
    })).toBe(true);

    await page.keyboard.press(tab);
    await expect(action).toBeFocused();
    await expect.poll(() => buttonVisible(action)).toBe(true);
    await page.keyboard.press('Enter');
    await expect(action).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await expect.poll(() => buttonVisible(trigger)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('adjacent sections use one section gap in a flow or a grid', async ({page}) => {
  for (const path of ['/catalog/content-composition','/catalog/motion']) {
    await page.goto(path);
    const sections = page.locator('.fixture-main > section + section');
    await expect(sections.first()).toBeVisible();
    for (const profile of path === '/catalog/motion' ? ['guided','dense'] : ['guided']) {
      if (profile === 'dense') await page.locator('#dense').click();
      const gaps = await sections.evaluateAll(nodes => nodes.map(section => ({
        actual: section.getBoundingClientRect().top - section.previousElementSibling!.getBoundingClientRect().bottom,
        expected: parseFloat(getComputedStyle(section).getPropertyValue('--ui-space-section')),
      })));
      expect(gaps.length).toBeGreaterThan(0);
      for (const {actual, expected} of gaps) expect.soft(actual, path + ' ' + profile).toBeCloseTo(expected);
    }
  }
});


test('layout groups own the space between fields and actions, including wrapped controls', async ({page}) => {
  await page.setViewportSize({width:320, height:800});
  for (const [route, selector] of [
    ['/', '.fixture-purge, .fixture-controls'],
    ['/catalog/tables', 'main > .catalog-actions'],
    ['/catalog/menu-closed-roving', '.catalog-setting > label'],
    ['/catalog/scheduler', '.ui-scheduler-toolbar > h2, .settings > .catalog-actions'],
    ['/catalog/feedback', '.overlay-body .catalog-actions > button'],
  ] as const) {
    await page.goto(route);
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    const items = page.locator(selector);
    await expect(items.first()).toBeVisible();
    const occupied = await items.evaluateAll(nodes => nodes.map(node => {
      const css = getComputedStyle(node);
      const parent = getComputedStyle(node.parentElement!);
      return {gap:parseFloat(parent.rowGap), extra:parseFloat(css.marginBlockStart) + parseFloat(css.marginBlockEnd)};
    }));
    for (const {gap, extra} of occupied) {
      expect.soft(gap, route).toBeGreaterThan(0);
      expect.soft(extra, route).toBe(0);
    }
  }
});

test('catalog commands keep a visible boundary, target size and readable label', async ({page}) => {
  for (const [path, controls] of [
    ['/catalog/tables', 'main > .catalog-actions > button, main > button, stage-unicode-case > section > button'],
    ['/catalog/foundation', '#reset-range'],
    ['/catalog/menu-closed-roving', '[data-testid="menu-external-after"]'],
  ] as const) {
    await page.goto(path);
    const buttons = page.locator(controls);
    await expect(buttons.first()).toBeVisible();
    for (const [width, scale] of [[1280, 100], [320, 200]]) {
      await page.setViewportSize({width, height: 800});
      await page.evaluate(value => document.documentElement.style.fontSize = value + '%', scale);
      const failures = await buttons.evaluateAll(list => list.flatMap(node => {
        const rect = node.getBoundingClientRect();
        const css = getComputedStyle(node);
        const minimum = parseFloat(css.getPropertyValue('--ui-size-control'));
        const size = minimum >= 44 && rect.width >= minimum && rect.height >= minimum;
        const sample = document.createElement('span');
        sample.style.color = 'var(--ui-color-border)';
        node.append(sample);
        const expected = getComputedStyle(sample).color;
        sample.remove();
        const boundary = parseFloat(css.borderTopWidth) > 0 && css.borderTopStyle !== 'none' &&
          css.borderTopColor === expected && expected !== 'rgba(0, 0, 0, 0)';
        const fits = node.scrollWidth <= node.clientWidth + 1 && rect.left >= -1 && rect.right <= innerWidth + 1;
        return size && boundary && fits ? [] : [{label:node.textContent?.trim(), height:rect.height, boundary, fits}];
      }));
      expect.soft(failures, path + ' at ' + width).toEqual([]);
    }
  }
});

test('the edit command stays beside its value at large text and has a visible action cue', async ({page}) => {
  await page.setViewportSize({width: 320, height: 800});
  await page.goto('/catalog/tables');
  await page.evaluate(() => {
    // The consumer may have the browser default instead of the catalog's underline rule.
    document.documentElement.style.textUnderlinePosition = 'auto';
    document.documentElement.style.fontSize = '200%';
  });
  const editor = page.locator('ui-cell-editor[controlid="single-editor"]');
  const edit = editor.getByRole('button', {name:'編集', exact:true});
  await expect(edit).toBeVisible();
  const check = await edit.evaluate(control => {
    const box = control.getBoundingClientRect();
    const value = control.previousElementSibling!.getBoundingClientRect();
    const label = control.querySelector('.ui-action-label')!;
    const range = document.createRange();
    range.selectNodeContents(label);
    return {
      lines: new Set([...range.getClientRects()].filter(r => r.width > 0).map(r => Math.round(r.top))).size,
      separated: value.right <= box.left && value.bottom > box.top && value.top < box.bottom,
      cue: [control, label].some(el => {
        const css = getComputedStyle(el);
        // The default underline can cross the lowest strokes of 編集 at 200%.
        if (css.textDecorationLine.includes('underline')) return css.textUnderlinePosition.includes('under');
        return parseFloat(css.borderTopWidth) > 0 && css.borderTopColor !== 'rgba(0, 0, 0, 0)';
      }),
    };
  });
  expect(check).toEqual({lines:1, separated:true, cue:true});
  await edit.press('Enter');
  const input = editor.getByRole('textbox');
  await expect(input).toBeFocused();
  await input.press('Escape');
  await expect(edit).toBeFocused();
});

for (const via of ['button', 'Escape']) {
  test('gallery keeps a settings activation during close via ' + via, async ({page}) => {
    await page.goto('/gallery.html?lang=ja');
    const opener = page.locator('button.settings');
    const dialog = page.getByRole('dialog');
    await opener.press('Enter');
    const choice = dialog.getByRole('radio').nth(1);
    await choice.press('Space');
    await expect(choice).toBeChecked();
    await dialog.evaluate(el => el.addEventListener('close', () => {
      const button = document.querySelector<HTMLButtonElement>('button.settings')!;
      button.click();
      button.dataset.reactivated = 'true';
    }, {once:true, capture:true}));
    if (via === 'button') await dialog.locator('.dismiss').press('Enter');
    else await page.keyboard.press('Escape');
    await expect(opener).toHaveAttribute('data-reactivated', 'true');
    await expect(dialog).toBeVisible();
    await expect(choice).toBeChecked();
    await expect.poll(() => dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
    const other = dialog.getByRole('radio').nth(2);
    await other.press('Space');
    await expect(other).toBeChecked();
    await dialog.locator('.dismiss').press('Enter');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
    await expect(page.getByRole('main')).toHaveAttribute('data-ui-profile', 'print');
  });
}
