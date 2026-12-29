import {test,expect} from './runtime-test';
import AxeBuilder from '@axe-core/playwright';
import type {Page,TestInfo} from '@playwright/test';
import {verifyCodeEditorNativeInput} from '../ui/code-editor-native';
type Profile='guided'|'dense';
const other=(profile:Profile):Profile=>profile==='guided'?'dense':'guided';
async function narrow(page:Page){await page.setViewportSize({width:320,height:800});await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>document.documentElement.style.fontSize='200%');}
async function foundation(page:Page,profile:Profile){
 await page.goto('/catalog/foundation');await expect(page.locator('#range-status')).toHaveText('VALID');await narrow(page);
 await page.evaluate(profile=>{const app=(window as any).__stage;app.profile.set(profile);app.rootLocale.set({locale:'ja-JP',direction:'rtl',timeZone:'UTC',dateInputFormat:'dd/MM/yyyy'});},profile);
 await expect(page.locator('main')).toHaveAttribute('data-ui-profile',profile);await expect(page.locator('main')).toHaveAttribute('dir','rtl');
}
async function catalog(page:Page,profile:Profile){await page.goto('/catalog');await page.locator('#catalog-profile').selectOption(profile);await narrow(page);await page.getByLabel('RTL',{exact:true}).check();await expect(page.locator('main')).toHaveAttribute('dir','rtl');}
async function evidence(page:Page,info:TestInfo,selector:string){
 const target=page.locator(selector),geometry=await target.evaluate(element=>{const r=element.getBoundingClientRect(),style=getComputedStyle(element);return {x:r.x,right:r.right,width:r.width,viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,direction:style.direction,profile:element.closest('[data-ui-profile]')?.getAttribute('data-ui-profile')};});
 await info.attach('native-geometry',{body:JSON.stringify(geometry,null,2),contentType:'application/json'});
 expect(geometry.documentWidth,'320px/200% document overflow').toBeLessThanOrEqual(321);
 const accessibility=await new AxeBuilder({page}).include(selector).analyze();await info.attach('axe-target',{body:JSON.stringify(accessibility),contentType:'application/json'});expect(accessibility.violations).toEqual([]);
 await info.attach('aria-target',{body:await target.ariaSnapshot(),contentType:'text/plain'});
}
for(const profile of ['guided','dense'] as const){
 test(`CodeEditor ${profile}: native input retains text and doc-only configuration`,async({page},info)=>{
  await verifyCodeEditorNativeInput(page,profile,info);
 });
 test(`CodeEditor ${profile}: native input survives scroll before mutation delivery`,async({page},info)=>{
  await verifyCodeEditorNativeInput(page,profile,info,true);
 });
 test(`Card ${profile}: collapse/body visibility, profile and input identity`,async({page},info)=>{
  await catalog(page,profile);const input=page.getByRole('textbox',{name:'Card内メモ',exact:true}),card=page.locator('ui-card').filter({has:page.locator('#verification-card-content')});await input.fill('再開する未保存の下書き');await input.evaluate(element=>(window as any).__crossCardInput=element);
  const inside=page.getByRole('button',{name:'本文から折り畳む',exact:true});await inside.focus();await inside.press('Enter');await expect(input).toBeHidden();const expand=page.getByRole('button',{name:'展開: 申請内容',exact:true});await expect(expand).toBeFocused();await expand.press('Enter');await expect(input).toHaveValue('再開する未保存の下書き');expect(await input.evaluate(element=>element===(window as any).__crossCardInput)).toBe(true);
  await page.locator('#catalog-profile').selectOption(other(profile));await expect(page.locator('main')).toHaveAttribute('data-ui-profile',other(profile));await expect(input).toHaveValue('再開する未保存の下書き');expect(await input.evaluate(element=>element===(window as any).__crossCardInput)).toBe(true);
  const hide=page.getByRole('button',{name:'本文を隠す',exact:true});await hide.focus();await hide.press('Enter');await expect(input).toBeHidden();await expect(page.getByRole('button',{name:'折り畳む: 申請内容',exact:true})).toBeFocused();await page.getByLabel('Card本文',{exact:true}).check();await expect(input).toHaveValue('再開する未保存の下書き');expect(await input.evaluate(element=>element===(window as any).__crossCardInput)).toBe(true);
  await page.getByLabel('Card取得中',{exact:true}).check();await expect(card.locator('article')).toHaveAttribute('aria-busy','true');await expect(card.getByRole('status')).toHaveText('内容を読み込んでいます。');await expect(input).toHaveValue('再開する未保存の下書き');await evidence(page,info,'ui-card:has(#verification-card-content)');
 });
 test(`Menu ${profile}: recursive RTL keys, disabled intent, Tab exit and parent focus`,async({page},info)=>{
  await catalog(page,profile);const trigger=page.getByRole('button',{name:'申請の操作',exact:true}),root=page.locator('#recursive-menu');await trigger.focus();await trigger.press('ArrowDown');const file=root.getByRole('menuitem',{name:'ファイル',exact:true});await expect(file).toBeFocused();await file.press('ArrowLeft');const next=root.getByRole('menuitem',{name:'新規',exact:true});await expect(next).toBeFocused();await next.press('ArrowLeft');await expect(root.getByRole('menuitem',{name:'申請を作成',exact:true})).toBeFocused();await evidence(page,info,'#recursive-menu');
  // Revisit an ancestor while descendants remain open: current focus owns that level's roving0.
  await file.focus();await file.press('ArrowDown');const exported=root.getByRole('menuitem',{name:'出力',exact:true});await expect(exported).toBeFocused();await expect(exported).toHaveAttribute('tabindex','0');await expect(file).toHaveAttribute('tabindex','-1');await exported.press('Home');await expect(file).toBeFocused();await next.focus();await next.press('ArrowDown');const save=root.getByRole('menuitem',{name:'保存',exact:true});await expect(save).toBeFocused();await expect(save).toHaveAttribute('tabindex','0');await expect(next).toHaveAttribute('tabindex','-1');await root.getByRole('menuitem',{name:'申請を作成',exact:true}).focus();
  const roving=await root.locator('[role=menu]').evaluateAll(menus=>menus.map(menu=>({id:menu.id||'root',tabStops:[...menu.querySelectorAll<HTMLButtonElement>('button[tabindex="0"]')].filter(button=>button.closest('[role=menu]')===menu).map(button=>button.id||button.dataset.menuBack)})));await info.attach('menu-level-roving',{body:JSON.stringify(roving,null,2),contentType:'application/json'});expect(roving).toHaveLength(3);expect(roving.every(level=>level.tabStops.length===1)).toBe(true);
  await page.keyboard.press('Escape');await expect(next).toBeFocused();await page.keyboard.press('Escape');await expect(file).toBeFocused();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();await expect(root).toBeHidden();
  await trigger.press('ArrowUp');await expect(root.getByRole('menuitem',{name:'実行不可',exact:true})).toBeFocused();await page.keyboard.press('Enter');await expect(page.getByTestId('menu-selected')).toHaveText('Menu選択: ');await expect(root).toBeVisible();await page.keyboard.press('Home');await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:'Menuの次の操作',exact:true})).toBeFocused();await expect(root).toBeHidden();
  await trigger.focus();await trigger.press('ArrowDown');await expect(file).toBeFocused();await file.press('ArrowLeft');await expect(next).toBeFocused();await next.press('ArrowLeft');await expect(root.getByRole('menuitem',{name:'申請を作成',exact:true})).toBeFocused();await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:'Menuの次の操作',exact:true})).toBeFocused();await expect(root).toBeHidden();
  await trigger.focus();await trigger.press('ArrowDown');await expect(file).toBeFocused();await file.press('ArrowLeft');await expect(next).toBeFocused();await page.keyboard.press('End');await expect(root.locator('[data-menu-back=file]')).toBeFocused();await page.keyboard.press('Shift+Tab');await expect(page.getByLabel('Menu無効',{exact:true})).toBeFocused();await expect(root).toBeHidden();
  await trigger.focus();await trigger.press('ArrowDown');await expect(file).toBeFocused();await trigger.focus();await trigger.press('Tab');await expect(page.getByRole('button',{name:'Menuの次の操作',exact:true})).toBeFocused();await expect(root).toBeHidden();
  const hoverTrigger=page.getByRole('button',{name:'hoverメニュー',exact:true});await hoverTrigger.focus();await hoverTrigger.hover();const hoverRoot=page.locator('#hover-menu');await expect(hoverRoot).toBeVisible();await expect(hoverRoot.locator('button[tabindex="0"]')).toHaveCount(1);await expect(hoverTrigger).toBeFocused();await hoverTrigger.press('Tab');await expect(page.getByRole('button',{name:'ファイル操作',exact:true})).toBeFocused();await expect(hoverRoot).toBeHidden();await page.mouse.move(0,0);
  const context=page.getByRole('group',{name:'ファイル操作の対象',exact:true});await context.focus();await context.press('Shift+F10');await expect(page.locator('#context-menu').getByRole('menuitem',{name:'ファイル',exact:true})).toBeFocused();await context.focus();await context.press('Tab');await expect(page.getByRole('button',{name:'別scopeの操作',exact:true})).toBeFocused();await expect(page.locator('#context-menu')).toBeHidden();
 });
 test(`DateRange ${profile}: invalid draft, locale/profile, keyboard calendar and focus`,async({page},info)=>{
  await foundation(page,profile);const range=page.locator('#range-case'),start=range.locator('input').first(),picker=range.locator('ui-date-picker').first();
  await expect(picker.getByRole('button',{name:'期間の開始日のカレンダーを開く',exact:true})).toBeVisible();
  await start.fill('31/02/2026');await start.focus();await start.evaluate(element=>{(window as any).__crossDateEditor=element;(element as HTMLInputElement).setSelectionRange(2,5);});
  await page.evaluate(profile=>{const app=(window as any).__stage;app.profile.set(profile);app.rootLocale.set({locale:'en-US',direction:'rtl',timeZone:'UTC',dateInputFormat:'yyyy-MM-dd'});},other(profile));
  await expect(start).toHaveValue('31/02/2026');await expect(start).toHaveAttribute('placeholder','dd/MM/yyyy');await expect(start).toBeFocused();expect(await start.evaluate(element=>element===(window as any).__crossDateEditor)).toBe(true);expect(await start.evaluate(element=>[(element as HTMLInputElement).selectionStart,(element as HTMLInputElement).selectionEnd])).toEqual([2,5]);
  await expect(page.locator('#range-status')).toHaveText('INVALID');await expect(page.locator('#range-value')).toHaveText('{"start":"2026-02-01","end":"2026-02-07"}');
  await start.fill('02/02/2026');await expect(start).toHaveValue('2026-02-02');await expect(page.locator('#range-status')).toHaveText('VALID');
  const trigger=picker.getByRole('button',{name:'Open calendar for 期間 start date',exact:true});await trigger.focus();await trigger.press('Enter');const popup=page.locator('dialog:modal');await expect(popup).toBeVisible();const day=popup.locator('button[data-date="2026-02-03"]');await day.focus();await day.press('Enter');await expect(popup).toHaveCount(0);await expect(start).toHaveValue('2026-02-03');await expect(trigger).toBeFocused();
  await evidence(page,info,'#range-case');
 });
 test(`Composer ${profile}: pending/reset keeps input and CodeMirror native editing`,async({page},info)=>{
  await foundation(page,profile);const textarea=page.locator('#composer-case textarea');await textarea.fill('保持するnative下書き');await textarea.focus();await textarea.evaluate(element=>{(window as any).__crossComposer=element;(element as HTMLTextAreaElement).setSelectionRange(2,6);});
  await page.evaluate(profile=>{const app=(window as any).__stage;app.profile.set(profile);app.rootLocale.set({locale:'de-DE',direction:'rtl',dateInputFormat:'dd/MM/yyyy',timeZone:'UTC',translate:(message:{id:string})=>message.id==='uiFoundation.messageComposer.enterAMessage'?'Draft message':undefined});},other(profile));
  await expect(page.locator('#root-locale .ui-input-format')).toContainText('1.234,5');await expect(textarea).toHaveValue('保持するnative下書き');await expect(textarea).toBeFocused();expect(await textarea.evaluate(element=>element===(window as any).__crossComposer)).toBe(true);expect(await textarea.evaluate(element=>[(element as HTMLTextAreaElement).selectionStart,(element as HTMLTextAreaElement).selectionEnd])).toEqual([2,6]);
  const submit=page.locator('#composer-case button[type=submit]');await expect(submit).toHaveText('Send');await submit.focus();await submit.press('Enter');await expect(page.locator('#composer-intents')).toHaveText('1');await expect(textarea).toBeDisabled();
  expect(await page.evaluate(()=>{const app=(window as any).__stage.newForms();return app.composer().markSendUnknown(app.requests()[0].requestId);})).toBe(true);await expect(textarea).toHaveValue('保持するnative下書き');await expect(submit).toBeDisabled();
  await page.evaluate(()=>(window as any).__stage.newForms().composerControl.reset('保持するnative下書き'));await expect(submit).toBeEnabled();expect(await page.evaluate(()=>{const app=(window as any).__stage.newForms();return app.composer().completeSend(app.requests()[0].requestId,true);})).toBe(false);
  await evidence(page,info,'#composer-case');
  const code=page.locator('[data-editor=code] .cm-content');await code.click();await page.keyboard.press('ControlOrMeta+A');await page.keyboard.type('const crossBrowser = 7;');await expect(page.locator('#code-value')).toHaveText('const crossBrowser = 7;');await code.evaluate(element=>(window as any).__crossCode=element);await page.evaluate(profile=>(window as any).__stage.profile.set(profile),profile);await expect(code).toBeFocused();expect(await code.evaluate(element=>element===(window as any).__crossCode)).toBe(true);await expect(page.locator('#code-value')).toHaveText('const crossBrowser = 7;');
  await info.attach('codemirror-native',{body:JSON.stringify({value:await page.locator('#code-value').textContent(),sameEditor:true,focused:true}),contentType:'application/json'});
 });
 test(`Dialog ${profile}: busy/veto, nested RTL Menu, retained input and close return`,async({page},info)=>{
  await catalog(page,profile);const opener=page.getByRole('button',{name:'編集Dialogを開く',exact:true});await opener.focus();await opener.press('Enter');const dialog=page.getByRole('dialog',{name:'申請の編集',exact:true}),input=dialog.getByRole('textbox',{name:'Dialogの入力',exact:true});await expect(input).toBeFocused();expect(await dialog.evaluate(element=>element.matches(':modal'))).toBe(true);await input.fill('閉じ戻っても保持');await input.evaluate(element=>(window as any).__crossDialogInput=element);
  // Scoped profile is an application-controlled DOM scope; the native modal background stays inert.
  await dialog.evaluate((element,profile)=>element.setAttribute('data-ui-profile',profile),other(profile));await expect(input).toHaveValue('閉じ戻っても保持');await expect(input).toBeFocused();expect(await input.evaluate(element=>element===(window as any).__crossDialogInput)).toBe(true);
  await dialog.getByLabel('終了を保留する',{exact:true}).check();await page.keyboard.press('Escape');await expect(dialog).toBeVisible();await expect(page.getByTestId('dialog-held')).toHaveText('終了保留: 1');await dialog.getByLabel('終了を保留する',{exact:true}).uncheck();await dialog.getByLabel('処理中',{exact:true}).check();await page.keyboard.press('Escape');await expect(dialog).toBeVisible();await expect(dialog.getByRole('button',{name:'ダイアログを閉じる',exact:true})).toBeDisabled();await dialog.getByLabel('処理中',{exact:true}).uncheck();
  const menu=dialog.getByRole('button',{name:'Dialog内Menu',exact:true});await menu.focus();await menu.press('ArrowDown');const file=page.locator('#dialog-menu').getByRole('menuitem',{name:'ファイル',exact:true});await expect(file).toBeFocused();await file.press('ArrowLeft');await expect(page.locator('#dialog-menu').getByRole('menuitem',{name:'新規',exact:true})).toBeFocused();await page.keyboard.press('Escape');await expect(file).toBeFocused();await page.keyboard.press('Escape');await expect(menu).toBeFocused();await expect(dialog).toBeVisible();
  await evidence(page,info,'dialog[open]');await page.keyboard.press('Escape');await expect(dialog).toBeHidden();await expect(opener).toBeFocused();await expect(page.getByTestId('dialog-result')).toHaveText('終了: escape / ');
  await opener.press('Enter');await expect(input).toHaveValue('閉じ戻っても保持');expect(await input.evaluate(element=>element===(window as any).__crossDialogInput)).toBe(true);await dialog.getByRole('button',{name:'編集を確定',exact:true}).focus();await page.keyboard.press('Enter');await expect(dialog).toBeHidden();await expect(opener).toBeFocused();await expect(page.getByTestId('dialog-result')).toHaveText('終了: confirm / saved');
 });
 test(`Snackbar ${profile}: exact timeout, OFF, overlapping pause and owned focus return`,async({page},info)=>{
  await page.clock.install({time:new Date('2026-10-06T12:00:00Z')});await catalog(page,profile);await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+1000));await page.mouse.move(0,0);const opener=page.getByRole('button',{name:'単独通知を表示',exact:true}),notice=page.locator('ui-snackbar').filter({hasText:'申請を保存しました'}).locator('.ui-snackbar');
  await opener.focus();await opener.press('Enter');await page.clock.runFor(20);await expect(notice).toBeVisible();await page.clock.runFor(4950);await expect(notice).toBeVisible();await page.clock.runFor(100);await expect(notice).toBeHidden();await expect(page.getByTestId('notice-dismiss')).toContainText('timeout');
  await page.getByLabel('通知を自動消去',{exact:true}).uncheck();await page.locator('#notice-seconds').fill('0');await opener.focus();await opener.press('Enter');await page.clock.runFor(20);await page.clock.runFor(60000);await expect(notice).toBeVisible();
  // Axe owns asynchronous timers. Resume only while autoDismiss=OFF, then pause again before timed assertions.
  await page.clock.resume();await evidence(page,info,'ui-snackbar');await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+1000));
  await notice.getByRole('button',{name:'内容を確認',exact:true}).focus();await page.keyboard.press('Enter');await page.clock.runFor(20);await expect(notice).toBeHidden();await expect(opener).toBeFocused();await expect(page.getByTestId('notice-dismiss')).toHaveText('単独通知: action / 操作: 1');
  await page.getByLabel('通知を自動消去',{exact:true}).check();await page.locator('#notice-seconds').fill('5');await page.mouse.move(0,0);await opener.focus();await opener.press('Enter');await page.clock.runFor(20);expect(await notice.evaluate(surface=>surface.matches(':hover')),'no accidental hover from the duration controls').toBe(false);await page.clock.runFor(2000);await notice.hover();await notice.getByRole('button',{name:'内容を確認',exact:true}).focus();await page.clock.runFor(10000);await page.mouse.move(0,0);await page.clock.runFor(10000);await expect(notice).toBeVisible();await opener.focus();await expect(opener).toBeFocused();expect(await notice.evaluate(surface=>surface.matches(':hover'))).toBe(false);
  // Flush effects scheduled by the native focusout at the same fake timestamp; no elapsed-time allowance is added.
  await page.clock.runFor(0);await info.attach('notification-resume',{body:JSON.stringify(await notice.evaluate(surface=>({virtualNow:performance.now(),hover:surface.matches(':hover'),focusInNotice:surface.contains(document.activeElement),visible:!(surface as HTMLElement).hidden}))),contentType:'application/json'});await page.clock.runFor(2900);await expect(notice).toBeVisible();await page.clock.runFor(100);await expect(notice).toBeHidden();
 });
}

