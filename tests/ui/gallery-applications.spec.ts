import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './catalog-test';

const desktop = { width: 1360, height: 900 };
const phone = { width: 390, height: 844 };

test('変更・入力エラー・保存内容を申請ごとに保持し、選択中の入力だけを戻す', async ({ page }) => {
  await page.setViewportSize(desktop);
  await page.goto('/gallery.html?scene=edit&profile=coast');
  const editor = page.locator('application-editor');
  const name = editor.getByRole('textbox', { name: /申請名/ });
  const notes = editor.getByRole('textbox', { name: '補足' });
  const reviewed = editor.getByRole('checkbox', { name: '内容を確認しました' });
  const save = editor.getByRole('button', { name: '変更を保存' });
  const first = editor.getByRole('button', { name: /会議室の備品購入/ });
  const second = editor.getByRole('button', { name: /出張旅費の精算/ });
  const changes = editor.getByRole('region', { name: '未保存の変更' });

  await expect(name).toHaveValue('会議室の備品購入');
  await expect(changes).toContainText('1件');
  await expect(changes).toContainText(/一般.*備品/);
  await editor.getByRole('radio', { name: '備品' }).press('ArrowRight');
  await expect(editor.getByRole('radio', { name: '旅費' })).toBeChecked();
  await name.fill('打合せ');
  await notes.fill('移動に必要です。');
  await reviewed.check();
  await expect(changes).toContainText('4件');
  await expect(first).toBeVisible();

  await second.press('Enter');
  await expect(name).toHaveValue('出張旅費の精算');
  await expect(reviewed).not.toBeChecked();
  await name.fill('　 ');
  await notes.fill('領収書を添付予定');
  await save.press('Enter');
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toHaveAccessibleDescription(/申請名を入力/);
  await expect(second).toBeVisible();

  await first.click();
  await expect(name).toHaveValue('打合せ');
  await expect(notes).toHaveValue('移動に必要です。');
  await expect(reviewed).toBeChecked();
  await editor.getByRole('button', { name: '入力を戻す' }).press('Enter');
  await expect(name).toHaveValue('会議室の備品購入');
  await expect(notes).toHaveValue('会議室のモニターを更新します。');
  await expect(editor.getByRole('radio', { name: '一般' })).toBeChecked();
  await expect(reviewed).not.toBeChecked();
  await expect(changes).toContainText('0件');

  await second.click();
  await expect(name).toHaveValue('　 ');
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(notes).toHaveValue('領収書を添付予定');
  await name.fill('出張精算・修正');
  await save.click();
  await expect(changes).toContainText('0件');
  await expect(editor.getByRole('button', { name: /出張精算・修正/ })).toBeVisible();
  await name.fill('下書き');
  await editor.getByRole('button', { name: '入力を戻す' }).click();
  await expect(name).toHaveValue('出張精算・修正');
  await page.reload();
  await expect(second).toBeVisible();
});

