import {test,expect} from './catalog-test';
import type {Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test.beforeEach(async({page})=>{await page.goto('/catalog/foundation');await expect(page.locator('#range-status')).toHaveText('VALID');});
test('FormField keeps short requirement words together and wraps long translations within the label', async ({page}) => {
  await page.setViewportSize({width: 320, height: 800});
  const editor = page.locator('#reflow-draft');
  const field = page.locator('ui-form-field').filter({has: editor});
  const marker = field.locator('.ui-form-field-requirement');
  await field.evaluate(node => {
    document.documentElement.style.fontSize = '200%';
    (node as HTMLElement).style.inlineSize = '228px';
  });
  const textLayout = () => marker.evaluate(node => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const lines = Array.from(range.getClientRects());
    const label = node.closest('label')!.getBoundingClientRect();
    return {
      lines: lines.length,
      insideLabel: lines.every(rect => rect.left >= label.left - 1 && rect.right <= label.right + 1),
    };
  });
  await editor.fill('保持する下書き');
  for (const [required, word] of [[false, '任意'], [true, '必須']] as const) {
    await page.evaluate(value => (window as any).__stage.draftRequired.set(value), required);
    await expect(marker).toHaveText(word);
    await expect(editor).toHaveAccessibleName(`下書き本文 ${word}`);
    expect(await textLayout()).toEqual({lines: 1, insideLabel: true});
  }
  const translation = 'Erforderlich für die Antragsbearbeitung';
  await page.evaluate(word => (window as any).__stage.rootLocale.set({
    locale: 'de-DE',
    translate: ({id}: {id: string}) => id === 'uiFoundation.formField.required' ? word : undefined,
  }), translation);
  await expect(marker).toHaveText(translation);
  const wrapped = await textLayout();
  expect(wrapped.lines).toBeGreaterThan(1);
  expect(wrapped.insideLabel).toBe(true);
  await field.locator('label').click();
  await expect(editor).toBeFocused();
  await expect(editor).toHaveValue('保持する下書き');
});
test('DateRange retains the last complete range while either raw endpoint is invalid',async({page})=>{
 const inputs=page.locator('#range-case input');await inputs.nth(0).fill('31/02/2026');await expect(inputs.nth(0)).toHaveValue('31/02/2026');await expect(page.locator('#range-status')).toHaveText('INVALID');await expect(page.locator('#range-value')).toHaveText('{"start":"2026-02-01","end":"2026-02-07"}');
 await inputs.nth(1).fill('09/02/2026');await expect(inputs.nth(0)).toHaveValue('31/02/2026');await expect(inputs.nth(1)).toHaveValue('09/02/2026');await expect(page.locator('#range-value')).toHaveText('{"start":"2026-02-01","end":"2026-02-07"}');
 await inputs.nth(0).fill('02/02/2026');await expect(page.locator('#range-status')).toHaveText('VALID');await expect(page.locator('#range-value')).toHaveText('{"start":"2026-02-02","end":"2026-02-09"}');
});
test('provider and scope reach existing Intl controls while explicit props and app attributes win',async({page})=>{
 await expect(page.locator('#scope')).toHaveAttribute('lang','de-DE');await expect(page.locator('#scope')).toHaveAttribute('dir','rtl');await expect(page.locator('#external-scope')).toHaveAttribute('dir','ltr');await expect(page.locator('#external-scope')).toHaveAttribute('lang','fr');await expect(page.locator('#scope-message')).toHaveText('Find scoped');
 await expect(page.locator('#root-locale .ui-input-format')).toContainText('1,234.5');await expect(page.locator('#scope .ui-input-format').nth(0)).toContainText('1.234,5');await expect(page.locator('#scope .ui-input-format').nth(1)).toContainText('1,234.5');
});
test('bundled English messages update existing controls and file feedback',async({page})=>{
 const upload=page.locator('#upload-case');
 const picker=upload.getByLabel('申請の添付', {exact:true});
 const status=upload.getByText('1件を受け付けました。1件は受け付けできません。',{exact:true});
 await picker.setInputFiles([
  {name:'ok.txt',mimeType:'text/plain',buffer:Buffer.from('ok')},
  {name:'bad.txt',mimeType:'text/plain',buffer:Buffer.from('12345')},
 ]);
 await expect(status).toBeVisible();
 await page.evaluate(()=>{
  const app=(window as any).__stage;
  app.rootLocale.update((options:any)=>({...options,locale:'en-US'}));
 });
 await expect(picker).toBeVisible();
 await expect(upload.getByText('Files accepted: 1. Files rejected: 1.',{exact:true})).toBeVisible();
 await expect(upload.getByText('The file exceeds the size limit.',{exact:false})).toBeVisible();
 await expect(page.locator('#scope-message')).toHaveText('Find scoped');
 await page.evaluate(()=>{
  const app=(window as any).__stage;
  app.rootLocale.update((options:any)=>({...options,translate:(request:{id:string;parameters?:{accepted:number;rejected:number}})=>
    request.id==='uiFoundation.fileUpload.filesAcceptedAcceptedFilesRejectedRejected' && request.parameters
      ? request.parameters.accepted+' accepted. '+request.parameters.rejected+' rejected.'
      : undefined}));
 });
 await expect(upload.getByText('1 accepted. 1 rejected.',{exact:true})).toBeVisible();
 await page.evaluate(()=>{
  const app=(window as any).__stage;
  app.rootLocale.update((options:any)=>({...options,locale:'ja-JP',translate:undefined}));
 });
 await expect(status).toBeVisible();
});
test('Japanese child scope and draft preservation at 320px/200%: guided and dense',async({page})=>{
 await page.setViewportSize({width:320,height:800});
 await page.addStyleTag({content:'html{font-size:200%}'});
 const input=page.locator('#range-case input').first();
 await input.fill('31/02/2026');await input.focus();
 const draft=await input.elementHandle();
 for(const profile of ['guided','dense'] as const){
  await page.evaluate(profile=>(window as any).__stage.profile.set(profile),profile);
  await expect(page.locator('main')).toHaveAttribute('data-ui-profile',profile);
  for(const [root,child,search,send] of [
   ['en-US','ja-JP','検索','Send'],
   ['ja-JP','en-US','Search','送信'],
  ] as const){
   await page.evaluate(({root,child})=>{
    const app=(window as any).__stage;
    app.rootLocale.update((current:any)=>({...current,locale:root}));
    app.scope.set({locale:child});
   },{root,child});
   await expect(page.locator('#scope-message')).toHaveText(search);
   await expect(page.locator('#scope')).toHaveAttribute('lang',child);
   await expect(page.locator('#composer-case button[type=submit]')).toHaveText(send);
   await expect(input).toBeFocused();await expect(input).toHaveValue('31/02/2026');
   expect(await input.evaluate((element,original)=>element===original,draft)).toBe(true);
   const bounds=await input.evaluate(element=>{
    const box=element.getBoundingClientRect();
    return {left:box.left,right:box.right};
   });
   expect(bounds.left).toBeGreaterThanOrEqual(-1);
   expect(bounds.right).toBeLessThanOrEqual(321);
  }
 }
});
test('numeric, selection, editor and retained paste diagnostics translate without changing app labels or drafts',async({page})=>{
 const probe=page.locator('#locale-validation');
 const cell=probe.locator('[data-grid-cell]').first();await cell.focus();
 await cell.evaluate(element=>{const clipboard=new DataTransfer();clipboard.setData('text/plain','oops');element.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:clipboard}));});
 await expect(probe).toContainText('1行目・App quantity: 有限の数値を入力してください。');
 await page.evaluate(()=>{const app=(window as any).__stage;app.rootLocale.update((current:any)=>({...current,locale:'en-US'}));});
 await expect(probe.locator('ui-slider')).toContainText('Enter a value from 0 to 100.');
 await expect(probe.locator('ui-range-slider')).toContainText('The start value must be less than or equal to the end value.');
 await expect(probe.locator('ui-knob')).toContainText('Enter a value from 0 to 100.');
 await expect(probe.locator('ui-rating')).toContainText('Enter a value from 0 to 5.');
 const list=probe.locator('ui-listbox');
 await expect(list).toContainText('Select up to 1 item.');
 await expect(list.getByRole('option',{selected:true})).toHaveCount(2);
 await page.evaluate(()=>{
  const app=(window as any).__stage;
  (window as any).__listEvents=0;
  app.localeList.valueChanges.subscribe(()=>(window as any).__listEvents++);
  app.rootLocale.update((current:any)=>({
   ...current,translate:(request:{id:string;parameters:{limit:number}})=>request.id==='uiFoundation.collection.selectionLimit'
    ? `Use at most ${request.parameters.limit} choice.` : undefined,
  }));
 });
 await expect(list).toContainText('Use at most 1 choice.');
 await expect(list.getByRole('listbox',{name:'App list'})).toBeVisible();
 expect(await page.evaluate(()=>(window as any).__listEvents)).toBe(0);
 expect(await page.evaluate(()=>(window as any).__stage.localeList.errors)).toEqual({
  listbox:{id:'uiFoundation.collection.selectionLimit',parameters:{limit:1}},
 });
 await expect(list.getByRole('option',{selected:true})).toHaveCount(2);
 await expect(probe).toContainText('Row 1, App quantity: Enter a finite number.');
 await cell.getByRole('button').click();const editor=probe.locator('[data-table-editor]');await editor.fill('');
 await expect(probe.locator('ui-cell-editor')).toContainText('Enter a value.');
 await page.evaluate(()=>{const app=(window as any).__stage;app.rootLocale.update((current:any)=>({...current,locale:'ja-JP'}));});
 await expect(probe.locator('ui-cell-editor')).toContainText('入力してください。');
 await expect(editor).toHaveValue('');await expect(editor).toBeFocused();
 await expect(probe).toContainText('App quantity');
});
test('DateRange same-value reset repairs raw input, blur controls confirmation, and locale/profile retain drafts',async({page})=>{
 const start=page.locator('#range-case input').nth(0),end=page.locator('#range-case input').nth(1);
 await start.fill('31/02/2026');await start.evaluate(element=>{(window as any).__dateInput=element;});await start.focus();await start.evaluate(element=>(element as HTMLInputElement).setSelectionRange(2,5));
 await page.evaluate(()=>{const app=(window as any).__stage;app.profile.set('dense');app.rootLocale.set({locale:'en-US',dateInputFormat:'dd/MM/yyyy',timeZone:'UTC'});});await expect(start).toBeFocused();await expect(start).toHaveValue('31/02/2026');expect(await start.evaluate(element=>element===(window as any).__dateInput)).toBe(true);expect(await start.evaluate(element=>(element as HTMLInputElement).selectionStart)).toBe(2);await expect(page.locator('#range-status')).toHaveText('INVALID');
 await page.evaluate(()=>{const app=(window as any).__stage;app.range.reset(app.initialRange);});await expect(start).toHaveValue('01/02/2026');await expect(end).toHaveValue('07/02/2026');await expect(page.locator('#range-status')).toHaveText('VALID');
 await page.evaluate(()=>{(window as any).__stage.range.disable();});await expect(start).toBeDisabled();await expect(end).toBeDisabled();await expect(page.locator('#range-status')).toHaveText('DISABLED');await page.evaluate(()=>{(window as any).__stage.range.enable();(window as any).__stage.readonly.set(true);});await expect(start).toHaveAttribute('readonly','');await start.evaluate(element=>{(element as HTMLInputElement).value='03/02/2026';element.dispatchEvent(new Event('input',{bubbles:true}));});await expect(page.locator('#range-value')).toHaveText('{"start":"2026-02-01","end":"2026-02-07"}');
});
test('number options inherit and individual props win without converting the native form value',async({page})=>{
 const native=page.locator('#root-locale input');await native.evaluate(element=>(window as any).__numberInput=element);
 await page.evaluate(()=>{(window as any).__stage.rootLocale.set({locale:'en-US',dateInputFormat:'dd/MM/yyyy',numberOptions:{useGrouping:false,minimumFractionDigits:3,maximumFractionDigits:3}});});await expect(page.locator('#root-locale .ui-input-format')).toContainText('1234.500');await expect(native).toHaveValue('1234.5');
 await page.evaluate(()=>{const app=(window as any).__stage;app.overrideDigits.set(1);app.overrideGrouping.set(true);});await expect(page.locator('#root-locale .ui-input-format')).toContainText('1,234.5');expect(await native.evaluate(element=>element===(window as any).__numberInput)).toBe(true);
});
test('scope honors later application attributes and removes only its own attributes at destroy',async({page})=>{
 await page.locator('#scope').evaluate(element=>{(window as any).__scopeElement=element;element.setAttribute('dir','ltr');});
 await page.evaluate(()=>{(window as any).__stage.scope.set({locale:'tr-TR',direction:'rtl',translate:(request:{id:string})=>request.id==='uiFoundation.searchInput.search'?'Search Turkish':undefined});});await expect(page.locator('#scope')).toHaveAttribute('dir','ltr');await expect(page.locator('#scope')).toHaveAttribute('lang','tr-TR');await expect(page.locator('#scope-message')).toHaveText('Search Turkish');
 await page.evaluate(()=>{(window as any).__stage.showScope.set(false);});await expect(page.locator('#scope')).toHaveCount(0);expect(await page.evaluate(()=>(window as any).__scopeElement.getAttribute('dir'))).toBe('ltr');expect(await page.evaluate(()=>(window as any).__scopeElement.getAttribute('lang'))).toBe(null);
 await page.evaluate(()=>{(window as any).__stage.rootLocale.set({locale:'de-DE',direction:'rtl'});});expect(await page.evaluate(()=>(window as any).__scopeElement.getAttribute('lang'))).toBe(null);
});
test('Composer CVA confirms only app ack, preserves unknown draft, and reset rejects stale ack',async({page})=>{
 const textarea=page.locator('#composer-case textarea'),submit=page.locator('#composer-case button[type=submit]');await expect(textarea).toHaveValue('確認用下書き');await textarea.fill('申請内容');await expect(page.locator('#composer-value')).toHaveText('申請内容');await submit.click();await expect(page.locator('#composer-intents')).toHaveText('1');await expect(textarea).toBeDisabled();await expect(page.locator('#composer-value')).toHaveText('申請内容');
 expect(await page.evaluate(()=>{const app=(window as any).__stage.newForms();return app.composer().markSendUnknown(app.requests()[0].requestId);})).toBe(true);await expect(textarea).toHaveValue('申請内容');await expect(submit).toBeDisabled();
 await page.evaluate(()=>{(window as any).__stage.newForms().composerControl.reset('申請内容');});await expect(submit).toBeEnabled();expect(await page.evaluate(()=>{const app=(window as any).__stage.newForms();return app.composer().completeSend(app.requests()[0].requestId,true);})).toBe(false);await expect(textarea).toHaveValue('申請内容');
 await submit.click();expect(await page.evaluate(()=>{const app=(window as any).__stage.newForms();return app.composer().completeSend(app.requests()[1].requestId,true);})).toBe(true);await expect(textarea).toHaveValue('');await expect(page.locator('#composer-value')).toHaveText('');await expect(page.locator('#composer-status')).toHaveText('INVALID');
});
test('Composer blur, readonly, disable, same-value reset, and destroy retain ownership of text',async({page})=>{
 const textarea=page.locator('#composer-blur-case textarea');await textarea.fill('unconfirmed draft');await expect(page.locator('#composer-blur-value')).toHaveText('blur origin');await page.locator('#composer-blur-case input[type=file]').focus();await expect(page.locator('#composer-blur-value')).toHaveText('blur origin');await page.locator('#outside').focus();await expect(page.locator('#composer-blur-value')).toHaveText('unconfirmed draft');
 const main=page.locator('#composer-case textarea');await page.evaluate(()=>{(window as any).__stage.newForms().composerControl.disable();});await expect(main).toBeDisabled();await expect(page.locator('#composer-status')).toHaveText('DISABLED');await page.evaluate(()=>{const app=(window as any).__stage.newForms();app.composerControl.enable();app.readonly.set(true);});await expect(main).toHaveAttribute('readonly','');await main.evaluate(element=>{(element as HTMLTextAreaElement).value='blocked edit';element.dispatchEvent(new Event('input',{bubbles:true}));});await expect(page.locator('#composer-value')).toHaveText('確認用下書き');
 await page.evaluate(()=>{const app=(window as any).__stage.newForms();app.readonly.set(false);app.composerControl.reset('確認用下書き');});await expect(main).toHaveValue('確認用下書き');await page.locator('#composer-case button[type=submit]').click();await page.evaluate(()=>{const app=(window as any).__stage.newForms();(window as any).__oldComposer=app.composer();app.showComposer.set(false);});await expect(page.locator('#composer-case textarea')).toHaveCount(0);expect(await page.evaluate(()=>(window as any).__oldComposer.completeSend((window as any).__stage.newForms().requests()[0].requestId,true))).toBe(false);await expect(page.locator('#composer-value')).toHaveText('確認用下書き');
});
test('Chat wrapper is a text form control and explicit reset does not lose a subsequent edit',async({page})=>{
 const textarea=page.locator('#chat-case textarea');await expect(textarea).toHaveValue('wrapper initial');await textarea.fill('wrapper edit');await expect(page.locator('#chat-value')).toHaveText('wrapper edit');await page.evaluate(()=>{(window as any).__stage.newForms().chatControl.reset('wrapper edit');});await expect(textarea).toHaveValue('wrapper edit');await textarea.fill('wrapper later');await expect(page.locator('#chat-value')).toHaveText('wrapper later');await page.evaluate(()=>{(window as any).__stage.newForms().chatControl.disable();});await expect(textarea).toBeDisabled();await page.evaluate(()=>{(window as any).__stage.newForms().chatControl.enable();});await expect(textarea).toHaveValue('wrapper later');
});
test('FileUpload CVA is a selected batch, mixed rejection is atomic, and upload intent is separate',async({page})=>{
 const picker=page.locator('#upload-case input[type=file]');await expect(page.locator('#file-status')).toHaveText('INVALID');await picker.setInputFiles({name:'a.txt',mimeType:'text/plain',buffer:Buffer.from('ok')});await expect(page.locator('#file-value')).toHaveText('a.txt');await expect(page.locator('#file-status')).toHaveText('VALID');await expect(page.locator('#upload-intents')).toHaveText('1');
 await picker.setInputFiles([{name:'b.txt',mimeType:'text/plain',buffer:Buffer.from('ok')},{name:'bad.txt',mimeType:'text/plain',buffer:Buffer.from('12345')}]);await expect(page.locator('#file-value')).toHaveText('a.txt');await expect(page.locator('#file-status')).toHaveText('INVALID');await expect(page.locator('#upload-intents')).toHaveText('2');await expect(page.locator('#upload-case')).toContainText('bad.txt');
 await page.evaluate(()=>{const app=(window as any).__stage.newForms();app.fileControl.reset(app.fileControl.value);});await expect(page.locator('#file-value')).toHaveText('a.txt');await expect(page.locator('#file-status')).toHaveText('VALID');await expect(page.locator('#upload-case .ui-media-error')).not.toBeVisible();await expect(picker).toHaveValue('');
 await picker.setInputFiles({name:'c.txt',mimeType:'text/plain',buffer:Buffer.from('new')});await expect(page.locator('#file-value')).toHaveText('c.txt');await expect(page.locator('#upload-intents')).toHaveText('3');
});
test('FileUpload invalid restored values remain on app control, reset repairs, disable/readonly prevent intake',async({page})=>{
 const picker=page.locator('#upload-case input[type=file]');await page.evaluate(()=>{(window as any).__stage.newForms().fileControl.setValue(42);});await expect(page.locator('#file-value')).toHaveText('42');await expect(page.locator('#file-status')).toHaveText('INVALID');await expect(page.locator('#upload-case [role=alert]')).toContainText('File');
 await page.evaluate(()=>{(window as any).__stage.newForms().fileControl.reset(null);});await expect(page.locator('#file-value')).toHaveText('null');await expect(page.locator('#upload-case [role=alert]')).toHaveCount(0);await page.evaluate(()=>{(window as any).__stage.newForms().fileControl.disable();});await expect(picker).toBeDisabled();await expect(page.locator('#file-status')).toHaveText('DISABLED');await picker.setInputFiles({name:'blocked.txt',mimeType:'text/plain',buffer:Buffer.from('ok')});await expect(page.locator('#upload-intents')).toHaveText('0');
 await page.evaluate(()=>{const app=(window as any).__stage.newForms();app.fileControl.enable();app.readonly.set(true);});await expect(picker).toBeDisabled();await picker.setInputFiles({name:'readonly.txt',mimeType:'text/plain',buffer:Buffer.from('ok')});await expect(page.locator('#file-value')).toHaveText('null');await expect(page.locator('#upload-intents')).toHaveText('0');
});
test('FileUpload updateOn blur confirms only when leaving the whole intake',async({page})=>{
 const picker=page.locator('#upload-blur-case input[type=file]');await picker.setInputFiles({name:'blur.txt',mimeType:'text/plain',buffer:Buffer.from('keep')});await expect(page.locator('#file-blur-value')).toHaveText('null');await picker.focus();await page.locator('#upload-blur-case .ui-dropzone button').focus();await expect(page.locator('#file-blur-value')).toHaveText('null');await page.locator('#outside').focus();await expect(page.locator('#file-blur-value')).toHaveText('blur.txt');
});
test('locale and profile changes preserve focused Composer/editor DOM, drafts, and explicit labels',async({page})=>{
 const textarea=page.locator('#composer-case textarea');await textarea.fill('保持するメモ');await textarea.focus();await textarea.evaluate(element=>{(window as any).__composerDOM=element;(element as HTMLTextAreaElement).setSelectionRange(1,4);});
 await page.evaluate(()=>{const app=(window as any).__stage;app.profile.set('dense');app.rootLocale.set({locale:'en-US',dateInputFormat:'dd/MM/yyyy',timeZone:'UTC',translate:(request:{id:string})=>request.id==='uiFoundation.messageComposer.enterAMessage'?'Draft message':undefined});});await expect(textarea).toBeFocused();await expect(textarea).toHaveValue('保持するメモ');expect(await textarea.evaluate(element=>element===(window as any).__composerDOM)).toBe(true);expect(await textarea.evaluate(element=>(element as HTMLTextAreaElement).selectionStart)).toBe(1);await expect(page.locator('#composer-case')).toContainText('Draft message');await expect(page.locator('#composer-case button[type=submit]')).toHaveText('Send');await expect(page.locator('#upload-case label').first()).toContainText('申請の添付');
 const code=page.locator('[data-editor=code] .cm-content');await expect(code).toBeVisible();await code.click();await page.keyboard.press('ControlOrMeta+A');await page.keyboard.type('const next = 7;');await expect(page.locator('#code-value')).toHaveText('const next = 7;');await code.evaluate(element=>(window as any).__codeDOM=element);await page.evaluate(()=>{(window as any).__stage.profile.set('guided');});expect(await code.evaluate(element=>element===(window as any).__codeDOM)).toBe(true);await expect(code).toBeFocused();await expect(page.locator('#code-value')).toHaveText('const next = 7;');
});
test('FileUpload remount keeps retained files, unique intake IDs, and attempts newer than retained retries',async({page},info)=>{
 await page.evaluate(()=>{(window as any).__stage.newForms().retainMode.set('immediate');});let picker=page.locator('#upload-case input[type=file]');await picker.setInputFiles({name:'first.txt',mimeType:'text/plain',buffer:Buffer.from('one')});await expect(page.locator('#retained-files')).toHaveText('first.txt');
 await page.evaluate(()=>{(window as any).__stage.newForms().showUpload.set(false);});await expect(picker).toHaveCount(0);await page.evaluate(()=>{(window as any).__stage.newForms().showUpload.set(true);});picker=page.locator('#upload-case input[type=file]');await expect(picker).toBeVisible();await picker.setInputFiles({name:'second.txt',mimeType:'text/plain',buffer:Buffer.from('two')});await expect(page.locator('#retained-files')).toHaveText('first.txt,second.txt');
 const before=await page.evaluate(()=>(window as any).__stage.newForms().uploads().map((item:any)=>({id:item.id,requestId:item.requestId,name:item.file.name})));expect(before[1].id).not.toBe(before[0].id);expect(before[1].requestId).toBeGreaterThan(before[0].requestId);
 await page.evaluate(()=>{(window as any).__stage.newForms().retainedItems.update((items:any[])=>items.map((item,index)=>index===0?{...item,status:'failed',progress:null,error:'App retry allowed'}:item));});await page.locator('#upload-case').getByRole('button',{name:'first.txtを再試行',exact:true}).click();await expect(page.locator('#upload-intents')).toHaveText('3');
 const after=await page.evaluate(()=>(window as any).__stage.newForms().uploads().map((item:any)=>({id:item.id,requestId:item.requestId,name:item.file.name})));expect(after[2].id).toBe(after[0].id);expect(after[2].requestId).toBeGreaterThan(after[1].requestId);await expect(page.locator('#retained-files')).toContainText('first.txt');await expect(page.locator('#retained-files')).toContainText('second.txt');await info.attach('upload-remount-identity',{body:JSON.stringify({before,after}),contentType:'application/json'});
});
test('FileUpload same accepted batch and delayed parent render retain every opaque identity',async({page},info)=>{
 await page.evaluate(()=>{const app=(window as any).__stage.newForms();app.retainMode.set('delayed');app.fileLimit.set(null);});const picker=page.locator('#upload-case input[type=file]');await picker.setInputFiles([{name:'first.txt',mimeType:'text/plain',buffer:Buffer.from('one')},{name:'second.txt',mimeType:'text/plain',buffer:Buffer.from('two')}]);await expect(page.locator('#upload-intents')).toHaveText('2');await expect(page.locator('#retained-files')).toHaveText('');await picker.setInputFiles({name:'third.txt',mimeType:'text/plain',buffer:Buffer.from('tri')});await expect(page.locator('#upload-intents')).toHaveText('3');
 const requests=await page.evaluate(()=>(window as any).__stage.newForms().uploads().map((item:any)=>({id:item.id,requestId:item.requestId,name:item.file.name})));expect(new Set(requests.map((item:any)=>item.id)).size).toBe(3);expect(new Set(requests.map((item:any)=>item.requestId)).size).toBe(3);expect(requests[2].requestId).toBeGreaterThan(requests[1].requestId);await page.evaluate(()=>{(window as any).__stage.newForms().flushUploads();});await expect(page.locator('#retained-files')).toHaveText('first.txt,second.txt,third.txt');await info.attach('upload-delayed-identities',{body:JSON.stringify(requests),contentType:'application/json'});
});
test('existing native and structured controls publish actual edits and reset with disabled state retained',async({page})=>{
 const edits:readonly [string,string,string][]=[['TextInput','input','changed'],['Textarea','textarea','changed'],['PasswordInput','input','changed'],['SearchInput','input','changed'],['NumberInput','input','23'],['MaskedInput','input','34'],['OTPInput','input','654321'],['DatePicker','input','02/02/2026'],['TimePicker','input','13:30'],['DateTimePicker','input','2026-02-02T13:30'],['MonthPicker','input','2026-03'],['YearPicker','input','2027']];
 for(const [key,selector,value] of edits){const box=page.locator('[data-form="'+key+'"]'),input=box.locator(selector).first();await input.fill(value);await page.locator('#outside').focus();const expected=key==='NumberInput'?'23':key==='DatePicker'?'"2026-02-02"':JSON.stringify(value);await expect(box.locator('output[data-form-value]')).toHaveText(expected);await input.evaluate(element=>(window as any).__nativeCVA=element);await page.evaluate(key=>{(window as any).__stage.specimens().controls[key].disable();},key);await expect(input).toBeDisabled();await expect(box.locator('output[data-form-status]')).toHaveText('DISABLED');await page.evaluate(key=>{const app=(window as any).__stage.specimens();app.controls[key].reset(app.initial[key]);},key);await expect(input).toBeDisabled();await page.evaluate(key=>{(window as any).__stage.specimens().controls[key].enable();},key);await expect(input).toBeEnabled();expect(await input.evaluate(element=>element===(window as any).__nativeCVA)).toBe(true);}
});
test('choice controls and token editors use the same app FormControl with native keyboard changes',async({page})=>{
 for(const key of ['Checkbox','Switch']){const box=page.locator('[data-form="'+key+'"]');await box.locator('input').check();await expect(box.locator('output[data-form-value]')).toHaveText('true');}
 const select=page.locator('[data-form=Select]');await select.locator('select').selectOption('b');await expect(select.locator('output[data-form-value]')).toHaveText('"b"');
 const multi=page.locator('[data-form=MultiSelect]');await multi.getByRole('checkbox',{name:'İzmir',exact:true}).check();await expect(multi.locator('output[data-form-value]')).toHaveText('["a","b"]');
 const combo=page.locator('[data-form=Combobox]');await combo.locator('input').fill('custom');await combo.locator('input').press('Enter');await expect(combo.locator('output[data-form-value]')).toHaveText('"custom"');
 const tags=page.locator('[data-form=TagInput]');await tags.locator('input').fill('new');await tags.locator('input').press('Enter');await expect(tags.locator('output[data-form-value]')).toHaveText('["seed","new"]');
 for(const key of ['Slider','RangeSlider','Knob']){const box=page.locator('[data-form="'+key+'"]'),input=box.locator('input[type=range]').first();await input.focus();await input.press('ArrowRight');await expect(box.locator('output[data-form-value]')).toHaveText(key==='RangeSlider'?'{"start":11,"end":70}':'11');}
 const rating=page.locator('[data-form=Rating]');await rating.locator('input[value="3"]').check();await expect(rating.locator('output[data-form-value]')).toHaveText('3');const color=page.locator('[data-form=ColorPicker]');await color.locator('input[type=text]').fill('#445566');await page.locator('#outside').focus();await expect(color.locator('output[data-form-value]')).toHaveText('"#445566"');
 const radio=page.locator('[data-form=RadioGroup]');await radio.getByLabel('Beta').check();await expect(radio.locator('output[data-form-value]')).toHaveText('"b"');const segment=page.locator('[data-form=SegmentedControl]');await segment.getByRole('radio',{name:'Beta',exact:true}).click();await expect(segment.locator('output[data-form-value]')).toHaveText('"b"');
});
test('collection, hierarchy, Calendar, InlineEdit and FilterBuilder form edits retain application acknowledgement boundaries',async({page})=>{
 const list=page.locator('[data-form=Listbox]');await list.getByRole('option',{name:'İzmir',exact:true}).click();await expect(list.locator('output[data-form-value]')).toHaveText('"b"');const transfer=page.locator('[data-form=TransferList]');await transfer.getByRole('button',{name:'İzmirを追加',exact:true}).click();await expect(transfer.locator('output[data-form-value]')).toHaveText('["a","b"]');
 const tree=page.locator('[data-form=TreeSelect]');await tree.getByRole('button',{name:'TreeSelectを選ぶ',exact:true}).click();await tree.locator('[data-tree-id="b"]').click();await expect(tree.locator('output[data-form-value]')).toHaveText('["b"]');await page.locator('#outside').focus();
 const cascader=page.locator('[data-form=Cascader]');await cascader.getByRole('button',{name:'Cascaderを選ぶ',exact:true}).click();await cascader.locator('[data-cascader-id="b"]').click();await cascader.getByRole('button',{name:'この経路で確定',exact:true}).click();await expect(cascader.locator('output[data-form-value]')).toHaveText('["b"]');
 const calendar=page.locator('[data-form=Calendar]');await calendar.locator('button[data-date="2026-02-02"]').click();await expect(calendar.locator('output[data-form-value]')).toHaveText('"2026-02-02"');
 const inline=page.locator('[data-form=InlineEdit]');await inline.getByRole('button',{name:'編集',exact:true}).click();await inline.locator('input').fill('confirmed');await inline.getByRole('button',{name:'保存',exact:true}).click();await expect(inline.locator('output[data-form-value]')).toHaveText('"origin"');expect(await page.evaluate(()=>{const app=(window as any).__stage.specimens();return app.inline().complete(app.inlineRequest());})).toBe(true);await expect(inline.locator('output[data-form-value]')).toHaveText('"confirmed"');
 const filter=page.locator('[data-form=FilterBuilder]');await filter.getByRole('button',{name:'条件を追加',exact:true}).click();const value=await page.evaluate(()=>(window as any).__stage.specimens().controls.FilterBuilder.value);expect(value.children).toHaveLength(1);expect(value.children[0].type).toBe('rule');
});
test('Turkish search reaches native selection, Tree and model query paths through the provider',async({page})=>{
 await page.evaluate(()=>{(window as any).__stage.rootLocale.set({locale:'tr-TR',timeZone:'Europe/Istanbul',dateInputFormat:'dd/MM/yyyy'});});const multi=page.locator('[data-form=MultiSelect]');await multi.locator('input[type=search]').fill('i');await expect(multi.getByRole('checkbox',{name:'İzmir',exact:true})).toBeVisible();await expect(multi.getByRole('checkbox',{name:'Isparta',exact:true})).toHaveCount(0);await multi.locator('input[type=search]').fill('ı');await expect(multi.getByRole('checkbox',{name:'Isparta',exact:true})).toBeVisible();await expect(multi.getByRole('checkbox',{name:'İzmir',exact:true})).toHaveCount(0);
 const tree=page.locator('[data-form=TreeSelect]');await tree.getByRole('button',{name:'TreeSelect: Choose',exact:true}).click();await tree.locator('input[type=search]').fill('i');await expect(tree.locator('[data-tree-id="b"]')).toBeVisible();await expect(tree.locator('[data-tree-id="a"]')).toHaveCount(0);
});
test('Timeline and Scheduler inherit explicit zone/date options, preserve raw app kind, and diagnose unset zone',async({page})=>{
 await page.evaluate(()=>{(window as any).__stage.rootLocale.set({locale:'en-US',dateInputFormat:'dd/MM/yyyy',timeZone:'UTC',dateTimeOptions:{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'},translate:(request:{id:string})=>({'uiFoundation.timeline.theTypeHasNotBeenLoaded':'Kind unavailable','uiFoundation.timeline.theDateAndTimeHaveNotBeenLoaded':'Time unavailable'} as Record<string,string>)[request.id]});});const timeline=page.locator('#profile-categories ui-timeline');await expect(timeline.locator('.ui-timeline-type').nth(0)).toHaveText('種別は未取得です。');await expect(timeline.locator('.ui-timeline-type').nth(1)).toHaveText('Kind unavailable');await expect(timeline.locator('time')).toHaveAttribute('datetime','2026-10-06T01:00:00.000Z');await expect(timeline.locator('time')).toContainText('01:00');await expect(timeline).toContainText('Time unavailable');await expect(page.locator('#profile-categories ui-scheduler')).toContainText('UTC');
 await page.evaluate(()=>{(window as any).__stage.rootLocale.set({locale:'en-US',timeZone:null,dateInputFormat:'dd/MM/yyyy'});});await expect(timeline.getByRole('alert').first()).toContainText('time zone');await expect(page.locator('#profile-categories ui-scheduler').getByRole('alert').first()).toContainText('time zone');expect(await page.evaluate(()=>(window as any).__stage.range.value)).toEqual({start:'2026-02-01',end:'2026-02-07'});
});

type SpecimenProfile = 'guided' | 'dense';

async function narrowRtlProfile(page: Page, profile: SpecimenProfile) {
  await page.setViewportSize({width: 320, height: 800});
  await page.evaluate(profile => {
    const app = (window as any).__stage;
    app.profile.set(profile);
    app.rootLocale.set({locale: 'ja-JP', timeZone: 'Asia/Tokyo', dateInputFormat: 'dd/MM/yyyy', direction: 'rtl'});
  }, profile);
  await expect(page.locator('main')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('main')).toHaveAttribute('data-ui-profile', profile);
}

async function checkSpecimenLinks(page: Page, current: SpecimenProfile, zoom: 1 | 2) {
  const menu = page.getByRole('navigation', {name: '標本の移動'});
  const links = menu.getByRole('link');
  await expect(links).toHaveText(['フォームへ', '編集へ']);
  const gap = current === 'guided' ? 12 : 8;
  await expect(menu.locator('ul')).toHaveCSS('gap', gap + 'px');
  const [first, second] = await links.evaluateAll(items => items.map(item => {
    const {width, height, left, top, right, bottom} = item.getBoundingClientRect();
    return {width, height, left, top, right, bottom};
  }));
  for (const target of [first, second]) {
    expect(target.width).toBeGreaterThanOrEqual(zoom * 44);
    expect(target.height).toBeGreaterThanOrEqual(zoom * 44);
  }
  const space = Math.max(first.left - second.right, second.left - first.right,
    first.top - second.bottom, second.top - first.bottom);
  // Subtracting distant page coordinates in Firefox can give 23.9996 for 24px.
  expect(Math.round(space)).toBeGreaterThanOrEqual(zoom * gap);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
  return links;
}

for (const profile of ['guided', 'dense'] as const) {
  test(profile + ': specimen navigation reaches both sections in narrow RTL with 200% text only', async ({page}) => {
    await narrowRtlProfile(page, profile);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const links = await checkSpecimenLinks(page, profile, 1);
    const url = page.url();
    for (const [index, fragment] of ['#range-case', '#vendor-editors'].entries()) {
      const link = links.nth(index);
      await expect(link).toHaveCSS('font-size', profile === 'guided' ? '36px' : '32px');
      await expect(link).toHaveAttribute('href', fragment);
      await link.scrollIntoViewIfNeeded();
      // The rectangle alone still passes if a transparent overlay intercepts taps.
      const missed = await link.evaluate(element => {
        const {left, top, width, height} = element.getBoundingClientRect();
        // Center and the four corners inset 1px from a centered 44px target.
        return [[0, 0], [-21, -21], [21, -21], [-21, 21], [21, 21]].filter(([dx, dy]) =>
          !element.contains(document.elementFromPoint(left + width / 2 + dx, top + height / 2 + dy))
        );
      });
      expect(missed, fragment + ' must receive pointer input').toEqual([]);
      await link.focus();
      await expect(link).toBeFocused();
      await link.press('Enter');
      await expect(page).toHaveURL(url + fragment);
      await expect(page.locator(fragment)).toBeInViewport();
    }
  });

  test(profile + ': categories inherit complete semantic profile and preserve input/focus at narrow RTL 200%', async ({page, browserName}, info) => {
    await narrowRtlProfile(page, profile);
    await expect(page.locator('ui-chart svg').first()).toBeVisible();
    const controls = await page.evaluate(() => {
      const fields = [...document.querySelectorAll(
        'cva-specimens input,cva-specimens textarea,cva-specimens select,new-forms textarea,[data-editor=code] .cm-content'
      )];
      (window as any).__profileControls = fields;
      return fields.length;
    });
    expect(controls).toBeGreaterThan(0);
    const selectors = [
      '#profile-categories ui-page-frame',
      '#profile-categories nav[uiNavigation]',
      '#profile-categories ui-card',
      '#profile-categories ui-tabs',
      '#profile-categories ui-alert',
      '#profile-categories ui-badge',
      '#profile-categories ui-statistic',
      '#profile-categories ui-data-table',
      '#profile-categories ui-timeline',
      '#profile-categories ui-scheduler',
      '#profile-categories ui-chart',
      'ui-file-upload',
      'ui-code-editor',
      'ui-transfer-list',
      'ui-tree-select',
    ];
    expect(await page.evaluate(list => list.filter(selector => !document.querySelector(selector)), selectors)).toEqual([]);
    const categories = page.locator(selectors.join(','));
    const readStyles = () => categories.evaluateAll(elements => elements.map(element => {
      const css = getComputedStyle(element);
      const role = (name: string) => css.getPropertyValue('--ui-' + name).trim();
      return {
        element: element.tagName,
        profile: element.closest('[data-ui-profile]')?.getAttribute('data-ui-profile'),
        paddingX: role('space-control-x'), paddingY: role('space-control-y'),
        tableX: role('space-table-x'), tableY: role('space-table-y'), font: role('text-body'), minimum: role('size-control'),
      };
    }));
    // Profiles share the vertical control padding and hit target. Horizontal
    // padding, table rhythm and body size must switch on every category.
    const expected = {
      guided: {paddingX: '16px', paddingY: '8px', tableX: '16px', tableY: '12px', font: '1.125rem', minimum: '44px'},
      dense: {paddingX: '12px', paddingY: '8px', tableX: '12px', tableY: '8px', font: '1rem', minimum: '44px'},
    };
    const draft = page.locator('#card-draft');
    const cell = page.locator('#profile-categories ui-data-table tbody td').first();
    const checkAtZoom = async (current: SpecimenProfile) => {
      const roles = expected[current];
      const styles = await readStyles();
      expect(styles.length).toBeGreaterThan(15);
      for (const item of styles) expect(item, item.element).toMatchObject({profile: current, ...roles});

      // A control can inherit all the right variables yet ignore them in its own CSS.
      await expect(page.locator('main')).toHaveCSS('zoom', '2');
      for (const element of [draft, cell]) {
        await expect(element).toBeVisible();
        await expect(element).toHaveCSS('direction', 'rtl');
        await expect(element).toHaveCSS('font-size', current === 'guided' ? '18px' : '16px');
      }
      await expect(draft).toHaveCSS('padding-inline-start', roles.paddingX);
      await expect(cell).toHaveCSS('padding-inline-start', roles.tableX);
      await expect(draft).toHaveCSS('padding-block-start', roles.paddingY);
      await expect(draft).toHaveCSS('min-block-size', roles.minimum);
      expect((await draft.boundingBox())!.height).toBeGreaterThanOrEqual(2 * 44);
      await expect(cell).toHaveCSS('padding-block-start', roles.tableY);

      await checkSpecimenLinks(page, current, 2);
      return styles;
    };
    await draft.fill('保持する未確定入力');
    await draft.focus();
    await draft.evaluate(element => (element as HTMLInputElement).setSelectionRange(2, 5));
    await page.evaluate(() => { document.querySelector<HTMLElement>('main')!.style.zoom = '2'; });
    await expect(draft).toBeFocused();
    await expect(draft).toHaveValue('保持する未確定入力');
    const before = await checkAtZoom(profile);

    const other = profile === 'guided' ? 'dense' : 'guided';
    await page.evaluate(other => (window as any).__stage.profile.set(other), other);
    await expect(page.locator('main')).toHaveAttribute('data-ui-profile', other);
    await expect(draft).toBeFocused();
    await expect(draft).toHaveValue('保持する未確定入力');
    expect(await draft.evaluate(element => {
      const input = element as HTMLInputElement;
      return [input.selectionStart, input.selectionEnd];
    })).toEqual([2, 5]);
    expect(await page.evaluate(() => (window as any).__profileControls.every((element: Element) => element.isConnected))).toBe(true);
    const after = await checkAtZoom(other);
    expect(after.map(item => item.element)).toEqual(before.map(item => item.element));
    await info.attach('category-profile-evidence', {body: JSON.stringify({before, after}), contentType: 'application/json'});
    const capture = 'foundation-' + profile;
    const pathFor = (name: string) => browserName === 'chromium'
      ? 'test-results/foundation/' + capture + name
      : info.outputPath(capture + name);
    // Firefox caps each screenshot at 32,767 device pixels. At 200% zoom
    // the full catalog is taller, so retain the entire page in adjacent strips.
    if (browserName === 'firefox') {
      const {width, height, step} = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
        step: Math.floor(24_000 / devicePixelRatio),
      }));
      for (let y = 0; y < height; y += step) {
        await page.screenshot({
          path: pathFor('-320-200-rtl-' + y + '.png'), fullPage: true,
          clip: {x: 0, y, width, height: Math.min(step, height - y)},
        });
      }
    } else {
      await page.screenshot({path: pathFor('-320-200-rtl.png'), fullPage: true});
    }
    await page.locator('#profile-categories').evaluate(element => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY));
    await page.screenshot({path: pathFor('-category-viewport.png')});
    const result = await new AxeBuilder({page}).include('#profile-categories').analyze();
    await info.attach('profile-axe', {body: JSON.stringify(result.violations), contentType: 'application/json'});
    expect(result.violations).toEqual([]);
  });
}

test('public CDK direction follows locale, explicit parent Dir and dynamic native ancestors without leaking after destroy',async({page})=>{
 await expect(page.locator('#scope-message')).toHaveAttribute('data-bidi-value','rtl');await expect(page.locator('#scope-message')).toHaveAttribute('data-bidi-signal','rtl');await expect(page.locator('#bidi-external')).toHaveAttribute('data-bidi-value','ltr');await expect(page.locator('#bidi-parent')).toHaveAttribute('data-bidi-value','ltr');await expect(page.locator('#bidi-native')).toHaveAttribute('data-bidi-value','rtl');
 await page.evaluate(()=>{const app=(window as any).__stage;app.rootLocale.set({locale:'ja-JP',direction:'rtl',dateInputFormat:'dd/MM/yyyy',timeZone:'UTC'});});await expect(page.locator('#bidi-root')).toHaveAttribute('data-bidi-value','rtl');await expect(page.locator('#bidi-sibling')).toHaveAttribute('data-bidi-value','rtl');
 await page.evaluate(()=>{(window as any).__stage.nativeDirection.set('ltr');});await expect(page.locator('#bidi-native')).toHaveAttribute('data-bidi-value','ltr');await expect(page.locator('#bidi-native')).toHaveAttribute('data-bidi-signal','ltr');expect(await page.locator('#bidi-native').evaluate(element=>getComputedStyle(element).direction)).toBe('ltr');await expect(page.locator('#bidi-dynamic-scope')).not.toHaveAttribute('dir','rtl');await expect(page.locator('#bidi-sibling')).toHaveAttribute('data-bidi-value','rtl');
 await page.evaluate(()=>{const app=(window as any).__stage;app.nativeDirection.set('rtl');app.parentDirection.set('rtl');});await expect(page.locator('#bidi-native')).toHaveAttribute('data-bidi-value','rtl');await expect(page.locator('#bidi-parent')).toHaveAttribute('data-bidi-value','rtl');await page.evaluate(()=>{(window as any).__stage.parentDirection.set('ltr');});await expect(page.locator('#bidi-parent')).toHaveAttribute('data-bidi-value','ltr');expect(await page.locator('#bidi-parent').evaluate(element=>getComputedStyle(element).direction)).toBe('ltr');
 await page.evaluate(()=>{const app=(window as any).__stage,probe=app.bidiProbes().find((probe:any)=>probe.element.id==='bidi-native');(window as any).__oldBidi=probe.direction;(window as any).__oldBidiElement=probe.element.parentElement;(window as any).__bidiCompleted=false;probe.direction.change.subscribe({complete(){(window as any).__bidiCompleted=true;}});app.showBidiScope.set(false);});await expect(page.locator('#bidi-native')).toHaveCount(0);expect(await page.evaluate(()=>(window as any).__bidiCompleted)).toBe(true);expect(await page.evaluate(()=>(window as any).__oldBidiElement.getAttribute('dir'))).toBe(null);
 await page.evaluate(()=>{const app=(window as any).__stage;app.nativeDirection.set('ltr');app.showBidiScope.set(true);});await expect(page.locator('#bidi-native')).toHaveAttribute('data-bidi-value','ltr');await page.evaluate(()=>{(window as any).__stage.nativeDirection.set(undefined);});await expect(page.locator('#bidi-native')).toHaveAttribute('data-bidi-value','rtl');expect(await page.locator('#bidi-native').evaluate(element=>getComputedStyle(element).direction)).toBe('rtl');
});

test('enlarged time ticks stay separate and the data table retains both local times and source coordinates', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.setViewportSize({width: 320, height: 830});
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  const chart = page.locator('#chart-time');
  const labels = chart.locator('svg text').filter({hasText: /\d:\d\d/});
  await expect(labels.first()).toBeVisible();
  const ticks = () => labels.evaluateAll(nodes => {
    const boxes = nodes.map(node => node.getBoundingClientRect()).sort((a,b) => a.left - b.left);
    const plot = nodes[0]?.closest('svg')?.getBoundingClientRect();
    const viewport = nodes[0]?.closest('.ui-specialist-plot-scroll')?.clientWidth;
    return boxes.length > 1 && !!plot && boxes.every((box, i) =>
      !!viewport && box.width <= viewport && box.left >= plot.left - 1 && box.right <= plot.right + 1 &&
      Math.abs(box.top - boxes[0].top) <= 1 && (!i || box.left > boxes[i-1].right));
  });
  const rows = chart.locator('tbody tr');
  await expect(rows).toHaveCount(2);
  await expect.poll(ticks).toBe(true);
  await expect(chart.locator('svg')).toContainText(/2026[./年-]10[./月-]0?6/);
  for (const [i, time] of ['10:00', '11:00'].entries()) {
    await expect(labels.filter({hasText: time})).toHaveCount(1);
    const coordinate = rows.nth(i).locator('td').nth(2);
    await expect(coordinate).toContainText(time);
    await expect(coordinate).toContainText(['1791248400000','1791252000000'][i]);
    const split = await coordinate.evaluate(el => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        for (const match of n.textContent!.matchAll(/\d{13}|\d\d:\d\d/g)) {
          const range = new Range();
          range.setStart(n, match.index);
          range.setEnd(n, match.index + match[0].length);
          const viewport = el.closest('.ui-specialist-scroll')!.clientWidth;
          if (range.getClientRects().length > 1 || range.getBoundingClientRect().width > viewport) return match[0];
        }
      }
      return null;
    });
    expect(split).toBeNull();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('Chart inherits Intl formatting and keeps explicit values while missing time zones preserve Gantt dates',async({page})=>{
 await page.evaluate(()=>{(window as any).__stage.rootLocale.set({locale:'de-DE',timeZone:'UTC',dateInputFormat:'dd/MM/yyyy',numberOptions:{minimumFractionDigits:2,maximumFractionDigits:2},civilDateOptions:{year:'numeric',month:'2-digit',day:'2-digit'},dateTimeOptions:{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}});});
 await expect(page.locator('#chart-inherited table')).toContainText('1.234,50');await expect(page.locator('#chart-explicit table')).toContainText('1234.5');await expect(page.locator('#chart-time svg')).toContainText('01:00');
 await expect(page.locator('#chart-time table')).toContainText('01:00');
 await page.evaluate(()=>{(window as any).__stage.rootLocale.set({locale:'en-US',timeZone:'Asia/Tokyo',dateInputFormat:'dd/MM/yyyy',civilDateOptions:{year:'numeric',month:'2-digit',day:'2-digit'},dateTimeOptions:{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}});});await expect(page.locator('#chart-time svg')).toContainText('10:00');
 await expect(page.locator('#chart-time table')).toContainText('10:00');
 await page.evaluate(()=>{(window as any).__stage.rootLocale.set({locale:'en-US',timeZone:null,dateInputFormat:'dd/MM/yyyy'});});await expect(page.locator('#chart-time [role=alert]')).toContainText('time zone');await expect(page.locator('#chart-inherited [role=alert]')).toHaveCount(0);await expect(page.locator('#gantt-inherited input[type=date]').first()).toHaveValue('2026-10-06');
 await expect(page.locator('#chart-time table')).not.toContainText(/\d:\d\d/);
 await expect(page.locator('#chart-time table')).toContainText('1791248400000');
});

test('zoneless OnPush consumers observe direct FormControl values for vendor edits and asynchronous acknowledgement/reset',async({page})=>{
 const code=page.locator('#raw-code .cm-content');await code.click();await page.keyboard.press('ControlOrMeta+A');await page.keyboard.type('raw = 7');await expect(page.locator('#raw-code-value')).toHaveText('raw = 7');
 const rich=page.locator('#raw-rich [contenteditable=true]');await rich.click();await page.keyboard.press('ControlOrMeta+A');await page.keyboard.type('Direct vendor change');await expect(page.locator('#raw-rich-value')).toContainText('Direct vendor change');
 const textarea=page.locator('#raw-composer textarea');await textarea.fill('direct ack draft');await expect(page.locator('#raw-text-value')).toHaveText('direct ack draft');await page.locator('#raw-composer button[type=submit]').click();expect(await page.evaluate(()=>{const raw=(window as any).__stage.rawForms();return raw.composer().completeSend(raw.request.requestId,true);})).toBe(true);await expect(page.locator('#raw-text-value')).toHaveText('');await expect(page.locator('#raw-text-status')).toHaveText('INVALID');
 await page.evaluate(()=>{(window as any).__stage.rawForms().text.reset('reset directly');});await expect(page.locator('#raw-text-value')).toHaveText('reset directly');await expect(page.locator('#raw-text-status')).toHaveText('VALID');
 const file=page.locator('#raw-file input[type=file]');await file.setInputFiles({name:'direct.txt',mimeType:'text/plain',buffer:Buffer.from('draft')});await expect(page.locator('#raw-file-value')).toHaveText('direct.txt');await page.evaluate(()=>{(window as any).__stage.rawForms().file.disable();});await expect(file).toBeDisabled();await expect(page.locator('#raw-file-status')).toHaveText('DISABLED');await page.evaluate(()=>{(window as any).__stage.rawForms().file.reset(null);});await expect(page.locator('#raw-file-value')).toHaveText('null');await expect(file).toBeDisabled();
});

test('library structural diagnostics use scoped messages while app failure text and invalid task values retain their meaning',async({page})=>{
 await page.evaluate(()=>{const app=(window as any).__stage;app.rootLocale.set({locale:'en-US',timeZone:'UTC',dateInputFormat:'dd/MM/yyyy',translate:(request:{id:string})=>request.id==='uiFoundation.gantt.invalidTaskOrder'?'End comes before start':undefined});app.profileSpecimens().ganttTasks.update((tasks:any[])=>tasks.map(task=>({...task,end:'2026-10-01'})));});await expect(page.locator('#gantt-inherited [role=alert]')).toHaveText('End comes before start');await expect(page.locator('#gantt-inherited input[type=date]').nth(1)).toHaveValue('2026-10-01');expect(await page.evaluate(()=>(window as any).__stage.profileSpecimens().ganttTasks()[0].end)).toBe('2026-10-01');
 await page.locator('#composer-case button[type=submit]').click();expect(await page.evaluate(()=>{const form=(window as any).__stage.newForms();return form.composer().failSend(form.requests()[0].requestId,'App backend failure');})).toBe(true);await expect(page.locator('#composer-case [role=alert]')).toHaveText('App backend failure');await expect(page.locator('#composer-value')).toHaveText('確認用下書き');
});

test('explicit file value and CVA do not reset rejection through incidental validator signal dependencies',async({page})=>{
 await page.evaluate(()=>{(window as any).__stage.newForms().showControlled.set(true);});const picker=page.locator('#controlled-file input[type=file]');await picker.setInputFiles({name:'retained.txt',mimeType:'text/plain',buffer:Buffer.from('one')});await expect(page.locator('#controlled-file-value')).toHaveText('retained.txt');await expect(page.locator('#controlled-file-status')).toHaveText('VALID');
 await picker.setInputFiles([{name:'accepted.txt',mimeType:'text/plain',buffer:Buffer.from('two')},{name:'bad.txt',mimeType:'text/plain',buffer:Buffer.from('12345')}]);await expect(page.locator('#controlled-file-value')).toHaveText('retained.txt');await expect(page.locator('#controlled-file-status')).toHaveText('INVALID');await expect(page.locator('#controlled-file .ui-media-error')).toContainText('bad.txt');await page.evaluate(()=>{(window as any).__stage.profile.set('dense');});await expect(page.locator('#controlled-file-status')).toHaveText('INVALID');await expect(page.locator('#controlled-file .ui-media-error')).toContainText('bad.txt');
 await page.evaluate(()=>{const form=(window as any).__stage.newForms();form.controlledControl.reset(form.controlledControl.value);});await expect(page.locator('#controlled-file-status')).toHaveText('VALID');await expect(page.locator('#controlled-file .ui-media-error')).not.toBeVisible();await expect(picker).toHaveValue('');
});

test('a custom option template reflects the application value while the listbox owns selection',async({page})=>{
 const list=page.getByRole('listbox',{name:'App list'});
 const first=list.getByRole('option',{name:'App A'}),second=list.getByRole('option',{name:'App B'});
 await expect(first.locator('strong bdi')).toHaveText('App A');
 await first.click();
 await expect(first).toHaveAttribute('aria-selected','false');
 await expect(first.locator('strong,svg')).toHaveCount(0);
 await expect(first.locator('bdi')).toHaveText('App A');
 await expect(second.locator('strong bdi')).toHaveText('App B');
 await expect(second.locator('svg[aria-hidden=true]')).toBeVisible();
});

test('long custom choices leave a clear checkmark at 200% in both directions', async ({page}) => {
  await page.setViewportSize({width:320,height:820});
  const list = page.getByRole('listbox',{name:'App list'});
  await page.evaluate(() => (window as any).__stage.profile.set('dense'));
  await expect(page.locator('main')).toHaveAttribute('data-ui-profile','dense');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
    (window as any).__stage.localeChoices = [{value:'a',label:'HardwareSetId'},{value:'b',label:'App B'}];
  });
  await page.evaluate(() => (window as any).__stage.profile.set('guided'));
  await expect(page.locator('main')).toHaveAttribute('data-ui-profile','guided');
  const first = list.getByRole('option',{name:'HardwareSetId'});
  await expect(first.locator('strong bdi')).toHaveText('HardwareSetId');
  for (const direction of ['ltr','rtl']) {
    await list.evaluate((node,dir) => node.setAttribute('dir',dir),direction);
    const layout = await first.evaluate(row => {
      const bounds = row.getBoundingClientRect();
      const mark = row.querySelector('svg')!.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(row.querySelector('bdi')!);
      const text = Array.from(range.getClientRects());
      const rtl = getComputedStyle(row).direction === 'rtl';
      return {
        separated: text.length > 0 && text.every(rect => rtl ? rect.left > mark.right : rect.right < mark.left),
        contained: [...text,mark].every(rect => rect.left >= bounds.left && rect.right <= bounds.right &&
          rect.top >= bounds.top && rect.bottom <= bounds.bottom),
        fits: row.scrollWidth <= row.clientWidth + 1,
      };
    });
    expect.soft(layout,direction).toEqual({separated:true,contained:true,fits:true});
  }
  await first.click();
  await expect(first).toHaveAttribute('aria-selected','false');
  await expect(first.locator('svg')).toHaveCount(0);
});

