import { expect, test, type Locator, type Page } from '@playwright/test';
import {enclosingScreenshotClip} from './screenshot-clip';
import {videoMarkerColorMatches} from './video-marker-color';

// These public-input tests deliberately cross the TypeScript union boundary.
// Invalid values must be rejected by the producer before they enter CSSOM.
const cases = [
 {name:'A',profile:'guided',width:1280,font:100,dir:'ltr',motion:'no-preference'},
 {name:'B',profile:'dense',width:320,font:200,dir:'rtl',motion:'reduce'},
 {name:'risk-guided-narrow',profile:'guided',width:320,font:200,dir:'ltr',motion:'no-preference'},
 {name:'risk-dense-wide',profile:'dense',width:1280,font:100,dir:'rtl',motion:'reduce'},
] as const;
const payloads:unknown[]=['unknown','__proto__','constructor','toString','valueOf',null,'var(--app-value)',' body','body var(--app-text)'];
async function create(page:Page,name:string,inputs:Record<string,unknown>,html=''):Promise<number>{return page.evaluate(({name,inputs,html})=>(window as any).__runtime.create(name,inputs,html),{name,inputs,html});}
async function update(page:Page,id:number,inputs:Record<string,unknown>){await page.evaluate(({id,inputs})=>(window as any).__runtime.update(id,inputs),{id,inputs});}
const host=(page:Page,id:number)=>page.locator(`[data-runtime-id="${id}"]`);
async function state(page:Page,id:number){return page.evaluate(id=>(window as any).__runtime.inspect(id),id);}
async function destroy(page:Page,id:number){await page.evaluate(id=>(window as any).__runtime.destroy(id),id);}
async function rejected(page:Page,id:number,inputs:Record<string,unknown>,sink:Locator,property:string){
 const before=await sink.evaluate((el,p)=>(el as HTMLElement).style.getPropertyValue(p),property),count=(await state(page,id)).errors.length;
 await update(page,id,inputs);
 expect((await state(page,id)).errors.length,`runtime guard must reject ${JSON.stringify(inputs)}`).toBeGreaterThan(count);
 expect(await sink.evaluate((el,p)=>(el as HTMLElement).style.getPropertyValue(p),property),'guard runs before CSS assignment').toBe(before);
}
async function tokenColor(el:Locator,token:string){return el.evaluate((node,token)=>{const probe=document.createElement('span');probe.style.color=`var(${token})`;node.append(probe);const value=getComputedStyle(probe).color;probe.remove();return value;},token);}
async function tokenPx(el:Locator,token:string){return el.evaluate((node,token)=>{const probe=document.createElement('div');probe.style.width=`var(${token})`;node.append(probe);const value=probe.getBoundingClientRect().width;probe.remove();return value;},token);}
async function expectKeyboardRing(element:Locator):Promise<void>{
 await expect(element).toBeFocused();
 const evidence=await element.evaluate(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el),extension=Math.max(0,parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset));let clip={left:0,top:0,right:innerWidth,bottom:innerHeight};for(let p=el.parentElement;p;p=p.parentElement){const ps=getComputedStyle(p),b=p.getBoundingClientRect();if(/auto|scroll|hidden|clip/.test(ps.overflowX)){clip.left=Math.max(clip.left,b.left+p.clientLeft);clip.right=Math.min(clip.right,b.left+p.clientLeft+p.clientWidth);}if(/auto|scroll|hidden|clip/.test(ps.overflowY)){clip.top=Math.max(clip.top,b.top+p.clientTop);clip.bottom=Math.min(clip.bottom,b.top+p.clientTop+p.clientHeight);}}return {visible:el.matches(':focus-visible'),width:parseFloat(s.outlineWidth),style:s.outlineStyle,color:s.outlineColor,rect:{left:r.left-extension,top:r.top-extension,right:r.right+extension,bottom:r.bottom+extension},clip};});
 await test.info().attach('keyboard-focus-ring',{body:JSON.stringify(evidence,null,2),contentType:'application/json'});
 expect(evidence.visible,'keyboard focus must produce :focus-visible').toBe(true);expect(evidence.width).toBeGreaterThan(0);expect(evidence.style).not.toBe('none');expect(evidence.color).not.toBe('transparent');expect(evidence.rect.left).toBeGreaterThanOrEqual(evidence.clip.left-1);expect(evidence.rect.right).toBeLessThanOrEqual(evidence.clip.right+1);expect(evidence.rect.top).toBeGreaterThanOrEqual(evidence.clip.top-1);expect(evidence.rect.bottom).toBeLessThanOrEqual(evidence.clip.bottom+1);
}
async function tabFromAnchor(page:Page,target:Locator):Promise<void>{await page.locator('#runtime-anchor').focus();await page.keyboard.press('Tab');await expectKeyboardRing(target);}
async function expectAspectPaint(page:Page,element:Locator,portrait:boolean,fit:string,label:string,video=false):Promise<void>{
 await element.scrollIntoViewIfNeeded();
 const background=await element.evaluate(el=>getComputedStyle(el).backgroundColor.match(/\d+(?:\.\d+)?/g)!.slice(0,3).map(Number));
 const measure=()=>element.evaluate(el=>{const r=el.getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scrollX,scrollY,dpr:devicePixelRatio,ratio:getComputedStyle(el).aspectRatio};});
 const dom=await measure(),clip=enclosingScreenshotClip(dom);
 const ratios=dom.ratio.split('/').map(Number);expect(ratios[0]/(ratios[1]??1)).toBe(1);expect(Math.abs(dom.width-dom.height),'DOM aspect ratio is square within 1 CSS px').toBeLessThanOrEqual(1);
 const bitmap=await element.screenshot(),after=await measure();
 // screenshot() may scroll. Its document-space rectangle must stay unchanged.
 for(const key of ['x','y','width','height'] as const)expect(after[key],`document ${key} remains stable through screenshot`).toBeCloseTo(dom[key],3);
 const data=await page.evaluate(async({png,portrait})=>{const image=new Image();image.src='data:image/png;base64,'+png;await image.decode();const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;const context=canvas.getContext('2d')!;context.drawImage(image,0,0);const points=portrait?[[.5,.125],[.5,.5],[.5,.875],[.125,.5]]:[[.125,.5],[.5,.5],[.875,.5],[.5,.125]];return {width:image.naturalWidth,height:image.naturalHeight,pixels:points.map(([x,y])=>[...context.getImageData(Math.floor(x*canvas.width),Math.floor(y*canvas.height),1,1).data].slice(0,3))};},{png:bitmap.toString('base64'),portrait});
 await test.info().attach(`${label}-${fit}`,{body:bitmap,contentType:'image/png'});await test.info().attach(`${label}-pixels-${fit}`,{body:JSON.stringify({fit,portrait,dom,after,clip,maxMarkerChannelDelta:video?1:0,data},null,2),contentType:'application/json'});
 expect(data.width,'PNG width matches enclosed document clip at device scale').toBe(clip.width*dom.dpr);expect(data.height,'PNG height matches enclosed document clip at device scale').toBe(clip.height*dom.dpr);
 const marker=(actual:number[],expected:number[])=>{if(video)expect(videoMarkerColorMatches(actual,expected),`live video RGB ${actual} stays within one channel level of marker ${expected}`).toBe(true);else expect(actual).toEqual(expected);};
 marker(data.pixels[1],[0,128,0]);if(fit==='cover'){marker(data.pixels[0],[0,128,0]);marker(data.pixels[2],[0,128,0]);marker(data.pixels[3],[0,128,0]);}else{marker(data.pixels[0],[255,0,0]);marker(data.pixels[2],[0,0,255]);if(fit==='contain')expect(data.pixels[3]).toEqual(background);else marker(data.pixels[3],[0,128,0]);}
}
for(const matrix of cases){test.describe(`runtime-layout ${matrix.name}`,()=>{
 test.beforeEach(async({page})=>{await page.setViewportSize({width:matrix.width,height:900});await page.emulateMedia({reducedMotion:matrix.motion});await page.goto('/catalog/static-runtime');await expect.poll(()=>page.evaluate(()=>typeof (window as any).__runtime?.create)).toBe('function');await page.evaluate(m=>{document.documentElement.style.fontSize=`${m.font}%`;document.documentElement.dir=m.dir;document.querySelector('main')?.setAttribute('data-ui-profile',m.profile);},matrix);});
 test('layout-semantic-lookup-domain rejects inherited/unknown keys and recovers all spacing consumers',async({page})=>{
  for(const [name,input,property,base] of [
   ['Container','padding','padding',{}],['Stack','gap','gap',{}],['Grid','gap','gap',{}],
   ['Divider','spacing','margin-block',{orientation:'horizontal'}],['Divider','spacing','margin-inline',{orientation:'vertical'}],['Spacer','size','block-size',{orientation:'vertical'}],['Spacer','size','inline-size',{orientation:'horizontal'}],
   ['FormGroup','gap','--ui-form-gap',{groupId:'group-gap',label:'申請'}],
   ['ButtonGroup','gap','gap',{label:'操作'}],
  ] as const){
   const id=await create(page,name,{...base,[input]:'normal'},name==='Divider'||name==='Spacer'?'':'<button>保持する操作</button>');
   const element=name==='FormGroup'?host(page,id).locator('.ui-form-layout'):host(page,id);
   for(const [key,token] of [['none',null],['compact','--ui-space-control-gap'],['normal','--ui-space-field'],['wide','--ui-space-section']] as const){
    await update(page,id,{[input]:key});const expected=token?await tokenPx(element,token):0;
    const actual=await element.evaluate((el,p)=>parseFloat(getComputedStyle(el).getPropertyValue(p==='--ui-form-gap'?'gap':p)),property);
    expect(Math.abs(actual-expected),`${name}.${key} applies semantic spacing`).toBeLessThanOrEqual(1);
   }
   for(const invalid of payloads){await rejected(page,id,{[input]:invalid},element,property);await update(page,id,{[input]:'normal'});}
   if(name!=='Divider'&&name!=='Spacer'){await expect(host(page,id).getByRole('button')).toHaveText('保持する操作');await host(page,id).getByRole('button').focus();await expect(host(page,id).getByRole('button')).toBeFocused();}else if(name==='Spacer')await expect(host(page,id)).toHaveAttribute('aria-hidden','true');else await expect(host(page,id)).toHaveAttribute('role','separator');await destroy(page,id);
  }
 });
 test('typography-semantic-lookup-domain and typography-align-domain use guarded tokens and logical alignment',async({page})=>{
  const id=await create(page,'TypographyRuntime',{uiTypography:'body',tone:'neutral',align:'start',wrap:'nowrap',text:'短い説明'}),text=host(page,id).locator('.ui-typography').first();
  for(const variant of ['body','heading','small']){await update(page,id,{uiTypography:variant});expect(parseFloat(await text.evaluate(el=>getComputedStyle(el).fontSize))).toBeCloseTo(await tokenPx(text,`--ui-text-${variant}`),1);}
  for(const [tone,foreground,surface] of [['neutral','text',null],['muted','muted',null],['info','link',null],['success','success','success-surface'],['warning','warning','warning-surface'],['error','danger','error-surface']] as const){await update(page,id,{tone});await expect(text).toHaveAttribute('data-tone',tone);await expect(text).toHaveCSS('color',await tokenColor(text,`--ui-color-${foreground}`));await expect(text).toHaveCSS('background-color',surface?await tokenColor(text,`--ui-color-${surface}`):'rgba(0, 0, 0, 0)');}
  for(const align of ['start','end','center','justify']){await update(page,id,{align});await expect(text).toHaveCSS('text-align',align);const geometry=await text.evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);const b=el.getBoundingClientRect(),r=range.getBoundingClientRect();return {left:r.left-b.left,right:b.right-r.right,dir:getComputedStyle(el).direction};});if(align==='start'||align==='end'){const end=align==='end',right=(geometry.dir==='ltr')===end;expect(Math.abs(right?geometry.right:geometry.left)).toBeLessThanOrEqual(1);}}
  for(const dir of ['ltr','rtl']){await text.evaluate((el,dir)=>el.setAttribute('dir',dir),dir);for(const align of ['start','end','center']){await update(page,id,{align,wrap:'wrap',text:'申請の入力内容を確認して次の操作を選択する '.repeat(8)});const g=await text.evaluate(el=>{const b=el.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(el);const lines=new Map<number,{left:number;right:number}>();for(const r of range.getClientRects()){const key=Math.round(r.top),before=lines.get(key);lines.set(key,{left:Math.min(before?.left??r.left,r.left),right:Math.max(before?.right??r.right,r.right)});}return {left:b.left,right:b.right,dir:getComputedStyle(el).direction,lines:[...lines.values()]};});expect(g.lines.length).toBeGreaterThan(1);for(const line of g.lines){expect(line.left).toBeGreaterThanOrEqual(g.left-1);expect(line.right).toBeLessThanOrEqual(g.right+1);const offset=align==='center'?(line.left+line.right-g.left-g.right)/2:((g.dir==='ltr')===(align==='end')?g.right-line.right:line.left-g.left);expect(Math.abs(offset),'wrapped line follows nested logical alignment').toBeLessThanOrEqual(1);}}}await update(page,id,{text:'短い説明',wrap:'nowrap',align:'start'});
  for(const invalid of payloads){for(const [input,p] of [['uiTypography','font-size'],['tone','color'],['align','text-align']] as const){await rejected(page,id,{[input]:invalid},text,p);await update(page,id,{uiTypography:'body',tone:'neutral',align:'start'});}}
  await expect(text).not.toHaveAttribute('tabindex');await update(page,id,{overflow:'scroll'});
  await text.focus();await expect(text).toBeFocused();await update(page,id,{tone:'success'});await expect(text).toBeFocused();for(const profile of ['guided','dense']){await host(page,id).evaluate((el,p)=>el.setAttribute('data-ui-profile',p),profile);expect(parseFloat(await text.evaluate(el=>getComputedStyle(el).fontSize))).toBeCloseTo(await tokenPx(text,'--ui-text-body'),1);await expect(text).toHaveCSS('color',await tokenColor(text,'--ui-color-success'));await expect(text).toBeFocused();}await destroy(page,id);
 });
 for(const [input,value,property] of [['tone','unknown','color'],['align','var(--app-value)','text-align']] as const)test(`typography-${input}-only-domain blocks independent CSS input before assignment`,async({page})=>{
  const id=await create(page,'TypographyRuntime',{uiTypography:'body',tone:'neutral',align:'start',text:'基準文字'}),text=host(page,id).locator('.ui-typography');const before={state:await state(page,id),css:await text.evaluate((el,p)=>(el as HTMLElement).style.getPropertyValue(p),property)};await update(page,id,{[input]:value});const after={state:await state(page,id),css:await text.evaluate((el,p)=>(el as HTMLElement).style.getPropertyValue(p),property)};await test.info().attach('independent-css-input',{body:JSON.stringify({input,value,property,before,after},null,2),contentType:'application/json'});expect(after.state.errors.length).toBeGreaterThan(before.state.errors.length);expect(after.css).toBe(before.css);await update(page,id,{tone:'neutral',align:'start'});await expect(text).toContainText('基準文字');await destroy(page,id);
 });
 test('stack-align-justify-domain verifies axes, guards CSS keywords, and retains input focus',async({page})=>{
  const id=await create(page,'Stack',{direction:'horizontal',align:'start',justify:'start'},'<input aria-label="保持する値" value="下書き"><button>次へ</button>'),element=host(page,id);
  await element.evaluate(el=>{(el as HTMLElement).style.height='240px';el.querySelectorAll<HTMLElement>('input,button').forEach(c=>{c.style.width='64px';c.style.height='44px';});});
  for(const direction of ['horizontal','vertical']){await update(page,id,{direction});for(const align of ['stretch','start','center','end','baseline']){await update(page,id,{align});await expect(element).toHaveCSS('align-items',align);if(align==='center'){const g=await element.evaluate((el,d)=>{const r=el.getBoundingClientRect(),a=el.querySelector('input')!.getBoundingClientRect();return d==='horizontal'?(a.top+a.bottom-r.top-r.bottom)/2:(a.left+a.right-r.left-r.right)/2;},direction);expect(Math.abs(g),'cross-axis centering').toBeLessThanOrEqual(1);}}for(const justify of ['start','center','end','space-between','space-around']){await update(page,id,{justify});await expect(element).toHaveCSS('justify-content',justify);const g=await element.evaluate(el=>{const r=el.getBoundingClientRect(),a=el.querySelector('input')!.getBoundingClientRect(),b=el.querySelector('button')!.getBoundingClientRect();return {left:Math.min(a.left,b.left)-r.left,right:r.right-Math.max(a.right,b.right),top:Math.min(a.top,b.top)-r.top,bottom:r.bottom-Math.max(a.bottom,b.bottom),dir:getComputedStyle(el).direction};});if(justify==='center')expect(Math.abs(direction==='horizontal'?g.left-g.right:g.top-g.bottom),'main-axis centering').toBeLessThanOrEqual(1);if(justify==='start'||justify==='end'){const last=justify==='end';const offset=direction==='vertical'?(last?g.bottom:g.top):((g.dir==='ltr')===last?g.right:g.left);expect(Math.abs(offset),'logical main-axis endpoint').toBeLessThanOrEqual(1);}}}
  for(const input of ['align','justify'])for(const invalid of [...payloads,'safe center']){await rejected(page,id,{[input]:invalid},element,input==='align'?'align-items':'justify-content');await update(page,id,{align:'start',justify:'start'});}
  const field=element.getByRole('textbox');await field.fill('入力を保持');await field.focus();await update(page,id,{align:'end',justify:'center'});await expect(field).toBeFocused();await expect(field).toHaveValue('入力を保持');await destroy(page,id);
 });
 test('divider-line-style-domain guards producer and applies semantic pseudo-element border',async({page})=>{
  const id=await create(page,'Divider',{label:'区切り',lineStyle:'solid'}),element=host(page,id);
  for(const orientation of ['horizontal','vertical'])for(const style of ['solid','dashed','dotted']){await update(page,id,{orientation,lineStyle:style});const css=await element.evaluate((el,orientation)=>{const s=getComputedStyle(el,'::before');return {style:orientation==='horizontal'?s.borderBlockStartStyle:s.borderInlineStartStyle,width:orientation==='horizontal'?s.borderBlockStartWidth:s.borderInlineStartWidth};},orientation);expect(css.style).toBe(style);expect(parseFloat(css.width)).toBeCloseTo(await tokenPx(element,'--ui-border-control'),1);}
  for(const invalid of payloads){await rejected(page,id,{lineStyle:invalid},element,'--ui-divider-style');await update(page,id,{lineStyle:'solid'});}await destroy(page,id);
 });
 test('descriptions-column-guard-timing guards first assignment and real responsive tracks',async({page})=>{
  const items=[{id:'missing',label:'未取得',value:null},{id:'empty',label:'空',value:''},{id:'zero',label:'件数',value:0},{id:'false',label:'有無',value:false}];
  const id=await create(page,'Descriptions',{items,columns:1}),dl=host(page,id).locator('dl');
  for(const columns of [1,2,12])for(const direction of ['vertical','horizontal']){await update(page,id,{columns,direction});const g=await dl.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {width:r.width,gap:parseFloat(s.columnGap),tracks:s.gridTemplateColumns.split(' ').map(Number.parseFloat),small:matchMedia('(max-width:40rem)').matches};});expect(g.tracks).toHaveLength(g.small?1:columns);for(const t of g.tracks)expect(Math.abs(t-(g.width-(g.tracks.length-1)*g.gap)/g.tracks.length)).toBeLessThanOrEqual(1);}
  for(const value of [0,13,-1,1.5,null,'var(--app-columns)']){await rejected(page,id,{columns:value},dl,'--ui-description-columns');await update(page,id,{columns:2});}
  for(const value of ['NaN','Infinity']){const before=(await state(page,id)).errors.length;await page.evaluate(({id,value})=>(window as any).__runtime.update(id,{columns:value==='NaN'?NaN:Infinity}),{id,value});expect((await state(page,id)).errors.length).toBeGreaterThan(before);expect(await dl.evaluate(el=>(el as HTMLElement).style.getPropertyValue('--ui-description-columns'))).toBe('2');await update(page,id,{columns:2});}
  await expect(dl.locator('dt')).toHaveCount(4);await expect(dl.locator('dd')).toHaveText(['未取得','空の文字列','0','false']);await destroy(page,id);
 });
 test('descriptions-column-guard-timing retains projected editor after invalid first-render and recovery',async({page})=>{
  const id=await create(page,'DescriptionsRuntime',{columns:0});expect((await state(page,id)).errors.length).toBeGreaterThan(0);expect(await host(page,id).locator('dl').evaluateAll(elements=>elements.every(el=>(el as HTMLElement).style.getPropertyValue('--ui-description-columns')!=='0'))).toBe(true);await update(page,id,{columns:1});const dl=host(page,id).locator('dl'),editor=host(page,id).getByRole('textbox',{name:'下書き'});await editor.fill('投影された入力の下書き');await tabFromAnchor(page,editor);await editor.evaluate(el=>el.setAttribute('data-original-node','held'));
  for(const columns of [0,13,1.5,null]){await rejected(page,id,{columns},dl,'--ui-description-columns');await update(page,id,{columns:2,items:[{id:'draft',label:'下書き',value:'別の業務値'}]});await expect(editor).toHaveValue('投影された入力の下書き');await expect(editor).toHaveAttribute('data-original-node','held');await expect(editor).toBeFocused();}
  for(const profile of ['guided','dense'])for(const direction of ['vertical','horizontal']){await host(page,id).evaluate((el,p)=>el.setAttribute('data-ui-profile',p),profile);await update(page,id,{columns:4,direction});await expect(editor).toHaveValue('投影された入力の下書き');await expect(editor).toBeFocused();await expect(editor).toHaveAttribute('data-original-node','held');}await destroy(page,id);
 });
 test('mega-menu-column-guard-timing measures auto-fit tracks and prevents invalid raw values',async({page})=>{
  const groups=Array.from({length:4},(_,i)=>({id:`group-${i}`,label:`申請内容を確認して次に進むための分類 ${i}`,items:[{id:`item-${i}`,label:`申請内容を確認して次の手続きへ進む ${i}`,href:'#runtime-anchor'}]}));
  const id=await page.evaluate(groups=>(window as any).__runtime.create('MegaMenu',{controlId:'runtime-mega',label:'申請一覧',groups,columns:3,anchor:document.querySelector('#runtime-anchor'),trigger:'manual',open:true}),groups),nav=host(page,id).locator('nav');
  await expect(host(page,id)).toBeVisible();
  for(const columns of [1,3,5]){await update(page,id,{columns});const g=await nav.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();const p=document.createElement('div');p.style.width='var(--ui-size-navigation-column)';el.append(p);const min=p.getBoundingClientRect().width;p.remove();return {width:r.width,gap:parseFloat(s.columnGap),min,tracks:s.gridTemplateColumns.split(' ').map(Number.parseFloat).filter(x=>x>0)};});const m=Math.min(g.width,Math.max(g.min,(g.width-(columns-1)*g.gap)/columns)),count=Math.min(groups.length,Math.max(1,Math.floor((g.width+g.gap)/(m+g.gap))));expect(g.tracks).toHaveLength(count);for(const t of g.tracks)expect(Math.abs(t-(g.width-(count-1)*g.gap)/count)).toBeLessThanOrEqual(1);}
  for(const count of [0,1,2,4,5]){const varied=Array.from({length:count},(_,i)=>({...groups[i%groups.length],id:`vary-${i}`,items:[{...groups[i%groups.length].items[0],id:`vary-item-${i}`}]}));await update(page,id,{groups:varied,columns:3});const g=await nav.evaluate(el=>{const s=getComputedStyle(el),p=document.createElement('div');p.style.width='var(--ui-size-navigation-column)';el.append(p);const min=p.getBoundingClientRect().width;p.remove();return {width:el.getBoundingClientRect().width,gap:parseFloat(s.columnGap),min,tracks:s.gridTemplateColumns.split(' ').map(Number.parseFloat).filter(x=>x>0)};});const m=Math.min(g.width,Math.max(g.min,(g.width-2*g.gap)/3)),expected=Math.min(count,Math.max(1,Math.floor((g.width+g.gap)/(m+g.gap))));expect(g.tracks).toHaveLength(expected);}await update(page,id,{groups});
  for(const columns of [0,-1,1.5,Number.MAX_SAFE_INTEGER+1,null,'var(--app-columns)']){await rejected(page,id,{columns},nav,'--ui-mega-columns');await update(page,id,{columns:3});}for(const value of ['NaN','Infinity']){const before=(await state(page,id)).errors.length;await page.evaluate(({id,value})=>(window as any).__runtime.update(id,{columns:value==='NaN'?NaN:Infinity}),{id,value});expect((await state(page,id)).errors.length).toBeGreaterThan(before);expect(await nav.evaluate(el=>(el as HTMLElement).style.getPropertyValue('--ui-mega-columns'))).toBe('3');await update(page,id,{columns:3});}
  await tabFromAnchor(page,host(page,id).getByRole('button',{name:'閉じる',exact:true}));for(const link of await nav.getByRole('link').all()){await page.keyboard.press('Tab');await expectKeyboardRing(link);expect(await link.evaluate(el=>parseFloat(getComputedStyle(el).minHeight))).toBeGreaterThanOrEqual(44);}
  await page.keyboard.press('Escape');await expect(host(page,id)).toBeHidden();await destroy(page,id);
 });
 test('image-aspect-fit-domain guards fit before inherited CSS and decodes projected media',async({page})=>{
  const src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="40"><rect width="80" height="40" fill="red"/></svg>');
  const html=`<img alt="配置試験" src="${src}">`;
  const id=await create(page,'AspectRatio',{ratio:2,fit:'contain'},html),element=host(page,id),image=element.locator('img');await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBe(80);
  for(const fit of ['contain','cover','fill']){await update(page,id,{fit});await expect(image).toHaveCSS('object-fit',fit);const g=await image.evaluate(el=>{const r=el.getBoundingClientRect();return {width:r.width,height:r.height};});expect(Math.abs(g.width/g.height-2)).toBeLessThan(.02);}
  for(const fit of [...payloads,'none','scale-down']){await rejected(page,id,{fit},element,'--ui-content-fit');await update(page,id,{fit:'contain'});}await destroy(page,id);
 });
 for(const portrait of [false,true])test(`image-aspect-fit-domain paint ${portrait?'portrait':'landscape'} contains, crops or distorts marked media`,async({page})=>{
  const svg=portrait?'<svg xmlns="http://www.w3.org/2000/svg" width="40" height="80"><path fill="red" d="M0 0h40v20H0z"/><path fill="green" d="M0 20h40v40H0z"/><path fill="blue" d="M0 60h40v20H0z"/></svg>':'<svg xmlns="http://www.w3.org/2000/svg" width="80" height="40"><path fill="red" d="M0 0h20v40H0z"/><path fill="green" d="M20 0h40v40H20z"/><path fill="blue" d="M60 0h20v40H60z"/></svg>';
  const src='data:image/svg+xml,'+encodeURIComponent(svg),id=await create(page,'AspectRatio',{ratio:1,fit:'contain'},`<img alt="描画の目印" src="${src}">`),element=host(page,id),image=element.locator('img');await element.evaluate(el=>{(el as HTMLElement).style.inlineSize='200px';(el as HTMLElement).style.background='var(--ui-color-surface)';});await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBe(portrait?40:80);
  for(const fit of ['contain','cover','fill']){await update(page,id,{fit});await expectAspectPaint(page,element,portrait,fit,`aspect-${portrait?'portrait':'landscape'}`);}
  await destroy(page,id);
 });
 test('form-label-input-geometry caps inline label track and retains field state at media boundary',async({page})=>{
  const id=await create(page,'FormRuntime',{labelWidth:null,labelPosition:'inline',fieldLabel:'申請内容を確認して入力する長い説明',error:'入力内容を確認して再入力してください'}),element=host(page,id),field=element.locator('.ui-form-field'),input=field.getByRole('textbox');
  await input.fill('保持する下書き');await tabFromAnchor(page,input);
  for(const labelWidth of [null,32,400])for(const labelPosition of ['inline','above']){await update(page,id,{labelWidth,labelPosition});const g=await field.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect(),label=el.querySelector('label')!.getBoundingClientRect(),input=el.querySelector('input')!.getBoundingClientRect();return {display:s.display,width:r.width,labelWidth:label.width,labelBottom:label.bottom,inputTop:input.top,tracks:s.gridTemplateColumns.split(' ').map(Number.parseFloat)};});if(g.display==='grid'){expect(g.tracks[0]).toBeLessThanOrEqual(g.width*.4+1);if(labelWidth!==null)expect(g.tracks[0]).toBeCloseTo(Math.min(labelWidth,g.width*.4),0);}else expect(g.labelBottom).toBeLessThanOrEqual(g.inputTop+1);await expect(input).toHaveValue('保持する下書き');await expect(input).toBeFocused();}
  const focusGeometry=await input.evaluate(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el),ring=parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset);return {left:r.left-ring,right:r.right+ring,width:parseFloat(s.outlineWidth),style:s.outlineStyle,viewport:innerWidth};});expect(focusGeometry.width).toBeGreaterThan(0);expect(focusGeometry.style).toBe('solid');expect(focusGeometry.left).toBeGreaterThanOrEqual(-1);expect(focusGeometry.right).toBeLessThanOrEqual(focusGeometry.viewport+1);
  for(const invalid of [0,-1,'var(--app-size)']){const sink=element.locator('.ui-form-layout');await rejected(page,id,{labelWidth:invalid},sink,'--ui-form-label-width');await update(page,id,{labelWidth:100});}for(const value of ['NaN','Infinity']){const before=(await state(page,id)).errors.length;await page.evaluate(({id,value})=>(window as any).__runtime.update(id,{labelWidth:value==='NaN'?NaN:Infinity}),{id,value});expect((await state(page,id)).errors.length).toBeGreaterThan(before);expect(await element.locator('.ui-form-layout').evaluate(el=>(el as HTMLElement).style.getPropertyValue('--ui-form-label-width'))).toBe('100px');await update(page,id,{labelWidth:100});}await destroy(page,id);
 });
 test('form/descriptions hidden reveal retains native editor and excludes it from keyboard order',async({page})=>{
  for(const name of ['FormRuntime','DescriptionsRuntime']){const id=await create(page,name,{}),element=host(page,id),editor=element.getByRole('textbox',{includeHidden:true});await tabFromAnchor(page,editor);await editor.fill('非表示でも保持する下書き');await editor.evaluate(el=>el.setAttribute('data-hidden-retained-node','held'));await page.locator('#runtime-anchor').focus();await element.evaluate(el=>(el as HTMLElement).hidden=true);await expect(editor).toBeHidden();await expect(editor).toHaveCount(1);await page.keyboard.press('Tab');await expect(editor).not.toBeFocused();const sink=name==='FormRuntime'?element.locator('.ui-form-layout'):element.locator('dl');await rejected(page,id,name==='FormRuntime'?{labelWidth:0}:{columns:0},sink,name==='FormRuntime'?'--ui-form-label-width':'--ui-description-columns');await update(page,id,name==='FormRuntime'?{labelWidth:null}:{columns:1});await element.evaluate(el=>(el as HTMLElement).hidden=false);await expect(editor).toBeVisible();await expect(editor).toHaveValue('非表示でも保持する下書き');await expect(editor).toHaveAttribute('data-hidden-retained-node','held');await tabFromAnchor(page,editor);await destroy(page,id);}
 });
 test('descriptions external important track declaration wins without replacing validated producer or editor',async({page})=>{
  const id=await create(page,'DescriptionsRuntime',{columns:1}),dl=host(page,id).locator('dl'),editor=host(page,id).getByRole('textbox');await tabFromAnchor(page,editor);await editor.fill('外部上書きの後も保持');await dl.evaluate(el=>(el as HTMLElement).style.setProperty('grid-template-columns','minmax(0, 1fr) minmax(0, 1fr)','important'));
  for(const columns of [1,4])for(const profile of ['guided','dense']){await update(page,id,{columns});await host(page,id).evaluate((el,p)=>el.setAttribute('data-ui-profile',p),profile);const g=await dl.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {raw:(el as HTMLElement).style.getPropertyValue('--ui-description-columns'),priority:(el as HTMLElement).style.getPropertyPriority('grid-template-columns'),tracks:s.gridTemplateColumns.split(' ').map(Number.parseFloat),width:r.width,gap:parseFloat(s.columnGap)};});expect(g.raw).toBe(String(columns));expect(g.priority).toBe('important');expect(g.tracks).toHaveLength(2);for(const track of g.tracks)expect(Math.abs(track-(g.width-g.gap)/2)).toBeLessThanOrEqual(1);await expect(editor).toHaveValue('外部上書きの後も保持');await expect(editor).toBeFocused();}
  await dl.evaluate(el=>(el as HTMLElement).style.removeProperty('grid-template-columns'));const normal=await dl.evaluate(el=>({small:matchMedia('(max-width:40rem)').matches,tracks:getComputedStyle(el).gridTemplateColumns.split(' ').length}));expect(normal.tracks).toBe(normal.small?1:4);await tabFromAnchor(page,editor);await destroy(page,id);
 });
 test('typography native headings and strong semantics survive profile changes', async ({page}) => {
  await page.goto('/catalog/display');
  await page.evaluate(font => { document.documentElement.style.fontSize = `${font}%`; }, matrix.font);
  await page.getByLabel('RTL', {exact: true}).setChecked(matrix.dir === 'rtl');
  const section = page.getByRole('heading', {name: '意味と見出し', level: 2, exact: true});
  const legacy = page.getByRole('heading', {name: '従来の見出し', level: 2, exact: true});
  const strong = page.locator('strong.ui-typography').filter({hasText: 'nativeの強い意味'});
  for (const profile of ['guided', 'dense']) {
   await page.getByLabel('プロファイル', {exact: true}).selectOption(profile);
   await expect(page.locator('main')).toHaveAttribute('data-ui-profile', profile);
   for (const [heading, token] of [[section, '--ui-text-section-title'], [legacy, '--ui-text-heading']] as const) {
    await expect(heading).toBeVisible();
    expect(await heading.evaluate(el => el.tagName)).toBe('H2');
    expect(parseFloat(await heading.evaluate(el => getComputedStyle(el).fontSize))).toBeCloseTo(await tokenPx(heading, token), 1);
   }
   await expect(strong).toHaveText('nativeの強い意味');
   await expect(strong).toHaveCSS('font-weight', await strong.evaluate(el => getComputedStyle(el).getPropertyValue('--ui-weight-control').trim()));
   expect(parseFloat(await strong.evaluate(el => getComputedStyle(el).fontSize))).toBeCloseTo(await tokenPx(strong, '--ui-text-small'), 1);
  }
 });
 if(matrix.name==='A')test('image-aspect-fit-domain projected live video decodes local marker frames and preserves fit paint',async({page})=>{
  const id=await create(page,'AspectRatio',{ratio:1,fit:'contain'},'<video aria-label="描画を検証する動画" autoplay muted playsinline></video>'),element=host(page,id),video=element.locator('video');
  try{
   await element.evaluate(el=>{(el as HTMLElement).style.inlineSize='200px';(el as HTMLElement).style.background='var(--ui-color-surface)';});
   await video.scrollIntoViewIfNeeded();
   const decoded=await video.evaluate(async el=>{
    const video=el as HTMLVideoElement,canvas=document.createElement('canvas');canvas.width=80;canvas.height=40;
    const context=canvas.getContext('2d')!;
    const paint=()=>{context.fillStyle='red';context.fillRect(0,0,20,40);context.fillStyle='green';context.fillRect(20,0,40,40);context.fillStyle='blue';context.fillRect(60,0,20,40);};
    paint();const stream=canvas.captureStream(5),track=stream.getVideoTracks()[0] as CanvasCaptureMediaStreamTrack;
    video.srcObject=stream;video.muted=true;
    let played=false,frameReceived=false,callback=0,deadline=0;
    // Repaint while playback starts: captureStream(5) captures changed canvas
    // frames even when Firefox has no manual requestFrame implementation.
    const repaint=()=>{paint();if(typeof track.requestFrame==='function')track.requestFrame();},interval=setInterval(repaint,100);
    try{
     const frame=new Promise<{width:number;height:number}>(resolve=>{callback=video.requestVideoFrameCallback((_now,metadata)=>{frameReceived=true;resolve({width:metadata.width,height:metadata.height});});});
     const timeout=new Promise<never>((_resolve,reject)=>{deadline=window.setTimeout(()=>reject(new Error(`live marker decode timed out: ${JSON.stringify({played,frameReceived,readyState:video.readyState,width:video.videoWidth,height:video.videoHeight})}`)),15_000);});
     // Register the frame callback before play so the first decoded frame
     // cannot be missed. Both real playback and a presented frame are required.
     const playback=video.play().then(()=>{played=true;});repaint();
     const [,metadata]=await Promise.race([Promise.all([playback,frame]),timeout]);
     const r=video.getBoundingClientRect();return {metadata,played,frameReceived,manualRequestFrame:typeof track.requestFrame==='function',viewport:{x:r.x,y:r.y,width:r.width,height:r.height,innerWidth,innerHeight}};
    }finally{clearInterval(interval);clearTimeout(deadline);video.cancelVideoFrameCallback(callback);}
   });
   await test.info().attach('aspect-live-video-decoded-frame',{body:JSON.stringify(decoded,null,2),contentType:'application/json'});
   expect(decoded.metadata).toEqual({width:80,height:40});expect(decoded.played).toBe(true);expect(decoded.frameReceived).toBe(true);
   expect(await video.evaluate(el=>({width:(el as HTMLVideoElement).videoWidth,height:(el as HTMLVideoElement).videoHeight,ready:(el as HTMLVideoElement).readyState>=2}))).toEqual({width:80,height:40,ready:true});
   for(const fit of ['contain','cover','fill']){await update(page,id,{fit});await expect(video).toHaveCSS('object-fit',fit);await expectAspectPaint(page,element,false,fit,'aspect-live-video',true);}
  }
  finally{await video.evaluate(el=>{const video=el as HTMLVideoElement;(video.srcObject as MediaStream|null)?.getTracks().forEach(track=>track.stop());video.srcObject=null;video.pause();});await destroy(page,id);}
 });
 if(matrix.name==='A'||matrix.name==='B')test('form/descriptions actual media boundary preserves draft and changes tracks inclusively',async({page})=>{
  let low=0,high=2000;while(low+1<high){const mid=Math.floor((low+high)/2);await page.setViewportSize({width:mid,height:900});if(await page.evaluate(()=>matchMedia('(max-width:40rem)').matches))low=mid;else high=mid;}const boundary=low;
  const form=await create(page,'FormRuntime',{labelPosition:'inline',fieldLabel:'申請内容を確認して入力する長い説明',error:'入力内容を確認して再入力してください'}),input=host(page,form).getByRole('textbox');await input.fill('境界をまたぐ下書き');await tabFromAnchor(page,input);
  const desc=await create(page,'Descriptions',{columns:4,items:Array.from({length:4},(_,i)=>({id:`boundary-${i}`,label:'申請内容を確認する長い説明 '+i,value:i}))}),dl=host(page,desc).locator('dl');
  for(const width of [boundary-1,boundary,boundary+1]){await page.setViewportSize({width,height:900});const small=await page.evaluate(()=>matchMedia('(max-width:40rem)').matches);expect(small).toBe(width<=boundary);for(const columns of [1,4])for(const direction of ['vertical','horizontal']){await update(page,form,{columns,direction});await update(page,desc,{columns,direction});const count=await dl.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);expect(count).toBe(small?1:columns);await expect(host(page,form).locator('.ui-form-field')).toHaveCSS('display',small?'block':'grid');await input.focus();await expect(input).toBeFocused();await expect(input).toHaveValue('境界をまたぐ下書き');const g=await input.boundingBox();expect(g!.x).toBeGreaterThanOrEqual(-1);expect(g!.x+g!.width).toBeLessThanOrEqual(width+1);}}
  await destroy(page,form);await destroy(page,desc);
 });
});}
