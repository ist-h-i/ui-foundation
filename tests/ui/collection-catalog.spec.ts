import AxeBuilder from '@axe-core/playwright';
import type {Locator,Page} from '@playwright/test';
import {test,expect} from './catalog-test';
async function overflow(page:Page){expect(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth)).toBe(false);}
async function optionOwns(page:Page){
 const session=await page.context().newCDPSession(page);const {nodes}=await session.send('Accessibility.getFullAXTree');await session.detach();
 const list=nodes.find(node=>!node.ignored&&node.role?.value==='listbox'&&node.name?.value==='確認する候補');expect(list).toBeDefined();
 const byId=new Map(nodes.map(node=>[node.nodeId,node]));const descendants:string[]=[];const visit=(id:string)=>{expect(descendants).not.toContain(id);descendants.push(id);for(const child of byId.get(id)?.childIds??[])visit(child);};visit(list!.nodeId);
 const options=descendants.map(id=>byId.get(id)!).filter(node=>!node.ignored&&node.role?.value==='option');
 const names=await page.locator('ui-listbox [role=option]').evaluateAll(elements=>elements.map(e=>e.getAttribute('aria-label')).sort());expect(options.map(n=>n.name?.value).sort()).toEqual(names);
 for(const group of descendants.map(id=>byId.get(id)!).filter(node=>!node.ignored&&node.role?.value==='group')){expect(group.name?.value).toBeTruthy();const ids:string[]=[];const walk=(id:string)=>{const n=byId.get(id)!;if(!n.ignored&&n.role?.value==='option')ids.push(String(n.name?.value));for(const child of n.childIds??[])walk(child);};walk(group.nodeId);expect(ids.length).toBeGreaterThan(0);}
 const active=await page.getByRole('listbox',{name:'確認する候補'}).getAttribute('aria-activedescendant');if(active)expect(await page.locator('[id="'+active+'"][role=option]').count()).toBe(1);
}
async function listEndGeometry(viewport:Locator){
 return viewport.evaluate(element=>{
  const rows=[...element.querySelectorAll<HTMLElement>('.ui-virtual-row')];
  const firstRow=rows[0]?.getBoundingClientRect();
  const rowHeight=firstRow?.height??0;
  const top=element.getBoundingClientRect().top+element.clientTop;
  const bottom=top+element.clientHeight;
  const front=rows.find(row=>row.getBoundingClientRect().bottom>top+.5);
  const last=rows.find(row=>row.getAttribute('aria-posinset')==='1000')?.getBoundingClientRect();
  return {
   rowHeight,
   front:front?.getAttribute('aria-posinset'),
   endDistance:Math.abs(element.scrollHeight-element.clientHeight-element.scrollTop),
   tailVisible:!!last&&last.top>=top-1&&last.bottom<=bottom+1,
   aligned:rowHeight>0&&Math.abs(element.scrollHeight-1000*rowHeight)<=1&&rows.length<30
    &&rows.every(row=>Math.abs(row.getBoundingClientRect().height-rowHeight)<=1),
  };
 });
}
for(const profile of ['guided','dense'])test.describe(`collection catalog ${profile}`,()=>{
 test.beforeEach(async({page})=>{await page.goto('/catalog/collections');await expect(page.getByRole('heading',{name:'一覧・選択・スクロール・移動'})).toBeVisible();await page.getByRole('combobox',{name:'表示設定',exact:true}).selectOption(profile);await expect(page.locator('main')).toHaveAttribute('data-ui-profile',profile);});
 test('the checkmark follows selection independently of keyboard focus, including RTL and nonvirtual rows',async({page})=>{
  await page.setViewportSize({width:320,height:820});
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  const box=page.getByRole('listbox',{name:'確認する候補',exact:true});
  const first=box.getByRole('option',{name:'候補0001',exact:true});
  const second=box.getByRole('option',{name:'候補0002',exact:true});
  const check=first.locator('svg[aria-hidden=true]');
  for(const rtl of [false,true]){
   if(rtl){
    await page.getByLabel('RTL',{exact:true}).check();
    await page.locator('#listbox-virtual').click();
   }
   await box.press('Home');
   await expect(first).toHaveAttribute('aria-selected','true');
   await expect(check).toBeVisible();
   const bounds=await first.evaluate(row=>{
    const r=row.getBoundingClientRect(),mark=row.querySelector('svg')!.getBoundingClientRect();
    const text=row.querySelector('span')!.getBoundingClientRect();
    return {inside:mark.left>=r.left&&mark.right<=r.right&&mark.top>=r.top&&mark.bottom<=r.bottom,
      space:getComputedStyle(row).direction==='rtl'?text.left-mark.right:mark.left-text.right};
   });
   expect(bounds.inside).toBe(true);
   expect(bounds.space).toBeGreaterThanOrEqual(8);
   await box.press('ArrowDown');
   await expect(check).toBeVisible();
   await expect(second.locator('svg')).toHaveCount(0);
   await box.press('Home');
   await box.press('Space');
   await expect(first).toHaveAttribute('aria-selected','false');
   await expect(check).toHaveCount(0);
   await box.press('Space');
   await expect(check).toBeVisible();
  }
 });
 if (profile === 'guided') {
  test('native lists retain auxiliary information, icons, real row actions and separators',async({page})=>{const list=page.locator('ui-list').first();await expect(list.getByRole('listitem')).toHaveCount(3);await expect(list.locator('ui-icon')).toHaveCount(3);await expect(list).toContainText('補助情報を残す記録');await page.getByRole('button',{name:'記録2を確認',exact:true}).click();await expect(page.locator('#row-action')).toHaveText('2');await page.locator('#separators').click();await expect(list.getByRole('list')).toHaveAttribute('data-separators','false');});
  test('data view filters, naturally sorts, paginates and keeps the same editor across layouts',async({page})=>{
   const view=page.locator('ui-data-view'), labels=view.locator('li label');
   const editor=view.getByRole('textbox',{name:'記録10のメモ'}),handle=await editor.elementHandle();
   await editor.fill('保持した入力');
   await expect(view.locator('ul')).toHaveAttribute('data-layout','list');
   await view.getByRole('button',{name:'グリッド表示',exact:true}).click();
   await expect(view.locator('ul')).toHaveAttribute('data-layout','grid');
   await expect(editor).toHaveValue('保持した入力');
   expect(await editor.evaluate((node,old)=>node===old,handle)).toBe(true);
   await view.getByRole('combobox',{name:'並び順',exact:true}).selectOption('asc');
   await expect(labels).toHaveText(['記録1','記録2']);
   await view.getByRole('button',{name:'次へ',exact:true}).click();
   await expect(labels).toHaveText(['記録10','記録20']);
   await expect(view.locator('li').first()).toContainText('2 / 0');
   await view.getByRole('searchbox',{name:'検索',exact:true}).fill('記録20');
   await expect(labels).toHaveText(['記録20']);
   await expect(view).toContainText('1件');
   await view.getByRole('button',{name:'検索を解除',exact:true}).click();
   await expect(labels).toHaveText(['記録1','記録2']);
  });
  test('out-of-range pages publish normalized app state and disabled features ignore stored conditions',async({page})=>{const view=page.locator('ui-data-view');await page.locator('#view-bad-page').click();await expect(page.locator('#view-state')).toContainText('"page": 3');await expect(view.locator('li')).toHaveCount(1);await page.locator('#view-remove').click();await expect(page.locator('#view-state')).toContainText('"page": 1');await page.locator('#view-reset').click();await view.getByRole('searchbox').fill('missing');await expect(view).toContainText('条件に一致する項目はありません。');await page.locator('#view-features').click();await page.locator('#view-pager').click();await expect(view.locator('li')).toHaveCount(5);await expect(page.locator('#view-state')).toContainText('"query": "missing"');await expect(view.getByRole('alert')).toHaveCount(0);});
 }
 test('masonry has real unequal row heights and configurable columns, gap and container breakpoints',async({page})=>{const masonry=page.locator('ui-masonry');const heights=await masonry.locator('li').evaluateAll(rows=>rows.map(row=>row.getBoundingClientRect().height));expect(new Set(heights).size).toBeGreaterThan(1);await page.locator('#masonry-columns').click();await expect.poll(()=>masonry.locator('ul').evaluate(e=>getComputedStyle(e).columnCount)).toBe('2');
  const list=masonry.locator('ul');
  const gap=(name:string)=>list.evaluate((el,name)=>getComputedStyle(el).getPropertyValue(name).trim(),name);
  await expect(list).toHaveCSS('column-gap',await gap('--ui-space-field'));
  await page.locator('#masonry-gap').click();
  await expect(list).toHaveCSS('column-gap',await gap('--ui-space-control-gap'));
  await page.setViewportSize({width:320,height:900});await page.locator('#masonry-breakpoints').click();await expect.poll(()=>masonry.locator('ul').evaluate(e=>getComputedStyle(e).columnCount)).toBe('1');await overflow(page);});
 test('virtual grouped listbox exposes one real AX option ownership and keeps active refs after repeated selection',async({page})=>{const box=page.getByRole('listbox',{name:'確認する候補',exact:true});await box.focus();await expect(box).toHaveAttribute('aria-activedescendant',/.+/);await optionOwns(page);expect(await page.locator('ui-listbox [role=option]').count()).toBeLessThan(30);await page.keyboard.press('Space');await expect(page.locator('#selection-model')).not.toContainText('option0001');await expect(box).toHaveAttribute('aria-activedescendant',/.+/);await page.keyboard.press('Space');await expect(box).toHaveAttribute('aria-activedescendant',/.+/);await page.keyboard.press('End');await expect(page.locator('ui-listbox [role=option]').last()).toHaveAttribute('data-list-value','option1000');await expect(box).toHaveAttribute('aria-activedescendant',/.+/);await optionOwns(page);await page.locator('#listbox-id').dispatchEvent('click');await expect(box).toHaveAttribute('id','listbox-new');await expect(box).toHaveAttribute('aria-activedescendant',/^listbox-new-option-/);await optionOwns(page);});
 if (profile === 'guided') {
  test('search and scoped deselection preserve hidden selections and individual disabled options',async({page})=>{const box=page.getByRole('listbox',{name:'確認する候補',exact:true});await page.locator('ui-listbox').getByRole('searchbox').fill('候補0001');await page.locator('ui-listbox').getByRole('button',{name:'表示中の選択を解除'}).click();await expect(page.locator('#selection-model')).toContainText('option0700');await expect(page.locator('#selection-model')).not.toContainText('option0001');await page.locator('ui-listbox').getByRole('searchbox').fill('候補0005');await expect(page.getByRole('option',{name:'候補0005',exact:true})).toHaveAttribute('aria-disabled','true');await box.focus();await page.keyboard.press('Space');await expect(page.locator('#selection-model')).toContainText('option0700');await page.locator('ui-listbox').getByRole('searchbox').fill('no candidates');await expect(page.locator('ui-listbox').getByRole('option')).toHaveCount(0);await expect(box).not.toHaveAttribute('aria-activedescendant',/.+/);await optionOwns(page);});
  test('restored selection and geometry errors preserve values until real reset or configuration repair',async({page})=>{await page.locator('#listbox-invalid').click();await expect(page.locator('#selection-valid')).toHaveText('false');await expect(page.locator('#selection-model')).toContainText('gone');await page.locator('#listbox-height').click();await expect(page.locator('ui-listbox')).toContainText('候補の高さと先読み件数');await expect(page.locator('#selection-model')).toContainText('gone');await page.locator('#listbox-height').click();await expect(page.locator('#selection-valid')).toHaveText('false');await page.locator('#listbox-reset').click();await expect(page.locator('#selection-valid')).toHaveText('true');await page.locator('#listbox-height').click();await expect(page.locator('#selection-valid')).toHaveText('false');await page.locator('#listbox-height').click();await expect(page.locator('#selection-valid')).toHaveText('true');await page.locator('#listbox-mode').click();await page.getByRole('listbox',{name:'確認する候補'}).focus();await page.keyboard.press('Home');await page.keyboard.press('Space');await expect(page.locator('#selection-model')).toHaveText('"option0001"');});
 }
 test('public listbox viewport bounds long labels while native selection and AX ownership survive RTL',async({page})=>{
  await page.setViewportSize({width:320,height:900});await page.evaluate(()=>document.documentElement.style.fontSize='200%');await page.locator('#listbox-long-labels').click();
  const list=page.locator('ui-listbox'),box=page.getByRole('listbox',{name:'確認する候補',exact:true});
  for(const rtl of [false,true]){
   await page.getByLabel('RTL',{exact:true}).setChecked(rtl);await box.focus();await page.keyboard.press('Home');
   await expect.poll(()=>box.evaluate(element=>Array.from(element.querySelectorAll<HTMLElement>('[role=option]')).every(option=>Math.abs(option.getBoundingClientRect().width-element.clientWidth)<=1))).toBe(true);
   const dimensions=await box.evaluate(element=>({width:element.clientWidth,scrollWidth:element.scrollWidth,labels:Array.from(element.querySelectorAll<HTMLElement>('[role=option]>span')).slice(0,2).map(span=>({width:span.clientWidth,scrollWidth:span.scrollWidth,ellipsis:getComputedStyle(span).textOverflow}))}));
   expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width+1);expect(dimensions.labels).toHaveLength(2);
   for(const label of dimensions.labels){expect(label.scrollWidth).toBeGreaterThan(label.width);expect(label.ellipsis).toBe('ellipsis');}
   await page.locator('#listbox-reset').dispatchEvent('click');await box.focus();await page.keyboard.press('Home');await page.keyboard.press('Space');await expect(page.locator('#selection-model')).toContainText('option0001');await optionOwns(page);await overflow(page);
  }
  await page.locator('#listbox-virtual').click();await expect(list.locator('cdk-virtual-scroll-viewport')).toHaveCount(0);await expect.poll(()=>box.evaluate(element=>element.scrollWidth<=element.clientWidth+1)).toBe(true);await optionOwns(page);await overflow(page);
 });
 test('virtual viewport reaches 1000th row with bounded DOM and restores app-owned editor values',async({page})=>{const list=page.locator('ui-virtual-list'),viewport=list.locator('cdk-virtual-scroll-viewport');await list.getByRole('textbox',{name:'長い記録1の仮想メモ'}).fill('キーで保持');expect(await list.getByRole('listitem').count()).toBeLessThan(30);await page.locator('#virtual-end').click();await expect(list.getByRole('listitem').last()).toHaveAttribute('aria-posinset','1000');await expect(list.getByRole('listitem').last()).toHaveAttribute('aria-setsize','1000');await viewport.focus();await page.keyboard.press('Home');await expect(list.getByRole('listitem').first()).toHaveAttribute('aria-posinset','1');await expect(list.getByRole('textbox',{name:'長い記録1の仮想メモ'})).toHaveValue('キーで保持');await page.keyboard.press('PageDown');await expect.poll(()=>viewport.evaluate(e=>e.scrollTop)).toBeGreaterThan(0);await page.locator('#virtual-offset').click();await expect.poll(()=>viewport.evaluate(e=>e.scrollTop)).toBe(160);});
 test('public viewport width bounds long default labels and retains projected editor across resize and profiles',async({page})=>{
  const list=page.locator('ui-virtual-list'),viewport=list.locator('cdk-virtual-scroll-viewport');
  await page.setViewportSize({width:320,height:900});await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await page.locator('#virtual-content').click();await page.locator('#virtual-labels').click();
  for(const rtl of [false,true]){
   await page.getByLabel('RTL',{exact:true}).setChecked(rtl);await viewport.scrollIntoViewIfNeeded();
   await expect.poll(()=>viewport.evaluate(element=>Array.from(element.querySelectorAll<HTMLElement>('.ui-virtual-row')).every(row=>Math.abs(row.getBoundingClientRect().width-element.clientWidth)<=1))).toBe(true);
   const dimensions=await viewport.evaluate(element=>({width:element.clientWidth,scrollWidth:element.scrollWidth,labels:Array.from(element.querySelectorAll<HTMLElement>('.ui-virtual-row>span')).slice(0,2).map(span=>({width:span.clientWidth,scrollWidth:span.scrollWidth,ellipsis:getComputedStyle(span).textOverflow}))}));
   expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width+1);expect(dimensions.labels).toHaveLength(2);
   for(const label of dimensions.labels){expect(label.scrollWidth).toBeGreaterThan(label.width);expect(label.ellipsis).toBe('ellipsis');}
   await overflow(page);
  }
  await page.locator('#virtual-labels').click();await page.locator('#virtual-content').click();
  const editor=list.getByRole('textbox',{name:'長い記録1の仮想メモ'});await editor.fill('幅を変えても保持');const original=await editor.elementHandle();
  for(const width of [640,320]){
   await page.setViewportSize({width,height:900});await expect.poll(()=>viewport.evaluate(element=>Math.abs(element.querySelector('.ui-virtual-row')!.getBoundingClientRect().width-element.clientWidth))).toBeLessThanOrEqual(1);
   expect(await editor.evaluate(element=>element.getBoundingClientRect().width)).toBeGreaterThan(await viewport.evaluate(element=>element.clientWidth*.6));
   expect(await editor.evaluate((element,prior)=>element===prior,original!)).toBe(true);await expect(editor).toHaveValue('幅を変えても保持');
  }
  await editor.focus();await page.getByRole('combobox',{name:'表示設定',exact:true}).evaluate((element,value)=>{(element as HTMLSelectElement).value=value;element.dispatchEvent(new Event('change',{bubbles:true}));},profile==='guided'?'dense':'guided');
  await expect(editor).toBeFocused();expect(await editor.evaluate((element,prior)=>element===prior,original!)).toBe(true);await expect(editor).toHaveValue('幅を変えても保持');
  await expect.poll(()=>viewport.evaluate(element=>Math.abs(element.querySelector('.ui-virtual-row')!.getBoundingClientRect().width-element.clientWidth))).toBeLessThanOrEqual(1);
  await overflow(page);
 });
 if (profile === 'guided') {
  test('virtual row removal preserves owned focus at viewport and never steals external focus',async({page})=>{const list=page.locator('ui-virtual-list'),editor=list.getByRole('textbox',{name:'長い記録1の仮想メモ'});await editor.focus();await page.locator('#virtual-end').dispatchEvent('click');await expect(list.locator('cdk-virtual-scroll-viewport')).toBeFocused();await page.locator('#outside').focus();await page.locator('#virtual-start').dispatchEvent('click');await expect(page.locator('#outside')).toBeFocused();});
  test('virtual geometry recovery retains owned focus locally and keeps external focus',async({page})=>{const list=page.locator('ui-virtual-list');await list.getByRole('textbox',{name:'長い記録1の仮想メモ'}).focus();await page.locator('#virtual-geometry').dispatchEvent('click');await expect(list.getByRole('alert')).toBeVisible();await expect(list).toBeFocused();await page.locator('#virtual-geometry').dispatchEvent('click');await list.locator('cdk-virtual-scroll-viewport').focus();await page.locator('#virtual-geometry').dispatchEvent('click');await expect(list).toBeFocused();await page.locator('#outside').focus();await page.locator('#virtual-geometry').dispatchEvent('click');await expect(page.locator('#outside')).toBeFocused();});
 }
 test('profile measurement preserves the front index and overscan changes actual bounded rows',async({page})=>{const list=page.locator('ui-virtual-list'),viewport=list.locator('cdk-virtual-scroll-viewport');await page.locator('#virtual-offset').click();const index=await viewport.evaluate(e=>e.scrollTop/(e.querySelector('.ui-virtual-row')?.getBoundingClientRect().height??1));await page.getByRole('combobox',{name:'表示設定',exact:true}).selectOption(profile==='guided'?'dense':'guided');await expect.poll(()=>viewport.evaluate(e=>e.scrollTop/(e.querySelector('.ui-virtual-row')?.getBoundingClientRect().height??1))).toBeCloseTo(index,1);const count=await list.getByRole('listitem').count();await page.locator('#virtual-overscan').click();await expect.poll(()=>list.getByRole('listitem').count()).toBeGreaterThan(count);expect(await list.getByRole('listitem').count()).toBeLessThan(40);});
 test('settled 200% geometry keeps the logical front index and last row visible',async({page})=>{
  const viewport=page.locator('ui-virtual-list cdk-virtual-scroll-viewport');
  await page.locator('#virtual-end').click();
  const atEnd={atEnd:true,tailVisible:true,aligned:true};
  const read=async()=>{const state=await listEndGeometry(viewport);return {...state,atEnd:state.endDistance<=1};};
  await expect.poll(read).toMatchObject(atEnd);
  const before=await listEndGeometry(viewport);
  for(const scale of [2,1]){
   await page.evaluate(scale=>document.documentElement.style.fontSize=scale*100+'%',scale);
   await expect.poll(read).toMatchObject({...atEnd,rowHeight:before.rowHeight*scale,front:before.front});
  }
 });
 if (profile === 'guided') test('native movement and cancelable keyboard drafts honor boundaries, snapshots and callback failure',async({page})=>{const list=page.locator('ui-sortable-list').first();await list.getByRole('button',{name:'記録10を下へ',exact:true}).click();await expect(page.locator('#order-model')).toHaveText('2,1,3');await page.locator('#order-reset').click();const handle=list.getByRole('button',{name:'記録10の移動位置を選ぶ',exact:true});await handle.click();await page.keyboard.press('ArrowDown');await expect(page.locator('#order-model')).toHaveText('1,2,3');await page.keyboard.press('Escape');await expect(page.locator('#order-model')).toHaveText('1,2,3');await handle.click();await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await expect(page.locator('#order-model')).toHaveText('2,1,3');await page.locator('#order-throw').click();await expect(list.getByRole('button',{name:'記録2を下へ',exact:true})).toBeDisabled();await page.locator('#order-throw').click();await page.locator('#order-unknown').click();await expect(list.getByRole('button',{name:'記録2を下へ',exact:true})).toBeDisabled();await page.locator('#order-unknown').click();await list.getByRole('button',{name:'記録2の移動位置を選ぶ',exact:true}).click();await page.locator('#order-replace').dispatchEvent('click');await expect(list).toContainText('一覧の更新により');await page.keyboard.press('Enter');await expect(page.locator('#order-model')).toHaveText('1,2');});
 test('real pointer drop commits after CDK ended and cancelled or stale drops never publish an update',async({page})=>{const list=page.locator('ui-sortable-list').first();const handle=list.getByRole('button',{name:'記録10の移動位置を選ぶ',exact:true});await handle.scrollIntoViewIfNeeded();const first=await handle.boundingBox(),second=await list.locator('li').nth(1).boundingBox();await page.mouse.move(first!.x+first!.width/2,first!.y+first!.height/2);await page.mouse.down();await page.mouse.move(second!.x+first!.width/2,second!.y+second!.height/2,{steps:12});await page.mouse.up();await expect(page.locator('#order-model')).toHaveText('2,1,3');await page.locator('#order-reset').click();const source=await handle.boundingBox(),target=await list.locator('li').nth(1).boundingBox();await page.mouse.move(source!.x+source!.width/2,source!.y+source!.height/2);await page.mouse.down();await page.mouse.move(target!.x+source!.width/2,target!.y+target!.height/2,{steps:12});await page.keyboard.press('Escape');await page.mouse.up();await expect(page.locator('#order-model')).toHaveText('1,2,3');});
 test('source cancellation cleans drag geometry before restored rows and wrapped RTL movement',async({page})=>{const list=page.locator('ui-sortable-list').first(),handle=list.getByRole('button',{name:'記録10の移動位置を選ぶ',exact:true});await handle.scrollIntoViewIfNeeded();const first=await handle.boundingBox(),second=await list.locator('li').nth(1).boundingBox();await page.mouse.move(first!.x+first!.width/2,first!.y+first!.height/2);await page.mouse.down();await page.mouse.move(second!.x+first!.width/2,second!.y+second!.height/2,{steps:12});await page.locator('#order-replace').dispatchEvent('click');await expect(page.locator('#order-model')).toHaveText('1,2');await page.mouse.up();await page.locator('#order-reset').click();await expect(page.locator('#order-model')).toHaveText('1,2,3');await expect.poll(()=>list.locator('li').evaluateAll(rows=>rows.every((row,index)=>index===0||row.getBoundingClientRect().top>=rows[index-1].getBoundingClientRect().bottom))).toBe(true);await page.locator('#order-horizontal').click();await page.getByLabel('RTL',{exact:true}).check();await page.setViewportSize({width:320,height:900});await expect.poll(()=>list.locator('li').evaluateAll(rows=>rows.every((row,index)=>rows.slice(0,index).every(other=>{const a=row.getBoundingClientRect(),b=other.getBoundingClientRect();return a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top;})))).toBe(true);await overflow(page);});
 if (profile === 'guided') {
  test('move operation yields handled child Escape and IME, then closes before its parent Dialog',async({page})=>{await page.locator('#order-dialog').click();const dialog=page.getByRole('dialog',{name:'Dialog内の移動'}),list=dialog.locator('ui-sortable-list');await list.getByRole('button',{name:'記録10の移動位置を選ぶ'}).click();const child=dialog.getByRole('textbox',{name:'記録10の子入力'});await child.fill('子の取消');await page.keyboard.press('Escape');await expect(child).toHaveValue('');await expect(list.getByRole('button',{name:'記録10の移動位置を選ぶ'})).toHaveAttribute('aria-pressed','true');await child.dispatchEvent('keydown',{key:'Escape',isComposing:true,keyCode:229,bubbles:true,cancelable:true});await expect(dialog).toBeVisible();await page.keyboard.press('Escape');await expect(list.getByRole('button',{name:'記録10の移動位置を選ぶ'})).toHaveAttribute('aria-pressed','false');await expect(dialog).toBeVisible();await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();});
  test('manual loading gates burst, retains failure, retries and rejects reset/destroyed original-host replies',async({page})=>{const list=page.locator('ui-infinite-scroll');await list.getByRole('button',{name:'さらに読み込む',exact:true}).click();await expect(page.locator('#load-count')).toHaveText('1');await expect(list.getByRole('button')).toBeDisabled();await page.locator('#load-fail').click();await expect(list).toContainText('取得できません。');await list.getByRole('button',{name:'再試行',exact:true}).click();await page.locator('#load-old').click();await expect(page.locator('#load-result')).toHaveText('false');await page.locator('#load-complete').click();await expect(page.locator('#loaded-count')).toHaveText('1');await list.getByRole('button',{name:'さらに読み込む',exact:true}).click();await page.locator('#load-reset').click();await page.locator('#load-complete').click();await expect(page.locator('#load-result')).toHaveText('false');await list.getByRole('button',{name:'さらに読み込む',exact:true}).click();await page.locator('#load-hide').click();await page.locator('#load-complete').click();await expect(page.locator('#load-result')).toHaveText('false');});
 }
 test('native intersection continues visible batches only after actual version progress and stops at end',async({page})=>{await page.getByLabel('自動追加取得',{exact:true}).check();await page.locator('ui-infinite-scroll').scrollIntoViewIfNeeded();await expect(page.locator('#load-count')).toHaveText('1');await page.locator('#load-empty').click();await expect(page.locator('ui-infinite-scroll').getByRole('button')).toBeEnabled();await expect(page.locator('#load-count')).toHaveText('1');await page.locator('ui-infinite-scroll').getByRole('button').click();await expect(page.locator('#load-count')).toHaveText('2');await page.locator('#load-complete').click();await expect(page.locator('#load-count')).toHaveText('3');await page.locator('#load-finished').click();await page.locator('#load-complete').click();await expect(page.locator('ui-infinite-scroll')).toContainText('すべての項目');await expect(page.locator('#load-count')).toHaveText('3');});
 test('idle invalidation re-arms the real offscreen intersection observer without changing query or content',async({page})=>{const root=page.locator('.scroll-root'),list=page.locator('ui-infinite-scroll');await list.locator('ul').evaluate(element=>{const row=document.createElement('li');row.textContent='監視対象より前の長い投影内容';row.style.blockSize='1000px';element.append(row);});await page.getByLabel('自動追加取得',{exact:true}).check();await root.scrollIntoViewIfNeeded();await root.evaluate(element=>element.scrollTop=0);await page.evaluate(()=>new Promise<void>(resolve=>{let frames=12;const next=()=>{if(--frames===0)resolve();else requestAnimationFrame(next);};requestAnimationFrame(next);}));await expect(page.locator('#load-count')).toHaveText('0');await page.locator('#load-invalidate').click();await root.scrollIntoViewIfNeeded();await root.evaluate(element=>element.scrollTop=element.scrollHeight);await expect(page.locator('#load-count')).toHaveText('1');await expect(list.getByRole('button')).toBeDisabled();await page.locator('#load-empty').click();await expect(page.locator('#load-count')).toHaveText('1');});
 if (profile === 'guided') test('switching a keyboard draft resolves the new handle by canonical key',async({page})=>{const list=page.locator('ui-sortable-list').first();await list.getByRole('button',{name:'記録10の移動位置を選ぶ',exact:true}).click();await page.keyboard.press('ArrowDown');const second=list.getByRole('button',{name:'記録2の移動位置を選ぶ',exact:true});await second.click();await page.keyboard.press('ArrowUp');await page.evaluate(()=>new Promise<void>(resolve=>{let frames=8;const next=()=>{if(--frames===0)resolve();else requestAnimationFrame(next);};requestAnimationFrame(next);}));await expect(second).toBeFocused();await page.keyboard.press('Enter');await expect(page.locator('#order-model')).toHaveText('2,1,3');await expect(page.locator('#movement-model')).toContainText('"fromIndex": 1');await expect(page.locator('#movement-model')).toContainText('"id": 2');});
 test('search from a distant group brings its unchanged active option into the new viewport',async({page})=>{const box=page.getByRole('listbox',{name:'確認する候補',exact:true});await box.focus();await page.keyboard.press('End');await expect(box).toHaveAttribute('aria-activedescendant',/.+/);await page.locator('ui-listbox').getByRole('searchbox').fill('後半の候補');await box.focus();await expect(box).toHaveAttribute('aria-activedescendant',/.+/);const active=await box.getAttribute('aria-activedescendant');const row=page.locator('[id="'+active+'"]');await expect(row).toBeInViewport();await page.keyboard.press('Home');await expect(page.getByRole('option',{name:'候補0501',exact:true})).toBeInViewport();await expect(box).toHaveAttribute('aria-activedescendant',/35-30-31$/);await optionOwns(page);await page.keyboard.press('Space');await expect(page.locator('#selection-model')).not.toContainText('option0501');await page.locator('#listbox-reset').dispatchEvent('click');await box.focus();await page.keyboard.press('Space');await expect(page.locator('#selection-model')).toContainText('option0501');});
 if (profile === 'guided') test('own native controls fall back locally when removed or disabled, and external focus stays outside',async({page})=>{const view=page.locator('ui-data-view'),search=view.getByRole('searchbox');await search.focus();await expect(search).toBeFocused();await page.locator('#view-features').dispatchEvent('click');await expect(view).toBeFocused();await page.locator('#view-reset').click();const boxSearch=page.locator('ui-listbox').getByRole('searchbox');await boxSearch.focus();await expect(boxSearch).toBeFocused();await page.getByLabel('処理中',{exact:true}).dispatchEvent('click');await expect(boxSearch).toBeDisabled();await expect(page.locator('ui-listbox')).toBeFocused();await page.getByLabel('処理中',{exact:true}).click();await expect(boxSearch).toBeEnabled();await page.locator('#outside').focus();await page.getByLabel('処理中',{exact:true}).dispatchEvent('click');await expect(page.locator('#outside')).toBeFocused();});
 test('nonvirtual groups and native Tab use the same single composite focus and selection contract',async({page})=>{await page.locator('#listbox-virtual').click();const list=page.locator('ui-listbox'),box=page.getByRole('listbox',{name:'確認する候補',exact:true});await expect(list.getByRole('option')).toHaveCount(1000);await expect(list.getByRole('group')).toHaveCount(2);await box.focus();await page.keyboard.press('End');await expect(page.getByRole('option',{name:'候補1000',exact:true})).toBeInViewport();await page.keyboard.press('Home');await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowDown');await expect(box).toHaveAttribute('aria-activedescendant',/36$/);await page.keyboard.press('Tab');await expect(page.locator('#listbox-long-labels')).toBeFocused();await page.keyboard.press('Tab');await expect(page.locator('#listbox-mode')).toBeFocused();await optionOwns(page);});
 test('narrow 200% RTL profiles retain group row labels without overlapping and pass axe',async({page})=>{await page.setViewportSize({width:320,height:900});await page.evaluate(()=>document.documentElement.style.fontSize='200%');await page.getByLabel('RTL',{exact:true}).check();const box=page.getByRole('listbox',{name:'確認する候補',exact:true});await box.focus();await page.keyboard.press('End');await expect(box).toHaveAttribute('aria-activedescendant',/.+/);const overlaps=await page.locator('ui-listbox [role=option]').evaluateAll(rows=>rows.some(row=>{const spans=Array.from(row.querySelectorAll('span'));if(spans.length<2)return false;const a=spans[0].getBoundingClientRect(),b=spans[1].getBoundingClientRect();return a.bottom>b.top+.5||b.bottom>row.getBoundingClientRect().bottom+.5;}));expect(overlaps).toBe(false);await overflow(page);await optionOwns(page);const result=await new AxeBuilder({page}).analyze();expect(result.violations).toEqual([]);});
});
