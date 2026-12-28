import assert from 'node:assert/strict';
import {test,expect} from './catalog-test';
import {openSpecialistCatalog,openSpecialistSurface,changeSpecialistProfile,profiles,installSpecialistImage} from './specialist-test-helpers';

test.use({reducedMotion:'reduce',permissions:['clipboard-read','clipboard-write']});

for(const profile of profiles){
 test.describe(profile+': specialist functional',()=>{
  test.beforeEach(async({page})=>{await openSpecialistCatalog(page,profile);});
  test('Chart: numeric axis, selection, explicit missing and comparison',async({page})=>{
   const numeric=page.getByLabel('数値軸',{exact:true});
   const ticks=page.locator('#chart > ui-chart svg text');
   await numeric.check();
   // The y axis is numeric in either mode. Read the horizontal scale from the
   // aligned endpoint labels of the three application points at x=0,1,2.
   await expect.poll(()=>ticks.evaluateAll(nodes=>{
    const ends=nodes.filter(n=>n.textContent==='0'||n.textContent==='2');
    return ends.some(a=>a.textContent==='0'&&ends.some(b=>b.textContent==='2'
     && Math.abs(a.getBoundingClientRect().y-b.getBoundingClientRect().y)<1
     && a.getBoundingClientRect().x<b.getBoundingClientRect().x));
   })).toBe(true);
   await numeric.uncheck();
   await expect(ticks).toContainText(['受付','承認','差戻し']);
   await page.getByRole('button',{name:'承認を選択',exact:true}).press('Space');await expect(page.locator('[data-chart-selection]')).toHaveText('two');await expect(page.getByRole('button',{name:'承認を選択',exact:true})).toHaveAttribute('aria-pressed','true');await expect(page.locator('ui-sparkline')).toContainText('未取得 1件');await expect(page.locator('ui-sparkline')).toContainText('変化 2');
  });
  test('Gantt: periods, dependency, missing progress, scale and editing',async({page})=>{
 await openSpecialistSurface(page,'Gantt');await expect(page.locator('#gantt .ui-specialist-surface svg')).toBeVisible();await expect(page.locator('#gantt')).toContainText('未取得');const approval = page.locator('#gantt tbody tr').filter({has: page.getByLabel('承認 進捗を編集',{exact:true})});
 await expect(approval.getByRole('cell',{name:'提出',exact:true})).toBeVisible();
 await page.getByLabel('時間軸').selectOption('week');await page.getByLabel('承認 進捗を編集',{exact:true}).fill('40');await page.getByLabel('承認 進捗を編集',{exact:true}).press('Tab');await expect(page.locator('#gantt progress').last()).toHaveAttribute('value','40');await page.getByLabel('承認 開始',{exact:true}).fill('2026-10-09');await page.getByLabel('承認 開始',{exact:true}).press('Tab');await expect(page.getByLabel('承認 開始',{exact:true})).toHaveValue('2026-10-09');await expect(page.locator('#gantt [role=alert]')).toHaveCount(0);
  });
  test('Map: region opacity redraw, marker and region selection, controlled zoom',async({page})=>{
    await openSpecialistSurface(page,'Map');
    const canvas=page.locator('#map canvas');
    if (profile === 'guided') {
     const before=await canvas.screenshot();
     const bounds=await canvas.boundingBox();
     await page.locator('ui-map').evaluate(element=>(element as HTMLElement).style.setProperty('--ui-opacity-map-region','0'));
     await expect.poll(async()=>Buffer.compare(await canvas.screenshot(),before)).not.toBe(0);
     expect(await canvas.boundingBox()).toEqual(bounds);
     await expect(page.locator('#map [role=alert]')).toHaveCount(0);
     await expect(page.locator('[data-map-selection]')).toHaveText('なし');
     await page.locator('ui-map').evaluate(element=>(element as HTMLElement).style.removeProperty('--ui-opacity-map-region'));
    }
    await page.locator('#map ui-map').getByRole('button',{name:'東京',exact:true}).last().press('Space');await expect(page.locator('[data-map-selection]')).toHaveText('tokyo');await page.getByRole('button',{name:'対象区域の領域',exact:true}).press('Space');await expect(page.locator('[data-map-selection]')).toHaveText('area');await page.locator('#map').getByRole('button',{name:'拡大',exact:true}).click();await expect(page.locator('#map output').first()).toHaveText('拡大率 12');
  });
  test('Kanban: keyboard reorder, cross-column move and actual WIP limit',async({page})=>{
 await openSpecialistSurface(page,'Kanban');await page.getByRole('button',{name:'申請Bを前へ',exact:true}).press('Enter');await expect(page.locator('[data-board-cards]')).toHaveText('b:todo,a:todo,c:done');
 assert.equal(await page.evaluate(()=>document.activeElement?.closest('[data-board-card]')?.getAttribute('data-board-card')),'b');await page.getByLabel('操作抑止',{exact:true}).check();await expect(page.getByLabel('申請Aの移動先',{exact:true})).toBeDisabled();await expect(page.locator('[data-board-cards]')).toHaveText('b:todo,a:todo,c:done');await page.getByLabel('操作抑止',{exact:true}).uncheck();
 await expect(page.getByLabel('申請Aの移動先').locator('option[value=done]')).toHaveJSProperty('disabled',true);await page.getByLabel('申請Aの移動先').selectOption('doing');await expect(page.locator('[data-board-cards]')).toHaveText('b:todo,a:doing,c:done');
  });
  test('Spreadsheet: worker formulas, keyboard edits, range selection, fixed cells and CSV roundtrip',async({page})=>{
 await openSpecialistSurface(page,'Spreadsheet');const a=page.locator('[data-sheet-cell="0,0"]'),c=page.locator('[data-sheet-cell="0,2"]');await expect(c).toHaveValue('5');await a.focus();await a.press('Enter');await expect(a).not.toHaveJSProperty('readOnly',true);await a.fill('4');await a.press('Enter');await expect(c).toHaveValue('7');await a.press('Enter');await a.fill('5');await a.press('Enter');await expect(c).toHaveValue('8');await a.press('Enter');await a.fill('4');await a.press('Enter');await expect(c).toHaveValue('7');await c.focus();await c.press('Enter');await expect(c).toHaveValue('=SUM(A1:B1)');await c.fill('=B1*3');await c.press('Enter');await expect(c).toHaveValue('9');await c.press('ArrowDown');await expect(page.locator('[data-sheet-cell="1,2"]')).toBeFocused();await page.locator('[data-sheet-cell="1,2"]').press('Shift+ArrowRight');await expect(page.locator('#sheet td[aria-selected=true]')).toHaveCount(2);await page.getByRole('button',{name:'CSVを書き出す',exact:true}).click();await expect(page.getByLabel('書き出した内容')).toHaveValue(/=B1\*3/);await page.getByLabel('読み込むCSV').fill('"11","2","=SUM(A1:B1)"\n"001","3","=C1*2"');await page.getByRole('button',{name:'CSVを読み込む',exact:true}).click();await expect(page.locator('[data-sheet-cell="0,2"]')).toHaveValue('13');await expect(page.locator('[data-sheet-cell="1,2"]')).toHaveValue('26');
 const fixed=page.locator('[data-sheet-cell="0,0"]').locator('..');
 await expect(fixed).toHaveCSS('position','sticky');
 await expect(fixed).not.toHaveCSS('inset-inline-start','auto');
 await expect(fixed).not.toHaveCSS('inset-block-start','auto');
  });
  test('RichText: real typing, bold formatting, safe link, image and readonly draft retention',async({page})=>{
 const target=new URL(page.url()).origin;
 await openSpecialistSurface(page,'RichText');const editor=page.locator('#rich .ui-rich-editor');await expect(editor).toHaveText('確認する説明');await editor.fill('編集した説明');await editor.press('ControlOrMeta+A');await page.getByRole('group',{name:'申請の説明の書式',exact:true}).getByRole('button',{name:'太字',exact:true}).click();await expect(page.locator('[data-rich-value]')).toContainText('strong');await page.getByLabel('リンク・画像URL').fill(target+'/');await page.getByRole('button',{name:'リンクを設定',exact:true}).click();await expect(editor.locator('a')).toHaveAttribute('href',target+'/');await installSpecialistImage(page);await page.getByLabel('リンク・画像URL').fill(target+'/specialist-image.png');await page.getByLabel('画像の代替説明').fill('確認用画像');await page.getByRole('button',{name:'画像を挿入',exact:true}).click();await expect(editor.getByRole('img',{name:'確認用画像'})).toHaveAttribute('alt','確認用画像');await page.getByLabel('読取り専用',{exact:true}).check();await expect(editor).toHaveAttribute('contenteditable','false');await expect(page.locator('[data-rich-value]')).toContainText('確認用画像');await page.getByLabel('読取り専用',{exact:true}).uncheck();
 await expect.poll(()=>editor.getByRole('img',{name:'確認用画像'}).evaluate(image=>(image as HTMLImageElement).complete&&(image as HTMLImageElement).naturalWidth>0)).toBe(true);
  });
  test('Markdown: actual editing, sanitized preview, split and persistent hidden editor',async({page})=>{
 await openSpecialistSurface(page,'Markdown');const editor=page.locator('#markdown .cm-content');await expect(editor).toContainText('案内');const handle=await editor.elementHandle();await editor.fill('# 更新した案内\n\n**確認**を続けます。');await expect(page.locator('#markdown ui-markdown-preview h1')).toHaveText('更新した案内');await expect(page.locator('#markdown ui-markdown-preview strong')).toHaveText('確認');await page.getByRole('group',{name:'Markdownの表示',exact:true}).getByRole('button',{name:'プレビュー',exact:true}).click();await expect(editor).toBeHidden();await page.locator('#markdown').getByRole('button',{name:'分割表示',exact:true}).click();expect(await editor.evaluate((element,old)=>element===old,handle)).toBe(true);await expect(editor).toContainText('更新した案内');
  });
  test('Code: CVA initial value, language switch, completion, line numbers and profile preservation',async({page})=>{
 await openSpecialistSurface(page,'Code');const editor=page.locator('#code .cm-content');await expect(editor).toHaveText('const applicationTotal = 2;');const handle=await editor.elementHandle();await editor.fill('app');await editor.press('ControlOrMeta+Space');await expect(page.locator('#code .cm-tooltip-autocomplete')).toBeVisible();await editor.press('ArrowDown');await editor.press('Enter');await expect(editor).toContainText('applicationTotal');await page.getByLabel('言語',{exact:true}).selectOption('typescript');await expect(page.locator('#code .cm-lineNumbers .cm-gutterElement').filter({hasText:/^1$/})).toBeVisible();const before=await editor.evaluate(el=>getComputedStyle(el).fontSize);await changeSpecialistProfile(page,profile==='guided'?'dense':'guided');await expect(editor).toContainText('applicationTotal');expect(await editor.evaluate((element,old)=>element===old,handle)).toBe(true);const after=await editor.evaluate(el=>getComputedStyle(el).fontSize);assert.notEqual(before,after);
  });
  test('Diff/JSON: actual merge chunks, search, raw-precision hierarchy and real clipboard copy',async({page})=>{
 await openSpecialistSurface(page,'Diff / JSON');await expect(page.locator('#diff .cm-mergeView')).toBeVisible();await expect(page.locator('ui-diff-viewer')).toContainText('件の差分');await page.getByLabel('差分を検索',{exact:true}).fill('total');await expect(page.locator('ui-diff-viewer')).toContainText('2件の一致');await page.getByRole('button',{name:'変更後の次の一致',exact:true}).click();await page.getByRole('button',{name:'変更後をコピー',exact:true}).click();await expect(page.locator('ui-diff-viewer')).toContainText('コピーしました');assert.ok((await page.evaluate(()=>navigator.clipboard.readText())).includes('const total = 5;'));await expect(page.locator('ui-json-viewer')).toContainText('9007199254740993123');await expect(page.locator('ui-json-viewer')).toContainText('"repeated"');await page.getByRole('button',{name:'"nested" 展開',exact:true}).click();await expect(page.locator('ui-json-viewer')).toContainText('false');await page.getByLabel('JSONを検索',{exact:true}).fill('false');await expect(page.locator('ui-json-viewer code').last()).toHaveText('false');await page.getByRole('button',{name:'原文をコピー',exact:true}).click();await expect(page.locator('ui-json-viewer')).toContainText('コピーしました');const copied=await page.evaluate(()=>navigator.clipboard.readText());assert.ok(copied.includes('9007199254740993123'));
  });
  test('FileExplorer: keyboard hierarchy, selection, search, layouts and failed operation keeps draft',async({page})=>{
 await openSpecialistSurface(page,'FileExplorer');const root=page.locator('[data-explorer-id=root]');await root.focus();await root.press('ArrowRight');await expect(root).toHaveAttribute('aria-expanded','true');await root.press('ArrowDown');await expect(page.getByRole('treeitem',{name:'証憑.csv / 123 バイト'})).toBeFocused();await page.keyboard.press('Space');await page.getByRole('button',{name:'開く',exact:true}).click();await expect(page.locator('[data-file-operation]')).toHaveText('open');await page.getByLabel('ファイルを検索',{exact:true}).fill('説明');await expect(page.locator('#files')).toContainText('説明.txt');await page.getByLabel('表示方式',{exact:true}).selectOption('grid');await page.getByLabel('新しい名前',{exact:true}).fill('説明を更新.txt');await page.getByRole('button',{name:'名前変更を要求',exact:true}).click();await expect(page.getByLabel('新しい名前',{exact:true})).toHaveValue('説明を更新.txt');await expect(page.locator('#files [role=alert]')).toContainText('保存を拒否');
  });
  test('Chat: real file attachment metadata, app-controlled sending/failure/retry/history and draft retention',async({page})=>{
 await openSpecialistSurface(page,'Chat');const composer=page.locator('ui-message-composer');await composer.getByRole('textbox').fill('入力途中の説明');await composer.getByLabel('添付ファイル',{exact:true}).setInputFiles({name:'証憑.txt',mimeType:'text/plain',buffer:Buffer.from('fixture attachment')});await expect(composer).toContainText('証憑.txt');await composer.getByRole('button',{name:'送信',exact:true}).click();await expect(composer.getByRole('button',{name:'送信中',exact:true})).toBeDisabled();await page.getByRole('button',{name:'送信失敗を反映',exact:true}).click();await expect(composer.getByRole('textbox')).toHaveValue('入力途中の説明');await expect(composer).toContainText('送信に失敗');await page.getByRole('button',{name:'申請者のメッセージを再送',exact:true}).first().click();await expect(page.locator('[data-chat-status]')).toContainText('再送 1 回');await page.getByRole('button',{name:'過去のメッセージを読み込む',exact:true}).click();await page.getByRole('button',{name:'履歴読込み失敗を反映',exact:true}).click();await expect(composer.getByRole('textbox')).toHaveValue('入力途中の説明');await page.getByRole('button',{name:'過去のメッセージを読み込む',exact:true}).click();await page.getByRole('button',{name:'履歴読込み成功を反映',exact:true}).click();await expect(page.locator('ui-message-list')).toContainText('以前のコメント');await expect(composer.getByRole('textbox')).toHaveValue('入力途中の説明');
  });
 });
}
