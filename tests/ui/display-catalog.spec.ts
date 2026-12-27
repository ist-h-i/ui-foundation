import {expect,test,type Locator} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function externalCheckbox(locator:Locator,checked:boolean):Promise<void>{await locator.evaluate((element,value)=>{(element as HTMLInputElement).checked=value;element.dispatchEvent(new Event('change',{bubbles:true}));},checked);}
async function externalInput(locator:Locator,value:string):Promise<void>{await locator.evaluate((element,value)=>{(element as HTMLInputElement).value=value;element.dispatchEvent(new Event('input',{bubbles:true}));},value);}

for(const profile of ['guided','dense'])test.describe('表示カタログ '+profile,()=>{
 test.beforeEach(async({page})=>{await page.goto('/catalog/display');await page.getByLabel('プロファイル',{exact:true}).selectOption(profile);});

 test('native見出し/強調を維持し、semantic色/整列/折返しを制御する',async({page})=>{
  await expect(page.getByRole('heading',{name:'文字・情報・数値表示の検証',level:1})).toBeVisible();await expect(page.getByRole('heading',{name:'意味と見出し',level:2})).toBeVisible();
  const text=page.getByTestId('typography');await page.getByLabel('文字の整列',{exact:true}).selectOption('end');await expect(text).toHaveCSS('text-align','end');await page.getByLabel('文字の強調',{exact:true}).selectOption('strong');await expect(text).toHaveCSS('font-weight','600');await expect(page.locator('strong[uiTypography]')).toHaveCSS('font-weight','600');await expect(page.locator('em[uiText]')).toHaveCSS('font-style','italic');
  await page.getByLabel('文字の強調',{exact:true}).selectOption('italic');await expect(text).toHaveCSS('font-style','italic');await page.getByLabel('折返し',{exact:true}).selectOption('nowrap');await expect(text).toHaveCSS('white-space','nowrap');await expect(text).toHaveAttribute('tabindex','0');await expect(page.getByTestId('owned-tabindex')).toHaveAttribute('tabindex','-1');await text.focus();await expect(text).toBeFocused();expect(await text.evaluate(el=>el.scrollWidth>el.clientWidth)).toBe(true);await page.getByLabel('折返し',{exact:true}).selectOption('balance');await expect(text).toHaveCSS('text-wrap','balance');
  await expect(text).not.toHaveAttribute('tabindex');
  await page.getByLabel('折返し',{exact:true}).selectOption('nowrap');
  await expect(text).toHaveCSS('white-space','nowrap');
  await page.getByLabel('折返し',{exact:true}).selectOption('wrap');
  await expect(text).toHaveCSS('white-space','normal');
  await expect(text).not.toHaveAttribute('tabindex');
  for(const tone of ['neutral','muted','info','success','warning','error']){await page.getByLabel('意味色',{exact:true}).selectOption(tone);await expect(text).toHaveAttribute('data-tone',tone);expect((await new AxeBuilder({page}).include('[data-testid="typography"]').analyze()).violations).toEqual([]);}
 });

 test('灰色の面に文字と統計を直接置き、文字バッジをドットと切り替える',async({page})=>{
  const inline=page.getByTestId('inline-nowrap'),help=page.getByTestId('inline-help');
  await expect(inline).toHaveCSS('display','inline');
  await expect(inline).toHaveCSS('white-space','nowrap');
  await expect(inline).not.toHaveAttribute('tabindex');
  await expect(help).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
  for(const tone of ['neutral','muted','info']){
   await page.getByLabel('意味色',{exact:true}).selectOption(tone);
   await expect(inline).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
  }
  await page.getByLabel('意味色',{exact:true}).selectOption('success');
  await expect(inline).not.toHaveCSS('background-color','rgba(0, 0, 0, 0)');

  await page.getByLabel('ドット表示',{exact:true}).check();
  await page.getByLabel('文字バッジを表示',{exact:true}).check();
  const badge=page.locator('ui-badge');
  const textBadge=badge.getByText('NEW',{exact:true});
  await expect(textBadge).toBeVisible();
  await expect(badge.getByRole('img')).toHaveCount(0);
  await expect(badge).toHaveAttribute('data-dot','false');
  await page.getByLabel('バッジを枠線で表示',{exact:true}).check();
  await expect(badge.locator('.ui-badge-value')).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
  await page.getByLabel('文字バッジを表示',{exact:true}).uncheck();
  await expect(badge).toHaveAttribute('data-dot','true');
  await expect(badge.getByRole('img',{name:'未読件数',exact:true})).toBeEmpty();

  await page.getByLabel('情報を枠や塗りなしで表示',{exact:true}).check();
  await expect(page.locator('ui-card')).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
  await expect(page.locator('ui-metric-card .ui-metric')).toHaveCSS('border-inline-start-width','0px');
  await expect(page.locator('ui-meter').first()).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
  await expect(page.getByRole('meter',{name:'保存容量',exact:true})).toHaveAttribute('aria-valuetext','45 MB');
 });

 test('視覚的役割を変えてもnative見出しレベルを保ちプロファイルに追従する',async({page})=>{
  const region=page.getByTestId('visual-hierarchy');
  const names=['ページタイトルの役割','セクションタイトルの役割','小見出しの役割','従来の見出し'];
  const headings=names.map(name=>region.getByRole('heading',{name,level:2,exact:true}));
  const [title,section,subheading,legacy]=headings;
  const inner=page.getByTestId('body-spacing');
  const related=page.getByTestId('related-content');
  for(const active of [profile,profile==='guided'?'dense':'guided']){
   await page.getByLabel('プロファイル',{exact:true}).selectOption(active);
   const expected=active==='guided'?{page:28,section:20,subheading:18,wide:32,normal:16}:{page:24,section:24,subheading:20,wide:24,normal:24};
   await expect(title).toHaveCSS('font-size',expected.page+'px');
   await expect(legacy).toHaveCSS('font-size',expected.page+'px');
   await expect(section).toHaveCSS('font-size',expected.section+'px');
   await expect(subheading).toHaveCSS('font-size',expected.subheading+'px');
   await expect(region).toHaveCSS('row-gap',expected.wide+'px');
   await expect(inner).toHaveCSS('row-gap',expected.normal+'px');
  }
  await page.setViewportSize({width:320,height:800});
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await page.getByLabel('RTL',{exact:true}).check();
  for(const heading of headings)await expect(heading).toBeVisible();
  await expect(related).toHaveCSS('direction','rtl');
  const geometry=await region.evaluate(el=>{
   const block=el.firstElementChild!, title=block.firstElementChild!, body=block.lastElementChild!;
   const bounds=(e:Element)=>e.getBoundingClientRect();
   return {
    within:el.scrollWidth<=el.clientWidth+1 && document.documentElement.scrollWidth<=innerWidth+1,
    wraps:bounds(body).height>parseFloat(getComputedStyle(body).lineHeight)*2,
    itemGap:bounds(body).top-bounds(title).bottom,
    sectionGap:bounds(el.children[1]!).top-bounds(block).bottom,
   };
  });
  expect(geometry.within).toBe(true);
  expect(geometry.wraps).toBe(true);
  expect(geometry.itemGap).toBeGreaterThan(0);
  expect(geometry.sectionGap).toBeGreaterThan(geometry.itemGap);

  await page.getByLabel('プロファイル',{exact:true}).selectOption(profile);
  await page.getByLabel('内側で別のプロファイルを使う',{exact:true}).uncheck();
  await expect(inner).not.toHaveAttribute('data-ui-profile');
  const sameProfile = await region.evaluate(root => {
   const size = (element: Element) => parseFloat(getComputedStyle(element).fontSize);
   const nested = root.querySelector('[data-testid="body-spacing"]')!;
   return {
    title: size(root.querySelector('h2[uiTypography="page-title"]')!),
    section: size(nested.children[0]!),
    subheading: size(nested.children[1]!),
    wide: parseFloat(getComputedStyle(root).rowGap),
    normal: parseFloat(getComputedStyle(nested).rowGap),
   };
  });
  expect(sameProfile.title).toBeGreaterThan(sameProfile.section);
  expect(sameProfile.section).toBeGreaterThan(sameProfile.subheading);
  expect(sameProfile.wide).toBeGreaterThan(sameProfile.normal);
 });

 test('Badgeは全件数を説明し、上限/0件/dot/論理位置を切替える',async({page})=>{
  const badge=page.locator('ui-badge');await expect(badge.getByRole('img',{name:'未読件数 123',exact:true})).toHaveText('99+');await page.getByLabel('件数の上限',{exact:true}).fill('200');await expect(badge.getByRole('img')).toHaveText('123');await page.getByLabel('表示件数',{exact:true}).fill('0');await expect(badge.getByRole('img')).toHaveCount(0);await page.getByLabel('0件も表示',{exact:true}).check();await expect(badge.getByRole('img',{name:'未読件数 0',exact:true})).toHaveText('0');await page.getByLabel('ドット表示',{exact:true}).check();await expect(badge.getByRole('img',{name:'未読件数',exact:true})).toBeEmpty();
  for(const position of ['top-start','top-center','top-end','bottom-start','bottom-center','bottom-end','inline']){await page.getByLabel('Badge位置',{exact:true}).selectOption(position);await expect(badge).toHaveAttribute('data-position',position);const inside=await badge.locator('.ui-badge-value').evaluate(el=>{const a=el.getBoundingClientRect(),b=el.parentElement!.getBoundingClientRect();return a.left>=b.left-1&&a.right<=b.right+1;});expect(inside).toBe(true);}
 });

 test('Badge中心はRTL/LTRの入れ子で祖先方向に引きずられず枠内に収まる',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  const badge=page.locator('ui-badge');
  for(const parentRTL of [true,false]){
   await page.getByLabel('RTL',{exact:true}).setChecked(parentRTL);
   await expect(page.locator('main')).toHaveAttribute('dir',parentRTL?'rtl':'ltr');
   for(const direction of ['ltr','rtl']){
    await badge.evaluate((el,dir)=>el.setAttribute('dir',dir),direction);
    for(const position of ['top-center','bottom-center']){
     await page.getByLabel('Badge位置',{exact:true}).selectOption(position);
     await expect(badge).toHaveAttribute('data-position',position);
     const geometry=await badge.locator('.ui-badge-value').evaluate(el=>{
      const value=el.getBoundingClientRect(),host=el.parentElement!.getBoundingClientRect();
      return {
       offset:(value.left+value.right-host.left-host.right)/2,
       top:value.top-host.top,bottom:value.bottom-host.bottom,
       inside:value.left>=Math.max(host.left,0)-1&&value.right<=Math.min(host.right,innerWidth)+1
        &&value.top>=host.top-1&&value.bottom<=host.bottom+1,
      };
     });
     expect(Math.abs(geometry.offset)).toBeLessThan(1);
     expect(Math.abs(position==='top-center'?geometry.top:geometry.bottom)).toBeLessThan(1);
     expect(geometry.inside).toBe(true);
    }
   }
  }
 });

 if (profile === 'guided') test('Tagは別々の選択/削除操作、無効/処理中、削除先のfocusを保つ',async({page})=>{
  const tag=page.locator('ui-chip');const choose=tag.getByRole('button',{name:'総務',exact:true});await choose.focus();await choose.press('Enter');await expect(choose).toHaveAttribute('aria-pressed','true');await expect(page.getByTestId('tag-result')).toHaveText('選択 true / 削除 0');await expect(tag.locator('ui-icon svg')).toHaveCount(2);
  await externalCheckbox(page.getByLabel('タグを無効',{exact:true}),true);await expect(tag).toBeFocused();await expect(choose).toBeDisabled();await externalCheckbox(page.getByLabel('タグを無効',{exact:true}),false);await choose.focus();await externalCheckbox(page.getByLabel('タグを処理中',{exact:true}),true);await expect(tag).toBeFocused();await expect(tag).toContainText('処理中');await externalCheckbox(page.getByLabel('タグを処理中',{exact:true}),false);
  await choose.focus();await externalCheckbox(page.getByLabel('タグを選択可能',{exact:true}),false);await expect(choose).toHaveCount(0);await expect(tag).toBeFocused();await expect(tag).toContainText('総務');await externalCheckbox(page.getByLabel('タグを選択可能',{exact:true}),true);
  const remove=tag.getByRole('button',{name:'総務を削除',exact:true});await remove.focus();await externalCheckbox(page.getByLabel('タグを削除可能',{exact:true}),false);await expect(remove).toHaveCount(0);await expect(tag).toBeFocused();await externalCheckbox(page.getByLabel('タグを削除可能',{exact:true}),true);await remove.focus();await remove.press('Enter');await expect(tag).toHaveCount(0);await expect(page.getByRole('button',{name:'タグを戻す',exact:true})).toBeFocused();await expect(page.getByTestId('tag-result')).toHaveText('選択 true / 削除 1');await page.getByRole('button',{name:'タグを戻す',exact:true}).press('Enter');await expect(tag.getByRole('button',{name:'総務',exact:true})).toHaveAttribute('aria-pressed','true');
 });

 test('Avatarは画像失敗を代替し、変更後の画像/サイズ/形状を描画する',async({page})=>{
  const avatar=page.getByTestId('avatar');await expect(avatar.getByRole('img',{name:'申請の担当者 山田 太郎',exact:true})).toHaveText('山太');await page.getByLabel('担当者の画像',{exact:true}).selectOption('bad');await expect(page.getByTestId('avatar-result')).toHaveText('画像失敗 1');await expect(avatar.locator('img')).toHaveCount(0);await page.getByLabel('担当者の画像',{exact:true}).selectOption('good');await expect(avatar.locator('img')).toBeVisible();expect(await avatar.locator('img').evaluate(el=>(el as HTMLImageElement).complete&&(el as HTMLImageElement).naturalWidth>0)).toBe(true);
  const base=profile==='guided'?64:48;expect(await avatar.evaluate(el=>el.getBoundingClientRect().width)).toBe(base);await page.getByLabel('Avatarサイズ',{exact:true}).selectOption('small');expect(await avatar.evaluate(el=>el.getBoundingClientRect().width)).toBe(base*.75);await page.getByLabel('Avatarサイズ',{exact:true}).selectOption('large');expect(await avatar.evaluate(el=>el.getBoundingClientRect().width)).toBe(base*1.25);await page.getByLabel('四角のAvatar',{exact:true}).check();await expect(avatar).toHaveAttribute('data-shape','square');await page.getByLabel('担当者の画像',{exact:true}).selectOption('none');await expect(avatar.getByRole('img')).toHaveText('山太');
 });

 if (profile === 'guided') test('AvatarGroupの超過一覧はkeyboardで開閉し、上限変更で消える操作のfocusを保つ',async({page})=>{
  const group=page.getByRole('group',{name:'確認担当者',exact:true}),summary=group.locator('summary');await expect(group.locator(':scope > .ui-avatars ui-avatar')).toHaveCount(2);await summary.focus();await summary.press('Enter');await expect(group.getByText('森 あきら',{exact:true})).toBeVisible();await expect(group.getByText('伊藤 直子',{exact:true})).toBeVisible();await summary.press('Enter');await expect(group.getByText('森 あきら',{exact:true})).toBeHidden();await summary.focus();await externalInput(page.getByLabel('Avatar表示上限',{exact:true}),'4');await expect(summary).toHaveCount(0);await expect(group).toBeFocused();await expect(group.locator(':scope > .ui-avatars ui-avatar')).toHaveCount(4);
  const outside=page.getByRole('textbox',{name:'説明につながる入力',exact:true});await outside.focus();await externalInput(page.getByLabel('Avatar表示上限',{exact:true}),'2');await expect(outside).toBeFocused();
 });

 test('Avatarの全サイズで拡大した代替文字が1行で枠内に収まる',async({page})=>{
  await page.setViewportSize({width:320,height:800});await page.evaluate(()=>document.documentElement.style.fontSize='200%');await page.getByLabel('RTL',{exact:true}).check();const avatar=page.getByTestId('avatar');for(const [name,initials] of [['山田 太郎','山太'],['ß ß','SSSS'],['👩🏽‍💻💼担当','👩🏽‍💻💼']]){await page.getByLabel('担当者名',{exact:true}).fill(name);for(const size of ['small','medium','large']){await page.getByLabel('Avatarサイズ',{exact:true}).selectOption(size);const fallback=avatar.locator('.ui-avatar-fallback');await expect(fallback).toHaveText(initials);await expect(fallback).toHaveCSS('white-space','nowrap');await expect(fallback).toHaveCSS('line-height',await fallback.evaluate(el=>getComputedStyle(el).fontSize));const bounds=await fallback.evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);const text=range.getBoundingClientRect(),frame=el.parentElement!.getBoundingClientRect();return {inside:text.left>=frame.left&&text.right<=frame.right&&text.top>=frame.top&&text.bottom<=frame.bottom};});expect(bounds.inside).toBe(true);}}await page.getByLabel('担当者名',{exact:true}).fill('山田 太郎');await expect(avatar.getByRole('img',{name:'申請の担当者 山田 太郎',exact:true})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 });

 test('Descriptionsはnativeの項目/値、欠損/空/0/false、列とtyped templateを扱う',async({page})=>{
  const descriptions=page.locator('ui-descriptions');await expect(descriptions.locator('dl')).toHaveAttribute('aria-label','申請の値');await expect(descriptions.locator('dt')).toHaveCount(4);await expect(descriptions.locator('dd')).toHaveText(['0','false','空の文字列','未取得']);await page.getByLabel('項目列数',{exact:true}).selectOption('3');expect(await descriptions.locator('dl').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(3);await page.getByLabel('項目を横に配置',{exact:true}).check();await expect(descriptions.locator('dl')).toHaveAttribute('data-direction','horizontal');await page.getByLabel('項目テンプレート',{exact:true}).check();await expect(descriptions.locator('dd strong')).toHaveText(['0件=0','未選択=false','空の値=','未取得の値=未取得']);
 });

 if (profile === 'guided') {
  test('Statisticの書式/単位/増減は0と未取得と比較不能を区別する',async({page})=>{
   const metric=page.locator('ui-metric-card');await expect(metric).toContainText('1,250 件');await expect(metric).toContainText('前回: 1,000');await expect(metric).toContainText('増減: +250');await page.getByLabel('増減を百分率で表示',{exact:true}).check();await expect(metric).toContainText('増減: +25%');await page.getByLabel('比較値',{exact:true}).fill('0');await expect(metric).toContainText('比較できません');await page.getByLabel('統計値',{exact:true}).fill('0');await expect(metric.locator('.ui-metric-value')).toHaveText('0 件');await page.getByLabel('統計値が未取得',{exact:true}).check();await expect(metric.locator('.ui-metric-value')).toHaveText('未取得');await page.getByLabel('統計値が未取得',{exact:true}).uncheck();await page.getByLabel('統計値',{exact:true}).fill('1250.5');await page.getByLabel('表示言語',{exact:true}).selectOption('de-DE');await expect(metric).toContainText('1.250,5 件');await page.getByLabel('数値表示',{exact:true}).selectOption('currency');await expect(metric).toContainText('¥');
  });

  test('Meterはnative範囲/区分/optimumと未知値を実表示する',async({page})=>{
   const meter=page.getByRole('meter',{name:'保存容量',exact:true});await expect(meter).toHaveAttribute('min','0');await expect(meter).toHaveAttribute('max','100');await expect(meter).toHaveAttribute('low','20');await expect(meter).toHaveAttribute('high','80');await expect(meter).toHaveAttribute('optimum','40');await expect(meter).toHaveAttribute('aria-valuetext','45 MB');await page.getByLabel('計測値',{exact:true}).fill('0');await expect(meter).toHaveAttribute('aria-valuetext','0 MB');await page.getByLabel('計測値が未取得',{exact:true}).check();await expect(meter).toHaveCount(0);await expect(page.locator('ui-meter').first()).toContainText('保存容量未取得');const group=page.getByRole('group',{name:'容量の区分',exact:true});await expect(group).toContainText('取得済み 50 / 100 未取得 1件');await expect(group.getByRole('meter')).toHaveCount(2);await expect(group.locator('.ui-meter-segments')).toHaveAttribute('aria-hidden','true');await page.getByLabel('計測値が未取得',{exact:true}).uncheck();await expect(group.getByRole('meter')).toHaveCount(3);await expect(group).toContainText('取得済み 60 / 100');
  });

  test('小数区分の0.1+0.2は上限0.3へ収まり、合計/上限/値のlocaleが一致する',async({page})=>{
   await page.getByLabel('小数の区分を表示',{exact:true}).check();const group=page.getByRole('group',{name:'容量の区分',exact:true});await expect(group).toContainText('取得済み 0.3 / 0.3');await expect(group.getByRole('meter',{name:'小数区分A',exact:true})).toHaveAttribute('aria-valuetext','0.1 MB');await expect(group.getByRole('meter',{name:'小数区分B',exact:true})).toHaveAttribute('aria-valuetext','0.2 MB');await page.getByLabel('表示言語',{exact:true}).selectOption('de-DE');await expect(group).toContainText('取得済み 0,3 / 0,3');await expect(group.getByRole('meter',{name:'小数区分A',exact:true})).toHaveAttribute('aria-valuetext','0,1 MB');await expect(group).toContainText('0,2 MB / 0,3');
  });
 }

 test('RTLでも不均等な現在値/単位/上限と合計/上限の描画順を隔離する',async({page})=>{
  await page.getByLabel('RTL',{exact:true}).check();const meter=page.locator('ui-meter').first(),group=page.getByRole('group',{name:'容量の区分',exact:true});await expect(meter.locator('.ui-meter-value')).toHaveText('45 MB / 100');await expect(group.locator('.ui-meter-total')).toHaveText('60 / 100');
  for(const narrow of [false,true]){if(narrow){await page.setViewportSize({width:320,height:800});await page.evaluate(()=>document.documentElement.style.fontSize='200%');}for(const ratio of [meter.locator('.ui-meter-value'),group.locator('.ui-meter-total')]){await expect(ratio).toHaveCSS('direction','ltr');await expect(ratio).toHaveCSS('unicode-bidi','isolate');const boxes=await ratio.locator(':scope > span').evaluateAll(elements=>elements.map(el=>{const r=el.getBoundingClientRect();return {left:r.left,top:r.top};}));expect(boxes[0].top).toBeLessThanOrEqual(boxes[1].top);if(Math.abs(boxes[0].top-boxes[1].top)<1)expect(boxes[0].left).toBeLessThan(boxes[1].left);}}
  await page.getByLabel('小数の区分を表示',{exact:true}).check();await page.getByLabel('表示言語',{exact:true}).selectOption('de-DE');await expect(group.locator('.ui-meter-value').first()).toHaveText('0,1 MB / 0,3');await expect(group.locator('.ui-meter-value > bdi').first()).toHaveCSS('unicode-bidi','isolate');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 });

 test('補助説明/native kbd/全文展開は内容を保持し、動的消去のfocusを保つ',async({page})=>{
  await expect(page.getByRole('textbox',{name:'説明につながる入力',exact:true})).toHaveAttribute('aria-describedby','field-help');await expect(page.locator('#field-help')).toContainText('未取得の情報');await expect(page.getByRole('img',{name:'CommandとEnter',exact:true})).toBeVisible();await expect(page.locator('ui-shortcut-hint kbd')).toHaveText(['⌘','Enter']);await expect(page.locator('code[uiInlineCode]')).toHaveText('value === null');
  const read=page.locator('ui-read-more'),more=read.getByRole('button',{name:'全文を表示',exact:true});await expect(more).toBeVisible();const original=await read.locator('#read-content').textContent();const before=await read.locator('#read-content').evaluate(el=>el.clientHeight);await more.focus();await more.press('Enter');const less=read.getByRole('button',{name:'折り畳む',exact:true});await expect(less).toHaveAttribute('aria-expanded','true');expect(await read.locator('#read-content').evaluate(el=>el.clientHeight)).toBeGreaterThan(before);await expect(read.locator('#read-content')).toHaveText(original!);await less.press('Enter');await expect(more).toHaveAttribute('aria-expanded','false');await more.focus();await externalInput(page.getByLabel('長文内容',{exact:true}),'短い説明');await expect(more).toHaveCount(0);await expect(read).toBeFocused();await expect(read.locator('#read-content')).toHaveText('短い説明');
 });

 test('CodeBlockは安全な原文/整形/行番号/局所scrollと実Clipboardを扱う',async({page})=>{
  await page.context().grantPermissions(['clipboard-read','clipboard-write']);const block=page.locator('ui-code-block'),code=block.locator('pre code');await expect(code).toHaveClass('language-json');await expect(code).toContainText('"value": -0,');await expect(code).toContainText('"value": 1e999');await expect(code).toContainText('<script>unsafe</script>');await expect(code.locator('script')).toHaveCount(0);expect(await block.locator('.ui-code-numbers').evaluateAll(elements=>elements.every(el=>el.getAttribute('aria-hidden')==='true'))).toBe(true);await page.getByRole('button',{name:'コードをコピー',exact:true}).click();await expect(block.locator('ui-copy-button').getByRole('status')).toHaveText('コピーしました。');expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe((await code.locator('.ui-code-text').allTextContents()).join('\n'));await expect(page.getByTestId('copy-result')).toHaveText('成功 1 / 失敗 0');
  const raw='const text = "'+'long-value'.repeat(80)+'";';await page.getByLabel('コード内容',{exact:true}).fill(raw);await page.getByLabel('JSONを整形',{exact:true}).uncheck();await page.getByLabel('行番号を表示',{exact:true}).uncheck();await page.getByLabel('コードを折り返す',{exact:true}).uncheck();await expect(code).toHaveText(raw);await expect(block.locator('.ui-code-numbers')).toHaveCount(0);const region=page.getByRole('region',{name:'申請のコード',exact:true});await region.focus();await region.press('End');expect(await region.evaluate(el=>el.scrollWidth>el.clientWidth)).toBe(true);await expect(region).toBeFocused();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 });

 if (profile === 'guided') test('不正JSONとコピー拒否は原文を保持し、再試行でき結果表示は時間で消える',async({page})=>{
  await page.context().grantPermissions(['clipboard-read','clipboard-write']);await page.clock.install({time:new Date('2026-10-05T12:00:00Z')});await page.clock.pauseAt(new Date('2026-10-05T12:00:01Z'));const input=page.getByLabel('コード内容',{exact:true});await input.fill('{broken}');await page.clock.runFor(20);const block=page.locator('ui-code-block');await expect(block.locator('.ui-code-error')).toContainText('原文を表示');await expect(block.locator('pre code .ui-code-text')).toHaveText('{broken}');await page.getByLabel('コピーを拒否',{exact:true}).check();await page.getByRole('button',{name:'コードをコピー',exact:true}).click();await page.clock.runFor(20);const status=block.locator('ui-copy-button').getByRole('status');await expect(status).toContainText('コピーできませんでした');await expect(input).toHaveValue('{broken}');await expect(page.getByTestId('copy-result')).toHaveText('成功 0 / 失敗 1');await page.getByLabel('コピーを拒否',{exact:true}).uncheck();await page.getByRole('button',{name:'コードをコピー',exact:true}).click();await page.clock.runFor(20);await expect(status).toHaveText('コピーしました。');expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe('{broken}');await page.clock.runFor(2900);await expect(status).toHaveText('コピーしました。');await page.clock.runFor(200);await expect(status).toBeEmpty();
 });

 test('折返したsource lineは1つの行番号に対応し、空行も番号と行高を保つ',async({page})=>{
  await page.setViewportSize({width:320,height:800});await page.evaluate(()=>document.documentElement.style.fontSize='200%');await page.getByLabel('RTL',{exact:true}).check();const raw='first '+('long-source-'.repeat(14))+'\n\nlast';await page.getByLabel('コード内容',{exact:true}).fill(raw);await page.getByLabel('JSONを整形',{exact:true}).uncheck();const block=page.locator('ui-code-block'),rows=block.locator('.ui-code-line');await expect(rows).toHaveCount(3);await expect(block.locator('.ui-code-numbers')).toHaveText(['1','2','3']);await expect(block.locator('pre')).toHaveAttribute('dir','ltr');expect((await block.locator('.ui-code-text').allTextContents()).join('\n')).toBe(raw);
  const positions=await rows.evaluateAll(elements=>elements.map(el=>{const n=el.querySelector('.ui-code-numbers')!.getBoundingClientRect(),t=el.querySelector('.ui-code-text')!.getBoundingClientRect(),r=el.getBoundingClientRect();return {numberTop:n.top,textTop:t.top,numberHeight:n.height,textHeight:t.height,top:r.top,bottom:r.bottom,height:r.height};}));expect(positions[0].textHeight).toBeGreaterThan(positions[0].numberHeight*2);for(const row of positions)expect(Math.abs(row.numberTop-row.textTop)).toBeLessThan(1);expect(positions[1].height).toBeGreaterThan(0);expect(positions[1].top).toBeGreaterThanOrEqual(positions[0].bottom-1);expect(positions[2].top).toBeGreaterThanOrEqual(positions[1].bottom-1);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 });

 if (profile === 'guided') {
  test('コピー操作の外部非表示は内側のfocusだけをコード領域へ移す',async({page})=>{
   const copy=page.getByRole('button',{name:'コードをコピー',exact:true}),region=page.getByRole('region',{name:'申請のコード',exact:true});await copy.focus();await externalCheckbox(page.getByLabel('コピー操作を表示',{exact:true}),false);await expect(copy).toHaveCount(0);await expect(region).toBeFocused();await externalCheckbox(page.getByLabel('コピー操作を表示',{exact:true}),true);const input=page.getByLabel('コード内容',{exact:true});await input.focus();await externalCheckbox(page.getByLabel('コピー操作を表示',{exact:true}),false);await expect(input).toBeFocused();
  });

  test('コピーの応答待ちでは操作内へfocusを保持し、完了後に自前buttonへ復帰する',async({page})=>{
   await page.context().grantPermissions(['clipboard-read','clipboard-write']);await page.clock.install({time:new Date('2026-10-05T12:00:00Z')});await page.clock.pauseAt(new Date('2026-10-05T12:00:01Z'));await page.getByLabel('コピーの応答を待つ',{exact:true}).check();const copy=page.locator('ui-code-block ui-copy-button'),button=copy.getByRole('button');await button.focus();await button.press('Enter');await page.clock.runFor(20);await expect(copy).toBeFocused();await expect(button).toBeDisabled();await page.clock.runFor(1100);await page.evaluate(()=>navigator.clipboard.readText());await page.clock.runFor(40);await expect(copy.getByRole('status')).toHaveText('コピーしました。');await expect(button).toBeFocused();await expect(page.getByTestId('copy-result')).toHaveText('成功 1 / 失敗 0');
  });

  test('応答待ちcopyを除去してもregionへfocusが戻り、破棄後の出力を抑止し外側focusを奪わない',async({page})=>{
   await page.context().grantPermissions(['clipboard-read','clipboard-write']);await page.clock.install({time:new Date('2026-10-05T12:00:00Z')});await page.clock.pauseAt(new Date('2026-10-05T12:00:01Z'));await page.getByLabel('コピーの応答を待つ',{exact:true}).check();const copy=page.locator('ui-code-block ui-copy-button'),button=copy.getByRole('button'),region=page.getByRole('region',{name:'申請のコード',exact:true}),toggle=page.getByLabel('コピー操作を表示',{exact:true});await button.focus();await button.press('Enter');await page.clock.runFor(20);await expect(copy).toBeFocused();await externalCheckbox(toggle,false);await page.clock.runFor(20);await expect(copy).toHaveCount(0);await expect(region).toBeFocused();await page.clock.runFor(1100);await page.evaluate(()=>navigator.clipboard.readText());await page.clock.runFor(40);await expect(page.getByTestId('copy-result')).toHaveText('成功 0 / 失敗 0');
   await externalCheckbox(toggle,true);await page.clock.runFor(20);await button.focus();await button.press('Enter');await page.clock.runFor(20);const outside=page.getByRole('textbox',{name:'説明につながる入力',exact:true});await outside.focus();await page.clock.runFor(1100);await page.evaluate(()=>navigator.clipboard.readText());await page.clock.runFor(40);await expect(outside).toBeFocused();await expect(page.getByTestId('copy-result')).toHaveText('成功 1 / 失敗 0');await externalCheckbox(toggle,false);await page.clock.runFor(20);await expect(outside).toBeFocused();
  });
 }

 test('Watermarkはnative pattern/位置/濃度を描画し、下の入力とkeyboard操作を遮らない',async({page})=>{
  const watermark=page.locator('ui-watermark'),layer=watermark.locator('.ui-watermark-layer');await expect(layer).toHaveAttribute('aria-hidden','true');await expect(layer).toHaveCSS('pointer-events','none');await expect(layer).toHaveCSS('opacity','0.12');const pattern=watermark.locator('pattern');await expect(pattern).toHaveAttribute('width','256');await expect(pattern).toHaveAttribute('height',profile==='guided'?'128':'96');const ownPatternId=await pattern.getAttribute('id');expect(ownPatternId).toMatch(/^watermark-pattern-/);await expect(watermark.locator('rect')).toHaveAttribute('fill',`url(#${ownPatternId})`);
  const draft=page.getByRole('textbox',{name:'透かし内の入力',exact:true});await draft.fill('保持する入力');await page.getByRole('button',{name:'透かし内の操作',exact:true}).click();await expect(page.getByTestId('watermark-result')).toHaveText('操作 1');await page.getByRole('button',{name:'透かし内の操作',exact:true}).press('Enter');await expect(page.getByTestId('watermark-result')).toHaveText('操作 2');await page.getByLabel('透かしを繰り返す',{exact:true}).uncheck();await expect(pattern).toHaveCount(0);await expect(watermark.locator('.ui-watermark-single')).toHaveText('確認用');for(const position of ['top-start','center','bottom-end']){await page.getByLabel('透かし位置',{exact:true}).selectOption(position);await expect(layer).toHaveAttribute('data-position',position);}
  const opacity=page.getByRole('slider',{name:'透かし濃度',exact:true});await opacity.focus();await opacity.press('Home');for(let index=0;index<10;index++)await opacity.press('ArrowRight');await expect(layer).toHaveCSS('opacity','0.5');await page.getByRole('button',{name:'濃度をプロファイルに戻す',exact:true}).click();await expect(layer).toHaveCSS('opacity','0.12');await expect(draft).toHaveValue('保持する入力');await page.getByLabel('透かしを繰り返す',{exact:true}).check();await page.getByLabel('プロファイル',{exact:true}).selectOption(profile==='guided'?'dense':'guided');await expect(pattern).toHaveAttribute('height',profile==='guided'?'96':'128');await expect(draft).toHaveValue('保持する入力');
 });

 test('320px/200%/RTL/reduced-motionでも全情報と操作を保持しaxe違反なし',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await expect(page.locator('main')).toHaveAttribute('dir','ltr');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),'LTR overflow').toBeLessThanOrEqual(1);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByLabel('RTL',{exact:true}).check();
  await page.getByLabel('項目列数',{exact:true}).selectOption('3');await page.getByLabel('項目を横に配置',{exact:true}).check();await page.getByLabel('意味色',{exact:true}).selectOption('warning');await expect(page.locator('main')).toHaveAttribute('dir','rtl');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);await expect(page.getByRole('button',{name:'全文を表示',exact:true})).toBeVisible();await page.getByRole('button',{name:'全文を表示',exact:true}).click();await expect(page.getByTestId('read-result')).toHaveText('全文 true');expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
  const summary=page.locator('ui-avatar-group summary');await summary.focus();await summary.press('Enter');await expect(page.getByText('森 あきら',{exact:true})).toBeVisible();await page.getByRole('button',{name:'透かし内の操作',exact:true}).click();await expect(page.getByTestId('watermark-result')).toHaveText('操作 1');expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
 });
});