test('selection and the active outline survive palettes where muted or focus matches the selection fill',async({page})=>{
  const list = page.getByRole('listbox',{name:'App list'});
  const first = list.getByRole('option',{name:'App A'});
  const second = list.getByRole('option',{name:'App B'});
  await list.evaluate(node=>{
    node.style.setProperty('--ui-color-selected-surface','var(--ui-color-focus)');
    node.style.setProperty('--ui-color-selected-text','#fff');
  });
  await list.press('Home');
  await expect(list).toHaveAttribute('aria-activedescendant',(await first.getAttribute('id'))!);
  const outline = await first.evaluate(row=>{
    const style=getComputedStyle(row);
    return style.outlineStyle!=='none' && parseFloat(style.outlineWidth)>0 && style.outlineColor!==style.backgroundColor;
  });
  expect.soft(outline,'keyboard focus inside the selected row').toBe(true);
  await list.press('ArrowDown');
  await expect(list).toHaveAttribute('aria-activedescendant',(await second.getAttribute('id'))!);
  await list.evaluate(node=>node.style.setProperty('--ui-color-selected-surface','var(--ui-color-muted)'));
  await page.evaluate(()=>{
    (window as any).__stage.localeChoices=[{value:'a',label:'App A',disabled:true},{value:'b',label:'App B'}];
  });
  await page.evaluate(() => (window as any).__stage.profile.set('dense'));
  await expect(first).toHaveAttribute('aria-disabled','true');
  await expect(first).toHaveAttribute('aria-selected','true');
  await expect(first.locator('svg')).toBeVisible();
  const colors = await first.evaluate(row=>{
    const style=getComputedStyle(row);
    return {text:style.color,check:getComputedStyle(row.querySelector('path')!).stroke,fill:style.backgroundColor};
  });
  expect.soft(colors.text).not.toBe(colors.fill);
  expect.soft(colors.check).not.toBe(colors.fill);
});
