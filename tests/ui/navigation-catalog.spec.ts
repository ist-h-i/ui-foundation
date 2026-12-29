import AxeBuilder from '@axe-core/playwright';
import {test,expect} from './catalog-test';
import type {Page} from '@playwright/test';
async function noPageOverflow(page:Page){const sizes=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));expect(sizes.scroll).toBeLessThanOrEqual(sizes.client);}
for(const profile of ['guided','dense'])test.describe(`navigation catalog ${profile}`,()=>{
 test.beforeEach(async({page})=>{await page.goto('/catalog/navigation');await expect(page.getByRole('heading',{name:'移動先とコマンド',exact:true})).toBeVisible();await page.getByRole('combobox',{name:'表示設定',exact:true}).selectOption(profile);});
 test('独立した段階表示は進行結果を所有せず、重複要求とフォーカスを制御する',async({page})=>{
  const steps=page.getByRole('group',{name:'申請の進行状況',exact:true});
  const current=steps.locator('[aria-current="step"]');
  await expect(current).toContainText('要修正');
  await expect(current).toContainText('現在の段階');
  await expect(steps.getByText('現在の段階',{exact:true})).toHaveCount(1);
  if (profile === 'guided') {
   await expect(steps.getByRole('button',{name:/代理人の確認/})).toBeEnabled();
   await steps.evaluate(root=>{
    for (const id of ['details','details','proxy']) {
     root.querySelector(`button[data-step-id="${id}"]`)!.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    }
   });
   await expect(page.getByTestId('step-requests')).toHaveText('1 / details');
   await expect(current).toContainText('確認');
   await page.getByTestId('step-approve').click();
   await expect(current).toContainText('基本情報');
   await expect(current).toContainText('現在の段階');
   await expect(steps.getByText('現在の段階',{exact:true})).toHaveCount(1);
   const review=steps.getByRole('button',{name:/確認.*要修正/});
   await review.focus();await expect(review).toBeFocused();
   await page.getByTestId('step-busy').dispatchEvent('click');await expect(review).toBeDisabled();await expect(steps).toBeFocused();
   await page.getByTestId('step-busy').dispatchEvent('click');
   await review.focus();await page.getByTestId('step-remove').dispatchEvent('click');
   await expect(review).toHaveCount(0);await expect(steps).toBeFocused();
   await page.getByTestId('outside').focus();await page.getByTestId('step-busy').dispatchEvent('click');await expect(page.getByTestId('outside')).toBeFocused();
  } else {
   await page.getByTestId('step-remove').dispatchEvent('click');
  }
  await expect(steps.getByRole('listitem')).toHaveCount(3);
  await expect(steps.getByText('対象外',{exact:true})).toBeVisible();
  await page.setViewportSize({width:320,height:800});
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await page.getByLabel('RTL',{exact:true}).check();
  await noPageOverflow(page);
 });
 test('階層目次の子リンクへキーで到達し、見出しと現在位置が一致する',async({page})=>{
  const region=page.getByRole('region',{name:'手続きの参照資料',exact:true});
  const toc=region.getByRole('navigation',{name:'このページの目次',exact:true});
  const child=toc.getByRole('link',{name:'資料が手元にない場合',exact:true});
  const heading=region.getByRole('heading',{name:'資料が手元にない場合',exact:true});
  await expect(toc.locator('li > ul > li')).toContainText('資料が手元にない場合');
  await expect(toc.getByRole('list')).toHaveCount(2);
  await page.setViewportSize({width:320,height:800});
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await page.getByLabel('RTL',{exact:true}).check();
  await noPageOverflow(page);
  const summary=region.locator('summary');
  await summary.press('Enter');
  await expect(child).toBeHidden();
  await summary.press('Enter');
  await page.keyboard.press('Tab');
  await expect(toc.getByRole('link',{name:'添付資料',exact:true})).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(child).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(heading).toBeFocused();
  await expect(page).toHaveURL(/#catalog-resource-note$/);
  await expect(child).toHaveAttribute('aria-current','location');
 });
 test('リソース一覧の主リンクと行操作を分け、注釈を通常の読み順に置く',async({page},info)=>{
  const region=page.getByRole('region',{name:'手続きの参照資料',exact:true});
  const row=region.getByRole('list',{name:'添付資料',exact:true}).getByRole('listitem').filter({hasText:'申請一覧の案内'});
  const link=row.getByRole('link',{name:'申請一覧の案内',exact:true});
  await expect(link).toHaveAttribute('href','#navigation-intro');
  await expect(row.getByText('確認済み',{exact:true})).toBeVisible();
  await expect(row.locator('a button, button a')).toHaveCount(0);
  await link.focus();
  await page.keyboard.press('Tab');
  await expect(row.getByRole('button',{name:'申請一覧の案内を選択',exact:true})).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.getByTestId('resource-request')).toHaveText('form');
  const note=region.getByRole('complementary',{name:'資料が手元にない場合',exact:true});
  await expect(note).toContainText('入力した内容はそのまま編集できます。');
  await expect(note.locator('[aria-live], [role="alert"], [role="status"]')).toHaveCount(0);
  const axe=await new AxeBuilder({page}).include('#catalog-toc').include('ui-anchor-navigation').include('ui-list[label="添付資料"]').include('aside[aria-labelledby="catalog-resource-note"]').analyze();
  await info.attach('component-composition-axe',{body:JSON.stringify({violations:axe.violations,incomplete:axe.incomplete}),contentType:'application/json'});
  expect(axe.violations).toEqual([]);
 });
 test('native navigation supports orientation, current page, icons, wrapping and local scrolling',async({page})=>{
  const nav=page.getByTestId('navigation'),link=nav.getByRole('link',{name:'申請内容と承認履歴を詳しく確認する',exact:true});await expect(nav).toHaveAttribute('data-direction','horizontal');await link.click();await expect(page).toHaveURL(/#navigation-details$/);await expect(link).toHaveAttribute('aria-current','page');await expect(nav.locator('ui-icon svg')).toHaveAttribute('aria-hidden','true');await page.getByRole('combobox',{name:'移動先の方向',exact:true}).selectOption('vertical');await expect(nav).toHaveAttribute('data-direction','vertical');await page.getByRole('combobox',{name:'狭い幅の配置',exact:true}).selectOption('scroll');await expect(nav).toHaveAttribute('data-narrow','scroll');await page.setViewportSize({width:320,height:800});await noPageOverflow(page);await link.focus();await expect(link).toBeFocused();
 });
 if (profile === 'guided') {
  test('side navigation preserves nested links, native disclosure and current page',async({page})=>{
   const nav=page.getByRole('navigation',{name:'階層のナビゲーション',exact:true}),parent=nav.locator('summary').filter({hasText:'承認の確認'}),leaf=nav.getByRole('link',{name:'申請内容を確認する',exact:true});await expect(leaf).toHaveAttribute('aria-current','page');await nav.getByRole('link',{name:'申請へ移動',exact:true}).click();await expect(page).toHaveURL(/#navigation-intro$/);await parent.click();await expect(leaf).toBeHidden();await parent.focus();await page.keyboard.press('Enter');await expect(leaf).toBeVisible();await leaf.click();await expect(leaf).toHaveAttribute('aria-current','page');await expect(nav.getByRole('link',{name:'利用できない移動先',exact:true})).toHaveAttribute('aria-disabled','true');await expect(nav.getByText('非表示の移動先')).toHaveCount(0);
  });
  test('external collapse, parent close and destination replacement repair only owned focus',async({page})=>{
   const nav=page.getByRole('navigation',{name:'階層のナビゲーション',exact:true}),leaf=nav.getByRole('link',{name:'申請内容を確認する',exact:true});await leaf.focus();await page.getByTestId('side-close-parent').dispatchEvent('click');await expect(nav.locator('summary').filter({hasText:'承認の確認'})).toBeFocused();await nav.locator('summary').filter({hasText:'承認の確認'}).click();await leaf.focus();await page.getByTestId('side-collapse-external').dispatchEvent('click');await expect(nav.locator('summary').filter({hasText:'申請'})).toBeFocused();await page.getByTestId('side-collapse-external').click();await leaf.focus();await page.getByTestId('side-remove-leaf').dispatchEvent('click');await expect(nav.locator('summary').filter({hasText:'承認の確認'})).toBeFocused();await page.getByTestId('outside').focus();await page.getByTestId('side-collapse-external').dispatchEvent('click');await expect(page.getByTestId('outside')).toBeFocused();
  });
 }
 test('rail uses the dedicated profile width and preserves accessible names with an explicit expanded width',async({page})=>{
  await page.getByLabel('移動先の幅',{exact:true}).fill('280');await page.getByLabel('移動先の幅',{exact:true}).dispatchEvent('change');const nav=page.getByRole('navigation',{name:'階層のナビゲーション',exact:true});await expect.poll(()=>nav.evaluate(element=>element.getBoundingClientRect().width)).toBe(280);await nav.getByRole('button',{name:'移動先を折り畳む',exact:true}).click();await expect.poll(()=>nav.evaluate(element=>element.getBoundingClientRect().width)).toBe(profile==='guided'?72:64);await expect(nav.locator('summary').first()).toHaveAccessibleName('申請');await nav.locator('summary').first().click();await expect(nav.getByRole('link',{name:'申請内容を確認する',exact:true})).toBeVisible();
 });
 test('dock changes selection, label visibility and all fixed edges without losing native destinations',async({page})=>{
  const nav=page.getByRole('navigation',{name:'よく使う画面',exact:true}),link=nav.getByRole('link',{name:'確認する内容',exact:true});await link.click();await expect(link).toHaveAttribute('aria-current','page');await expect(page).toHaveURL(/#navigation-details$/);await page.getByLabel('移動先のラベル',{exact:true}).uncheck();await expect(link).toHaveAccessibleName('確認する内容');await page.getByLabel('移動先を固定',{exact:true}).check();for(const edge of ['top','left','right','bottom']){await page.getByRole('combobox',{name:'固定する端',exact:true}).selectOption(edge);await expect(nav).toHaveAttribute('data-edge',edge);expect(await nav.evaluate(element=>getComputedStyle(element).position)).toBe('fixed');await link.focus();await expect(link).toBeFocused();}await page.getByLabel('移動先を固定',{exact:true}).uncheck();await noPageOverflow(page);
 });
 if (profile === 'guided') test('breadcrumb folding keeps every intermediate native link reachable and current page visible',async({page})=>{
  const nav=page.getByRole('navigation',{name:'現在地の階層',exact:true});await expect(nav.getByRole('link',{name:'ホーム',exact:true})).toBeVisible();await expect(nav.getByRole('link',{name:'現在の申請',exact:true})).toHaveAttribute('aria-current','page');await expect(nav.getByRole('link',{name:'業務の階層1',exact:true})).toBeHidden();const summary=nav.locator('summary');await summary.focus();await page.keyboard.press('Space');await expect(nav.getByRole('link')).toHaveCount(8);await expect(nav.getByRole('link',{name:'業務の階層1',exact:true})).toBeVisible();await nav.getByRole('link',{name:'業務の階層3',exact:true}).focus();await page.getByTestId('breadcrumb-fold').dispatchEvent('click');await expect(summary).toBeFocused();await expect(nav.getByRole('link',{name:'現在の申請',exact:true})).toBeVisible();
 });
 if (profile === 'guided') {
  test('tabs keep manual activation, native panel entry and skip disabled tabs in both orientations',async({page})=>{
   const tabs=page.getByRole('tablist',{name:'確認する内容',exact:true}),first=tabs.getByRole('tab',{name:'申請',exact:true}),second=tabs.getByRole('tab',{name:'確認',exact:true});await first.focus();await page.keyboard.press('ArrowRight');await expect(second).toBeFocused();await expect(first).toHaveAttribute('aria-selected','true');await page.keyboard.press('Enter');await expect(second).toHaveAttribute('aria-selected','true');await page.keyboard.press('Tab');await expect(page.getByRole('tabpanel',{name:'確認',exact:true})).toBeFocused();await second.focus();await page.keyboard.press('ArrowRight');await expect(tabs.getByRole('tab',{name:'履歴',exact:true})).toBeFocused();await page.getByRole('combobox',{name:'タブの方向',exact:true}).selectOption('vertical');await expect(tabs).toHaveAttribute('aria-orientation','vertical');await first.focus();await page.keyboard.press('ArrowDown');await expect(second).toBeFocused();await page.keyboard.press('Space');await expect(second).toHaveAttribute('aria-selected','true');
  });
  test('actual tab reordering and closing retain the same native draft editor and support a held close',async({page})=>{
   const tabs=page.getByRole('tablist',{name:'確認する内容',exact:true}),editor=page.getByRole('textbox',{name:'申請のメモ',exact:true});await editor.fill('順序を変えても下書き');const handle=await editor.elementHandle();const first=tabs.getByRole('tab',{name:'申請',exact:true});await first.focus();await page.keyboard.press('Alt+ArrowRight');await expect(tabs.getByRole('tab').nth(1)).toHaveAccessibleName('申請');await expect(first).toBeFocused();await expect(editor).toHaveValue('順序を変えても下書き');expect(await editor.evaluate((element,other)=>element===other,handle)).toBe(true);await page.getByLabel('未保存タブの終了を保留',{exact:true}).check();await first.focus();await page.keyboard.press('Delete');await expect(first).toBeVisible();await expect(page.getByTestId('tab-result')).toContainText('保留');await page.getByLabel('未保存タブの終了を保留',{exact:true}).uncheck();await first.focus();await page.keyboard.press('Delete');await expect(first).toHaveCount(0);await expect(tabs.getByRole('tab',{name:'履歴',exact:true})).toBeFocused();
  });
  test('rapid tab arrows and RTL preserve logical movement while retaining unrelated focus',async({page})=>{
   const tabs=page.getByRole('tablist',{name:'確認する内容',exact:true}),first=tabs.getByRole('tab',{name:'申請',exact:true});await first.focus();await first.evaluate(element=>{for(let index=0;index<3;index++)element.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));});await expect(tabs.getByRole('tab').last()).toBeFocused();await page.getByLabel('RTL',{exact:true}).check();await expect(page.locator('main')).toHaveAttribute('dir','rtl');await first.focus();await page.keyboard.press('ArrowLeft');await expect(tabs.getByRole('tab',{name:'確認',exact:true})).toBeFocused();await page.getByTestId('outside').focus();await page.getByTestId('tab-remove-external').dispatchEvent('click');await expect(page.getByTestId('outside')).toBeFocused();
  });
  test('menubar root roving, disabled entries, checks and Tab enter/exit work as a composite',async({page})=>{
   const bar=page.getByRole('menubar',{name:'編集する操作',exact:true}),file=bar.getByRole('menuitem',{name:'File',exact:true});await file.focus();await page.keyboard.press('ArrowRight');await expect(bar.getByRole('menuitem',{name:'Edit',exact:true})).toBeFocused();await page.keyboard.press('ArrowRight');const view=bar.getByRole('menuitemcheckbox',{name:'View',exact:true});await expect(view).toBeFocused();await page.keyboard.press('Space');await expect(view).toHaveAttribute('aria-checked','true');await expect(page.getByTestId('menu-result')).toHaveText('view:true');await page.keyboard.press('ArrowRight');const unavailable=bar.getByRole('menuitem',{name:'Unavailable',exact:true});await expect(unavailable).toBeFocused();await expect(unavailable).toHaveAttribute('aria-disabled','true');await page.keyboard.press('Enter');await expect(page.getByTestId('menu-result')).toHaveText('view:true');await page.keyboard.press('Home');await expect(file).toBeFocused();await page.keyboard.press('Tab');await expect(page.getByTestId('after-menubar')).toBeFocused();await page.keyboard.press('Shift+Tab');await expect(file).toBeFocused();
  });
 }
 test('root Tab exits in both directions before a preceding key renders its roving tabindex',async({page},info)=>{
  if (profile === 'guided') {
   const bar=page.getByRole('menubar',{name:'編集する操作',exact:true}),file=bar.getByRole('menuitem',{name:'File',exact:true}),last=bar.getByRole('menuitem',{name:'Unavailable',exact:true});
   const closedItems=bar.locator('[popover] button[role^=menuitem]');expect(await closedItems.count()).toBeGreaterThan(0);await expect.poll(()=>closedItems.evaluateAll(items=>items.every(item=>(item as HTMLElement).tabIndex===-1))).toBe(true);
   await last.focus();await expect(last).toHaveAttribute('tabindex','0');
   const forward=await bar.evaluate(element=>{
    element.ownerDocument.activeElement!.dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true,cancelable:true}));
    const active=element.ownerDocument.activeElement as HTMLElement,tabIndex=active.tabIndex,event=new KeyboardEvent('keydown',{key:'Tab',bubbles:true,cancelable:true});active.dispatchEvent(event);return{tabIndex,handled:event.defaultPrevented,tabStops:[...element.querySelectorAll<HTMLElement>('[role^=menuitem]')].filter(node=>node.tabIndex===0).map(node=>node.textContent!.trim())};
   });
   expect(forward).toEqual({tabIndex:-1,handled:true,tabStops:['File']});await expect(page.getByTestId('after-menubar')).toBeFocused();await page.keyboard.press('Shift+Tab');await expect(file).toBeFocused();
   const backward=await bar.evaluate(element=>{
    element.ownerDocument.activeElement!.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true,cancelable:true}));
    const active=element.ownerDocument.activeElement as HTMLElement,tabIndex=active.tabIndex,event=new KeyboardEvent('keydown',{key:'Tab',shiftKey:true,bubbles:true,cancelable:true});active.dispatchEvent(event);return{tabIndex,handled:event.defaultPrevented,tabStops:[...element.querySelectorAll<HTMLElement>('[role^=menuitem]')].filter(node=>node.tabIndex===0).map(node=>node.textContent!.trim())};
   });
   expect(backward).toEqual({tabIndex:-1,handled:true,tabStops:['Unavailable']});await expect(page.getByTestId('menubar-remove')).toBeFocused();await page.keyboard.press('Tab');await expect(last).toBeFocused();
  }
  // Native public open input keeps the collapsed popup/back DOM while removing every tab stop.
  await page.goto('/catalog/menu-closed-roving');await expect(page.getByRole('heading',{name:'Menu外部入力の終了検証',exact:true})).toBeVisible();await page.getByLabel('Menu検証profile',{exact:true}).selectOption(profile);await page.setViewportSize({width:320,height:800});await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  const external=page.getByTestId('menu-external-open'),popup=page.locator('#external-open-menu'),state=page.getByTestId('menu-external-state');
  const snapshot=()=>popup.evaluate(element=>({open:element.matches(':popover-open'),items:[...element.querySelectorAll<HTMLElement>('[data-menu-item],[data-menu-back]')].map(item=>({id:item.id||item.dataset.menuBack,tabIndex:item.tabIndex,back:!!item.dataset.menuBack})),focus:element.ownerDocument.activeElement?.id}));
  await expect(popup).toBeHidden();await expect.poll(async()=>{const data=await snapshot();return !data.open&&data.items.length>0&&data.items.every(item=>item.tabIndex===-1);}).toBe(true);
  await external.focus();await external.press('Space');await expect(external).toBeChecked();await expect(state).toHaveText('open');await expect(popup).toBeVisible();const parent=popup.getByRole('menuitem',{name:'階層の親',exact:true});await expect(parent).toBeFocused();await parent.press('ArrowLeft');const child=popup.getByRole('menuitem',{name:'外部入力の子',exact:true}),back=popup.locator('[data-menu-back=parent]');await expect(child).toBeFocused();await child.press('End');await expect(back).toBeFocused();await expect(back).toHaveAttribute('tabindex','0');
  const opened=await snapshot();await expect.poll(()=>popup.locator('[role=menu]').evaluateAll(menus=>menus.every(menu=>[...menu.querySelectorAll<HTMLElement>('[role^=menuitem]')].filter(item=>item.closest('[role=menu]')===menu&&item.tabIndex===0).length===1))).toBe(true);
  await external.focus();await external.press('Space');await expect(external).not.toBeChecked();await expect(state).toHaveText('closed');await expect(popup).toBeHidden();await expect(back).toHaveCount(1);await expect(back).toHaveAttribute('tabindex','-1');await expect.poll(async()=>{const data=await snapshot();return !data.open&&data.items.every(item=>item.tabIndex===-1);}).toBe(true);await expect(external).toBeFocused();const closed=await snapshot();
  await external.press('Space');await expect(popup).toBeVisible();await expect(parent).toBeFocused();await expect.poll(()=>popup.locator('[role=menu]').evaluateAll(menus=>menus.every(menu=>[...menu.querySelectorAll<HTMLElement>('[role^=menuitem]')].filter(item=>item.closest('[role=menu]')===menu&&item.tabIndex===0).length===1))).toBe(true);const reopened=await snapshot();await external.focus();await external.press('Space');await expect(popup).toBeHidden();await expect(back).toHaveAttribute('tabindex','-1');
  await info.attach('native-menu-closed-contract',{body:JSON.stringify({opened,closed,reopened},null,2),contentType:'application/json'});const axe=await new AxeBuilder({page}).include('#menu-closed-proof').analyze();await info.attach('native-menu-closed-axe',{body:JSON.stringify(axe,null,2),contentType:'application/json'});expect(axe.violations).toEqual([]);
 });
 if (profile === 'guided') {
  test('three-level menubar restores parents and crosses popup boundaries to the next root',async({page})=>{
   const file=page.getByRole('menubar').getByRole('menuitem',{name:'File',exact:true});await file.focus();await page.keyboard.press('ArrowDown');await expect(page.getByRole('menuitem',{name:'New',exact:true})).toBeFocused();await page.keyboard.press('ArrowDown');await expect(page.getByRole('menuitem',{name:'Disabled',exact:true})).toBeFocused();await page.keyboard.press('ArrowDown');await expect(page.getByRole('menuitem',{name:'Export',exact:true})).toBeFocused();await page.keyboard.press('ArrowRight');await expect(page.getByRole('menuitem',{name:'Formats',exact:true})).toBeFocused();await page.keyboard.press('ArrowRight');await expect(page.getByRole('menuitem',{name:'CSV',exact:true})).toBeFocused();await page.keyboard.press('ArrowLeft');await expect(page.getByRole('menuitem',{name:'Formats',exact:true})).toBeFocused();await page.keyboard.press('Escape');await expect(page.getByRole('menuitem',{name:'Export',exact:true})).toBeFocused();await page.keyboard.press('Home');await page.keyboard.press('ArrowRight');await expect(page.getByRole('menuitem',{name:'Cut',exact:true})).toBeFocused();await expect(page.locator('#catalog-menubar-file')).toBeHidden();await page.keyboard.press('Tab');await expect(page.getByTestId('after-menubar')).toBeFocused();await expect(page.locator('#catalog-menubar-edit')).toBeHidden();await page.keyboard.press('Shift+Tab');await expect(page.getByRole('menubar').getByRole('menuitem',{name:'Edit',exact:true})).toBeFocused();
  });
  test('menubar rapid nested keys, RTL, typeahead and dynamic root removal retain owned focus',async({page})=>{
   const file=page.getByRole('menubar').getByRole('menuitem',{name:'File',exact:true});await file.focus();await page.keyboard.press('ArrowDown');const first=page.getByRole('menuitem',{name:'New',exact:true});await first.evaluate(element=>{for(const key of ['ArrowDown','ArrowDown','ArrowRight','ArrowRight'])element.ownerDocument.activeElement!.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));});await expect(page.getByRole('menuitem',{name:'CSV',exact:true})).toBeFocused();await page.getByTestId('menubar-remove').dispatchEvent('click');await expect(page.getByRole('menubar').getByRole('menuitem',{name:'Edit',exact:true})).toBeFocused();await page.getByLabel('RTL',{exact:true}).check();await expect(page.locator('main')).toHaveAttribute('dir','rtl');await page.getByRole('menubar').getByRole('menuitem',{name:'Edit',exact:true}).focus();await page.keyboard.press('ArrowLeft');await expect(page.getByRole('menubar').getByRole('menuitemcheckbox',{name:'View',exact:true})).toBeFocused();await page.keyboard.press('u');await expect(page.getByRole('menubar').getByRole('menuitem',{name:'Unavailable',exact:true})).toBeFocused();
  });
 }
 test('mega menu has grouped native destinations, descriptions, nested links and close focus',async({page})=>{
  const anchor=page.getByTestId('mega-anchor');await anchor.click();const popup=page.locator('#catalog-mega');await expect(popup).toBeVisible();
  if (profile === 'guided') {
   await expect(popup.getByRole('heading',{name:'申請',exact:true})).toBeVisible();await expect(popup).toContainText('入力内容と状態を確認');await expect(popup.getByRole('link',{name:'利用できない履歴',exact:true})).toHaveAttribute('aria-disabled','true');
  }
  await popup.locator('summary').click();await expect(popup.getByRole('link',{name:'詳しい案内',exact:true})).toBeVisible();await popup.getByRole('link',{name:'確認する内容 入力内容と状態を確認',exact:true}).click();await expect(page).toHaveURL(/#navigation-details$/);await expect(popup).toBeHidden();
  if (profile === 'guided') {
   await anchor.click();await expect(popup).toBeVisible();await page.keyboard.press('Escape');await expect(popup).toBeHidden();await expect(anchor).toBeFocused();await anchor.click();await expect(popup).toBeVisible();await page.getByTestId('outside').click();await expect(popup).toBeHidden();await expect(page.getByTestId('outside')).toBeFocused();
  }
 });
 test('palette opening and arrow movement keep search and the active command name visible at enlarged text',async({page})=>{
  await page.setViewportSize({width:320,height:800});await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>document.documentElement.style.fontSize='200%');await page.getByLabel('RTL',{exact:true}).check();await expect(page.locator('main')).toHaveAttribute('dir','rtl');await page.getByTestId('palette-anchor').click();
  const dialog=page.getByRole('dialog',{name:'業務のコマンド',exact:true}),search=dialog.getByRole('combobox');await expect(search).toBeFocused();
  const visibility=()=>dialog.evaluate(element=>{
   const input=element.querySelector<HTMLInputElement>('[role=combobox]')!,option=element.ownerDocument.getElementById(input.getAttribute('aria-activedescendant')!)!,name=option.querySelector<HTMLElement>('.ui-palette-label > span')!,list=element.querySelector<HTMLElement>('[role=listbox]')!,d=element.getBoundingClientRect(),l=list.getBoundingClientRect(),i=input.getBoundingClientRect();
   const clip={left:Math.max(0,d.left,l.left),right:Math.min(innerWidth,d.right,l.right),top:Math.max(0,d.top,l.top),bottom:Math.min(innerHeight,d.bottom,l.bottom)},range=element.ownerDocument.createRange();range.selectNodeContents(name);
   const lines=[...range.getClientRects()].filter(r=>r.width&&r.height);
   const namesVisible=lines.length>0&&lines.every(r=>{const point=element.ownerDocument.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.left>=clip.left-1&&r.right<=clip.right+1&&r.top>=clip.top-1&&r.bottom<=clip.bottom+1&&!!point&&option.contains(point);});
   return{search:i.top>=Math.max(0,d.top)&&i.bottom<=Math.min(innerHeight,d.bottom)&&element.ownerDocument.elementFromPoint(i.left+i.width/2,i.top+i.height/2)===input,name:namesVisible};
  });
  await expect.poll(visibility).toEqual({search:true,name:true});for(const key of ['ArrowDown','ArrowDown','ArrowUp','ArrowUp']){await page.keyboard.press(key);await expect.poll(visibility).toEqual({search:true,name:true});}
  await page.keyboard.press('Enter');await expect(page.getByTestId('command-count')).toHaveText('1');await page.getByTestId('command-fail').click();await expect(dialog.getByRole('alert')).toBeVisible();await expect.poll(visibility).toEqual({search:true,name:true});await search.fill('approval');await expect.poll(visibility).toEqual({search:true,name:true});await page.setViewportSize({width:600,height:800});await expect.poll(visibility).toEqual({search:true,name:true});await page.setViewportSize({width:320,height:800});await page.evaluate(()=>document.documentElement.style.fontSize='175%');await expect.poll(visibility).toEqual({search:true,name:true});
 });
 if (profile === 'guided') {
  test('command palette performs search, exact shortcuts, history, busy prevention and error retry',async({page})=>{
   const anchor=page.getByTestId('palette-anchor');await anchor.focus();await page.keyboard.press('Control+k');const dialog=page.getByRole('dialog',{name:'業務のコマンド',exact:true}),search=dialog.getByRole('combobox',{name:'コマンドを検索',exact:true});await expect(search).toBeFocused();await search.fill('approval');await expect(dialog.getByRole('option')).toHaveCount(1);await expect(search).toHaveAttribute('aria-activedescendant','catalog-palette-command-save');await page.keyboard.press('Enter');await expect(page.getByTestId('command-count')).toHaveText('1');await expect(dialog).toHaveAttribute('aria-busy','true');await search.evaluate(element=>{for(let index=0;index<4;index++)element.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));});await expect(page.getByTestId('command-count')).toHaveText('1');await page.getByTestId('command-fail').click();await expect(dialog.getByRole('alert')).toContainText('再試行');await expect(search).toHaveValue('approval');await dialog.getByRole('button',{name:'選択中のコマンドを再試行',exact:true}).click();await expect(page.getByTestId('command-count')).toHaveText('2');await page.getByTestId('command-success').click();await expect(dialog).toBeHidden();await expect(anchor).toBeFocused();await expect(page.getByTestId('command-history')).toHaveText('save');await anchor.click();await expect(search).toHaveValue('approval');await search.fill('');await expect(dialog.getByRole('option').first()).toContainText('確認内容を保存');await page.keyboard.press('Control+Shift+o');await expect(page.getByTestId('command-count')).toHaveText('3');await expect(page.getByTestId('command-result')).toHaveText('openの実行を要求');await page.getByTestId('command-success').click();
  });
  test('palette keeps ordinary typing, yields handled/IME keys, retains drafts through replacement and ignores disabled commands',async({page})=>{
   const anchor=page.getByTestId('palette-anchor');await anchor.focus();await anchor.evaluate(element=>{for(const options of [{key:'k',ctrlKey:true,shiftKey:true},{key:'k',ctrlKey:true,isComposing:true},{key:'k',ctrlKey:true,keyCode:229}])element.dispatchEvent(new KeyboardEvent('keydown',{...options,bubbles:true,cancelable:true}));const handled=new KeyboardEvent('keydown',{key:'k',ctrlKey:true,bubbles:true,cancelable:true});handled.preventDefault();element.dispatchEvent(handled);});await expect(page.getByRole('dialog',{name:'業務のコマンド',exact:true})).toBeHidden();await anchor.click();const dialog=page.getByRole('dialog',{name:'業務のコマンド',exact:true}),search=dialog.getByRole('combobox');await search.fill('利用できない');await page.keyboard.press('Enter');await expect(page.getByTestId('command-count')).toHaveText('0');await search.fill('残す検索');const handle=await search.elementHandle();await page.getByTestId('palette-update').dispatchEvent('click');await expect(search).toHaveValue('残す検索');expect(await search.evaluate((element,other)=>element===other,handle)).toBe(true);await expect(dialog).toContainText('該当するコマンドはありません。');await search.fill('差し替え');await expect(dialog.getByRole('option')).toHaveCount(1);await page.keyboard.press('Escape');await expect(dialog).toBeHidden();await expect(anchor).toBeFocused();await anchor.click();await expect(search).toHaveValue('差し替え');
  });
 }
 test('anchor navigation scrolls and focuses actual headings with offsets and releases only owned attributes',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});const nav=page.getByRole('navigation',{name:'ページ内の見出し',exact:true}),heading=page.locator('#navigation-details');await nav.getByRole('link',{name:'確認内容へ',exact:true}).click();await expect(page).toHaveURL(/#navigation-details$/);await expect(heading).toBeFocused();await expect(nav.getByRole('link',{name:'確認内容へ',exact:true})).toHaveAttribute('aria-current','location');expect(await heading.evaluate(element=>Math.round(element.getBoundingClientRect().top))).toBe(40);await expect(heading).toHaveAttribute('tabindex','-1');
  if (profile === 'guided') {
   await page.getByTestId('anchors-destroy').click();await expect(nav).toHaveCount(0);await expect(heading).not.toHaveAttribute('tabindex');expect(await page.locator('#navigation-intro').evaluate(element=>(element as HTMLElement).style.scrollMarginBlockStart)).toBe('7px');await expect(page.getByTestId('anchors-destroy')).toBeFocused();
  }
 });
 test('anchor navigation handles a local scroll root, target disappearance and real fixed/sticky positioning',async({page})=>{
  const nav=page.getByRole('navigation',{name:'領域内の見出し',exact:true}),heading=page.locator('#local-second');await nav.getByRole('link',{name:'領域内の確認へ',exact:true}).click();await expect(heading).toBeFocused();await expect.poll(()=>heading.evaluate(element=>{const root=element.closest('.local-scroll')!,r=root.getBoundingClientRect();return Math.round(element.getBoundingClientRect().top-r.top-(root as HTMLElement).clientTop);})).toBe(20);await page.getByTestId('anchor-hide').click();await expect(nav.getByRole('link',{name:'領域内の確認へ',exact:true})).toHaveAttribute('aria-disabled','true');await page.getByTestId('anchor-hide').click();await expect(nav.getByRole('link',{name:'領域内の確認へ',exact:true})).not.toHaveAttribute('aria-disabled');const global=page.getByRole('navigation',{name:'ページ内の見出し',exact:true});for(const position of ['sticky','fixed']){await page.getByRole('combobox',{name:'ページ内移動の固定',exact:true}).selectOption(position);expect(await global.evaluate(element=>getComputedStyle(element.parentElement!).position)).toBe(position);}
 });
 test('320px and 200% text preserve all navigation labels and constrain popups to the viewport',async({page})=>{
  await page.setViewportSize({width:320,height:800});await page.evaluate(()=>document.documentElement.style.fontSize='200%');await noPageOverflow(page);await expect(page.getByRole('navigation',{name:'画面の移動',exact:true})).toContainText('ReviewApplicationDetailsAndApprovalHistoryBeforeContinuing');await page.getByTestId('mega-anchor').click();const mega=page.locator('#catalog-mega');await expect(mega).toBeVisible();const size=(await mega.boundingBox())!;expect(size.x).toBeGreaterThanOrEqual(-1);expect(size.x+size.width).toBeLessThanOrEqual(321);expect(await mega.locator('nav').evaluate(element=>getComputedStyle(element).gridTemplateColumns.split(' ').length)).toBe(1);const title=(await mega.getByRole('heading',{name:'業務の移動先',exact:true}).boundingBox())!,close=(await mega.getByRole('button',{name:'閉じる',exact:true}).boundingBox())!;expect(close.y).toBeGreaterThanOrEqual(title.y+title.height-1);await page.keyboard.press('Escape');await page.getByTestId('palette-anchor').click();const dialog=page.getByRole('dialog',{name:'業務のコマンド',exact:true});await expect(dialog.getByRole('combobox')).toBeFocused();const d=(await dialog.boundingBox())!;expect(d.x).toBeGreaterThanOrEqual(-1);expect(d.x+d.width).toBeLessThanOrEqual(321);expect(d.y+d.height).toBeLessThanOrEqual(801);await noPageOverflow(page);
  const lastTab=page.getByRole('tab',{name:'ReviewApplicationDetailsAndApprovalHistoryBeforeContinuing',exact:true});expect(await lastTab.evaluate(element=>{const range=document.createRange();range.selectNodeContents(element);return range.getClientRects().length;})).toBe(1);
 });
 if (profile === 'guided') test('final tab removal uses the explicit fallback and leaves no empty tab composite',async({page})=>{
  await page.getByRole('textbox',{name:'申請のメモ',exact:true}).fill('最後まで保持する入力');await page.getByTestId('tabs-clear').dispatchEvent('click');await expect(page.getByRole('tab')).toHaveCount(0);await expect(page.getByTestId('tabs-fallback')).toBeFocused();await expect(page.getByRole('tablist',{name:'確認する内容',exact:true})).toHaveCount(0);const result=await new AxeBuilder({page}).analyze();expect(result.violations.map(item=>item.id)).toEqual([]);
 });
 if (profile === 'guided') test('menubar preserves symbolic IDs, leaf radio groups and rapid root movement',async({page})=>{
  await page.getByTestId('menubar-special').click();const bar=page.getByRole('menubar'),file=bar.getByRole('menuitem',{name:'Special File',exact:true});await file.focus();await file.evaluate(element=>{for(let index=0;index<2;index++)element.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));});const second=bar.getByRole('menuitemradio',{name:'Mode B',exact:true});await expect(second).toBeFocused();await page.keyboard.press('Space');await expect(second).toHaveAttribute('aria-checked','true');await expect(bar.getByRole('menuitemradio',{name:'Mode A',exact:true})).toHaveAttribute('aria-checked','false');await file.focus();await page.keyboard.press('ArrowDown');const item=page.getByRole('menuitem',{name:'Special Command',exact:true});await expect(item).toBeFocused();const controls=(await file.getAttribute('aria-controls'))!;expect(controls).not.toMatch(/\s/);expect(await page.evaluate(id=>document.querySelectorAll('#'+CSS.escape(id)).length,controls)).toBe(1);await page.keyboard.press('Enter');await expect(page.getByTestId('menu-result')).toHaveText('file ? //item # %:command');
 });
 test('sticky navigation remains at its offset during real window scrolling',async({page})=>{
  await page.getByRole('combobox',{name:'ページ内移動の固定',exact:true}).selectOption('sticky');const host=page.getByRole('navigation',{name:'ページ内の見出し',exact:true}).locator('..');await expect(host).toHaveAttribute('data-position','sticky');await page.locator('.anchor-layout').evaluate(element=>window.scrollTo({top:window.scrollY+element.getBoundingClientRect().top+200,behavior:'instant'}));await expect.poll(async()=>Math.round((await host.boundingBox())!.y)).toBe(40);await page.evaluate(()=>window.scrollBy({top:100,behavior:'instant'}));await expect.poll(async()=>Math.round((await host.boundingBox())!.y)).toBe(40);
 });
 if (profile === 'guided') {
  test('anchor cleanup preserves app replacements to target attributes and unrelated focus',async({page})=>{
   await page.emulateMedia({reducedMotion:'reduce'});
   const nav=page.getByRole('navigation',{name:'ページ内の見出し',exact:true});
   const target=page.locator('#navigation-details'),toggle=page.getByTestId('anchors-destroy');
   await nav.getByRole('link',{name:'確認内容へ',exact:true}).click();
   await expect(target).toBeFocused();
   await target.evaluate(element=>{
    element.setAttribute('tabindex','0');
    (element as HTMLElement).style.scrollMarginBlockStart='13px';
   });
   await toggle.click();
   await expect(page.locator('.anchor-layout ui-anchor-navigation')).toHaveCount(0);
   await expect(target).toHaveAttribute('tabindex','0');
   expect(await target.evaluate(element=>(element as HTMLElement).style.scrollMarginBlockStart)).toBe('13px');
   await expect(toggle).toBeFocused();
  });
  test('anchor release preserves inline priority and application changes to priority only',async({page})=>{
   const toggle=page.getByTestId('anchors-destroy'),target=page.locator('#navigation-intro');
   await toggle.click();
   await expect(page.locator('.anchor-layout ui-anchor-navigation')).toHaveCount(0);
   await target.evaluate(element=>(element as HTMLElement).style.setProperty('scroll-margin-block-start','7px','important'));
   await toggle.click();
   await expect.poll(()=>target.evaluate(element=>(element as HTMLElement).style.scrollMarginBlockStart)).toBe('40px');
   await toggle.click();
   await expect.poll(()=>target.evaluate(element=>[(element as HTMLElement).style.scrollMarginBlockStart,(element as HTMLElement).style.getPropertyPriority('scroll-margin-block-start')])).toEqual(['7px','important']);
   await toggle.click();
   await expect.poll(()=>target.evaluate(element=>(element as HTMLElement).style.scrollMarginBlockStart)).toBe('40px');
   await target.evaluate(element=>(element as HTMLElement).style.setProperty('scroll-margin-block-start','40px','important'));
   await toggle.click();
   await expect.poll(()=>target.evaluate(element=>[(element as HTMLElement).style.scrollMarginBlockStart,(element as HTMLElement).style.getPropertyPriority('scroll-margin-block-start')])).toEqual(['40px','important']);
  });
  test('palette arrows use displayed group order and leave disabled choices unexecuted',async({page})=>{
   await page.getByTestId('palette-anchor').click();const dialog=page.getByRole('dialog',{name:'業務のコマンド',exact:true}),search=dialog.getByRole('combobox'),options=dialog.getByRole('option');await expect(options).toHaveCount(4);await page.keyboard.press('ArrowUp');await expect(search).toHaveAttribute('aria-activedescendant','catalog-palette-command-command-blocked');await page.keyboard.press('Enter');await expect(page.getByTestId('command-count')).toHaveText('0');await page.keyboard.press('ArrowDown');await expect(search).toHaveAttribute('aria-activedescendant','catalog-palette-command-open');await page.keyboard.press('ArrowDown');await expect(search).toHaveAttribute('aria-activedescendant','catalog-palette-command-save');await search.evaluate(element=>{for(const params of [{key:'Enter',isComposing:true},{key:'Enter',keyCode:229}])element.dispatchEvent(new KeyboardEvent('keydown',{...params,bubbles:true,cancelable:true}));const handled=new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true});handled.preventDefault();element.dispatchEvent(handled);});await expect(page.getByTestId('command-count')).toHaveText('0');await page.keyboard.press('Escape');await expect(dialog).toBeHidden();
  });
  test('native disclosure hiding a popup anchor closes it and repairs focus to an explicit fallback',async({page})=>{
   const anchor=page.getByTestId('mega-anchor'),popup=page.locator('#catalog-mega');await anchor.click();await expect(popup).toBeVisible();await popup.getByRole('link',{name:'申請一覧',exact:true}).focus();await page.getByTestId('mega-collapse').dispatchEvent('click');await expect(popup).toBeHidden();await expect(anchor).toBeHidden();await expect(page.getByTestId('mega-close-reason')).toHaveText('scope-exit');await expect(page.getByTestId('outside')).toBeFocused();await page.getByTestId('mega-collapse').click();await expect(anchor).toBeVisible();await anchor.click();await expect(popup).toBeVisible();await page.keyboard.press('Escape');await expect(anchor).toBeFocused();
  });
  test('palette opening shortcut remains inside its overlay scope and yields another native modal',async({page})=>{
   const palette=page.locator('#catalog-palette');await page.getByTestId('outside').focus();await page.keyboard.press('Control+k');await expect(palette).toBeHidden();await page.evaluate(()=>{const dialog=document.createElement('dialog');dialog.id='foreign-native-modal';const button=document.createElement('button');button.textContent='別の確認操作';dialog.append(button);document.querySelector('ui-overlay-host')!.append(dialog);dialog.showModal();button.focus();});await page.keyboard.press('Control+k');await expect(palette).toBeHidden();await expect(page.locator('#foreign-native-modal')).toBeVisible();await page.evaluate(()=>{const dialog=document.querySelector<HTMLDialogElement>('#foreign-native-modal')!;dialog.close();dialog.remove();});await page.getByTestId('palette-anchor').focus();await page.keyboard.press('Control+k');await expect(palette).toBeVisible();await page.keyboard.press('Escape');await expect(palette).toBeHidden();
  });
  test('nested native modal retains its focus and yields palette activation until the inner confirmation closes',async({page})=>{
   await page.evaluate(()=>{const host=document.querySelector('ui-overlay-host')!,palette=document.querySelector('ui-command-palette')!,marker=document.createComment('palette-origin'),outer=document.createElement('dialog'),inner=document.createElement('dialog'),invoker=document.createElement('button'),confirm=document.createElement('button');palette.before(marker);outer.id='nested-outer';inner.id='nested-inner';invoker.id='nested-invoker';invoker.textContent='外側のコマンド操作';confirm.id='nested-confirm';confirm.textContent='内側の確認操作';inner.append(confirm);outer.append(invoker,palette,inner);host.append(outer);outer.showModal();inner.showModal();confirm.focus();(window as unknown as {restorePalette:()=>void}).restorePalette=()=>{outer.close();marker.replaceWith(palette);outer.remove();};});
   const palette=page.locator('#catalog-palette');await page.keyboard.press('Control+k');await expect(palette).toBeHidden();await expect(page.locator('#nested-confirm')).toBeFocused();await expect(page.locator('#nested-inner')).toBeVisible();await page.evaluate(()=>{document.querySelector<HTMLDialogElement>('#nested-inner')!.close();document.querySelector<HTMLButtonElement>('#nested-invoker')!.focus();});await page.keyboard.press('Control+k');await expect(palette).toBeVisible();await expect(palette.getByRole('combobox')).toBeFocused();await page.keyboard.press('Escape');await expect(palette).toBeHidden();await expect(page.locator('#nested-invoker')).toBeFocused();await page.evaluate(()=>(window as unknown as {restorePalette:()=>void}).restorePalette());
  });
  test('anchor destination follows native disclosure visibility and recovers after reopening',async({page})=>{
   await page.evaluate(()=>{const target=document.querySelector('#local-second')!,details=document.createElement('details'),summary=document.createElement('summary');details.id='anchor-target-disclosure';details.open=true;summary.textContent='移動先の詳細を切替';target.before(details);details.append(summary,target);});const link=page.getByRole('navigation',{name:'領域内の見出し',exact:true}).getByRole('link',{name:'領域内の確認へ',exact:true}),summary=page.locator('#anchor-target-disclosure>summary');await expect(link).toHaveAttribute('href','#local-second');await summary.click();await expect(page.locator('#local-second')).toBeHidden();await expect(link).toHaveAttribute('aria-disabled','true');await expect(link).not.toHaveAttribute('href',/.+/);await link.focus();await page.keyboard.press('Enter');await expect(page.locator('#local-second')).not.toBeFocused();await summary.click();await expect(link).not.toHaveAttribute('aria-disabled','true');await expect(link).toHaveAttribute('href','#local-second');await link.click();await expect(page.locator('#local-second')).toBeFocused();
  });
 }
 test('the page reserves a sticky region at enlarged text so the focused heading stays visible and releases its reservation',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await page.getByLabel('RTL',{exact:true}).check();
  await expect(page.locator('main')).toHaveAttribute('dir','rtl');
  const original=await page.evaluate(()=>document.documentElement.style.scrollPaddingBlockStart);
  await page.getByRole('combobox',{name:'ページ内移動の固定',exact:true}).selectOption('sticky');
  const nav=page.locator('.anchor-layout ui-anchor-navigation'),target=page.locator('#navigation-details');
  await expect.poll(()=>page.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockStart)||0)).toBeGreaterThan(0);
  await nav.getByRole('link',{name:'確認内容へ',exact:true}).click();
  await expect(target).toBeFocused();
  await expect.poll(()=>target.evaluate(element=>{
   const r=element.getBoundingClientRect(),nav=document.querySelector('.anchor-layout ui-anchor-navigation')!.getBoundingClientRect();
   const point=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
   return r.top>=nav.bottom-1&&r.bottom<=innerHeight&&(element===point||element.contains(point));
  })).toBe(true);
  await expect(nav.getByRole('link',{name:'確認内容へ',exact:true})).toHaveAttribute('aria-current','location');
  await expect(page.getByTestId('anchor-current')).toHaveText('details');
  await page.getByTestId('anchors-destroy').click();
  await expect.poll(()=>page.evaluate(()=>document.documentElement.style.scrollPaddingBlockStart)).toBe(original);
  await page.getByTestId('anchors-destroy').click();
  await expect.poll(()=>page.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockStart)||0)).toBeGreaterThan(0);
  await page.evaluate(()=>{document.documentElement.style.scrollPaddingBlockStart='33px';document.documentElement.style.fontSize='175%';});
  await expect.poll(()=>nav.evaluate(element=>(parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockStart)||0)-Math.ceil(element.getBoundingClientRect().height))).toBe(33);
  await page.getByTestId('anchors-destroy').click();
  await expect.poll(()=>page.evaluate(()=>document.documentElement.style.scrollPaddingBlockStart)).toBe('33px');
 });
 test('anchor movement and current position honor CSS arithmetic padding of window and local scrollports',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:800,height:800});
  await page.evaluate(()=>document.documentElement.style.scrollPaddingBlockStart='calc(10% + 20px)');
  const global=page.getByRole('navigation',{name:'ページ内の見出し',exact:true}),heading=page.locator('#navigation-details');
  await global.getByRole('link',{name:'確認内容へ',exact:true}).click();
  await expect(heading).toBeFocused();
  await expect.poll(()=>heading.evaluate(element=>Math.round(element.getBoundingClientRect().top))).toBe(140);
  await expect(global.getByRole('link',{name:'確認内容へ',exact:true})).toHaveAttribute('aria-current','location');
  await page.evaluate(()=>window.scrollBy({top:-80,behavior:'instant'}));
  await expect(global.getByRole('link',{name:'申請一覧へ',exact:true})).toHaveAttribute('aria-current','location');
  await page.evaluate(()=>window.scrollBy({top:80,behavior:'instant'}));
  await expect(global.getByRole('link',{name:'確認内容へ',exact:true})).toHaveAttribute('aria-current','location');
  const local=page.getByRole('navigation',{name:'領域内の見出し',exact:true}),target=page.locator('#local-second'),root=page.locator('.local-scroll');
  await root.evaluate(element=>(element as HTMLElement).style.scrollPaddingBlockStart='calc(10% + 12px)');
  await local.getByRole('link',{name:'領域内の確認へ',exact:true}).click();
  await expect(target).toBeFocused();
  await expect.poll(()=>target.evaluate(element=>{const root=element.closest('.local-scroll')! as HTMLElement;return Math.abs(element.getBoundingClientRect().top-root.getBoundingClientRect().top-root.clientTop-(20+root.clientHeight*.1+12));})).toBeLessThanOrEqual(1);
  await expect(local.getByRole('link',{name:'領域内の確認へ',exact:true})).toHaveAttribute('aria-current','location');
  await root.evaluate(element=>element.scrollBy({top:-40,behavior:'instant'}));
  await expect(local.getByRole('link',{name:'領域内の最初へ',exact:true})).toHaveAttribute('aria-current','location');
  await root.evaluate(element=>element.scrollBy({top:40,behavior:'instant'}));
  await expect(local.getByRole('link',{name:'領域内の確認へ',exact:true})).toHaveAttribute('aria-current','location');
 });
 test('automated accessibility finds no violations in default, menu, mega menu and palette states',async({page})=>{
  for(const state of ['default','menu','mega','palette']){if(state==='menu'){await page.getByRole('menubar').getByRole('menuitem',{name:'File',exact:true}).click();}else if(state==='mega'){await page.keyboard.press('Escape');await page.getByTestId('mega-anchor').click();}else if(state==='palette'){await page.keyboard.press('Escape');await page.getByTestId('palette-anchor').click();}const result=await new AxeBuilder({page}).analyze();expect(result.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>node.target)})),state).toEqual([]);}
 });
});
