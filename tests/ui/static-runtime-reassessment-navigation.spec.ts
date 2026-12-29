import {type Locator,type Page} from '@playwright/test';
import {test,expect,contexts,ready as runtimeReady,environment,settle,create,host,update,destroy,record,type Context} from './css-override-test';
const changed=(c:Context)=>({...c,profile:c.profile==='guided'?'dense':'guided',width:c.width===1280?320:1280,font:c.font==='100%'?'200%':'100%',dir:c.dir==='ltr'?'rtl':'ltr',motion:c.motion==='reduce'?'no-preference':'reduce'} as Context);
async function nativeTrace(page:Page){await page.evaluate(()=>{const events:unknown[]=[];(window as any).__navigationNative=events;document.addEventListener('keydown',event=>events.push({type:'key',key:event.key,trusted:event.isTrusted,tag:(event.target as Element)?.tagName,id:(event.target as Element)?.id}),true);document.addEventListener('wheel',event=>events.push({type:'wheel',delta:event.deltaY,trusted:event.isTrusted,tag:(event.target as Element)?.tagName}),{capture:true,passive:true});});}
async function finishNative(page:Page,label:string){const events=await page.evaluate(()=>(window as any).__navigationNative as {type:string;trusted:boolean}[]);expect(events.filter(e=>e.type==='key').length).toBeGreaterThan(0);expect(events.every(e=>e.trusted)).toBe(true);await record(label+'-native-events',events);}
async function catalogEnvironment(page:Page,c:Context){await environment(page,c);await page.locator('main').evaluate((el,c)=>{(el as HTMLElement).style.padding='var(--ui-space-page)';el.setAttribute('dir',c.dir);},c);await settle(page);}
async function openCatalog(page:Page,url:string,c:Context){await page.goto(url);await expect(page.locator('main')).toBeVisible();await catalogEnvironment(page,c);await nativeTrace(page);}
async function ready(page:Page,c:Context){await runtimeReady(page,c);await page.locator('#runtime-slot').evaluate(el=>{const e=el as HTMLElement;e.style.padding='calc(var(--ui-border-focus) + var(--ui-border-focus-offset))';e.style.boxSizing='border-box';});await nativeTrace(page);}
// macOS WebKit includes links and buttons in native focus traversal with Option+Tab.
function tabKey(page:Page,backwards=false){
 const option=process.platform==='darwin'&&page.context().browser()?.browserType().name()==='webkit'?'Alt+':'';
 return option+(backwards?'Shift+Tab':'Tab');
}
/** Native Tab from the immediately preceding actual tab stop, scoped to a native modal when present. */
async function nativeEntry(page:Page,target:Locator){
 await target.scrollIntoViewIfNeeded();const previous=await target.evaluate(node=>{const el=node as HTMLElement,scope=el.closest('dialog:modal')??el.ownerDocument,all=[...scope.querySelectorAll<HTMLElement>('a[href],button,input,select,textarea,summary,[tabindex]')].filter(e=>e.tabIndex>=0&&!e.matches(':disabled')&&!e.closest('[hidden],[inert]')&&e.checkVisibility()),index=all.indexOf(el);if(index>0){all[index-1]!.focus();return true;}el.focus();return false;});
 await page.keyboard.press(tabKey(page));
 if(!previous)await page.keyboard.press(tabKey(page,true));
 // A scrolling landmark can be a native stop before its first link even without tabindex.
 else if(await target.evaluate(node=>{
  const nav=node.closest('ui-anchor-navigation > nav');
  return nav!==null && node===nav.querySelector('a') && nav===node.ownerDocument.activeElement
   && !nav.hasAttribute('tabindex') && nav.scrollHeight>nav.clientHeight
   && ['auto','scroll'].includes(getComputedStyle(nav).overflowY);
 }))await page.keyboard.press(tabKey(page));
 await expect(target).toBeFocused();
 await expect.poll(()=>target.evaluate(e=>e.matches(':focus-visible'))).toBe(true);
}
async function focusMetric(target:Locator){return target.evaluate(node=>{const el=node as HTMLElement,r=el.getBoundingClientRect(),s=getComputedStyle(el),width=parseFloat(s.outlineWidth)||0,offset=parseFloat(s.outlineOffset)||0,extent=Math.max(0,width+offset),ring={left:r.left-extent,right:r.right+extent,top:r.top-extent,bottom:r.bottom+extent},clip={left:0,right:innerWidth,top:0,bottom:innerHeight},ancestors=[];for(let p=el.parentElement;p;p=p.parentElement){const style=getComputedStyle(p),b=p.getBoundingClientRect(),x=/auto|scroll|hidden|clip/.test(style.overflowX),y=/auto|scroll|hidden|clip/.test(style.overflowY);if(x){clip.left=Math.max(clip.left,b.left+p.clientLeft);clip.right=Math.min(clip.right,b.left+p.clientLeft+p.clientWidth);}if(y){clip.top=Math.max(clip.top,b.top+p.clientTop);clip.bottom=Math.min(clip.bottom,b.top+p.clientTop+p.clientHeight);}if(x||y)ancestors.push({tag:p.tagName,class:p.className,x,y});}const inset=Math.min(r.width/2,r.height/2,Math.max(3,...[s.borderTopLeftRadius,s.borderTopRightRadius,s.borderBottomLeftRadius,s.borderBottomRightRadius].map(v=>parseFloat(v)||0))),hits=[r.left+inset,(r.left+r.right)/2,r.right-inset].flatMap(x=>[r.top+inset,(r.top+r.bottom)/2,r.bottom-inset].map(y=>{const top=document.elementFromPoint(x,y);return top===el||!!top&&el.contains(top);}));return {rect:r.toJSON(),width,offset,style:s.outlineStyle,focusVisible:el.matches(':focus-visible'),ring,clip,ancestors,hits,pass:width>0&&s.outlineStyle!=='none'&&el.matches(':focus-visible')&&ring.left>=clip.left-1&&ring.right<=clip.right+1&&ring.top>=clip.top-1&&ring.bottom<=clip.bottom+1&&hits.every(Boolean)};});}
async function focusCheck(target:Locator,label:string){try{await expect.poll(async()=>(await focusMetric(target)).pass,{message:label+': complete native focus ring and nine hit points'}).toBe(true);}finally{await record(label,await focusMetric(target));}}
async function checkResizeHandle(handle:Locator,label:string){
 await focusCheck(handle,label);
 const target=await handle.evaluate(el=>{
  const {width,height,left,bottom}=el.getBoundingClientRect();
  // The scroll region can intercept the bottom of a still visible handle.
  const bottomHit=el.ownerDocument.elementFromPoint(left+width/2,bottom-1);
  return {width,height,reachesHandle:bottomHit!==null&&el.contains(bottomHit)};
 });
 expect(target.width,label).toBeGreaterThanOrEqual(44);
 expect(target.height,label).toBeGreaterThanOrEqual(44);
 expect(target.reachesHandle,label).toBe(true);
}
/** Every nonempty text node contributes its own Range lines; visible here means all effective ancestor clips plus hit. */
async function checkWrappedFocus(page:Page,buttons:Locator,context:Context,label:string){
 // Move a fraction of the next action into view. The browser may leave it clipped on focus.
 const next=buttons.nth(1);
 await page.keyboard.press('Home');
 await expect(buttons.first()).toBeFocused();
 await next.evaluate(button=>{
  const rect=button.getBoundingClientRect();
  window.scrollBy({top:rect.top+rect.height/3-innerHeight,behavior:'instant'});
 });
 await settle(page);
 expect(await next.evaluate(button=>{
  const rect=button.getBoundingClientRect();
  return rect.top<innerHeight && rect.bottom>innerHeight;
 }),label+' starts partly visible').toBe(true);
 await page.keyboard.press(context.dir==='rtl'?'ArrowLeft':'ArrowRight');
 await expect(next).toBeFocused();
 await focusCheck(next,label);
 await completeText(next,label+'-text');
 await page.keyboard.press('Home');
 await expect(buttons.first()).toBeFocused();
}
async function checkOverflowFocus(page:Page,toolbar:Locator,label:string){
 const width=page.getByLabel('操作帯の幅',{exact:true});
 const first=toolbar.getByRole('button',{name:'最新の申請を取得',exact:true});
 const more=toolbar.getByRole('button',{name:'その他の操作',exact:true});
 const resize=async(value:'1000'|'160')=>{
  // Apply a host resize without moving focus into the width control.
  await width.evaluate((node,value)=>{
   (node as HTMLSelectElement).value=value;
   node.dispatchEvent(new Event('change',{bubbles:true}));
  },value);
  await settle(page);
 };
 await resize('1000');
 await expect(first).toBeVisible();
 await nativeEntry(page,first);
 // The trigger may wrap onto a second line even when the original action fits.
 await first.evaluate(node=>{
  const rect=node.getBoundingClientRect();
  window.scrollBy({top:rect.bottom-innerHeight+16,behavior:'instant'});
 });
 await settle(page);
 await focusCheck(first,label+'-wide');
 await resize('160');
 await expect(more).toBeFocused();
 await focusCheck(more,label+'-collapsed');
 await completeText(more,label+'-collapsed-text');
 await resize('1000');
 await expect(first).toBeFocused();
 await focusCheck(first,label+'-restored');
}
async function textMetric(target:Locator){return target.evaluate(el=>{const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),parts=[];let node:Node|null;while((node=walker.nextNode())){if(!node.textContent?.trim()||node.parentElement?.closest('[aria-hidden=true]'))continue;const range=document.createRange();range.selectNodeContents(node);const clip={left:0,right:innerWidth,top:0,bottom:innerHeight};for(let p=node.parentElement;p;p=p.parentElement){const s=getComputedStyle(p),r=p.getBoundingClientRect();if(/auto|scroll|hidden|clip/.test(s.overflowX)){clip.left=Math.max(clip.left,r.left+p.clientLeft);clip.right=Math.min(clip.right,r.left+p.clientLeft+p.clientWidth);}if(/auto|scroll|hidden|clip/.test(s.overflowY)){clip.top=Math.max(clip.top,r.top+p.clientTop);clip.bottom=Math.min(clip.bottom,r.top+p.clientTop+p.clientHeight);}}const parent=node.parentElement!;parts.push({text:node.textContent,lines:[...range.getClientRects()].filter(r=>r.width>0&&r.height>0).map((r,index)=>{const hit=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);return {index,rect:r.toJSON(),clip,inside:r.left>=clip.left-1&&r.right<=clip.right+1&&r.top>=clip.top-1&&r.bottom<=clip.bottom+1&&!!hit&&(parent===hit||parent.contains(hit))};})});}return parts;});}
async function completeText(target:Locator,label:string,required=true){const parts=await textMetric(target);expect(parts.length,'nonempty text nodes').toBeGreaterThan(0);expect(parts.every(p=>p.lines.length>0),'each nonempty text node has actual Range lines').toBe(true);await record(label,{required,parts,allVisible:parts.every(p=>p.lines.every(l=>l.inside))});if(required)expect(parts.every(p=>p.lines.every(l=>l.inside)),label+': each full text line fits its clips and is not occluded').toBe(true);}
async function allErrorLines(page:Page,error:Locator,label:string){
 const plan=await textMetric(error);expect(plan.length).toBeGreaterThan(0);expect(plan.every(p=>p.lines.length>0)).toBe(true);const expected=plan.flatMap((p,i)=>p.lines.map(l=>i+':'+l.index));expect(expected.length).toBeGreaterThan(0);const reached=new Set<string>(),frames:unknown[]=[];
 await error.evaluate(el=>{document.querySelector('[data-nav-scrollport]')?.removeAttribute('data-nav-scrollport');let scroll:HTMLElement|null=null;for(let n:HTMLElement|null=el as HTMLElement;n;n=n.parentElement){const s=getComputedStyle(n);if(/auto|scroll/.test(s.overflowY)&&n.scrollHeight>n.clientHeight+1){scroll=n;break;}}(scroll??el).setAttribute('data-nav-scrollport','');});const scroller=page.locator('[data-nav-scrollport]');
 const wheel=async(delta:number)=>{const point=await scroller.evaluate(el=>{const r=el.getBoundingClientRect();return {x:Math.max(1,Math.min(innerWidth-1,(r.left+r.right)/2)),y:Math.max(1,Math.min(innerHeight-1,(r.top+r.bottom)/2)),inside:el.contains(document.elementFromPoint(Math.max(1,Math.min(innerWidth-1,(r.left+r.right)/2)),Math.max(1,Math.min(innerHeight-1,(r.top+r.bottom)/2))))};});expect(point.inside).toBe(true);await page.mouse.move(point.x,point.y);const before=await page.evaluate(()=>(window as any).__navigationNative.filter((e:any)=>e.type==='wheel').length);await page.mouse.wheel(0,delta);await expect.poll(()=>page.evaluate(()=>(window as any).__navigationNative.filter((e:any)=>e.type==='wheel').length)).toBeGreaterThan(before);await settle(page);};
 if(await scroller.evaluate(el=>el.scrollTop>0)){await wheel(-100000);await expect.poll(()=>scroller.evaluate(el=>el.scrollTop)).toBe(0);}
 const initial=await scroller.evaluate(el=>({height:el.clientHeight,total:el.scrollHeight})),maxLine=Math.max(...plan.flatMap(p=>p.lines.map(l=>l.rect.height))),step=initial.height-maxLine-8;expect(step).toBeGreaterThan(0);const budget=Math.ceil(initial.total/step)+4;
 try{for(let sample=0;sample<budget;sample++){const now=await textMetric(error);expect(now.map(p=>p.text)).toEqual(plan.map(p=>p.text));expect(now.map(p=>p.lines.length)).toEqual(plan.map(p=>p.lines.length));for(let i=0;i<now.length;i++)for(const line of now[i]!.lines)if(line.inside)reached.add(i+':'+line.index);const scroll=await scroller.evaluate(el=>({top:el.scrollTop,height:el.clientHeight,total:el.scrollHeight}));frames.push({sample,scroll,visible:now.flatMap((p,i)=>p.lines.filter(l=>l.inside).map(l=>i+':'+l.index)),reached:reached.size});if(reached.size===expected.length||scroll.top+scroll.height>=scroll.total-1)break;await wheel(step);await expect.poll(()=>scroller.evaluate(el=>el.scrollTop)).toBeGreaterThan(scroll.top);}}finally{await record(label,{plan,expected,reached:[...reached],missing:expected.filter(id=>!reached.has(id)),frames});}
 expect(expected.filter(id=>!reached.has(id)),'all nonempty error Text Range lines reached using trusted native wheel').toEqual([]);
}
async function headingSelection(page:Page,nav:Locator,linkName:string,target:Locator,label:string,local=false){
 const link=nav.getByRole('link',{name:linkName,exact:true});await nativeEntry(page,link);
 // Native Tab/focus can scroll the page. Capture independent content coordinates immediately before Enter.
 const origin=await target.evaluate((el,local)=>{const root=local?el.closest<HTMLElement>('.local-scroll'):null,r=el.getBoundingClientRect(),scroll=root?root.scrollTop:scrollY,portTop=root?root.getBoundingClientRect().top+root.clientTop:0;return {contentTop:r.top-portTop+scroll,scroll,margin:getComputedStyle(el).scrollMarginBlockStart,hash:location.hash,root:local?'local':'window'};},local);
 await link.press('Enter');await expect(target).toBeFocused();await expect(link).toHaveAttribute('aria-current','location');
 const geometry=()=>target.evaluate((el,{local,origin})=>{const root=local?el.closest<HTMLElement>('.local-scroll'):null,scroller=root??document.documentElement,rect=el.getBoundingClientRect(),portTop=root?root.getBoundingClientRect().top+root.clientTop:0,actualScroll=root?root.scrollTop:scrollY,paddingCSS=getComputedStyle(scroller).scrollPaddingBlockStart;
  // Local fixture explicitly supplies calc(10% + 12px), and its public AnchorNavigation offset is20.
  // Window move() delegates to native scrollIntoView; its native computed scroll-margin is part of the requested position.
  const padding=root?root.clientHeight*.1+12:parseFloat(paddingCSS)||0,offset=root?20:parseFloat(origin.margin)||0,maxScroll=Math.max(0,scroller.scrollHeight-scroller.clientHeight),requested=origin.contentTop-offset-padding,clamped=Math.max(0,Math.min(maxScroll,requested)),idealTop=portTop+offset+padding,expectedTop=portTop+origin.contentTop-clamped;
  return {origin,root:local?'local':'window',paddingCSS,padding,offset,actualScroll,maxScroll,requested,clamped,idealTop,expectedTop,actualTop:rect.top,topError:Math.abs(rect.top-expectedTop),scrollError:Math.abs(actualScroll-clamped),contentPositionDrift:Math.abs(rect.top-portTop+actualScroll-origin.contentTop),target:rect.toJSON(),nav:document.querySelector('.anchor-layout ui-anchor-navigation')!.getBoundingClientRect().toJSON(),margin:getComputedStyle(el).scrollMarginBlockStart,hash:location.hash};
 },{local,origin});
 try{await expect.poll(async()=>{const m=await geometry();return Math.max(m.topError,m.scrollError,m.contentPositionDrift);},{message:label+': native requested scroll is clamped to the real scroll range'}).toBeLessThanOrEqual(1);}finally{await record(label+'-reservation',await geometry());}
 await focusCheck(target,label+'-heading-focus');await completeText(target,label+'-heading-text');
 if(local)expect(await page.evaluate(()=>location.hash)).toBe(origin.hash);else expect(await page.evaluate(()=>decodeURIComponent(location.hash.slice(1)))).toBe(await target.getAttribute('id'));
}

