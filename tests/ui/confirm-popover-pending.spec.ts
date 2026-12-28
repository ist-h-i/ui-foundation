import {test,expect} from './catalog-test';

for(const input of ['pointer','keyboard'])test(`confirm guards trusted ${input} then Escape before busy binding renders`,async({page},testInfo)=>{
 await page.setViewportSize({width:1440,height:1000});
 // Keep real input events, but hold the render that propagates the parent's busy input.
 await page.clock.install();
 await page.goto('/catalog/floating');
 const popup=page.locator('#floating-confirm');
 const confirm=popup.getByRole('button',{name:'確認する',exact:true});
 await page.getByTestId('confirm-anchor').click();
 await expect(popup).toBeVisible();
 const draft=popup.getByRole('textbox');
 await draft.fill('同じ入力を保持');
 await confirm.focus();
 await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+60_000));
 await expect(popup).toHaveAttribute('aria-busy','false');
 await page.evaluate(()=>{
  const inputs:{type:string;key:string;trusted:boolean;busy:string|null}[]=[];
  const confirm=document.querySelector('#floating-confirm')!;
  for(const type of ['click','keydown']){
   document.addEventListener(type,event=>{
    const key=event instanceof KeyboardEvent?event.key:'';
    if(key==='Escape'||confirm.contains(event.target as Node)){
     inputs.push({type,key,trusted:event.isTrusted,busy:confirm.getAttribute('aria-busy')});
    }
   },true);
  }
  Object.assign(window,{confirmInputs:inputs});
 });
 if(input==='pointer'){
  const box=(await confirm.boundingBox())!;
  await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
 }else{
  await page.keyboard.press('Enter');
 }
 await page.keyboard.press('Escape');
 const events=await page.evaluate(()=>(window as unknown as {confirmInputs:unknown[]}).confirmInputs);
 await testInfo.attach('trusted-input-frames',{body:JSON.stringify(events,null,2),contentType:'application/json'});
 // Enter also produces a click. It is the click that issues the request.
 expect(events).toEqual([
  ...(input==='keyboard'?[{type:'keydown',key:'Enter',trusted:true,busy:'false'}]:[]),
  {type:'click',key:'',trusted:true,busy:'false'},
  {type:'keydown',key:'Escape',trusted:true,busy:'false'},
 ]);
 await expect(popup).toBeVisible();
 await page.clock.runFor(50);
 await expect(popup).toHaveAttribute('aria-busy','true');
 await expect(page.getByTestId('confirm-requests')).toHaveText('1');
 await expect(popup).toBeVisible();
 await expect(draft).toHaveValue('同じ入力を保持');
 await page.getByTestId('confirm-success').dispatchEvent('click');
 await page.clock.runFor(50);
 await expect(popup).toBeHidden();
 await expect(popup).toHaveAttribute('aria-busy','false');
});

