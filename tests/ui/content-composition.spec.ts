import {expect, test} from './catalog-test';

test.beforeEach(async ({page}) => {
  await page.goto('/catalog/content-composition');
  await expect(page.getByRole('heading',{name:'一覧・添付・編集の構成'})).toBeVisible();
});

test('server DataView keeps provided rows, query and request state distinct', async ({page}) => {
  const view = page.getByTestId('server-list');
  await expect(view.getByText('申請 A',{exact:true})).toBeVisible();
  await expect(view.getByText('42件',{exact:true})).toBeVisible();
  await expect(page.getByTestId('server-query')).toHaveText('送信済み / 2');
  await view.getByRole('button',{name:'次へ'}).click();
  await expect(page.getByTestId('server-query')).toHaveText('送信済み / 3');
  await view.getByRole('searchbox').fill('再審査');
  await expect(page.getByTestId('server-query')).toHaveText('再審査 / 1');
  await expect(view.getByText('申請 A',{exact:true})).toBeVisible();

  await page.getByRole('button',{name:'初回取得',exact:true}).click();
  await expect(view.getByText('最初のページを取得しています')).toBeVisible();
  await expect(view.getByText('0件',{exact:true})).toHaveCount(0);
  const tables = [page.getByTestId('server-native-table'),page.getByTestId('server-virtual-table')];
  for (const table of tables) {
    await expect(table.getByText('一覧を取得しています。',{exact:true})).toBeVisible();
    await expect(table.getByText('データはありません。',{exact:true})).toHaveCount(0);
  }
  await page.getByRole('button',{name:'一時障害',exact:true}).click();
  for (const table of tables) await expect(table.getByText('一覧を取得できません。',{exact:true})).toBeVisible();

  await page.getByRole('button',{name:'一覧を更新',exact:true}).click();
  await expect(view.getByText('取得済みの結果を表示しながら更新しています')).toBeVisible();
  await expect(view.getByText('申請 A',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'一時障害',exact:true}).click();
  await expect(view.getByText('一覧の取得に失敗しました')).toBeVisible();
  await expect(view.getByText('申請 A',{exact:true})).toBeVisible();
  await view.getByRole('button',{name:'一覧を再取得'}).click();
  await expect(view.getByText('42件',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'検索結果なし',exact:true}).click();
  await expect(view.getByText('0件',{exact:true})).toBeVisible();
  for (const table of tables) {
    await expect(table.getByText('条件に一致する結果はありません。',{exact:true})).toBeVisible();
    await expect(table.getByText('データはありません。',{exact:true})).toHaveCount(0);
  }

});

test('an empty server page does not imply that the entire search is empty', async ({page}) => {
  const view = page.getByTestId('server-list');
  for (const total of [null, 5]) {
    await page.evaluate(total => {
      type Fixture = {listRows:{set(rows:never[]):void}; total:{set(total:number|null):void}};
      const {ng} = globalThis as unknown as {ng:{getComponent(element:Element):Fixture}};
      const fixture = ng.getComponent(document.querySelector('fixture-app')!);
      fixture.listRows.set([]);
      fixture.total.set(total);
    },total);
    for (const id of ['server-native-table','server-virtual-table']) {
      await expect(page.getByTestId(id).getByText('このページに表示する項目はありません。')).toBeVisible();
    }
    await expect(view.getByText(total === null ? 'このページに表示する項目はありません。' : 'このページはありません。前のページに戻ってください。')).toBeVisible();
    await expect(view.getByRole('button',{name:'前へ'})).toBeEnabled();
  }
  await view.getByRole('button',{name:'前へ'}).click();
  await expect(page.getByTestId('server-query')).toHaveText('送信済み / 1');
  await expect(view.getByText('5件',{exact:true})).toBeVisible();
  for (const id of ['server-list','server-native-table','server-virtual-table']) {
    await expect(page.getByTestId(id).getByText('このページに表示する項目はありません。')).toBeVisible();
  }
});

test('a removed server page offers a way back without showing contradictory counts', async ({page}) => {
  const view = page.getByTestId('server-list');
  await view.getByRole('button',{name:'次へ'}).click();
  await page.getByRole('button',{name:'検索結果なし',exact:true}).click();
  await expect(view.getByText('このページはありません。前のページに戻ってください。')).toBeVisible();
  await expect(view.getByText(/ページ$/)).toHaveCount(0);
  await expect(page.getByTestId('server-query')).toHaveText('送信済み / 3');
  await view.getByRole('button',{name:'前へ'}).click();
  await expect(page.getByTestId('server-query')).toHaveText('送信済み / 1');
  await expect(view.getByText('条件に一致する項目はありません。')).toBeVisible();
});

