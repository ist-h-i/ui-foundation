import { expect, test } from './catalog-test';

test('standalone Select keeps the native field and provides both naming paths', async ({ page }) => {
  await page.goto('/catalog');
  const select = page.locator('#request-department');
  const field = page.locator('ui-select').filter({ has: select });
  const switchMode = page.getByRole('button', { name: '申請先の表示を切替', exact: true });
  await expect(field.locator('.ui-form-field-requirement')).toHaveText('必須');
  await select.selectOption('sales');
  await select.evaluate(control => { control.dataset['instanceProbe'] = 'existing'; });
  await switchMode.click();
  await expect(field.locator('.ui-form-field-label')).toHaveCount(0);
  await expect(select).toHaveAttribute('data-instance-probe', 'existing');
  await expect(select).toHaveAccessibleName('申請先');
  await expect(select).toHaveValue('sales');
  await expect(select).toHaveJSProperty('required', true);
  await select.selectOption('general');
  await expect(page.getByTestId('form-values')).toContainText('"department":"general"');
  await expect(page.getByRole('combobox', { name: '表示する部署', exact: true })).toHaveAttribute('id', 'catalog-department-filter');
  await switchMode.click();
  await expect(field.locator('.ui-form-field-requirement')).toHaveText('必須');
  await expect(select).toHaveValue('general');
});

test('standalone search and candidate controls keep their keyboard and form contracts', async ({ page }) => {
  await page.goto('/catalog');
  const search = page.locator('#request-search');
  const owner = page.locator('#request-owner');
  const searchField = page.locator('ui-search-input').filter({ has: search });
  const ownerField = page.locator('ui-combobox').filter({ has: owner });
  await expect(searchField.locator('.ui-form-field-label')).toBeVisible();
  await expect(ownerField.locator('.ui-form-field-label')).toBeVisible();
  await search.fill('備品');
  await page.getByRole('button', { name: '検索と候補の表示を切替', exact: true }).evaluate(button => {
    (button as HTMLButtonElement).click();
  });
  for (const field of [searchField, ownerField]) {
    await expect(field.locator('.ui-form-field-label')).toHaveCount(0);
    await expect(field.locator('ui-form-field')).toHaveCSS('margin-block-end', '0px');
    await expect(field.getByRole('button')).toHaveCount(0);
  }
  await expect(search).toHaveAccessibleName('関連申請を検索');
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('備品');
  await search.press('Enter');
  await expect(page.getByTestId('search-requests')).toContainText('備品');
  await expect(owner).toHaveAccessibleName('担当部署');
  await owner.fill('営業');
  await owner.press('ArrowDown');
  await owner.press('Enter');
  await expect(page.getByTestId('form-values')).toContainText('"owner":"sales"');
  await expect(owner).toBeFocused();
});

test('standalone DatePicker preserves native requirements and validation feedback', async ({ page }) => {
  await page.goto('/catalog');
  const date = page.locator('#event-date');
  const field = page.locator('ui-date-picker').filter({ has: date });
  await expect(field.locator('.ui-form-field-requirement')).toHaveText('必須');
  await date.focus();
  const switchMode = page.getByRole('checkbox', { name: '予定日を入力欄だけで表示', exact: true });
  await switchMode.evaluate(checkbox => { (checkbox as HTMLInputElement).click(); });
  await expect(field.locator('.ui-form-field-label')).toHaveCount(0);
  await expect(field.getByRole('button')).toHaveCount(0);
  await expect(date).toHaveAccessibleName('予定日');
  await expect(date).toBeFocused();
  await expect(date).toHaveValue('2026-10-05');
  await expect(date).toHaveJSProperty('required', true);
  await date.fill('2026-10-03');
  await switchMode.focus();
  await expect(date).toHaveAttribute('aria-invalid', 'true');
  await date.fill('2026-10-06');
  await expect(page.getByTestId('date-values')).toContainText('"date":"2026-10-06"');
  await expect(date).not.toHaveAttribute('aria-invalid');
});