test.describe('confirm local pending',()=>{
 test.beforeEach(async({page})=>{await page.goto('/catalog/floating');});
 test('same task duplicate confirms and Escape wait for app busy, then error permits retry',async({page})=>{
  const popup=page.locator('#floating-confirm');await page.getByTestId('confirm-anchor').click();await popup.getByRole('textbox').fill('再試行にも残る入力');
  const confirm=popup.getByRole('button',{name:'確認する',exact:true});
  await confirm.evaluate(element=>{(element as HTMLButtonElement).click();(element as HTMLButtonElement).click();element.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));});
  await expect(page.getByTestId('confirm-requests')).toHaveText('1');await expect(popup).toBeVisible();await expect(popup).toHaveAttribute('aria-busy','true');
  await page.getByTestId('confirm-failure').dispatchEvent('click');await expect(confirm).toBeEnabled();await expect(popup.getByRole('textbox')).toHaveValue('再試行にも残る入力');
  await confirm.click();await expect(page.getByTestId('confirm-requests')).toHaveText('2');await page.getByTestId('confirm-success').dispatchEvent('click');await expect(popup).toBeHidden();await expect(page.getByTestId('confirm-reason')).toHaveText('confirm');
 });
 test('a handler without busy releases the local guard after rendering and leaves cancellation available',async({page})=>{
  await page.getByRole('combobox',{name:'確認後の応答',exact:true}).selectOption('idle');await page.getByTestId('confirm-anchor').click();
  const popup=page.locator('#floating-confirm'),confirm=popup.getByRole('button',{name:'確認する',exact:true});await confirm.click();
  await expect(page.getByTestId('confirm-requests')).toHaveText('1');await expect(popup).toHaveAttribute('aria-busy','false');await expect(confirm).toBeEnabled();await expect(confirm).toBeFocused();
  await popup.getByRole('button',{name:'取消',exact:true}).press('Enter');await expect(popup).toBeHidden();await expect(page.getByTestId('confirm-reason')).toHaveText('cancel');
 });
 test('synchronous app completion bypasses the local guard and reopening starts without pending',async({page})=>{
  await page.getByRole('combobox',{name:'確認後の応答',exact:true}).selectOption('complete');const anchor=page.getByTestId('confirm-anchor');await anchor.click();
  const popup=page.locator('#floating-confirm');await popup.getByRole('textbox').fill('完了後も残る入力');await popup.getByRole('button',{name:'確認する',exact:true}).click();
  await expect(popup).toBeHidden();await expect(page.getByTestId('confirm-requests')).toHaveText('1');await expect(page.getByTestId('confirm-reason')).toHaveText('confirm');await expect(anchor).toBeFocused();
  await anchor.click();await expect(popup.getByRole('textbox')).toHaveValue('完了後も残る入力');await expect(popup.getByRole('button',{name:'確認する',exact:true})).toBeEnabled();await page.keyboard.press('Escape');await expect(popup).toBeHidden();
 });
 test('anchor loss after confirmation forces cleanup while the app remains busy',async({page})=>{
  await page.getByTestId('confirm-anchor').click();const popup=page.locator('#floating-confirm');
  await popup.getByRole('button',{name:'確認する',exact:true}).evaluate(element=>{element.addEventListener('click',()=>{document.querySelector<HTMLElement>('[data-testid=confirm-anchor]')!.hidden=true;},{once:true});});
  await popup.getByRole('button',{name:'確認する',exact:true}).click();await expect(page.getByTestId('confirm-requests')).toHaveText('1');await expect(popup).toBeHidden();await expect(popup).toHaveAttribute('aria-busy','true');
  await expect(page.getByTestId('confirm-reason')).toHaveText(/scope-exit|target-unavailable/);await page.getByTestId('confirm-success').dispatchEvent('click');
  await page.getByTestId('confirm-anchor').evaluate(element=>(element as HTMLElement).hidden=false);await page.getByTestId('confirm-anchor').click();await expect(popup.getByRole('button',{name:'取消',exact:true})).toBeEnabled();await page.keyboard.press('Escape');await expect(popup).toBeHidden();
 });
 test('Angular destruction in the confirmation task clears pending and recreates a usable popup',async({page})=>{
  await page.getByRole('combobox',{name:'確認後の応答',exact:true}).selectOption('idle');await page.getByTestId('confirm-anchor').click();const popup=page.locator('#floating-confirm');
  await popup.getByRole('button',{name:'確認する',exact:true}).evaluate(element=>{element.addEventListener('click',()=>document.querySelector<HTMLButtonElement>('[data-testid=confirm-destroy]')!.click(),{once:true});});
  await popup.getByRole('button',{name:'確認する',exact:true}).click();await expect(page.getByTestId('confirm-requests')).toHaveText('1');await expect(popup).toHaveCount(0);
  await page.getByTestId('confirm-destroy').click();await page.getByTestId('confirm-anchor').click();await expect(popup).toBeVisible();await expect(popup).toHaveAttribute('aria-busy','false');
  await expect(popup.getByRole('button',{name:'確認する',exact:true})).toBeEnabled();await popup.getByRole('button',{name:'取消',exact:true}).click();await expect(popup).toBeHidden();await expect(page.getByTestId('confirm-requests')).toHaveText('1');
 });
});