test('removing a focused row does not ask the app to evaluate stale action permissions', async ({page}) => {
  const table = page.getByRole('table',{name:'審査中の申請'});
  await table.getByRole('button',{name:'詳細を開く',exact:true}).first().focus();
  await page.evaluate(() => {
    type Row = {id:string; review:string};
    type Fixture = {tableRows:{():readonly Row[]; set(rows:readonly Row[]):void}};
    const {ng} = globalThis as unknown as {ng:{getComponent(element:Element):Fixture}};
    const fixture = ng.getComponent(document.querySelector('fixture-app')!);
    const [removed,...rest] = fixture.tableRows();
    fixture.tableRows.set(rest);
    Object.defineProperty(removed,'review',{get(){throw new Error('Read permissions for a deleted row');}});
  });
  await expect(table.getByText('申請 A',{exact:true})).toHaveCount(0);
  await expect(table.locator('xpath=..')).toBeFocused();
});

test('row actions use keyboard overflow and typed cell actions work in a virtual table', async ({page}) => {
  const table = page.getByRole('table',{name:'審査中の申請'});
  await expect(table.getByRole('button',{name:/申請 Bのその他の操作/})).toHaveCount(0);
  const inline = table.getByRole('button',{name:'詳細を開く',exact:true}).first();
  await expect.poll(() => inline.locator('.ui-action-label').evaluate(label => {
    const contents=document.createRange();
    contents.selectNodeContents(label);
    return [...contents.getClientRects()].length;
  })).toBe(1);
  const trigger = table.getByRole('button',{name:'申請 Aのその他の操作'});
  await trigger.focus();
  await trigger.press('ArrowDown');
  const command = page.getByRole('menuitem',{name:'審査を再開'});
  await expect(command).toBeFocused();
  await command.press('Enter');
  await expect(page.getByTestId('table-action')).toHaveText('reopen:a');
  await expect(trigger).toBeFocused();

  const virtual = page.getByRole('table',{name:'仮想表示の申請'});
  await expect(virtual.getByRole('columnheader',{name:'管理番号'})).toBeVisible();
  await expect(virtual.getByRole('columnheader',{name:'操作',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'表示判定数を確認'}).evaluate(button=>(button as HTMLButtonElement).click());
  const calls=Number(await page.getByTestId('visibility-samples').textContent());
  expect(calls).toBeGreaterThan(0);
  expect(calls).toBeLessThan(100);

  const virtualTrigger = virtual.getByRole('button',{name:'申請 Bのその他の操作'});
  const fitsCell=()=>virtualTrigger.evaluate(element=>{
    const button=element.getBoundingClientRect(), cell=element.closest('[role=cell]')?.getBoundingClientRect();
    return !!cell && button.top>=cell.top-1 && button.bottom<=cell.bottom+1 &&
      button.left>=cell.left-1 && button.right<=cell.right+1 && element.scrollHeight<=element.clientHeight+1;
  });
  await expect.poll(fitsCell).toBe(true);
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await expect.poll(fitsCell).toBe(true);
  await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'));
  await expect.poll(fitsCell).toBe(true);

  await virtualTrigger.focus();
  await virtualTrigger.press('ArrowDown');
  await expect(page.getByRole('menuitem',{name:'審査を再開',exact:true})).toHaveCount(0);
  const virtualCommand = page.getByRole('menuitem',{name:'詳細を開く',exact:true});
  await expect(virtualCommand).toBeFocused();
  await virtualCommand.press('Enter');
  await expect(page.getByTestId('table-action')).toHaveText('virtual-open:b');
  await expect(virtualTrigger).toBeFocused();
  await virtualTrigger.press('ArrowDown');
  await expect(virtualCommand).toBeFocused();
  await virtualCommand.press('Tab');
  const nextDataCell=virtual.locator('[data-ui-virtual-index="2"]').getByRole('cell').nth(1);
  await expect(nextDataCell).toBeFocused();


  const projectedAction = virtual.getByRole('button',{name:'申請 B',exact:true});
  await projectedAction.focus();
  await projectedAction.press('Enter');
  await expect(page.getByTestId('table-action')).toHaveText('virtual:b');
  await inline.focus();
  await page.getByRole('button',{name:'行操作の表示を切り替える'}).evaluate(button=>(button as HTMLButtonElement).click());
  await expect(inline).toHaveCount(0);
  await expect(table.locator('xpath=..')).toBeFocused();

});

test('row actions refresh when a new collection reuses an updated row object', async ({page}) => {
  const table = page.getByRole('table',{name:'審査中の申請'});
  const virtual = page.getByRole('table',{name:'仮想表示の申請'});
  const nativeTrigger = table.getByRole('button',{name:'申請 Aのその他の操作'});
  const virtualTrigger = virtual.getByRole('button',{name:'申請 Aのその他の操作'});
  const command = page.getByRole('menuitem',{name:'審査を再開',exact:true});
  for (const trigger of [nativeTrigger,virtualTrigger]) {
    await trigger.press('ArrowDown');
    await expect(command).toBeEnabled();
    await page.keyboard.press('Escape');
  }
  const publish = page.getByRole('button',{name:'行の審査状態を更新'});
  await publish.click();
  for (const trigger of [nativeTrigger,virtualTrigger]) {
    await trigger.press('ArrowDown');
    await expect(command).toBeDisabled();
    await page.keyboard.press('Escape');
  }
  await publish.click();
  await expect(nativeTrigger).toHaveCount(0);
  await virtualTrigger.press('ArrowDown');
  await expect(page.getByRole('menuitem',{name:'詳細を開く',exact:true})).toBeFocused();
  await expect(command).toHaveCount(0);
});

test('item content can be composed while tree selection and action capabilities stay owned', async ({page}) => {
  const tree = page.getByRole('combobox',{name:/支店の選択/});
  await tree.click();
  await expect(page.getByText('東京支店 · 営業 · 1',{exact:true})).toBeVisible();
  await page.getByRole('treeitem',{name:/東京支店/}).press('Enter');
  await expect(tree).toHaveValue('東京支店');
  await expect(page.getByTestId('card-title')).toHaveText('添付を確認 · 未処理');
  const explorer = page.getByRole('region',{name:/閲覧資料/});
  await expect(explorer.getByTestId('file-title')).toHaveText('手続きの案内 選択中');
  await expect(explorer.getByRole('button',{name:'開く',exact:true})).toBeEnabled();
  await expect(explorer.getByRole('textbox',{name:'新しい名前'})).toHaveCount(0);
});

test('compact attachment and editor presentations remove irrelevant controls', async ({page}) => {
  const upload = page.locator('ui-file-upload');
  await expect(upload.locator('ui-upload-list')).toHaveCount(0);
  const chooserEvent = page.waitForEvent('filechooser');
  await upload.getByRole('button',{name:'書類を添付'}).click();
  const chooser = await chooserEvent;
  await chooser.setFiles({name:'提出.txt',mimeType:'text/plain',buffer:Buffer.from('提出資料')});
  await expect(page.getByTestId('picked')).toHaveText('提出.txt');

  const chat = page.locator('ui-chat');
  await expect(chat.locator('input[type=file]')).toHaveCount(0);
  await chat.locator('textarea').fill('添付なしのメモ');
  await chat.getByRole('button',{name:'送信',exact:true}).click();
  await expect(page.getByTestId('sent')).toHaveText('添付なしのメモ / 0');

  const editor = page.locator('ui-rich-text-editor');
  await expect(editor.locator('input[type=url]')).toHaveCount(0);
  await page.getByRole('button',{name:'リンク編集の切り替え'}).click();
  await expect(editor.locator('input[type=url]')).toBeVisible();
  await expect(editor.locator('input[type=text]')).toHaveCount(0);
});

test('media and PDF use the selected controls and keep page navigation available', async ({page}) => {
  const native = page.locator('ui-audio-player[label="ネイティブの録音"]');
  await expect(native.locator('audio')).toHaveJSProperty('controls',true);
  await expect(native.getByRole('button',{name:'再生',exact:true})).toHaveCount(0);
  await native.getByRole('combobox',{name:'字幕'}).selectOption('ja');
  await expect.poll(() => native.locator('audio').evaluate((audio:HTMLAudioElement) => audio.textTracks[0]?.mode)).toBe('showing');


  const custom = page.locator('ui-audio-player[label="埋め込み用の録音"]');
  await expect(custom.locator('audio')).toHaveJSProperty('controls',false);
  await expect(custom.getByRole('slider',{name:'再生位置'})).toBeVisible();
  await expect(custom.getByRole('combobox',{name:'字幕'})).toHaveCount(0);

  const pdf = page.locator('ui-pdf-viewer');
  await expect(pdf.getByRole('button',{name:'次のページ'})).toHaveCount(0);
  await pdf.getByRole('button',{name:'2ページ目を確認'}).click();
  await expect(pdf.locator('canvas')).toHaveAttribute('aria-label',/2/);
  await pdf.getByRole('region',{name:/審査資料のページ表示/}).press('Alt+PageUp');
  await expect(pdf.locator('canvas')).toHaveAttribute('aria-label',/1/);
});
