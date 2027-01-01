import {test,expect} from './catalog-test';
import AxeBuilder from '@axe-core/playwright';
import {uiProfiles} from '../../.ui/generated/profiles';

for(const profile of uiProfiles.profiles){
 test.describe(profile.id+' floating regions',()=>{
  test.beforeEach(async({page})=>{await page.goto('/catalog');await page.locator('#catalog-profile').selectOption(profile.id);await page.getByRole('region',{name:'Card・Menu・Dialog・通知の検証'}).scrollIntoViewIfNeeded();});
  if (profile.id === 'guided') {
   test('Card templates, region switches, loading and fold preserve edits and recover focus',async({page})=>{
    const card=page.locator('ui-card').filter({has:page.locator('#verification-card-content')});const input=page.getByRole('textbox',{name:'Card内メモ'});await input.fill('再開する下書き');
    await expect(card).toContainText('見出しテンプレート: 申請内容');await expect(card).toContainText('画像テンプレート');await expect(card).toContainText('フッターテンプレート');
    await page.getByRole('button',{name:'本文から折り畳む'}).click();await expect(input).toBeHidden();await expect(page.getByRole('button',{name:'展開: 申請内容'})).toBeFocused();await page.getByRole('button',{name:'展開: 申請内容'}).click();await expect(input).toHaveValue('再開する下書き');
    await page.getByLabel('Card見出し',{exact:true}).uncheck();await page.getByRole('button',{name:'本文から折り畳む'}).click();await expect(page.getByRole('button',{name:'展開: 申請内容'})).toBeFocused();await page.getByRole('button',{name:'展開: 申請内容'}).click();
    await page.getByRole('button',{name:'本文を隠す'}).click();await expect(input).toBeHidden();await expect(page.getByRole('button',{name:'折り畳む: 申請内容'})).toBeFocused();await page.getByLabel('Card本文',{exact:true}).check();await expect(input).toHaveValue('再開する下書き');
    for(const label of ['Card画像','Cardフッター','Card操作']){await page.getByLabel(label,{exact:true}).uncheck();await page.getByLabel(label,{exact:true}).check();}
    await page.getByLabel('Card取得中',{exact:true}).check();await expect(card.locator('article')).toHaveAttribute('aria-busy','true');await expect(card.getByRole('status')).toHaveText('内容を読み込んでいます。');await page.getByRole('button',{name:'Cardの操作を実行'}).click();await expect(page.getByTestId('card-actions')).toHaveText('Card操作: 1');
    for(const text of ['投影見出し','投影本文','投影メディア','投影フッター'])await expect(page.getByText(text,{exact:true})).toBeVisible();
   });
   test('Menu enters and leaves three levels, returns to each parent and keeps disabled items inert',async({page})=>{
    const trigger=page.getByRole('button',{name:'申請の操作',exact:true});await trigger.focus();await trigger.press('ArrowDown');await expect(page.getByRole('menuitem',{name:'ファイル',exact:true})).toBeFocused();
    await expect(page.getByRole('menuitem',{name:'非表示の操作'})).toHaveCount(0);await page.getByRole('menuitem',{name:'ファイル',exact:true}).press('ArrowRight');await expect(page.getByRole('menuitem',{name:'新規',exact:true})).toBeFocused();await page.getByRole('menuitem',{name:'新規',exact:true}).press('ArrowRight');await expect(page.getByRole('menuitem',{name:'申請を作成'})).toBeFocused();
    await page.keyboard.press('Escape');await expect(page.getByRole('menuitem',{name:'新規',exact:true})).toBeFocused();await page.keyboard.press('Escape');await expect(page.getByRole('menuitem',{name:'ファイル',exact:true})).toBeFocused();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();await expect(page.locator('#recursive-menu')).not.toBeVisible();
    await trigger.press('ArrowUp');await expect(page.getByRole('menuitem',{name:'実行不可'})).toBeFocused();await page.keyboard.press('Enter');await expect(page.getByTestId('menu-selected')).toHaveText('Menu選択: ');await expect(page.locator('#recursive-menu')).toBeVisible();await page.keyboard.press('Home');await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:'Menuの次の操作'})).toBeFocused();
   });
   test('Menu起動直後の連続ArrowとEnterは論理階層に届く',async({page})=>{const trigger=page.getByRole('button',{name:'申請の操作',exact:true});await trigger.focus();await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');await expect(page.getByTestId('menu-selected')).toHaveText('Menu選択: file/new/request');await expect(trigger).toBeFocused();await page.getByLabel('RTL',{exact:true}).check();await trigger.focus();await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowLeft');await page.keyboard.press('ArrowLeft');await page.keyboard.press('Escape');await page.keyboard.press('Escape');await expect(page.getByRole('menuitem',{name:'ファイル',exact:true})).toBeFocused();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();});
   test('root inert removes the native menu popup through the shared registry',async({page})=>{
    await page.getByRole('button',{name:'申請の操作',exact:true}).click();await expect(page.locator('#recursive-menu')).toBeVisible();
    try{await page.evaluate(()=>document.documentElement.inert=true);await expect.poll(()=>page.locator('#recursive-menu').evaluate(element=>element.matches(':popover-open'))).toBe(false);}
    finally{await page.evaluate(()=>document.documentElement.inert=false);}
    await page.getByRole('button',{name:'Menuの次の操作',exact:true}).focus();await expect(page.getByRole('button',{name:'Menuの次の操作',exact:true})).toBeFocused();await expect(page.locator('#recursive-menu')).toBeHidden();
   });
  }
  test('Menu checks/radios, pointer back buttons, closeOnSelect, RTL and outside close',async({page})=>{
   await page.getByLabel('選択後Menuを閉じる',{exact:true}).uncheck();await page.getByRole('button',{name:'申請の操作',exact:true}).click();await page.getByRole('menuitem',{name:'ファイル',exact:true}).click();
   if (profile.id === 'guided') {
    await page.getByRole('menuitemcheckbox',{name:'補助説明'}).click();await expect(page.getByRole('menuitemcheckbox',{name:'補助説明'})).toHaveAttribute('aria-checked','true');await page.getByRole('menuitemradio',{name:'詳細'}).click();await expect(page.getByRole('menuitemradio',{name:'簡潔'})).toHaveAttribute('aria-checked','false');await expect(page.getByRole('menuitemradio',{name:'詳細'})).toHaveAttribute('aria-checked','true');
   }
   await page.getByRole('menuitem',{name:'親メニューに戻る',exact:true}).click();await expect(page.getByRole('menuitem',{name:'ファイル',exact:true})).toBeFocused();await page.keyboard.press('Escape');await page.getByLabel('RTL',{exact:true}).check();await page.getByRole('button',{name:'申請の操作',exact:true}).press('ArrowDown');await page.keyboard.press('ArrowLeft');await expect(page.getByRole('menuitem',{name:'新規',exact:true})).toBeFocused();await page.keyboard.press('ArrowRight');await expect(page.getByRole('menuitem',{name:'ファイル',exact:true})).toBeFocused();
   await page.getByRole('button',{name:'Menuの次の操作'}).click();await expect(page.locator('#recursive-menu')).not.toBeVisible();await expect(page.getByRole('button',{name:'Menuの次の操作'})).toBeFocused();
  });
  test('hover and context triggers close and restore the context target',async({page})=>{
   const editing=page.getByRole('textbox',{name:'Card内メモ'});await editing.focus();const hover=page.getByRole('button',{name:'hoverメニュー',exact:true});await hover.hover();await expect(editing).toBeFocused();await expect(page.locator('#hover-menu')).toBeVisible();await page.getByRole('heading',{name:'領域と浮動表示の操作確認'}).hover();await expect(page.locator('#hover-menu')).not.toBeVisible();
   const target=page.locator('.ui-menu__context');await target.focus();await target.press('Shift+F10');await expect(page.locator('#context-menu')).toBeVisible();await page.keyboard.press('Escape');await expect(target).toBeFocused();await target.click({button:'right'});await expect(page.locator('#context-menu')).toBeVisible();await page.keyboard.press('Escape');await expect(target).toBeFocused();
  });
  if (profile.id === 'guided') {
   test('Menu typeahead uses checkbox/radio labels without their decorative markers',async({page})=>{
    await page.getByRole('button',{name:'申請の操作',exact:true}).click();await page.getByRole('menuitem',{name:'ファイル',exact:true}).press('ArrowRight');await page.keyboard.press('h');await expect(page.getByRole('menuitemcheckbox',{name:'Hints 補助説明'})).toBeFocused();await page.keyboard.press('Home');await page.keyboard.press('d');await expect(page.getByRole('menuitemradio',{name:'Details 詳細'})).toBeFocused();await page.keyboard.press('Escape');await page.keyboard.press('Escape');
   });
   test('Separate OverlayHost scopes consume one outside event for only the top popup',async({page})=>{
    await page.getByRole('button',{name:'独立scopeの起動',exact:true}).click();await page.locator('#coordinator-root').getByRole('menuitem',{name:'別scopeを開く'}).click();await expect(page.locator('#coordinator-inner')).toBeVisible();await expect(page.locator('#coordinator-inner').getByRole('menuitem',{name:'別scopeを開く'})).toBeFocused();await expect(page.locator('#coordinator-root')).toBeVisible();await page.mouse.move(0,0);await page.getByRole('button',{name:'Menuの次の操作'}).click();await expect(page.locator('#coordinator-inner')).not.toBeVisible();await expect(page.locator('#coordinator-root')).toBeVisible();await page.getByRole('button',{name:'Menuの次の操作'}).click();await expect(page.locator('#coordinator-root')).not.toBeVisible();
   });
   test('Visible Menu item removal repairs focus and parent Dialog close removes its popup',async({page})=>{
    await page.getByLabel('選択後Menuを閉じる',{exact:true}).uncheck();await page.getByRole('button',{name:'申請の操作',exact:true}).click();await page.getByRole('menuitem',{name:'ファイル',exact:true}).click();await page.getByRole('menuitem',{name:'ファイルを隠す',exact:true}).click();await expect(page.getByRole('menuitem',{name:'出力',exact:true})).toBeFocused();await page.keyboard.press('ArrowDown');await expect(page.getByRole('menuitem',{name:'実行不可',exact:true})).toBeFocused();await page.keyboard.press('Escape');
    await page.getByRole('button',{name:'編集Dialogを開く',exact:true}).click();const dialog=page.getByRole('dialog',{name:'申請の編集'});await expect(dialog).toBeVisible();await dialog.getByRole('button',{name:'Dialog内Menu'}).click();await page.locator('#dialog-menu').getByRole('menuitem',{name:'出力',exact:true}).click();await expect(dialog).toBeHidden();expect(await page.locator('#dialog-menu').evaluate(element=>element.matches(':popover-open'))).toBe(false);await page.getByRole('button',{name:'申請の操作',exact:true}).click();await expect(page.locator('#recursive-menu')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#recursive-menu')).not.toBeVisible();
   });
   test('Dialog modal input changes actual native state while open without emitting completion',async({page})=>{
    await page.getByRole('button',{name:'編集Dialogを開く',exact:true}).click();const dialog=page.getByRole('dialog',{name:'申請の編集'});await expect(dialog).toBeVisible();await dialog.getByLabel('Dialogをmodalにする',{exact:true}).uncheck();await expect.poll(()=>dialog.evaluate(element=>element.matches(':modal'))).toBe(false);await expect(dialog).toBeVisible();await expect(page.getByTestId('dialog-result')).toHaveText('終了:  / ');await page.getByRole('button',{name:'Menuの次の操作'}).focus();await expect(page.getByRole('button',{name:'Menuの次の操作'})).toBeFocused();await dialog.getByLabel('Dialogをmodalにする',{exact:true}).check();await expect.poll(()=>dialog.evaluate(element=>element.matches(':modal'))).toBe(true);await dialog.getByRole('button',{name:'編集を取消'}).click();await expect(dialog).toBeHidden();
   });
   // @trace {"kind":"domain_rule","artifact_id":"overlay__dismissal--domain-rule","observed_revision":1,"check_kind":"e2e"}
   test('Dialog slots, native modal focus, nested menu Escape and typed close result',async({page})=>{
    const opener=page.getByRole('button',{name:'編集Dialogを開く',exact:true}),dialog=page.getByRole('dialog',{name:'申請の編集'});await opener.click();await expect(dialog).toBeVisible();await expect(dialog.getByRole('textbox',{name:'Dialogの入力'})).toBeFocused();expect(await dialog.evaluate(element=>element.matches(':modal'))).toBe(true);await expect(dialog).toContainText('Dialog本文テンプレート');
    await dialog.getByRole('textbox',{name:'Dialogの入力'}).fill('継続する内容');await dialog.getByRole('button',{name:'Dialog内Menu'}).click();await expect(page.locator('#dialog-menu')).toBeVisible();await page.keyboard.press('Escape');await expect(dialog).toBeVisible();await expect(dialog.getByRole('button',{name:'Dialog内Menu'})).toBeFocused();await page.keyboard.press('Escape');await expect(dialog).toBeHidden();await expect(opener).toBeFocused();await expect(page.getByTestId('dialog-result')).toHaveText('終了: escape / ');
    await opener.click();await expect(dialog.getByRole('textbox',{name:'Dialogの入力'})).toHaveValue('継続する内容');await dialog.getByRole('button',{name:'編集を確定'}).click();await expect(dialog).toBeHidden();await expect(page.getByTestId('dialog-result')).toHaveText('終了: confirm / saved');
   });
   test('Dialog busy, Escape policy, unsaved veto and explicit programmatic close retain input',async({page})=>{
    await page.getByLabel('未保存の終了を保留',{exact:true}).check();await page.getByRole('button',{name:'編集Dialogを開く',exact:true}).click();const dialog=page.getByRole('dialog',{name:'申請の編集'});await expect(dialog).toBeVisible();await page.keyboard.press('Escape');await expect(dialog).toBeVisible();await expect(page.getByTestId('dialog-held')).toHaveText('終了保留: 1');
    await dialog.getByLabel('終了を保留する',{exact:true}).uncheck();await dialog.getByLabel('処理中',{exact:true}).check();
    // Wait for the parent binding before sending Escape to the native dialog.
    await expect(dialog).toHaveAttribute('aria-busy','true');
    await page.keyboard.press('Escape');await expect(dialog).toBeVisible();await expect(dialog.getByRole('button',{name:'ダイアログを閉じる'})).toBeDisabled();
    await dialog.getByLabel('処理中',{exact:true}).uncheck();await expect(dialog).toHaveAttribute('aria-busy','false');
    await dialog.getByRole('button',{name:'入力値で終了'}).click();await expect(dialog).toBeHidden();await expect(page.getByTestId('dialog-result')).toHaveText('終了: programmatic / ');
    await page.getByLabel('Escape終了',{exact:true}).uncheck();await page.getByRole('button',{name:'編集Dialogを開く',exact:true}).click();await expect(dialog).toBeVisible();await page.keyboard.press('Escape');await expect(dialog).toBeVisible();await dialog.getByRole('button',{name:'編集を取消'}).click();await expect(dialog).toBeHidden();
   });
  }
  test('Dialog nonmodal/outside, keyboard move/resize and maximize/restore',async({page})=>{
   await page.getByLabel('Modal',{exact:true}).uncheck();await page.getByLabel('外側クリック終了',{exact:true}).check();await page.getByRole('button',{name:'編集Dialogを開く',exact:true}).click();const dialog=page.getByRole('dialog',{name:'申請の編集'});expect(await dialog.evaluate(element=>element.matches(':modal'))).toBe(false);
   const before=await dialog.boundingBox();
   await dialog.getByRole('button',{name:'ダイアログを移動',exact:true}).focus();
   await page.keyboard.press('ArrowRight');
   await expect.poll(async()=> (await dialog.boundingBox())?.x).toBeGreaterThan(before!.x);
   const moved=await dialog.boundingBox();
   await dialog.getByRole('button',{name:'ダイアログのサイズを変更',exact:true}).focus();
   await page.keyboard.press('ArrowRight');
   await expect.poll(async()=> (await dialog.boundingBox())?.width).toBeGreaterThan(moved!.width);
   const resized=await dialog.boundingBox();
   await dialog.getByRole('button',{name:'最大化',exact:true}).click();
   await expect(dialog).toHaveAttribute('data-maximized','true');
   await expect.poll(async()=> (await dialog.boundingBox())?.width).toBeGreaterThan(resized!.width);
   await expect(dialog.getByRole('button',{name:'ダイアログを移動',exact:true})).toBeDisabled();await expect(dialog.getByRole('button',{name:'ダイアログのサイズを変更',exact:true})).toBeDisabled();await dialog.getByRole('button',{name:'元の大きさに戻す'}).click();
   await expect(dialog).toHaveAttribute('data-maximized','false');
   await expect.poll(async()=> (await dialog.boundingBox())?.width).toBeCloseTo(resized!.width,0);
   await expect(dialog.getByRole('button',{name:'ダイアログを移動',exact:true})).toBeEnabled();await expect(dialog.getByRole('button',{name:'ダイアログのサイズを変更',exact:true})).toBeEnabled();
   await page.getByRole('heading',{name:'領域と浮動表示の操作確認'}).click();await expect(dialog).toBeHidden();await expect(page.getByTestId('dialog-result')).toHaveText('終了: outside / ');
  });
  test('Dialog pointer handles and modal backdrop honor outside policy and repeated opens',async({page})=>{
   await page.getByLabel('外側クリック終了',{exact:true}).check();const opener=page.getByRole('button',{name:'編集Dialogを開く',exact:true}),dialog=page.getByRole('dialog',{name:'申請の編集'});await opener.click();await expect(dialog).toBeVisible();const handle=dialog.getByRole('button',{name:'ダイアログを移動',exact:true});const original=await dialog.boundingBox(),box=await handle.boundingBox();await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2);await page.mouse.down();await page.mouse.move(box!.x+box!.width/2+30,box!.y+box!.height/2+20,{steps:3});await page.mouse.up();const moved=await dialog.boundingBox();expect(moved!.x).toBeGreaterThan(original!.x+20);expect(moved!.y).toBeGreaterThan(original!.y+10);
   const resize=await dialog.getByRole('button',{name:'ダイアログのサイズを変更',exact:true}).boundingBox();await page.mouse.move(resize!.x+resize!.width/2,resize!.y+resize!.height/2);await page.mouse.down();await page.mouse.move(resize!.x+resize!.width/2+30,resize!.y+resize!.height/2+20,{steps:3});await page.mouse.up();expect((await dialog.boundingBox())!.width).toBeGreaterThan(moved!.width+20);
   await page.mouse.click(2,2);await expect(dialog).toBeHidden();await expect(opener).toBeFocused();await expect(page.getByTestId('dialog-result')).toHaveText('終了: outside / ');for(let count=0;count<3;count++){await page.getByRole('button',{name:'Dialogを連続で開く'}).click();await expect(dialog).toBeVisible();await dialog.getByRole('button',{name:'編集を取消'}).click();await expect(dialog).toBeHidden();}
  });
  if (profile.id === 'guided') test('Snackbar five seconds and OFF ignores zero duration; action restores focus',async({page})=>{
   await page.clock.install({time:new Date('2026-10-05T12:00:00Z')});await page.clock.pauseAt(new Date('2026-10-05T12:00:01Z'));const opener=page.getByRole('button',{name:'単独通知を表示'});await opener.click();await page.clock.runFor(20);const notice=page.locator('ui-snackbar').filter({hasText:'申請を保存しました'});await expect(notice.locator('.ui-snackbar')).toBeVisible();await page.clock.runFor(4950);await expect(notice.locator('.ui-snackbar')).toBeVisible();await page.clock.runFor(100);await expect(notice.locator('.ui-snackbar')).toBeHidden();await expect(page.getByTestId('notice-dismiss')).toContainText('timeout');
   await page.getByLabel('通知を自動消去',{exact:true}).uncheck();await page.locator('#notice-seconds').fill('0');await opener.click();await page.clock.runFor(20);await page.clock.runFor(60000);await expect(notice.locator('.ui-snackbar')).toBeVisible();await notice.getByRole('button',{name:'内容を確認'}).click();await page.clock.runFor(20);await expect(notice.locator('.ui-snackbar')).toBeHidden();await expect(opener).toBeFocused();await expect(page.getByTestId('notice-dismiss')).toHaveText('単独通知: action / 操作: 1');
  });
  if (profile.id === 'guided') test('Snackbar overlapping hover/focus pause resumes only remaining time',async({page})=>{
   await page.clock.install({time:new Date('2026-10-05T12:00:00Z')});await page.clock.pauseAt(new Date('2026-10-05T12:00:01Z'));await page.getByRole('button',{name:'単独通知を表示'}).click();await page.clock.runFor(20);const notice=page.locator('ui-snackbar').filter({hasText:'申請を保存しました'}).locator('.ui-snackbar');await page.clock.runFor(2000);await notice.hover();await notice.getByRole('button',{name:'内容を確認'}).focus();await page.clock.runFor(10000);await page.mouse.move(0,0);await page.clock.runFor(10000);await expect(notice).toBeVisible();await page.getByRole('button',{name:'単独通知を表示'}).focus();await page.clock.runFor(2900);await expect(notice).toBeVisible();await page.clock.runFor(100);await expect(notice).toBeHidden();
  });
  if (profile.id === 'guided') test('Notification FIFO starts timers on display, concurrency, dedup and replacement survive old action',async({page})=>{
   await page.clock.install({time:new Date('2026-10-05T12:00:00Z')});await page.clock.pauseAt(new Date('2026-10-05T12:00:01Z'));const queue=page.getByTestId('notice-queue');await page.getByRole('button',{name:'キューに通知を追加'}).click();await page.clock.runFor(20);await page.getByRole('button',{name:'キューに通知を追加'}).click();await page.clock.runFor(20);await expect(queue).toHaveText('通知総数: 2');await expect(page.getByRole('status').filter({hasText:'キュー通知 1'})).toBeVisible();await expect(page.getByRole('status').filter({hasText:'キュー通知 2'})).toHaveCount(0);await page.clock.runFor(5000);await expect(queue).toHaveText('通知総数: 1');await expect(page.getByRole('status').filter({hasText:'キュー通知 2'})).toBeVisible();await page.clock.runFor(4950);await expect(queue).toHaveText('通知総数: 1');await page.clock.runFor(100);await expect(queue).toHaveText('通知総数: 0');
   await page.getByRole('button',{name:'同じ通知を追加'}).click();await page.clock.runFor(20);await page.getByRole('button',{name:'同じ通知を追加'}).click();await page.clock.runFor(20);await expect(queue).toHaveText('通知総数: 1');await page.locator('#notice-dedup').selectOption('replace');await page.clock.runFor(20);await page.getByRole('button',{name:'置換して保持'}).click();await page.clock.runFor(20);await expect(page.getByRole('status').filter({hasText:'操作で置換した通知'})).toBeVisible();await page.clock.runFor(60000);await expect(queue).toHaveText('通知総数: 1');await page.getByRole('button',{name:'通知をすべて閉じる'}).click();await page.clock.runFor(20);
   await page.locator('#notice-dedup').selectOption('allow');await page.clock.runFor(20);await page.locator('#max-notices').selectOption('2');await page.clock.runFor(20);await page.getByRole('button',{name:'同じ通知を追加'}).click();await page.clock.runFor(20);await page.getByRole('button',{name:'同じ通知を追加'}).click();await page.clock.runFor(20);await expect(page.getByRole('status').filter({hasText:'重複通知'})).toHaveCount(2);await page.clock.runFor(5000);await expect(queue).toHaveText('通知総数: 0');
  });
  test('Service clear restores focused notification origin and nested direction keeps centered actions in viewport',async({page})=>{
   const opener=page.getByRole('button',{name:'同じ通知を追加'});await opener.click();await page.getByRole('button',{name:'置換して保持'}).focus();await page.getByRole('button',{name:'通知をすべて閉じる'}).dispatchEvent('click');await expect(page.getByRole('button',{name:'置換して保持'})).toHaveCount(0);await expect(opener).toBeFocused();
   await page.setViewportSize({width:320,height:720});
   await page.evaluate(()=>{document.documentElement.dir='rtl';document.documentElement.style.fontSize='200%';});
   await page.getByLabel('通知を自動消去',{exact:true}).uncheck();
   await expect(page.locator('#notice-position')).toHaveValue('bottom-center');
   await page.getByRole('button',{name:'単独通知を表示'}).click();
   const notice=page.locator('ui-snackbar').filter({hasText:'申請を保存しました'}).locator('.ui-snackbar');
   await expect(notice).toBeVisible();
   await expect(notice).toHaveAttribute('data-position','bottom-center');
   const box=await notice.boundingBox();
   expect(box!.x).toBeGreaterThanOrEqual(0);
   expect(box!.x+box!.width).toBeLessThanOrEqual(321);
   expect(box!.y).toBeGreaterThanOrEqual(0);
   expect(box!.y+box!.height).toBeLessThanOrEqual(721);
   await notice.getByRole('button',{name:'内容を確認'}).click();
   await expect(notice).toBeHidden();
   await expect(page.getByTestId('notice-dismiss')).toHaveText('単独通知: action / 操作: 1');
   // Pointer activation need not focus a button. A keyboard user who enters
   // the notice must still return to its actual trigger, not a previous control.
   const trigger=page.getByRole('button',{name:'単独通知を表示'});
   await opener.focus();
   await trigger.dispatchEvent('click');
   await expect(notice).toBeVisible();
   await expect(opener).toBeFocused();
   await notice.getByRole('button',{name:/通知を閉じる:/}).press('Enter');
   await expect(notice).toBeHidden();
   await expect(trigger).toBeFocused();
   await expect(page.getByTestId('notice-dismiss')).toHaveText('単独通知: close / 操作: 1');
  });
  for(const mode of ['pointer','keyboard'] as const) {
   test('Long persistent standalone notice remains readable and closable at narrow/200% via '+mode,async({page})=>{
    await page.setViewportSize({width:320,height:720});
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    const trigger=page.getByRole('button',{name:'長い通知を表示'});
    const notice=page.locator('ui-snackbar').filter({hasText:'変更された申請項目'}).locator('.ui-snackbar');
    for(const position of ['top-start','top-center','top-end','bottom-start','bottom-center','bottom-end']){
     await page.locator('#notice-position').selectOption(position);
     await trigger.click();
     await expect(page.locator('#notice-position')).toHaveValue(position);
     await expect(notice).toBeVisible();
     await expect(notice).toHaveAttribute('data-position',position);
     const box=await notice.boundingBox();
     expect(box!.y).toBeGreaterThanOrEqual(0);
     expect(box!.y+box!.height).toBeLessThanOrEqual(721);
     const message=await notice.getByRole('status').boundingBox();
     expect(message!.y).toBeGreaterThanOrEqual(0);
     const action=notice.getByRole('button',{name:position.endsWith('end')?/通知を閉じる:/: '内容を確認'});
     // A mouse-only sequence may leave focus on the document throughout.
     // The mixed sequence always enters the notice and must return.
     const focusedTrigger=await trigger.evaluate(el=>document.activeElement===el);
     if(mode==='keyboard'){
      await action.focus();
      await expect(action).toBeFocused();
      await page.keyboard.press('Enter');
     }else await action.click();
     await expect(notice).toBeHidden();
     if(mode==='keyboard'||focusedTrigger)await expect(trigger).toBeFocused();
     else expect(await page.evaluate(()=>document.activeElement===document.body)).toBe(true);
    }
   });
  }
  if (profile.id === 'guided') test('Confirm/Alert explicit acknowledgement and FormDialog unsaved/failure/retry preserve values',async({page})=>{
   await page.getByRole('button',{name:'確認Dialogを開く'}).click();const confirm=page.getByRole('dialog',{name:'提出の確認'});await expect(confirm).toBeVisible();await confirm.getByRole('button',{name:'確認',exact:true}).click();await expect(confirm).toBeHidden();await expect(page.getByTestId('variant-result')).toHaveText('Dialog結果: confirm / true');
   await page.getByRole('button',{name:'重要通知を開く'}).click();const alert=page.getByRole('alertdialog',{name:'確認が必要な通知'});await expect(alert).toBeVisible();await page.keyboard.press('Escape');await expect(alert).toBeVisible();await alert.getByRole('button',{name:'確認しました'}).click();await expect(alert).toBeHidden();
   await page.getByRole('button',{name:'FormDialogを開く'}).click();const form=page.getByRole('dialog',{name:'申請名を編集'});const field=form.getByRole('textbox',{name:'Dialog内の申請名'});await field.fill('入力を維持する申請');await page.keyboard.press('Escape');await expect(form.getByRole('button',{name:'編集を続ける'})).toBeFocused();await form.getByRole('button',{name:'編集を続ける'}).click();await expect(field).toBeFocused();await form.getByRole('button',{name:'保存',exact:true}).click();await expect(form.getByRole('status').filter({hasText:'保存に失敗'})).toBeVisible();await expect(field).toHaveValue('入力を維持する申請');await form.getByRole('button',{name:'取消',exact:true}).click();
   const discard=form.getByRole('button',{name:'保存せずに閉じる',exact:true});
   await page.addStyleTag({content:'.ui-action[data-variant="danger"] { color: rgb(245, 245, 200); }'});
   await expect(discard).toHaveAttribute('data-variant','danger');
   await expect(discard).not.toHaveAttribute('data-emphasis');
   await expect(discard).not.toHaveAttribute('data-tone');
   await expect(discard).toHaveCSS('color','rgb(245, 245, 200)');
   await discard.click();
   await expect(form).toBeHidden();
   await page.getByLabel('保存を失敗させる',{exact:true}).uncheck();await page.getByRole('button',{name:'FormDialogを開く'}).click();await expect(field).toHaveValue('入力を維持する申請');await field.fill('');await expect(form.getByRole('button',{name:'保存',exact:true})).toBeDisabled();await field.fill('再試行した申請');await form.getByRole('button',{name:'保存',exact:true}).click();await expect(form).toBeHidden();await expect(page.getByTestId('variant-result')).toHaveText('Dialog結果: confirm / 再試行した申請');
  });
  if (profile.id === 'guided') {
   test('DynamicDialog passes data/results and scopes interactive notifications inside native modal',async({page})=>{
    const opener=page.getByRole('button',{name:'DynamicDialogを開く'});await opener.click();const dialog=page.getByRole('dialog',{name:'内容の差替え'});await expect(dialog).toContainText('呼出元から渡した内容');await dialog.getByRole('textbox',{name:'動的内容の入力'}).fill('保持する内容');await dialog.getByRole('button',{name:'動的内容から入力を更新'}).click();await expect(dialog.getByRole('textbox',{name:'更新された動的入力'})).toHaveValue('保持する内容');await dialog.getByRole('button',{name:'Dialog内通知を表示'}).click();const notice=dialog.getByRole('status').filter({hasText:'Dialog内の通知'});await expect(notice).toBeVisible();await dialog.getByRole('button',{name:'確認を記録'}).click();await expect(dialog.getByTestId('modal-notice-action')).toHaveText('通知操作: true');await dialog.getByRole('button',{name:'動的Dialogを完了'}).click();await expect(dialog).toBeHidden();await expect(opener).toBeFocused();await expect(page.getByTestId('dynamic-result')).toHaveText('動的結果: confirm:動的な結果');
   });
   test('FormDialog restores the save action after failure and respects focus deliberately moved during saving',async({page})=>{
    await page.getByRole('button',{name:'FormDialogを開く',exact:true}).click();const form=page.getByRole('dialog',{name:'申請名を編集'}),field=form.getByRole('textbox',{name:'Dialog内の申請名'}),save=form.getByRole('button',{name:'保存',exact:true});await expect(form).toBeVisible();await field.fill('失敗後も保持する申請');await save.focus();await page.clock.install({time:new Date('2026-10-09T12:00:00Z')});await page.clock.pauseAt(new Date('2026-10-09T12:00:01Z'));await page.keyboard.press('Enter');await page.clock.runFor(20);await expect(save).toBeDisabled();await expect(form.getByRole('status').filter({hasText:'保存しています。'})).toBeFocused();await page.clock.runFor(100);await expect(form.getByRole('status').filter({hasText:'保存に失敗しました'})).toBeVisible();await expect(save).toBeFocused();await expect(field).toHaveValue('失敗後も保持する申請');
    await page.keyboard.press('Enter');await page.clock.runFor(20);await expect(save).toBeDisabled();await field.focus();await page.clock.runFor(100);await expect(field).toBeFocused();await expect(field).toHaveValue('失敗後も保持する申請');await page.keyboard.press('Escape');await page.clock.runFor(20);await expect(form.getByRole('button',{name:'編集を続ける',exact:true})).toBeFocused();await form.getByRole('button',{name:'保存せずに閉じる',exact:true}).click();await page.clock.runFor(20);await expect(form).toBeHidden();
    await page.getByLabel('保存を失敗させる',{exact:true}).uncheck();const opener=page.getByRole('button',{name:'FormDialogを開く',exact:true});await opener.click();await page.clock.runFor(20);await expect(form).toBeVisible();await save.focus();await page.keyboard.press('Enter');await page.clock.runFor(120);await expect(form).toBeHidden();await expect(opener).toBeFocused();await expect.poll(async()=>{await page.clock.runFor(16);return page.getByTestId('variant-result').textContent();}).toBe('Dialog結果: confirm / 失敗後も保持する申請');
   });
  }
  test('Dialog accumulates rapid native move and resize keys before another render',async({page},info)=>{
   await page.setViewportSize({width:1440,height:1000});await page.getByLabel('RTL',{exact:true}).check();
   await page.getByRole('button',{name:'編集Dialogを開く',exact:true}).click();const dialog=page.getByRole('dialog',{name:'申請の編集'});await expect(dialog).toBeVisible();
   const move=dialog.getByRole('button',{name:'ダイアログを移動',exact:true});await move.focus();
   const initial=(await dialog.boundingBox())!,step=await move.evaluate(element=>parseFloat(getComputedStyle(element).paddingInlineStart)||1);
   await page.clock.install({time:new Date('2026-10-09T12:00:00Z')});await page.clock.pauseAt(new Date('2026-10-09T12:00:01Z'));
   for(let i=0;i<5;i++)await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowDown');await page.clock.runFor(20);
   const moved=(await dialog.boundingBox())!;expect(moved.x).toBeCloseTo(initial.x+5*step,0);expect(moved.y).toBeCloseTo(initial.y+step,0);await expect(move).toBeFocused();
   const resize=dialog.getByRole('button',{name:'ダイアログのサイズを変更',exact:true});await resize.focus();const resizeStep=await resize.evaluate(element=>parseFloat(getComputedStyle(element).paddingInlineStart)||1);
   for(let i=0;i<5;i++)await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowDown');await page.clock.runFor(20);
   const resized=(await dialog.boundingBox())!;expect(resized.width).toBeCloseTo(moved.width+5*resizeStep,0);expect(resized.height).toBeCloseTo(moved.height+resizeStep,0);expect(resized.x).toBeCloseTo(moved.x,0);expect(resized.y).toBeCloseTo(moved.y,0);await expect(resize).toBeFocused();
   await info.attach('rapid-dialog-geometry',{body:JSON.stringify({profile:profile.id,initial,step,moved,resizeStep,resized}),contentType:'application/json'});
  });
  if (profile.id === 'guided') test('Background notification dismissal does not steal focus from another service with the same local ID',async({page})=>{
   await page.getByRole('button',{name:'DynamicDialogを開く'}).click();const dialog=page.getByRole('dialog',{name:'内容の差替え'});const field=dialog.getByRole('textbox',{name:'動的内容の入力'});await field.focus();await dialog.getByRole('button',{name:'背景通知を追加'}).dispatchEvent('click');await dialog.getByRole('button',{name:'Dialog内通知を表示'}).click();const action=dialog.getByRole('button',{name:'確認を記録'});await action.focus();const ids=await page.locator('ui-snackbar[data-ui-notification-id]').evaluateAll(elements=>elements.map(element=>element.getAttribute('data-ui-notification-id')));expect(ids).toEqual(['ui-notification-1','ui-notification-1']);await dialog.getByRole('button',{name:'背景通知を終了'}).dispatchEvent('click');await expect(action).toBeFocused();await expect(dialog).toBeVisible();await expect(page.getByTestId('notice-queue')).toHaveText('通知総数: 0');await dialog.getByRole('button',{name:'動的Dialogを完了'}).click();
  });
  test('narrow, 200%, RTL, reduced motion and accessibility of exposed regions',async({page})=>{
   await page.setViewportSize({width:320,height:720});await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});await page.getByLabel('RTL',{exact:true}).check();await page.getByLabel('Card横向き',{exact:true}).check();
   await page.getByRole('button',{name:'申請の操作',exact:true}).click();await page.getByRole('menuitem',{name:'ファイル',exact:true}).click();await page.getByRole('menuitem',{name:'新規',exact:true}).click();const box=await page.getByRole('menuitem',{name:'申請を作成'}).boundingBox();expect(box!.x).toBeGreaterThanOrEqual(0);expect(box!.x+box!.width).toBeLessThanOrEqual(321);await page.keyboard.press('Escape');await page.keyboard.press('Escape');await page.keyboard.press('Escape');
   await page.getByRole('button',{name:'編集Dialogを開く',exact:true}).click();const dialog=page.getByRole('dialog',{name:'申請の編集'});const dialogBox=await dialog.boundingBox();expect(dialogBox!.x).toBeGreaterThanOrEqual(0);expect(dialogBox!.width+dialogBox!.x).toBeLessThanOrEqual(321);const axe=await new AxeBuilder({page}).include('overlay-catalog').analyze();expect(axe.violations).toEqual([]);
  });
 });
}

