import AxeBuilder from '@axe-core/playwright';
import type {Page} from '@playwright/test';
import {test,expect} from './catalog-test';
async function clock(page:Page){await page.clock.install({time:new Date('2026-10-05T12:00:00Z')});await page.clock.pauseAt(new Date('2026-10-05T12:01:00Z'));}
async function insideViewport(page:Page,selector:string){await expect(page.locator(selector)).toBeVisible();const box=(await page.locator(selector).boundingBox())!;const size=page.viewportSize()!;expect(box.x).toBeGreaterThanOrEqual(-1);expect(box.y).toBeGreaterThanOrEqual(-1);expect(box.x+box.width).toBeLessThanOrEqual(size.width+1);expect(box.y+box.height).toBeLessThanOrEqual(size.height+1);}
for(const profile of ['guided','dense'])test.describe(`floating catalog ${profile}`,()=>{
 test.beforeEach(async({page})=>{await page.goto('/catalog/floating');await page.getByLabel('表示設定',{exact:true}).selectOption(profile);});
 if (profile === 'guided') {
  test('popover templates retain the same native editor through close and open',async({page})=>{
   const anchor=page.getByTestId('popup-anchor'),popup=page.locator('#floating-popup');await anchor.click();await expect(popup).toBeVisible();expect(await popup.evaluate(element=>element.matches(':popover-open'))).toBe(true);await expect(popup).toContainText('確認する補助情報');await expect(anchor).toHaveAttribute('aria-expanded','true');await expect(anchor).toHaveAttribute('aria-controls','floating-popup');
   const editor=popup.getByRole('textbox',{name:'浮動入力',exact:true});await editor.fill('下書きを保持');const handle=await editor.elementHandle();await popup.getByRole('button',{name:'補助を終了',exact:true}).click();await expect(popup).toBeHidden();await expect(anchor).toBeFocused();await expect(page.getByTestId('popup-reason')).toHaveText('close-button');await anchor.click();await expect(editor).toHaveValue('下書きを保持');expect(await editor.evaluate((element,other)=>element===other,handle)).toBe(true);
  });
  test('outside close leaves focus and interaction at the outside action',async({page})=>{
   await page.getByTestId('popup-anchor').click();await page.getByTestId('outside').click();await expect(page.locator('#floating-popup')).toBeHidden();await expect(page.getByTestId('outside')).toBeFocused();await expect(page.getByTestId('outside-count')).toHaveText('1');await expect(page.getByTestId('popup-reason')).toHaveText('outside');
  });
  test('programmatic close restores owned focus but does not steal unrelated focus',async({page})=>{
   const toggle=page.getByTestId('popup-external'),outside=page.getByTestId('outside');await toggle.click();await page.locator('#floating-popup').getByRole('textbox').fill('保持');await toggle.dispatchEvent('click');await expect(page.locator('#floating-popup')).toBeHidden();await expect(page.getByTestId('popup-anchor')).toBeFocused();await toggle.click();await expect(page.locator('#floating-popup')).toBeVisible();await outside.focus();await expect(outside).toBeFocused();await toggle.dispatchEvent('click');await expect(outside).toBeFocused();
  });
  test('veto holds close, value and focus until the app releases it',async({page})=>{
   const hold=page.getByLabel('補助内容の終了を保留',{exact:true});await hold.check();await page.getByTestId('popup-anchor').click();await page.locator('#floating-popup').getByRole('textbox').fill('未保存');await page.keyboard.press('Escape');await expect(page.locator('#floating-popup')).toBeVisible();await expect(page.locator('#floating-popup').getByRole('textbox')).toHaveValue('未保存');await hold.uncheck();await page.keyboard.press('Escape');await expect(page.locator('#floating-popup')).toBeHidden();
  });
  test('target change transfers only owned ARIA and closes to the new parent focus',async({page})=>{
   const first=page.getByTestId('popup-anchor'),second=page.getByTestId('popup-second-anchor');await first.click();await page.locator('#floating-popup').getByRole('textbox').fill('同じ入力');await page.getByTestId('alternate').dispatchEvent('click');await expect(second).toHaveAttribute('aria-expanded','true');await expect(first).not.toHaveAttribute('aria-controls');await expect(page.locator('#floating-popup').getByRole('textbox')).toHaveValue('同じ入力');await page.keyboard.press('Escape');await expect(second).toBeFocused();
  });
 }
 test('hidden content, hidden target and disabled scope clean up the native top layer',async({page})=>{
  const anchor=page.getByTestId('popup-anchor'),popup=page.locator('#floating-popup');await anchor.click();await page.getByTestId('popup-hide').dispatchEvent('click');await expect.poll(()=>popup.evaluate(element=>element.matches(':popover-open'))).toBe(false);await page.getByTestId('popup-hide').click();await anchor.click();await expect(popup).toBeVisible();await page.getByTestId('anchor-hide').dispatchEvent('click');await expect(popup).toBeHidden();await expect(page.getByTestId('popup-second-anchor')).toBeFocused();await page.getByTestId('anchor-hide').click();await anchor.click();await page.getByTestId('popup-disable').dispatchEvent('click');await expect(popup).toBeHidden();await expect(anchor).not.toHaveAttribute('aria-expanded','true');
 });
 if (profile === 'guided') {
  test('external hidden or destroy restores owned focus and releases only its trigger attributes',async({page})=>{
   const anchor=page.getByTestId('popup-anchor'),popup=page.locator('#floating-popup');await anchor.click();await popup.getByRole('textbox').fill('保持');await page.getByTestId('popup-hide').dispatchEvent('click');await expect.poll(()=>popup.evaluate(element=>element.matches(':popover-open'))).toBe(false);await expect(anchor).toBeFocused();await page.getByTestId('popup-hide').click();await anchor.click();await popup.getByRole('textbox').focus();await page.getByTestId('popup-destroy').dispatchEvent('click');await expect(popup).toHaveCount(0);await expect(anchor).toBeFocused();await expect(anchor).not.toHaveAttribute('aria-controls');await page.getByTestId('popup-destroy').click();await expect(popup).toBeVisible();await expect(anchor).toHaveAttribute('aria-expanded','true');await page.keyboard.press('Escape');await expect(popup).toBeHidden();
  });
  test('outside and Escape close conditions are independently configurable',async({page})=>{
   await page.getByLabel('外側操作で終了',{exact:true}).uncheck();await page.getByLabel('Escapeで終了',{exact:true}).uncheck();await page.getByTestId('popup-anchor').click();const popup=page.locator('#floating-popup');await expect(popup).toBeVisible();await page.getByTestId('outside').click();await expect(popup).toBeVisible();await expect(page.getByTestId('outside')).toBeFocused();await page.keyboard.press('Escape');await expect(popup).toBeVisible();await popup.getByRole('button',{name:'補助を終了',exact:true}).click();await expect(popup).toBeHidden();
  });
 }
 test('a live RTL change repositions the popup while the same editor keeps its draft',async({page})=>{
  const anchor=page.getByTestId('popup-anchor'),popup=page.locator('#floating-popup');await anchor.click();await popup.getByRole('textbox').fill('方向変更でも保持');const handle=await popup.getByRole('textbox').elementHandle();await page.getByLabel('RTL',{exact:true}).evaluate(element=>{(element as HTMLInputElement).checked=true;element.dispatchEvent(new Event('change',{bubbles:true}));});await expect(page.locator('main')).toHaveAttribute('dir','rtl');await expect.poll(async()=>{const a=(await anchor.boundingBox())!,p=(await popup.boundingBox())!;return Math.abs((a.x+a.width)-(p.x+p.width));}).toBeLessThan(2);await expect(popup.getByRole('textbox')).toHaveValue('方向変更でも保持');expect(await popup.getByRole('textbox').evaluate((element,other)=>element===other,handle)).toBe(true);
 });
 test('root RTL, profile and text-size changes reposition the popup without replacing its editor',async({page})=>{
  await page.evaluate(profile=>{document.querySelector('main')!.removeAttribute('dir');document.querySelector('main')!.removeAttribute('data-ui-profile');document.documentElement.dir='ltr';document.documentElement.dataset.uiProfile=profile;},profile);
  const anchor=page.getByTestId('popup-anchor'),popup=page.locator('#floating-popup');await anchor.click();const editor=popup.getByRole('textbox');await editor.fill('根の設定変更でも保持');const handle=await editor.elementHandle();
  await page.evaluate(()=>document.documentElement.dir='rtl');await expect.poll(async()=>{const a=(await anchor.boundingBox())!,p=(await popup.boundingBox())!;return Math.abs((a.x+a.width)-(p.x+p.width));}).toBeLessThan(2);
  await page.evaluate(profile=>{document.documentElement.dataset.uiProfile=profile==='guided'?'dense':'guided';document.documentElement.style.fontSize='200%';},profile);
  await expect.poll(async()=>{const a=(await anchor.boundingBox())!,p=(await popup.boundingBox())!;return Math.abs((a.x+a.width)-(p.x+p.width));}).toBeLessThan(2);await insideViewport(page,'#floating-popup');await expect(editor).toHaveValue('根の設定変更でも保持');expect(await editor.evaluate((element,other)=>element===other,handle)).toBe(true);await expect(editor).toBeFocused();
 });
 test('changing to hover while editing keeps the active popup when the pointer leaves',async({page})=>{
  const popup=page.locator('#floating-popup');await page.getByTestId('popup-anchor').click();await popup.getByRole('textbox').fill('開く契機を変更しても保持');await clock(page);await page.getByRole('combobox',{name:'開く契機',exact:true}).evaluate(element=>{(element as HTMLSelectElement).value='hover';element.dispatchEvent(new Event('change',{bubbles:true}));});await page.clock.runFor(20);await page.mouse.move(0,0);await page.clock.runFor(200);await expect(popup).toBeVisible();await expect(popup.getByRole('textbox')).toBeFocused();await expect(popup.getByRole('textbox')).toHaveValue('開く契機を変更しても保持');
 });
 if (profile === 'guided') {
  test('manual trigger ignores anchor activation and uses explicit app state',async({page})=>{
   await page.getByRole('combobox',{name:'開く契機',exact:true}).selectOption('manual');await page.getByTestId('popup-anchor').click();await expect(page.locator('#floating-popup')).toBeHidden();await page.getByTestId('popup-external').click();await expect(page.locator('#floating-popup')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#floating-popup')).toBeHidden();
  });
  test('focus trigger opens on keyboard focus without taking it and closes after exit',async({page})=>{
   await page.getByRole('combobox',{name:'開く契機',exact:true}).selectOption('focus');const anchor=page.getByTestId('popup-anchor');await anchor.focus();await expect(page.locator('#floating-popup')).toBeVisible();await expect(anchor).toBeFocused();await page.getByTestId('outside').focus();await expect(page.locator('#floating-popup')).toBeHidden();await expect(page.getByTestId('outside')).toBeFocused();
  });
  test('tooltip waits to show, owns only its description ID and leaves focus on the trigger',async({page})=>{
   await clock(page);const anchor=page.getByTestId('tooltip-anchor'),tip=page.locator('#floating-tooltip');await anchor.focus();await page.clock.runFor(199);await expect(tip).toBeHidden();await page.clock.runFor(21);await expect(tip).toBeVisible();await expect(anchor).toBeFocused();await expect(anchor).toHaveAttribute('aria-describedby','permanent-description floating-tooltip');await expect(tip).toHaveAttribute('role','tooltip');await expect(tip.locator('button,input,a[href],[tabindex]')).toHaveCount(0);
   await page.keyboard.press('Escape');await page.clock.runFor(20);await expect(tip).toBeHidden();await page.clock.runFor(500);await expect(tip).toBeHidden();await expect(anchor).toBeFocused();
  });
  test('tooltip cancels a pending show on Escape and shows again only after focus leaves',async({page})=>{
   await clock(page);const anchor=page.getByTestId('tooltip-anchor'),tip=page.locator('#floating-tooltip');await anchor.focus();await page.clock.runFor(100);await page.keyboard.press('Escape');await page.clock.runFor(400);await expect(tip).toBeHidden();await page.getByTestId('outside').focus();await anchor.focus();await page.clock.runFor(220);await expect(tip).toBeVisible();
  });
  for(const mode of ['prevented','composing','229'])test(`pending tooltip respects ${mode} Escape before it is displayed`,async({page})=>{
   await clock(page);const anchor=page.getByTestId('tooltip-anchor'),tip=page.locator('#floating-tooltip');await anchor.focus();await page.clock.runFor(50);
   if(mode==='prevented'){await anchor.evaluate(element=>element.addEventListener('keydown',event=>event.preventDefault(),{capture:true,once:true}));await anchor.press('Escape');}
   else await anchor.dispatchEvent('keydown',{key:'Escape',isComposing:mode==='composing',keyCode:mode==='229'?229:27,bubbles:true,cancelable:true});
   await page.clock.runFor(200);await expect(tip).toBeVisible();await expect(anchor).toBeFocused();await expect(anchor).toHaveAttribute('aria-describedby','permanent-description floating-tooltip');
   await anchor.press('Escape');await page.clock.runFor(20);await expect(tip).toBeHidden();
  });
 }
 test('tooltip pointer can cross onto its content and hide after the configured delay',async({page})=>{
  await clock(page);const anchor=page.getByTestId('tooltip-anchor'),tip=page.locator('#floating-tooltip');await anchor.hover();await page.clock.runFor(220);await expect(tip).toBeVisible();await tip.hover();await page.clock.runFor(200);await expect(tip).toBeVisible();await page.getByTestId('outside').hover();await page.clock.runFor(119);await expect(tip).toBeVisible();await page.clock.runFor(21);await expect(tip).toBeHidden();
 });
 if (profile === 'guided') {
  test('description retarget and destruction preserve references added by the app',async({page})=>{
   const anchor=page.getByTestId('tooltip-anchor');await expect(anchor).toHaveAttribute('aria-describedby','permanent-description floating-tooltip');await page.getByTestId('tooltip-external-description').click();await page.getByTestId('tooltip-target').click();await expect(anchor).toHaveAttribute('aria-describedby','permanent-description extra-description');await expect(page.getByTestId('tooltip-other')).toHaveAttribute('aria-describedby','floating-tooltip');await page.getByTestId('tooltip-destroy').click();await expect(page.getByTestId('tooltip-other')).not.toHaveAttribute('aria-describedby');await expect(anchor).toHaveAttribute('aria-describedby','permanent-description extra-description');
  });
  test('destroyed tooltip cancels its outstanding timer and can be recreated',async({page})=>{
   await clock(page);await page.getByTestId('tooltip-anchor').focus();await page.clock.runFor(50);await page.getByTestId('tooltip-destroy').dispatchEvent('click');await page.clock.runFor(300);await expect(page.locator('#floating-tooltip')).toHaveCount(0);await page.getByTestId('tooltip-destroy').dispatchEvent('click');await page.clock.runFor(220);await expect(page.locator('#floating-tooltip')).toBeVisible();
  });
 }
 test('hover preview waits without stealing focus and keeps its interactive content available',async({page})=>{
  await clock(page);const anchor=page.getByTestId('hover-anchor'),card=page.locator('#floating-hover');await anchor.focus();await page.clock.runFor(199);await expect(card).toBeHidden();await page.clock.runFor(21);await expect(card).toBeVisible();await expect(anchor).toBeFocused();await card.getByRole('button',{name:'担当者の詳細へ',exact:true}).focus();await page.clock.runFor(200);await expect(card).toBeVisible();await card.getByRole('button',{name:'担当者の詳細へ',exact:true}).press('Enter');await page.clock.runFor(20);await expect(page.getByTestId('preview-count')).toHaveText('1');await page.keyboard.press('Escape');await page.clock.runFor(20);await expect(anchor).toBeFocused();
 });
 if (profile === 'guided') {
  test('Tab enters an automatically displayed preview and Enter also enters its visible actions',async({page})=>{
   await clock(page);const anchor=page.getByTestId('hover-anchor'),card=page.locator('#floating-hover');await anchor.focus();await page.clock.runFor(220);await expect(card).toBeVisible();await anchor.press('Tab');await page.clock.runFor(20);await expect(card.getByRole('button',{name:'閉じる',exact:true})).toBeFocused();await page.keyboard.press('Escape');await page.clock.runFor(20);await page.getByTestId('outside').focus();await anchor.focus();await page.clock.runFor(220);await anchor.press('Enter');await page.clock.runFor(20);await expect(card).toBeVisible();await expect(card.getByRole('button',{name:'閉じる',exact:true})).toBeFocused();
  });
  test('a new modal scope dismisses the background popup without taking modal focus',async({page})=>{
   await page.getByTestId('popup-anchor').click();await expect(page.locator('#floating-popup')).toBeVisible();await page.getByTestId('modal-anchor').dispatchEvent('click');const dialog=page.getByRole('dialog',{name:'補助内容の確認',exact:true});await expect(dialog).toBeVisible();await expect(page.locator('#floating-popup')).toBeHidden();await expect(page.getByTestId('inside-popup-anchor')).toBeFocused();await page.keyboard.press('Escape');await expect(dialog).toBeHidden();
  });
  test('explicit preview activation gives keyboard and touch a direct alternative',async({page})=>{
   await page.getByTestId('hover-anchor').press('Enter');const card=page.locator('#floating-hover');await expect(card).toBeVisible();await expect(card.getByRole('button',{name:'閉じる',exact:true})).toBeFocused();await card.getByRole('button',{name:'担当者の詳細へ',exact:true}).click();await expect(page.getByTestId('preview-count')).toHaveText('1');
  });
  test('confirmation is an intent, busy suppresses repeat and failure keeps draft for retry',async({page})=>{
   await page.getByTestId('confirm-anchor').click();const popup=page.locator('#floating-confirm'),confirm=popup.getByRole('button',{name:'確認する',exact:true});await expect(popup.getByRole('button',{name:'取消',exact:true})).toBeFocused();await popup.getByRole('textbox').fill('補足を保持');await confirm.click();await expect(page.getByTestId('confirm-requests')).toHaveText('1');await expect(confirm).toBeDisabled();await expect(popup).toBeFocused();await page.keyboard.press('Escape');await page.getByTestId('outside').click();await expect(popup).toBeVisible();await expect(popup.getByRole('textbox')).toHaveValue('補足を保持');
   await page.getByTestId('confirm-failure').click();await expect(popup).toContainText('保存できませんでした');await expect(confirm).toBeEnabled();await confirm.click();await expect(page.getByTestId('confirm-requests')).toHaveText('2');await page.getByTestId('confirm-success').dispatchEvent('click');await expect(popup).toBeHidden();await expect(page.getByTestId('confirm-reason')).toHaveText('confirm');
  });
  test('confirmation cancel returns to the parent without sending a confirmation',async({page})=>{
   const anchor=page.getByTestId('confirm-anchor');await anchor.click();await page.locator('#floating-confirm').getByRole('button',{name:'取消',exact:true}).press('Enter');await expect(page.locator('#floating-confirm')).toBeHidden();await expect(anchor).toBeFocused();await expect(page.getByTestId('confirm-requests')).toHaveText('0');await expect(page.getByTestId('confirm-reason')).toHaveText('cancel');
  });
 }
 test('drawer uses physical edges and dedicated profile dimensions without recreating inputs',async({page})=>{
  await page.setViewportSize({width:1000,height:800});await page.getByRole('button',{name:'左の領域を開く',exact:true}).click();const drawer=page.locator('dialog[uiDrawer]'),editor=drawer.getByRole('textbox');await editor.fill('領域の下書き');const handle=await editor.elementHandle();const left=(await drawer.boundingBox())!;expect(left.x).toBeCloseTo(0,0);expect(left.width).toBe(profile==='guided'?384:320);
  for(const edge of ['right','top','bottom']){await page.getByTestId('drawer-edge').click();await expect(drawer).toHaveAttribute('data-edge',edge);await expect(editor).toHaveValue('領域の下書き');expect(await editor.evaluate((element,other)=>element===other,handle)).toBe(true);await insideViewport(page,'dialog[uiDrawer]');const box=(await drawer.boundingBox())!;if(edge==='right')expect(box.x+box.width).toBeCloseTo(1000,0);if(edge==='top')expect(box.y).toBeCloseTo(0,0);if(edge==='bottom')expect(box.y+box.height).toBeCloseTo(800,0);}
  await page.getByTestId('drawer-size').click();await expect(drawer).toHaveCSS('width','300px');await expect(drawer).toHaveCSS('height','360px');await expect(drawer).toContainText('補助領域の見出し');await expect(drawer).toContainText('領域を取消');await editor.press('Escape');await expect(drawer).toBeHidden();await expect(page.getByRole('button',{name:'左の領域を開く',exact:true})).toBeFocused();await expect(page.getByTestId('drawer-reason')).toHaveText('escape');
 });
 test('a live profile change keeps the native drawer editor and changes its semantic width',async({page})=>{
  await page.setViewportSize({width:1000,height:800});await page.getByRole('button',{name:'左の領域を開く',exact:true}).click();const drawer=page.locator('dialog[uiDrawer]'),editor=drawer.getByRole('textbox');await editor.fill('表示設定を変更');const handle=await editor.elementHandle();await page.getByLabel('表示設定',{exact:true}).evaluate((element,value)=>{(element as HTMLSelectElement).value=value;element.dispatchEvent(new Event('change',{bubbles:true}));},profile==='guided'?'dense':'guided');await expect(drawer).toHaveCSS('width',profile==='guided'?'320px':'384px');await expect(editor).toHaveValue('表示設定を変更');expect(await editor.evaluate((element,other)=>element===other,handle)).toBe(true);
 });
 if (profile === 'guided') {
  test('drawer veto and busy hold repeated Escape until cancellation is available',async({page})=>{
   await page.getByRole('button',{name:'右の領域を開く',exact:true}).click();
   const drawer=page.locator('dialog[uiDrawer]');
   const editor=drawer.getByRole('textbox');
   const veto=drawer.getByLabel('終了を保留',{exact:true});
   const busy=page.getByTestId('drawer-busy');
   await editor.fill('未保存');
   await veto.check();
   for(let i=0;i<3;i++)await page.keyboard.press('Escape');
   await expect(drawer).toBeVisible();
   await veto.uncheck();
   await busy.click();
   await expect(drawer).toHaveAttribute('aria-busy','true');
   await page.keyboard.press('Escape');
   await page.keyboard.press('Escape');
   await expect(drawer).toBeVisible();
   await expect(drawer.getByRole('button',{name:'ダイアログを閉じる',exact:true})).toBeDisabled();
   await expect(editor).toHaveValue('未保存');
   await busy.click();
   await drawer.getByRole('button',{name:'領域を取消',exact:true}).click();
   await expect(drawer).toBeHidden();
   await expect(page.getByTestId('drawer-reason')).toHaveText('cancel');
  });
  test('an input can consume Escape before its containing native drawer closes',async({page})=>{
   await page.getByRole('button',{name:'右の領域を開く',exact:true}).click();const drawer=page.locator('dialog[uiDrawer]'),editor=drawer.getByRole('textbox');await editor.fill('編集中の取消を優先');await editor.evaluate(element=>element.addEventListener('keydown',event=>{if((event as KeyboardEvent).key==='Escape')event.preventDefault();}));await editor.press('Escape');await expect(drawer).toBeVisible();await expect(editor).toBeFocused();await expect(editor).toHaveValue('編集中の取消を優先');
  });
  test('composition Escape cancels input composition without closing its containing drawer',async({page})=>{
   await page.getByRole('button',{name:'右の領域を開く',exact:true}).click();const drawer=page.locator('dialog[uiDrawer]'),editor=drawer.getByRole('textbox');await editor.fill('変換中の内容');await editor.dispatchEvent('keydown',{key:'Escape',code:'Escape',isComposing:true,bubbles:true,cancelable:true});await expect(drawer).toBeVisible();await expect(editor).toHaveValue('変換中の内容');
  });
  test('nonmodal drawer permits background actions and external close keeps outside focus',async({page})=>{
   await page.getByLabel('背景の操作を抑止',{exact:true}).uncheck();await page.getByRole('button',{name:'右の領域を開く',exact:true}).click();const drawer=page.locator('dialog[uiDrawer]');await expect(drawer).toBeVisible();expect(await drawer.evaluate(element=>element.matches(':modal'))).toBe(false);await page.getByTestId('outside').focus();await expect(page.getByTestId('outside')).toBeFocused();await page.getByTestId('drawer-external-close').dispatchEvent('click');await expect(drawer).toBeHidden();await expect(page.getByTestId('drawer-reason')).toHaveText('programmatic');await expect(page.getByTestId('outside')).toBeFocused();await page.getByRole('button',{name:'右の領域を開く',exact:true}).click();await page.getByTestId('outside').click();await expect(page.getByTestId('outside-count')).toHaveText('1');await expect(drawer).toBeHidden();
  });
  test('hidden drawer relinquishes native modal inertness',async({page})=>{
   await page.getByRole('button',{name:'右の領域を開く',exact:true}).click();const drawer=page.locator('dialog[uiDrawer]');await page.getByTestId('drawer-hidden').dispatchEvent('click');await expect.poll(()=>drawer.evaluate(element=>(element as HTMLDialogElement).open)).toBe(false);await page.getByTestId('outside').click();await expect(page.getByTestId('outside-count')).toHaveText('1');
  });
  for(const kind of ['drawer','sheet'])test(`root inert closes the ${kind} and restoring the scope keeps outside focus`,async({page})=>{
   if(kind==='drawer')await page.getByRole('button',{name:'右の領域を開く',exact:true}).click();else await page.getByTestId('sheet-anchor').click();
   const panel=page.locator(kind==='drawer'?'dialog[uiDrawer]':'dialog[uiBottomSheet]');await panel.getByRole('textbox').fill('利用不能になっても保持');const handle=await panel.getByRole('textbox').elementHandle();
   try{await page.evaluate(()=>document.documentElement.inert=true);await expect.poll(()=>panel.evaluate(element=>(element as HTMLDialogElement).open)).toBe(false);expect(await panel.evaluate(element=>element.matches(':modal'))).toBe(false);await expect(page.getByTestId(kind+'-reason')).toHaveText('native');}
   finally{await page.evaluate(()=>document.documentElement.inert=false);}
   await page.getByTestId('outside').click();await expect(page.getByTestId('outside-count')).toHaveText('1');await expect(page.getByTestId('outside')).toBeFocused();expect(await handle!.evaluate(element=>element.value)).toBe('利用不能になっても保持');await expect(panel).toBeHidden();
  });
 }
 test('bottom sheet keyboard buttons and native range retain its editor at every stage',async({page})=>{
  await page.setViewportSize({width:1000,height:800});await page.getByTestId('sheet-anchor').click();const sheet=page.locator('dialog[uiBottomSheet]'),editor=sheet.getByRole('textbox'),range=sheet.getByRole('slider');await editor.fill('シートの入力');const handle=await editor.elementHandle();await expect(sheet).toHaveCSS('height','520px');await sheet.getByRole('button',{name:'高くする',exact:true}).press('Enter');await expect(sheet).toHaveCSS('height','800px');await expect(sheet.getByRole('button',{name:'高くする',exact:true})).toBeDisabled();await expect(range).toBeFocused();await range.focus();await range.press('ArrowLeft');await expect(sheet).toHaveCSS('height','520px');await range.press('Home');await expect(sheet).toHaveCSS('height','280px');await expect(range).toHaveAttribute('aria-valuetext','1 / 3 (35%)');await expect(editor).toHaveValue('シートの入力');expect(await editor.evaluate((element,other)=>element===other,handle)).toBe(true);await expect(sheet).toContainText('操作領域の内容');await page.keyboard.press('Escape');await expect(page.getByTestId('sheet-anchor')).toBeFocused();
 });
 test('bottom sheet applies the selected ratio to an explicit height',async({page})=>{
  await page.setViewportSize({width:1000,height:800});await page.getByTestId('sheet-anchor').click();const sheet=page.locator('dialog[uiBottomSheet]');await sheet.getByRole('textbox').fill('指定高さで保持');await page.getByTestId('sheet-height').click();await expect(sheet).toHaveCSS('height','390px');await sheet.getByRole('slider').focus();await sheet.getByRole('slider').press('End');await expect(sheet).toHaveCSS('height','600px');await expect(sheet.getByRole('textbox')).toHaveValue('指定高さで保持');
 });
 if (profile === 'guided') {
  test('bottom sheet external stage and busy preserve focus and input without stealing outside focus',async({page})=>{
   await page.getByTestId('sheet-anchor').click();const sheet=page.locator('dialog[uiBottomSheet]'),range=sheet.getByRole('slider');await sheet.getByRole('textbox').fill('保持');await page.getByTestId('sheet-stage-external').dispatchEvent('click');await expect(range).toHaveValue('2');await range.focus();await page.getByTestId('sheet-busy').dispatchEvent('click');await expect(range).toBeDisabled();await expect(sheet).toBeFocused();await page.getByTestId('sheet-busy').dispatchEvent('click');await expect(range).toBeFocused();await expect(sheet.getByRole('textbox')).toHaveValue('保持');
  });
  test('nested native popup closes synchronously before the containing modal handles Escape',async({page})=>{
   await page.getByTestId('modal-anchor').click();await page.getByTestId('inside-popup-anchor').click();await page.locator('#inside-popup').getByRole('textbox').fill('内側');await page.keyboard.press('Escape');await page.keyboard.press('Escape');await expect(page.locator('#inside-popup')).toBeHidden();await expect(page.getByRole('dialog',{name:'補助内容の確認',exact:true})).toBeHidden();await expect(page.getByTestId('modal-anchor')).toBeFocused();
  });
 }
 test('320px, 200% text, RTL and reduced motion keep all placements, native edges and accessible operations',async({page})=>{
  await page.setViewportSize({width:320,height:800});await page.getByLabel('RTL',{exact:true}).check();await page.evaluate(()=>document.documentElement.style.fontSize='200%');await page.emulateMedia({reducedMotion:'reduce'});
  for(const placement of ['bottom-start','bottom-end','top-start','top-end','right-start','left-start']){await page.getByRole('combobox',{name:'表示位置',exact:true}).selectOption(placement);await page.getByTestId('popup-anchor').click();await insideViewport(page,'#floating-popup');await page.keyboard.press('Escape');}
  const popupAxe=await new AxeBuilder({page}).analyze();expect(popupAxe.violations).toEqual([]);await page.getByRole('button',{name:'左の領域を開く',exact:true}).click();await page.locator('dialog[uiDrawer]').getByRole('textbox').fill('拡大でも保持');await insideViewport(page,'dialog[uiDrawer]');const drawerAxe=await new AxeBuilder({page}).analyze();expect(drawerAxe.violations).toEqual([]);await page.keyboard.press('Escape');await page.getByTestId('sheet-anchor').click();await insideViewport(page,'dialog[uiBottomSheet]');const sheetAxe=await new AxeBuilder({page}).analyze();expect(sheetAxe.violations).toEqual([]);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 });
});