test('Combobox follows scroll and suspends suggestions outside the viewport without losing the draft',async({page})=>{
 await page.goto('/catalog');
 const editor=page.locator('#request-owner'), popup=page.locator('#request-owner-list');
 const center=()=>editor.evaluate(e=>e.scrollIntoView({block:'center'}));
 const gap=()=>editor.evaluate(e=>{
  const field=e.getBoundingClientRect(), list=document.getElementById(e.id+'-list')!.getBoundingClientRect();
  return Math.min(Math.abs(list.top-field.bottom),Math.abs(list.bottom-field.top));
 });
 await editor.fill('営業');await expect(editor).toBeInViewport();
 await center();await editor.press('ArrowDown');
 await expect(editor).toHaveAttribute('aria-activedescendant','request-owner-option-sales');
 await page.evaluate(()=>window.scrollBy(0,64));
 await expect.poll(gap).toBeLessThanOrEqual(1);
 // Align fractional field positions with the exact viewport edge.
 await editor.evaluate(e=>{
  const bottom=e.getBoundingClientRect().bottom;
  e.style.translate=`0 ${Math.round(bottom)-bottom}px`;
  window.scrollBy(0,Math.round(bottom));
 });
 await expect.poll(()=>editor.evaluate(e=>e.getBoundingClientRect().bottom)).toBe(0);
 await expect(popup).toBeHidden();
 await page.keyboard.press('Enter');await expect(editor).toHaveValue('営業');
 await page.evaluate(()=>window.scrollBy(0,-1));await expect(popup).toBeVisible();
 await editor.evaluate(e=>e.style.removeProperty('translate'));
 await page.evaluate(()=>window.scrollBy(0,innerHeight));
 await expect.poll(()=>editor.evaluate(e=>e.getBoundingClientRect().bottom)).toBeLessThan(0);
 await expect(popup).toBeHidden();
 await expect(editor).toHaveAttribute('aria-expanded','false');
 await expect(editor).not.toHaveAttribute('aria-activedescendant');
 await expect(editor).toBeFocused();
 await page.keyboard.press('Enter');
 await expect(editor).toHaveValue('営業');
 await center();await expect(popup).toBeVisible();await expect.poll(gap).toBeLessThanOrEqual(1);
 await expect(editor).toHaveAttribute('aria-activedescendant','request-owner-option-sales');
 await page.keyboard.press('Enter');await expect(editor).toHaveValue('営業部');
 await expect(popup).toBeHidden();
});