for (const moment of ['close event', 'focus return']) {
  test('an immediate reopen on ' + moment + ' retains the draft and releases the previous dialog', async ({page}) => {
    await page.goto('/catalog');
    const opener = page.getByRole('button', {name:'編集Dialogを開く', exact:true});
    const dialog = page.getByRole('dialog', {name:'申請の編集'});
    const result = page.getByTestId('dialog-result');
    await opener.press('Enter');
    const draft = dialog.getByLabel('Dialogの入力');
    await draft.fill('一度閉じても残す下書き');
    const origin = await opener.elementHandle();
    await dialog.evaluate((el, {origin, moment}) => {
      const activate = () => (origin as HTMLElement).click();
      if (moment === 'close event') el.addEventListener('close', activate, {once:true, capture:true});
      else origin.addEventListener('focus', activate, {once:true});
    }, {origin, moment});
    await dialog.getByRole('button', {name:'入力値で終了'}).press('Enter');
    await expect(result).toHaveText('終了: programmatic / ');
    await expect(draft).toBeFocused();
    await expect(draft).toHaveValue('一度閉じても残す下書き');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(result).toHaveText('終了: escape / ');
    await expect(opener).toBeFocused();
    expect(await opener.evaluate(el => el.dispatchEvent(
      new KeyboardEvent('keydown', {key:'Escape', bubbles:true, cancelable:true}),
    ))).toBe(true);
  });
}