test('狭幅の一覧検索から編集へ戻り、選択、詳細、メニュー、保存をキーボードで操作できる', async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto('/gallery.html?scene=edit&profile=flow');
  const editor = page.locator('application-editor');
  const picker = editor.getByRole('combobox', { name: '申請区分' });
  const name = editor.getByRole('textbox', { name: /申請名/ });
  const back = editor.getByRole('button', { name: '申請一覧' });
  const more = editor.getByRole('button', { name: 'その他の操作' });
  const first = editor.getByRole('button', { name: /会議室の備品購入/ });
  const search = editor.getByRole('searchbox', { name: '申請を検索' });

  await expect(picker).toHaveValue('general');
  await editor.getByRole('button', { name: '変更を保存' }).press('Enter');
  await expect(editor.getByRole('status')).toContainText('保存する変更はありません。');
  await picker.selectOption({ label: '備品' });
  await name.fill('会議室の机');
  await back.press('Enter');
  await expect(first).toBeFocused();
  await expect(editor.getByRole('heading', { name: '申請一覧', level: 1 })).toBeVisible();
  await expect(first).toContainText('一般（保存済み）');
  await expect(first).toContainText('未保存の変更あり');
  await search.fill('該当なし');
  await expect(editor.getByText('申請が見つかりません。')).toBeVisible();
  await editor.getByRole('button', { name: '検索をクリア' }).press('Enter');
  await expect(search).toBeFocused();
  await search.fill('旅費');
  await expect(first).toBeHidden();
  await editor.getByRole('button', { name: /出張旅費の精算/ }).press('Enter');
  await expect(picker).toHaveValue('travel');
  await back.click();
  await expect(search).toHaveValue('旅費');
  await search.clear();
  await first.press('Enter');
  await expect(name).toHaveValue('会議室の机');
  await expect(picker).toHaveValue('equipment');

  const detail = editor.getByRole('button', { name: /申請の詳細/ });
  await detail.press('Enter');
  const dialog = editor.getByRole('dialog', { name: '申請の詳細' });
  await expect(dialog).toContainText('会議室の机');
  await expect(dialog).toContainText('会議室の備品購入');
  await page.keyboard.press('Escape');
  await expect(detail).toBeFocused();

  await picker.focus();
  await page.setViewportSize(desktop);
  const equipment = editor.getByRole('radio', { name: '備品' });
  await expect(equipment).toBeChecked();
  await expect(equipment).toBeFocused();
  await expect(name).toHaveValue('会議室の机');
  await page.setViewportSize(phone);
  await expect(picker).toBeFocused();
  await more.press('Enter');
  await expect(editor.getByRole('menuitem', { name: '表示設定' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(more).toBeFocused();
  await more.press('Enter');
  await editor.getByRole('menuitem', { name: '入力を戻す' }).press('Enter');
  await expect(name).toHaveValue('会議室の備品購入');
  await expect(picker).toHaveValue('general');
  await name.fill('交換用モニター');
  await picker.selectOption({ label: '備品' });
  await editor.getByRole('button', { name: '変更を保存' }).press('Enter');
  await expect(editor.getByRole('status')).toContainText('変更を保存しました。');
  await back.click();
  const saved = editor.getByRole('button', { name: /交換用モニター/ });
  await expect(saved).toContainText('備品');
  await search.fill('備品');
  await expect(saved).toBeVisible();
  await search.fill('一般');
  await expect(saved).toBeHidden();
});

for (const moved of [false, true]) {
  test('配色の描画より先に設定を閉じたとき、' + (moved ? '移動した入力欄にとどまる' : '残るメニューで操作を続けられる'), async ({ page }) => {
    await page.setViewportSize(phone);
    await page.goto('/gallery.html?scene=edit&profile=coast');
    const name = page.getByRole('textbox', { name: /申請名/ });
    const more = page.getByRole('button', { name: 'その他の操作' });
    const settings = page.getByRole('button', { name: '表示設定', exact: true });
    const panel = page.getByRole('dialog', { name: '表示設定' });
    await name.fill('編集中の申請');
    await settings.press('Enter');
    await expect(panel).toBeVisible();

    // Hold the application render while the browser closes the dialog.
    const time = new Date('2026-10-05T00:00:00Z');
    await page.clock.install({ time: time.getTime() - 60_000 });
    await page.clock.pauseAt(time);
    const closed = await panel.evaluateHandle(dialog => ({
      done: new Promise<void>(resolve => dialog.addEventListener('close', () => resolve(), { once: true })),
    }));
    await panel.getByRole('radio', { name: '風の軌跡' }).press('Space');
    await page.keyboard.press('Escape');
    await closed.evaluate(event => event.done);
    await expect(page.locator('html')).toHaveAttribute('data-ui-profile', 'flow');
    await expect(settings).toBeVisible();
    if (moved) await name.focus();

    await page.clock.runFor(100);
    await page.clock.resume();
    await expect(page.getByRole('main')).toHaveAttribute('data-ui-profile', 'flow');
    await expect(settings).toHaveCount(0);
    await expect(name).toHaveValue('編集中の申請');
    await expect(moved ? name : more).toBeFocused();
    if (!moved) {
      await page.keyboard.press('Enter');
      await expect(page.getByRole('menuitem', { name: '表示設定' })).toBeVisible();
    }
  });
}

for (const profile of ['coast', 'flow', 'print']) {
  test(`申請編集 ${profile} は広幅と狭幅で操作でき、英語を拡大しても画面内に収まる`, async ({ page }) => {
    const editor = page.locator('application-editor');
    await page.setViewportSize(desktop);
    await page.goto('/gallery.html?scene=edit&profile=' + profile);
    const save = editor.getByRole('button', { name: '変更を保存' });
    await expect(save).toBeInViewport({ ratio: 1 });
    await expect(editor.getByRole('radio', { name: '備品' })).toBeChecked();
    await expect(editor.getByRole('checkbox')).toBeInViewport({ ratio: 1 });
    expect((await new AxeBuilder({ page }).include('application-editor').analyze()).violations).toEqual([]);

    await page.setViewportSize(phone);
    await page.reload();
    await expect(save).toBeInViewport({ ratio: 1 });
    await expect(editor.getByRole('combobox')).toHaveValue('general');
    expect((await new AxeBuilder({ page }).include('application-editor').analyze()).violations).toEqual([]);
    await save.focus();
    await page.setViewportSize(desktop);
    await expect(save).toBeFocused();
    await page.setViewportSize(phone);
    await expect(save).toBeFocused();

    await page.setViewportSize({ width: 320, height: phone.height });
    await page.goto('/gallery.html?scene=edit&profile=' + profile + '&lang=en');
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    const input = editor.getByRole('textbox', { name: /Request name/ });
    await input.fill('MeetingRoomEquipment'.repeat(8));
    await editor.getByRole('button', { name: 'Save changes' }).click();
    await editor.getByRole('button', { name: 'Requests' }).click();
    await expect(editor.getByRole('button', { name: /MeetingRoomEquipment/ })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await editor.getByRole('button', { name: /MeetingRoomEquipment/ }).click();
    await expect(input).toHaveValue('MeetingRoomEquipment'.repeat(8));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}

test('詳細やメニューを開いたまま履歴で戻っても、移動先を操作でき、進むと下書きに戻れる', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/gallery.html?scene=signal&profile=flow');
  const preferences = page.getByRole('button',{name:'表示設定',exact:true});
  await preferences.press('Enter');
  await page.getByRole('dialog',{name:'表示設定'}).getByRole('button',{name:'申請の編集'}).press('Enter');
  const draft = page.getByRole('textbox',{name:/申請名/});
  await draft.fill('下書きは後で確認する');
  for (const kind of ['details','menu']) {
    if (kind === 'details') {
      await page.getByRole('button',{name:/申請の詳細/}).press('Enter');
      await expect(page.getByRole('dialog',{name:'申請の詳細'})).toBeVisible();
    } else {
      await page.getByRole('button',{name:'その他の操作'}).press('Enter');
      await expect(page.getByRole('menu')).toBeVisible();
    }
    await page.goBack();
    await expect(page.getByRole('main')).toHaveAttribute('data-scene','signal');
    await expect(page.locator('dialog:modal, :popover-open')).toHaveCount(0);
    await expect(page.getByRole('heading',{name:'毎時の風速'})).toBeFocused();
    await preferences.click();
    await expect(page.getByRole('dialog',{name:'表示設定'})).toBeVisible();
    await page.keyboard.press('Escape');
    await page.goForward();
    await expect(draft).toHaveValue('下書きは後で確認する');
    await expect(page.locator('dialog:modal, :popover-open')).toHaveCount(0);
  }
});