for (const [width, height, scale] of [[1440, 900, 100], [360, 800, 200]]) {
  test(`コピー失敗後も同じ位置から再試行できる ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height});
    await page.goto('/catalog/display');
    await page.evaluate(size => { document.documentElement.style.fontSize = size + '%'; }, scale);
    await externalCheckbox(page.getByLabel('コピーを拒否', {exact:true}), true);
    await externalCheckbox(page.getByLabel('コピーの応答を待つ', {exact:true}), true);
    const block = page.locator('ui-code-block');
    const button = block.getByRole('button');
    const status = block.getByRole('status').filter({hasNotText:'原文'});
    await button.evaluate(el => el.scrollIntoView({block:'center'}));
    await page.evaluate(() => document.fonts.ready);
    const start = (await button.boundingBox())!;
    const x = start.x + start.width / 2;
    const y = start.y + start.height / 2;
    const checkTarget = async () => {
      const rect = (await button.boundingBox())!;
      expect(Math.abs(rect.x - start.x)).toBeLessThan(1);
      expect(Math.abs(rect.y - start.y)).toBeLessThan(1);
      expect(Math.abs(rect.width - start.width)).toBeLessThan(1);
      expect(await button.evaluate((el, point) => el.contains(document.elementFromPoint(...point)), [x,y] as const)).toBe(true);
    };
    await page.mouse.click(x, y);
    await expect(button).toHaveAttribute('aria-busy','true');
    await checkTarget();
    await expect(status).toContainText('コピーできませんでした');
    await expect(button).toBeFocused();
    await checkTarget();
    expect(await status.evaluate(el =>
      el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight
    )).toBe(true);
    const feedback = (await status.boundingBox())!;
    const viewport = (await block.getByRole('region').boundingBox())!;
    expect(feedback.y + feedback.height).toBeLessThanOrEqual(viewport.y);
    await page.mouse.click(x, y);
    await expect(page.getByTestId('copy-result')).toContainText('失敗 2');
    await externalCheckbox(page.getByLabel('コピーの応答を待つ', {exact:true}), false);
    await button.press('Enter');
    await expect(page.getByTestId('copy-result')).toContainText('失敗 3');
    await expect(status).toBeEmpty();
    await checkTarget();
  });
}