test('standalone temporal and hierarchy variants keep their native control named', async ({ page }) => {
  await page.goto('/catalog/static-runtime');
  await expect(page.getByRole('heading', { name: '静的警告の実行時検証' })).toBeVisible();
  const variants = [
    ['TimePicker', '09:30'], ['DateTimePicker', '2026-10-05T09:30'],
    ['MonthPicker', '2026-10'], ['YearPicker', '2026'],
    ['TreeSelect', null], ['Cascader', null],
  ] as const;
  for (const [component, value] of variants) {
    const controlId = 'standalone-' + component;
    const id = await page.evaluate(({ component, controlId, value }) => {
      type Runtime = { create(name: string, inputs: Record<string, unknown>): number };
      const runtime = (window as unknown as { __runtime: Runtime }).__runtime;
      const selection = value === null ? { nodes: [{ id: 'tokyo', label: '東京支店' }] } : { value, clearable: false };
      return runtime.create(component, { controlId, label: '対象入力', presentation: 'standalone', ...selection });
    }, { component, controlId, value });
    const field = page.locator(`[data-runtime-id="${id}"]`);
    const control = field.locator('#' + controlId);
    await expect(field.locator('.ui-form-field-label')).toHaveCount(0);
    await expect(control).toHaveAccessibleName('対象入力');
    if (value !== null) {
      await expect(control).toHaveValue(value);
    } else {
      await control.press('ArrowDown');
      await expect(field.getByRole('dialog')).toContainText('東京支店');
      await page.keyboard.press('Escape');
      await expect(control).toBeFocused();
    }
  }
});

test('the error summary focuses a field after the application reveals it', async ({ page }) => {
  await page.goto('/catalog');
  await expect(page.locator('#catalog-filter-note')).toHaveCount(0);
  await page.getByRole('button', { name: '絞り込みの補足: 説明を確認してください', exact: true }).click();
  await expect(page.locator('#catalog-filter-note')).toBeFocused();
  const field = page.locator('ui-text-input').filter({ has: page.locator('#catalog-filter-note') });
  await expect(field.locator('.ui-form-field-requirement')).toHaveCount(0);
});

test('date ranges describe their interval requirement at group level', async ({ page }) => {
  await page.goto('/catalog');
  const group = page.locator('#event-range');
  await expect(group.getByText('任意', { exact: true })).toHaveCount(0);
  await expect(group.locator('#event-range-endpoints')).toHaveCount(0);
  await group.locator('#event-range-start').fill('2026-10-05');
  await expect(group.locator('#event-range-endpoints')).toHaveText('開始日と終了日を選択してください。');
  await expect(group).toHaveAttribute('aria-describedby', /event-range-endpoints/);
  await group.locator('#event-range-end').fill('2026-10-05');
  await expect(group.locator('#event-range-endpoints')).toHaveCount(0);
  await page.getByRole('checkbox', { name: '期間を入力欄だけで表示' }).check();
  await expect(group.locator('.ui-range-calendars')).toHaveCount(0);
  await expect(group.getByRole('button', { name: /カレンダー/ })).toHaveCount(0);
  await expect(group.locator('#event-range-start')).toHaveValue('2026-10-05');
  await expect(group.locator('#event-range-end')).toHaveValue('2026-10-05');
});

test('an agenda without moves displays events without offering an edit', async ({ page }) => {
  await page.goto('/catalog/scheduler');
  const agenda = page.locator('ui-agenda');
  await expect(agenda.locator('[data-scheduler-event]:visible').first()).toBeVisible();
  await expect(agenda.locator('[data-move-editor]')).toHaveCount(0);
  await expect(agenda.locator('[data-scheduler-status]')).not.toContainText('移動先を編集');
  await expect(page.locator('ui-scheduler [data-move-editor]:enabled:visible').first()).toBeVisible();
});

test('custom criteria editors and step actions use the existing value and transition contracts', async ({ page }) => {
  await page.goto('/catalog/choices');
  const filter = page.locator('ui-filter-builder').filter({ has: page.locator('#composed-criteria-department-value') });
  await filter.locator('#composed-criteria-department-value').fill('営業');
  await expect(page.getByTestId('composed-criterion')).toContainText('"value": "営業"');
  await expect(filter.getByRole('button', { name: '条件を保存', exact: true })).toHaveCount(0);
  await expect(filter.getByRole('button', { name: '条件を消去', exact: true })).toHaveCount(0);

  const wizard = page.locator('ui-wizard').filter({ has: page.getByRole('heading', { name: '提出前の確認', exact: true }) });
  await expect(wizard.getByRole('group', { name: '内容の確認', exact: true })).toBeVisible();
  await expect(wizard.getByRole('heading', { name: '内容の確認', exact: true })).toHaveCount(0);
  await wizard.getByRole('button', { name: '確認の次へ', exact: true }).click();
  await expect(wizard.getByRole('heading', { name: '提出先の確認', exact: true })).toBeFocused();
});
