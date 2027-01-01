import {test,expect} from './catalog-test';

for(const profile of ['guided','dense']) test.describe('操作 '+profile,()=>{
 test.beforeEach(async({page})=>{
   await page.goto('/catalog/actions');
   await page.getByLabel('表示設定',{exact:true}).selectOption(profile);
 });
 // @trace {"kind":"specification","artifact_id":"actions__busy--specification","item_id":"busy","observed_revision":1,"check_kind":"e2e"}
 test('再取得の処理中もフォーカスと名前を保ち、連打と二重送信を防ぐ', async ({page}) => {
   const retry = page.getByRole('button', {name: '一覧を再取得する', exact: true});
   const finish = page.getByRole('button', {name: '再取得の結果を返す', exact: true});
   const counts = page.getByTestId('retry-counts');
   await expect(page.getByRole('button', {name: '全件の再取得は利用できません'})).toHaveAttribute('aria-disabled', 'true');
   await finish.focus();
   await page.keyboard.press('Shift+Tab');
   await expect(retry).toBeFocused();
   await page.keyboard.press('Space');
   await expect(retry).toBeFocused();
   await expect(retry).toHaveJSProperty('disabled', false);
   await expect(retry).toHaveAttribute('aria-disabled', 'true');
   await expect(retry).toHaveAttribute('aria-busy', 'true');
   await expect(retry.getByText('処理中', {exact: true})).toBeVisible();
   await page.keyboard.press('Enter');
   await page.keyboard.press('Space');
   await retry.click({force: true});
   await expect(retry).toBeFocused();
   await expect(counts).toHaveText('操作 1 / 送信 1');
   await finish.dispatchEvent('click');
   await expect(retry).toBeEnabled();
   await expect(retry).not.toHaveAttribute('aria-busy');
   await expect(retry).toBeFocused();
   await page.keyboard.press('Enter');
   await expect(counts).toHaveText('操作 2 / 送信 2');
   await page.keyboard.press('Tab');
   await expect(finish).toBeFocused();
   await page.keyboard.press('Enter');
   await expect(retry).toBeEnabled();
   await expect(finish).toBeFocused();
   await retry.click();
   await page.getByLabel('操作を無効にする', {exact: true}).check();
   await expect(retry).toHaveJSProperty('disabled', true);
   await retry.dispatchEvent('click');
   await expect(counts).toHaveText('操作 3 / 送信 3');
 });

 test('無効化で操作から確定結果へ移り、ほかの入力に移動済みなら奪わない',async({page})=>{
   const save=page.getByRole('button',{name:'下書きを確定',exact:true});
   const resume=page.getByRole('button',{name:'下書きの編集を再開',exact:true});
   const result=page.getByTestId('draft-result');
   await save.press('Enter');
   await expect(save).toHaveJSProperty('disabled',true);
   await expect(result).toHaveText('確定しました。');
   await expect(result).toBeFocused();
   await resume.press('Space');
   await expect(result).toHaveText('編集中です。');
   await expect(result).toBeFocused();

   const field=page.getByLabel('コピーする下書き',{exact:true});
   await field.fill('編集中のメモ');
   await save.dispatchEvent('click');
   await expect(result).toHaveText('確定しました。');
   await expect(field).toBeFocused();
   await expect(field).toHaveValue('編集中のメモ');
 });

 test('Toolbar全件差替えと選択肢削除は可視操作へ戻り、form入力を保持する',async({page})=>{
   const toolbar=page.getByRole('toolbar',{name:'申請の操作',exact:true});
   await toolbar.getByRole('button',{name:'最新の申請を取得',exact:true}).focus();
   await page.getByTestId('replace-toolbar').dispatchEvent('click');
   await expect(toolbar.getByRole('button',{name:'新しい操作A',exact:true})).toBeFocused();
   const segments=page.locator('ui-segmented-control');
   const history=segments.getByRole('radio',{name:'履歴',exact:true});
   await history.press('Space');
   await expect(history).toBeChecked();
   await expect(history).toBeFocused();
   await page.getByTestId('replace-segments').dispatchEvent('click');
   await expect(segments.getByRole('radio',{name:'新しい概要',exact:true})).toBeFocused();
   await expect(page.getByTestId('segment-value')).toContainText('"history" / 要確認');
 });

 test('選択肢のポインター操作後は取り除く対象のフォーカスだけを移す',async({page})=>{
   const segments=page.locator('ui-segmented-control');
   const history=segments.getByRole('radio',{name:'履歴',exact:true});
   await history.check();
   await expect(history).toBeChecked();
   // Clicking a native radio does not necessarily focus it (e.g. WebKit on macOS).
   const before=await page.evaluateHandle(()=>document.activeElement);
   const owned=await history.evaluate((el,focused)=>el===focused,before);
   await page.getByTestId('replace-segments').dispatchEvent('click');
   const next=segments.getByRole('radio',{name:'新しい概要',exact:true});
   await expect(next).toBeVisible();
   if(owned)await expect(next).toBeFocused();
   else expect(await page.evaluate(focused=>document.activeElement===focused,before)).toBe(true);
   await expect(page.getByTestId('segment-value')).toContainText('"history" / 要確認');
 });

 // @trace {"kind":"specification","artifact_id":"actions__copy--specification","item_id":"copy","observed_revision":1,"check_kind":"e2e"}
 test('CopyButtonは実Clipboard APIを書き、成功と2秒の結果表示を制御',async({page,browserName,headless})=>{
   // The bundled Playwright browsers isolate the clipboard in headless mode.
   expect(headless).toBe(true);
   if(browserName==='chromium')await page.context().grantPermissions(['clipboard-read','clipboard-write']);
   if(browserName==='webkit')await page.context().grantPermissions(['clipboard-read']);
   await page.clock.install({time:new Date('2026-10-05T12:00:00Z')});
   await page.clock.pauseAt(new Date('2026-10-05T12:00:01Z'));
   const text='検証する下書き '+profile;
   await page.getByLabel('コピーする下書き',{exact:true}).fill(text);
   await page.clock.runFor(20);
   await page.getByRole('button',{name:'下書きをコピー',exact:true}).click();
   await page.clock.runFor(20);
   const status=page.locator('ui-copy-button').getByRole('status');
   await expect(status).toHaveText('コピーしました。');
   expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(text);
   await expect(page.getByTestId('copy-result')).toContainText('実行 1 / 成功 1 / 失敗 0');
   const finished=Number(await page.getByTestId('copy-result').getAttribute('data-finished-at'));
   await page.clock.runFor(Math.max(0,finished+1999-await page.evaluate(()=>Date.now())));
   await expect(status).toHaveText('コピーしました。');
   await page.clock.runFor(21);
   await expect(status).toBeEmpty();
 });

 test('再生の保留理由を表示し、再開まで位置と再生状態を保つ',async({page})=>{
   const panel=page.locator('ui-playback-controls');
   const play=panel.locator('[data-play]');
   const seek=panel.locator('[data-seek]');
   const reason=panel.locator('p[role=status]');
   const busy=page.getByRole('button',{name:'下書きの編集を再開',exact:true});
   const save=page.getByRole('button',{name:'下書きを確定',exact:true});
   await save.press('Enter');
   await expect(play).toBeEnabled();
   await seek.fill('500');
   await expect(panel.locator('[data-clock]')).toHaveText('00:00.500');
   const active=await play.evaluate(el=>getComputedStyle(el).backgroundColor);
   await busy.press('Enter');
   await expect(reason).toHaveText('下書きを確定すると再生できます。');
   await expect(reason).toBeVisible();
   await expect(play).toHaveJSProperty('disabled',true);
   await expect(play).not.toHaveCSS('background-color',active);
   await expect(seek).toHaveJSProperty('disabled',true);
   await expect(panel.locator('[data-speed]')).toHaveJSProperty('disabled',true);
   await play.dispatchEvent('click');
   await panel.locator('[data-stop]').dispatchEvent('click');
   await seek.evaluate((input:HTMLInputElement)=>{input.value='900';input.dispatchEvent(new Event('input',{bubbles:true}));});
   await expect(panel.locator('[data-clock]')).toHaveText('00:00.500');
   await save.press('Enter');
   await expect(reason).toBeEmpty();
   await expect(play).toBeEnabled();
   await expect(play).toHaveAccessibleName('再生');
   await seek.fill('1300');
   await expect(panel.locator('[data-clock]')).toHaveText('00:01.300');
   await page.clock.install({time:new Date('2026-10-05T12:00:00Z')});
   await page.clock.pauseAt(new Date('2026-10-05T12:00:01Z'));
   await play.press('Enter');
   await page.clock.runFor(240);
   await expect(play).toHaveAccessibleName('一時停止');
   const clock=panel.locator('[data-clock]');
   await expect(clock).not.toHaveText('00:01.300');
   await busy.press('Enter');
   await page.clock.runFor(32);
   await expect(play).toHaveAccessibleName('再生');
   await expect(play).toBeDisabled();
   const paused=await clock.innerText();
   await page.clock.runFor(500);
   await expect(clock).toHaveText(paused);
   await save.press('Enter');
   await page.clock.runFor(100);
   await expect(play).toBeEnabled();
   await expect(clock).toHaveText(paused);
 });
});