for(const c of contexts){
 test(`reassessment navigation anchor-scroll-geometry ${c.name}: updated heading native focus reserved stacks window and local`,async({page})=>{
  await openCatalog(page,'/catalog/navigation',c);await page.getByRole('combobox',{name:'ページ内移動の固定',exact:true}).selectOption('sticky');const nav=page.getByRole('navigation',{name:'ページ内の見出し',exact:true});await headingSelection(page,nav,'確認内容へ',page.locator('#navigation-details'),'anchor-initial-'+c.name);await catalogEnvironment(page,changed(c));await headingSelection(page,nav,'承認履歴へ',page.locator('#navigation-history'),'anchor-environment-'+c.name);await page.locator('.local-scroll').evaluate(el=>(el as HTMLElement).style.scrollPaddingBlockStart='calc(10% + 12px)');await headingSelection(page,page.getByRole('navigation',{name:'領域内の見出し',exact:true}),'領域内の確認へ',page.locator('#local-second'),'anchor-local-'+c.name,true);await finishNative(page,'anchor-'+c.name);
 });
 test(`reassessment navigation palette-recovery-geometry ${c.name}: every error line query active native editor held through environment`,async({page})=>{
  await openCatalog(page,'/catalog/navigation',c);await page.getByLabel('長いコマンドエラー',{exact:true}).check();await nativeEntry(page,page.getByTestId('palette-anchor'));await page.keyboard.press('Enter');const dialog=page.locator('#catalog-palette'),search=dialog.getByRole('combobox');await search.fill('保存');await search.press('Enter');await expect(dialog).toHaveAttribute('aria-busy','true');await page.getByTestId('command-fail').click();const error=dialog.getByRole('alert');await expect(error).toContainText('エラーの末尾');await nativeEntry(page,search);const handle=await search.elementHandle();await expect(search).toHaveAttribute('aria-activedescendant','catalog-palette-command-save');await catalogEnvironment(page,changed(c));expect(await handle!.evaluate(el=>el===document.querySelector('#catalog-palette-search'))).toBe(true);await expect(search).toHaveValue('保存');await expect(search).toBeFocused();await expect(search).toHaveAttribute('aria-activedescendant','catalog-palette-command-save');await allErrorLines(page,error,'palette-all-error-lines-'+c.name);await nativeEntry(page,error);await focusCheck(error,'palette-error-ring-'+c.name);const retry=dialog.getByRole('button',{name:'選択中のコマンドを再試行',exact:true});await error.press(tabKey(page));await expect(retry).toBeFocused();await focusCheck(retry,'palette-retry-ring-'+c.name);await completeText(retry,'palette-retry-label-'+c.name);await retry.press('Enter');await expect(page.getByTestId('command-count')).toHaveText('2');await expect(search).toHaveValue('保存');await page.getByTestId('command-fail').click();
  // Observe the recovered error and bound busy state before requesting a UI close.
  await expect(dialog).toHaveAttribute('aria-busy','false');await expect(error).toContainText('エラーの末尾');await expect(search).toHaveValue('保存');await expect(search).toHaveAttribute('aria-activedescendant','catalog-palette-command-save');await search.press('Escape');await expect(dialog).toBeHidden();await finishNative(page,'palette-'+c.name);
 });
 test(`reassessment navigation side-nav-public-width ${c.name}: semantic null positive widths text and ring after environment`,async({page})=>{
  await ready(page,c);const id=await create(page,'SideNav',{navId:'reassessment-side',label:'再検証する移動先',width:null,items:[{id:'destination',label:'申請内容と承認履歴を確認する長い移動先',href:'#runtime-anchor'}]}),node=host(page,id),nav=node.locator('nav'),leaf=nav.getByRole('link');
  const check=async(width:number|null,label:string)=>{await expect.poll(()=>nav.evaluate((el,width)=>{const probe=document.createElement('div');Object.assign(probe.style,{boxSizing:'border-box',display:'block',inlineSize:width===null?'var(--ui-size-sidebar)':width+'px',maxInlineSize:'100%'});el.parentElement!.append(probe);const expected=probe.getBoundingClientRect().width,actual=el.getBoundingClientRect().width;probe.remove();return Math.abs(actual-expected);},width)).toBeLessThanOrEqual(1);await nativeEntry(page,leaf);await focusCheck(leaf,label+'-ring');await completeText(leaf,label+'-text');await record(label,await nav.evaluate(el=>({width:el.getBoundingClientRect().width,inline:(el as HTMLElement).style.inlineSize,semantic:getComputedStyle(el).getPropertyValue('--ui-size-sidebar')})));};
  await check(null,'side-null-'+c.name);await update(page,id,{width:220});await check(220,'side-positive-'+c.name);await environment(page,changed(c));await update(page,id,{width:280});await check(280,'side-environment-'+c.name);await update(page,id,{width:null});await check(null,'side-null-restored-'+c.name);await destroy(page,id);await finishNative(page,'side-'+c.name);
 });
 test(`reassessment navigation fixture-toolbar-width ${c.name}: wrap transition every action label native arrow rings environment`,async({page})=>{
  await openCatalog(page,'/catalog/actions',c);await page.getByLabel('操作帯の幅',{exact:true}).selectOption('280');const toolbar=page.getByRole('toolbar',{name:'申請の操作',exact:true});await expect(toolbar).toHaveAttribute('data-overflow','menu');await expect(toolbar.getByRole('button',{name:'その他の操作',exact:true})).toBeVisible();await page.getByLabel('退避せず折り返す',{exact:true}).check();await expect(toolbar).toHaveAttribute('data-overflow','wrap');await expect(toolbar.getByRole('button',{name:'その他の操作',exact:true})).toBeHidden();
  for(const [phase,context]of [['initial',c],['environment',changed(c)]]as const){if(phase==='environment')await catalogEnvironment(page,context);const enabled=toolbar.locator('button[data-toolbar-action]:not(:disabled)');await expect(enabled).toHaveCount(4);await nativeEntry(page,toolbar.locator('button[data-toolbar-action][tabindex="0"]'));await page.keyboard.press('Home');const visited=new Set<string>();for(let i=0;i<4;i++){const focused=toolbar.locator('button:focus');await expect(focused).toHaveCount(1);visited.add((await focused.getAttribute('data-toolbar-action'))!);await focusCheck(focused,'toolbar-'+phase+'-'+i+'-'+c.name);await completeText(focused,'toolbar-'+phase+'-text-'+i+'-'+c.name);await page.keyboard.press(context.dir==='rtl'?'ArrowLeft':'ArrowRight');}expect(visited.size).toBe(4);
   if(context.width===320)await checkWrappedFocus(page,enabled,context,'toolbar-edge-'+phase+'-'+c.name);
   await record('toolbar-wrap-'+phase+'-'+c.name,{visited:[...visited],rect:await toolbar.boundingBox()});}
  await page.getByLabel('退避せず折り返す',{exact:true}).uncheck();await expect(toolbar).toHaveAttribute('data-overflow','menu');await expect(toolbar.getByRole('button',{name:'その他の操作',exact:true})).toBeVisible();
  if(changed(c).width===1280)await checkOverflowFocus(page,toolbar,'toolbar-overflow-'+c.name);
  await finishNative(page,'toolbar-'+c.name);
 });
 test(`reassessment navigation fixture-anchor-css-lease ${c.name}: fixed static environment heading focus exact priority restoration`,async({page})=>{
  await openCatalog(page,'/catalog/navigation',c);await page.evaluate(()=>document.documentElement.style.setProperty('scroll-padding-block-start','17px','important'));const mode=page.getByRole('combobox',{name:'ページ内移動の固定',exact:true}),nav=page.getByRole('navigation',{name:'ページ内の見出し',exact:true});
  for(const position of ['sticky','fixed','static']){await mode.selectOption(position);if(position==='fixed')await catalogEnvironment(page,changed(c));await expect.poll(()=>page.locator('.anchor-layout ui-anchor-navigation').evaluate((el,position)=>{const actual=parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockStart),expected=position==='static'?17:17+Math.ceil(el.getBoundingClientRect().height);return Math.abs(actual-expected);},position)).toBeLessThanOrEqual(1);await headingSelection(page,nav,'確認内容へ',page.locator('#navigation-details'),'lease-'+position+'-'+c.name);if(position==='static')expect(await page.evaluate(()=>[document.documentElement.style.scrollPaddingBlockStart,document.documentElement.style.getPropertyPriority('scroll-padding-block-start')])).toEqual(['17px','important']);}
  await mode.selectOption('sticky');await page.evaluate(()=>document.documentElement.style.setProperty('scroll-padding-block-start','31px','important'));await mode.selectOption('static');expect(await page.evaluate(()=>[document.documentElement.style.scrollPaddingBlockStart,document.documentElement.style.getPropertyPriority('scroll-padding-block-start')])).toEqual(['31px','important']);await page.getByTestId('anchors-destroy').click();await expect(page.locator('.anchor-layout ui-anchor-navigation')).toHaveCount(0);await finishNative(page,'lease-'+c.name);
 });
 test(`reassessment navigation fixture-column-resize-width ${c.name}: original catalog native keyboard ring and full label`,async({page})=>{
  await openCatalog(page,'/catalog/tables',c);const column=page.locator('.resize-demo'),handle=column.getByRole('separator',{name:'申請名の列幅',exact:true}),caption=page.locator('#resize-caption');await nativeEntry(page,handle);
  for(const [key,width]of [['Home',80],['End',300]]as const){await handle.press(key);await expect(handle).toHaveAttribute('aria-valuenow',String(width));await expect.poll(()=>column.evaluate((el,width)=>Math.abs(el.getBoundingClientRect().width-width),width)).toBeLessThanOrEqual(1);await checkResizeHandle(handle,'resize-'+key+'-'+c.name);await completeText(caption,'resize-caption-'+key+'-'+c.name);}
  await catalogEnvironment(page,changed(c));await nativeEntry(page,handle);await handle.press(changed(c).dir==='rtl'?'ArrowRight':'ArrowLeft');await expect(handle).toHaveAttribute('aria-valuenow','290');await checkResizeHandle(handle,'resize-environment-'+c.name);await completeText(caption,'resize-environment-caption-'+c.name);await record('resize-value-'+c.name,await column.evaluate(el=>({width:el.getBoundingClientRect().width,inline:(el as HTMLElement).style.width,text:el.textContent})));await finishNative(page,'resize-'+c.name);
 });
 test(`reassessment navigation anchor-navigation-css-cascade ${c.name}: inherit invalid zero used native fallback and focus`,async({page})=>{
  await ready(page,c);const id=await page.evaluate(()=>{const api=(window as any).__runtime,slot=document.querySelector('#runtime-slot')!,target=document.createElement('h3');target.id='reassessment-css-target';target.textContent='CSS consumerを確認する移動先';slot.append(target);return api.create('AnchorNavigation',{label:'consumerの上書き',offset:20,items:Array.from({length:12},(_,i)=>({id:'item-'+i,label:'保持する移動先 '+i,target})),behavior:'auto',updateHash:false});}),node=host(page,id),nav=node.locator('nav');await node.evaluate(el=>el.parentElement!.style.setProperty('--ui-anchor-offset','47px'));
  for(const value of ['inherit','bogus-offset','0px']){await node.evaluate((el,value)=>(el as HTMLElement).style.setProperty('--ui-anchor-offset',value,'important'),value);await settle(page);const comparison=await nav.evaluate(el=>{const reference=el.cloneNode(true)as HTMLElement,box=el.getBoundingClientRect();Object.assign(reference.style,{position:'fixed',left:'-10000px',top:'0',width:box.width+'px',maxBlockSize:'calc(100dvh - var(--ui-anchor-offset))'});el.parentElement!.append(reference);const actual=getComputedStyle(el),native=getComputedStyle(reference),a=el.getBoundingClientRect(),n=reference.getBoundingClientRect();const result={property:getComputedStyle(el.parentElement!).getPropertyValue('--ui-anchor-offset').trim(),actualMax:actual.maxBlockSize,nativeMax:native.maxBlockSize,viewportHeight:innerHeight,actualHeight:a.height,nativeHeight:n.height,actualClient:el.clientHeight,nativeClient:reference.clientHeight,exceedsViewport:a.height>innerHeight,rect:a.toJSON()};reference.remove();return result;});await record('anchor-consumer-'+value+'-'+c.name,comparison);expect(comparison.actualMax).toBe(comparison.nativeMax);expect(Math.abs(comparison.actualHeight-comparison.nativeHeight)).toBeLessThanOrEqual(1);expect(Math.abs(comparison.actualClient-comparison.nativeClient)).toBeLessThanOrEqual(1);if(value==='bogus-offset')expect(comparison.actualMax).toBe('none');else expect(Math.abs(parseFloat(comparison.actualMax)-(comparison.viewportHeight-(value==='inherit'?47:0)))).toBeLessThanOrEqual(1);const first=nav.getByRole('link').first();await nativeEntry(page,first);await focusCheck(first,'anchor-css-'+value+'-ring-'+c.name);await completeText(first,'anchor-css-'+value+'-text-'+c.name);}
  await destroy(page,id);expect(await page.locator('#runtime-slot').evaluate(el=>(el as HTMLElement).style.getPropertyValue('--ui-anchor-offset'))).toBe('47px');await finishNative(page,'anchor-css-'+c.name);
 });
}
