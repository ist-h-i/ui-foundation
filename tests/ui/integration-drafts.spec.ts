import AxeBuilder from '@axe-core/playwright';
import type {Locator, Page} from '@playwright/test';
import {expect,test} from './catalog-test';

test.use({viewport:{width:1280,height:900},reducedMotion:'no-preference'});

const main=(page:Page)=>page.locator('main[data-revision]');
const scene=(page:Page)=>page.locator('[data-scene-name]');
const key=(page:Page,time:number)=>page.locator('[data-lane="transfer"] [data-key="'+time+'"]');
const value=(page:Page)=>page.locator('[data-key-value]');
const review=(page:Page)=>page.locator('[data-review]');
const status=(page:Page)=>page.locator('[data-save-status]');
const undo=(page:Page)=>page.locator('header [data-action=undo]');
const modal=(page:Page)=>page.getByRole('dialog');
const read=async(page:Page)=>JSON.parse((await page.locator('#playback-state').getAttribute('data-value'))!);

async function open(page:Page,query=''){
  await page.goto('/catalog/integration/editor?example=product&probe=1'+query);
  await page.locator('ui-scene-list summary').press('Enter');
  await page.locator('main > details > summary').last().press('Enter');
  await expect(page.locator('[data-reload]')).toBeEnabled();
}
async function rename(page:Page,text:string){
  await scene(page).fill(text);
  await scene(page).press('Enter');
  await expect(main(page)).toHaveAttribute('data-drafts','0');
  await expect(status(page)).toHaveText('未保存');
}
async function saved(page:Page){
  await open(page);
  await rename(page,'原本');
  await page.locator('[data-save]').click();
  await expect(status(page)).toHaveText('保存済み');
  await key(page,4000).press('Enter');
  await expect(main(page)).toHaveAttribute('data-time','4000');
}
async function clean(page:Page,selector:string){
  const result=await new AxeBuilder({page}).include(selector).analyze();
  expect(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
}

for(const applied of [false,true])for(const draft of [false,true]){
  test('reload saved version, applied='+applied+', draft='+draft,async({page})=>{
    let loads=0;
    page.on('request',request=>{if(request.url().endsWith('/0')&&request.url().includes('/fixture/drawing/'))loads++;});
    await saved(page);
    if(applied)await rename(page,'確定後');
    if(draft)await scene(page).fill('未確定');
    const before=await read(page);
    const reload=page.locator('[data-reload]');
    await reload.press('Enter');
    if(draft||applied){
      await expect(modal(page)).toBeVisible();
      await expect(modal(page).locator('[data-uncommitted]')).toHaveCount(applied?1:0);
      await expect(modal(page).locator('[data-draft]')).toHaveCount(draft?1:0);
      expect(loads).toBe(0);
      if(draft){
        await expect(status(page)).not.toHaveText('保存済み');
        await expect(page.locator('[data-proceed]')).toBeDisabled();
        if(applied)await clean(page,'dialog');
        await page.locator('[data-reveal]').press('Enter');
        await expect(scene(page)).toBeFocused();
        await expect(scene(page)).toHaveValue('未確定');
      }else{
        await page.locator('[data-continue]').press('Enter');
        await expect(reload).toBeFocused();
      }
      await expect(main(page)).toHaveAttribute('data-time','4000');
      expect(await read(page)).toEqual(before);
      await reload.press('Enter');
      if(draft)await page.locator('[data-mark]').check();
      const proceed=page.locator('[data-proceed]');
      await expect(proceed).toBeEnabled();
      await proceed.press('Enter');
    }
    await expect(main(page)).toHaveAttribute('data-time','0');
    await expect(main(page)).toHaveAttribute('data-revision','0');
    await expect(main(page)).toHaveAttribute('data-drafts','0');
    await expect(scene(page)).toHaveValue('原本');
    await expect(status(page)).toHaveText('保存済み');
    await expect(modal(page)).toHaveCount(0);
    expect(loads).toBe(1);
  });
}

// @trace {"kind":"specification","artifact_id":"playback__editing--specification","item_id":"editing","observed_revision":1,"check_kind":"e2e"}
test('a stale read cannot replace the project even if the draft list became empty again',async({page})=>{
  await saved(page);
  const before=await read(page),stamp=await main(page).getAttribute('data-draft-revision');
  let release!:()=>void;
  const gate=new Promise<void>(resolve=>{release=resolve;});
  await page.route('**/fixture/drawing/*/0',async route=>{
    const response=await route.fetch();
    await gate;
    await route.fulfill({response});
  });
  await page.locator('[data-reload]').click();
  await expect(main(page)).toHaveAttribute('data-reading','true');
  await scene(page).fill('追加入力');
  await scene(page).press('Escape');
  await expect(main(page)).toHaveAttribute('data-drafts','0');
  await expect(main(page)).not.toHaveAttribute('data-draft-revision',stamp!);
  release();
  await expect(main(page)).toHaveAttribute('data-reading','false');
  await expect(page.locator('main > .problem')).toContainText('現在の内容を残しました');
  expect(await read(page)).toEqual(before);
  await expect(main(page)).toHaveAttribute('data-time','4000');
  await expect(scene(page)).toBeFocused();
});

test('confirmed replacement waits for validation and retains edits typed while the response was pending',async({page})=>{
  await saved(page);
  await rename(page,'編集中の文書');
  await scene(page).fill('残す下書き');
  const before=await read(page);
  await page.locator('[data-json]').fill('{"version":2}');
  await page.locator('[data-import]').click();
  await page.locator('[data-mark]').check();
  await page.locator('[data-proceed]').click();
  await expect(page.locator('main > .problem')).toContainText('保持しました');
  await expect(scene(page)).toHaveValue('残す下書き');
  expect(await read(page)).toEqual(before);
  let release!:()=>void;
  const gate=new Promise<void>(resolve=>{release=resolve;});
  await page.route('**/fixture/drawing/*/0',async route=>{
    const response=await route.fetch();
    await gate;
    await route.fulfill({response});
  });
  await page.locator('[data-reload]').click();
  await page.locator('[data-mark]').check();
  await page.locator('[data-proceed]').click();
  await expect(main(page)).toHaveAttribute('data-reading','true');
  await expect(scene(page)).toHaveValue('残す下書き');
  await scene(page).fill('読込中の追加入力');
  release();
  await expect(main(page)).toHaveAttribute('data-reading','false');
  await expect(scene(page)).toHaveValue('読込中の追加入力');
  await expect(main(page)).toHaveAttribute('data-time','4000');
  expect(await read(page)).toEqual(before);
  await clean(page,'main');
});

async function compose(field:Locator,text:string){
  await field.focus();
  await field.evaluate((input:HTMLInputElement,text)=>{
    input.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}));
    input.value=text;
    input.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true,data:text}));
  },text);
}

test('composing, invalid and rejected fields stay separate, including on controlled departure',async({page})=>{
  await saved(page);
  await value(page).fill('1000001');
  await page.locator('[data-edit=apply-key]').click();
  await expect(value(page)).toBeFocused();
  await expect(value(page)).toHaveValue('1000001');
  await page.locator('[data-scene-duration]').fill('-');
  await compose(scene(page),'変換中');
  await scene(page).dispatchEvent('keydown',{key:'Enter',isComposing:true});
  await page.locator('[data-leave]').click();
  await expect(page.locator('[data-phase=composing] [data-mark]')).toBeDisabled();
  await expect(page.locator('[data-phase=invalid]')).toHaveCount(2);
  await expect(page.locator('[data-proceed]')).toBeDisabled();
  await scene(page).dispatchEvent('compositionend');
  await expect(modal(page).getByRole('alert')).toContainText('変わりました');
  await expect(modal(page).locator('[data-proceed]')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(scene(page)).toHaveValue('変換中');
  await review(page).click();
  await page.locator('[data-phase=editing] [data-discard]').click();
  await expect(modal(page).locator('[data-draft]')).toHaveCount(2);
  await page.locator('[data-continue]').click();
  await expect(scene(page)).toHaveValue('原本');
  await expect(page.locator('[data-scene-duration]')).toHaveValue('-');
  await expect(value(page)).toHaveValue('1000001');
  await expect(main(page)).toHaveAttribute('data-revision','1');
});

test('Undo parks a key draft, Redo reconnects it and a new branch cannot inherit it',async({page})=>{
  await open(page);
  await page.locator('[data-seek]').fill('3000');
  const add=page.locator('[data-edit=add-key]');
  await add.click();
  const original=await value(page).inputValue();
  await value(page).fill('250');
  await undo(page).click();
  await expect(key(page,3000)).toHaveCount(0);
  await review(page).click();
  await expect(page.locator('[data-draft]')).toHaveAttribute('data-availability','detached');
  await page.keyboard.press('Escape');
  await page.locator('[data-action=redo]').click();
  await expect(value(page)).toHaveValue('250');
  await undo(page).click();
  await page.locator('ui-playback-track-list summary').click();
  await page.locator('[data-edit=down]').click();
  await add.click();
  await expect(value(page)).toHaveValue(original);
  await expect(page.locator('[data-action=redo]')).toBeDisabled();
  await review(page).click();
  await page.locator('[data-reveal]').click();
  const recovered=page.locator('[data-recovered-draft]');
  await expect(recovered).toBeFocused();
  await expect(recovered).toHaveValue('250');
  await expect(recovered).toHaveAttribute('readonly','');
  expect(original).toBe('360');
  await value(page).fill('361');
  await review(page).click();
  await page.locator('[data-availability=detached] [data-discard]').click();
  await expect(page.locator('[data-availability=attached]')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(recovered).toHaveCount(0);
  await expect(value(page)).toHaveValue('361');
  await value(page).press('Enter');
  await expect(main(page)).toHaveAttribute('data-drafts','0');
});

test('field review restores the original page, object, unit and layer with keyboard access',async({page})=>{
  await open(page,'&lang=en&profile=dense&dir=rtl');
  await page.locator('[data-mode=base]').press('Enter');
  await page.locator('[data-object-id=packet]').press('Enter');
  await page.locator('[data-field=unit]').selectOption('mm');
  await page.locator('[data-field=width]').fill('-3');
  await page.locator('[data-field=width]').press('Enter');
  await page.locator('ui-drawing-layers summary').press('Enter');
  const layer=page.locator('[data-field=layerName]');
  await layer.fill('   ');
  await layer.press('Enter');
  await page.locator('[data-field=unit]').selectOption('px');
  await page.locator('[data-action=add-page]').press('Enter');
  await page.locator('[data-mode=preview]').press('Enter');
  await page.setViewportSize({width:320,height:880});
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  await review(page).press('Enter');
  await expect(page.locator('[data-phase=invalid]')).toHaveCount(2);
  await page.locator('[data-draft]').filter({hasText:'mm'}).locator('[data-reveal]').press('Enter');
  const width=page.locator('[data-field=width]');
  await expect(width).toBeFocused();
  await expect(width).toHaveValue('-3');
  await expect(page.locator('[data-field=unit]')).toHaveValue('mm');
  await width.press('Escape');
  await review(page).press('Enter');
  await page.locator('[data-reveal]').press('Enter');
  await expect(layer).toBeFocused();
  await expect(layer).toHaveValue('   ');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await layer.press('Escape');
  await expect(main(page)).toHaveAttribute('data-drafts','0');
});

test('a late compositionend releases only the original project field',async({page})=>{
  await open(page);
  await compose(scene(page),'核');
  const project=page.locator('#example');
  await project.selectOption('lesson');
  const other=await scene(page).inputValue();
  await scene(page).dispatchEvent('compositionend');
  await expect(scene(page)).toHaveValue(other);
  await expect(main(page)).toHaveAttribute('data-drafts','0');
  await project.selectOption('product');
  await expect(scene(page)).toHaveValue('核');
  await review(page).click();
  await expect(page.locator('[data-draft]')).toHaveAttribute('data-phase','editing');
  await page.locator('[data-discard]').click();
  await expect(main(page)).toHaveAttribute('data-drafts','0');
});

test('a duplicated caption has its own keys even if a branch reuses the same track ID',async({page})=>{
  await open(page);
  const duplicate=async()=>{
    await page.locator('[data-mode=base]').click();
    await page.locator('[data-object-id=caption]').click();
    await page.locator('[data-drawing-edit]').selectOption('duplicate');
    await page.locator('ui-drawing-toolbar [data-action=apply]').click();
    await page.locator('[data-mode=keys]').click();
    const details=page.locator('ui-playback-track-list summary');
    if(!await page.locator('[data-track]').isVisible())await details.click();
    await page.locator('[data-track]').selectOption('track-4');
    await page.locator('[data-lane="track-4"] [data-key="0"]').click();
  };
  await duplicate();
  const original=await value(page).inputValue();
  await value(page).fill('退避する文字');
  await undo(page).click();
  await duplicate();
  await expect(value(page)).toHaveValue(original);
  await review(page).click();
  await expect(page.locator('[data-draft]')).toHaveAttribute('data-availability','detached');
  await page.locator('[data-reveal]').click();
  await expect(page.locator('[data-recovered-draft]')).toHaveValue('退避する文字');
});

test('a missing compositionend cannot lock an earlier project or intercept new input',async({page})=>{
  await open(page);
  await compose(scene(page),'前の入力');
  const project=page.locator('#example');
  await project.selectOption('lesson');
  await scene(page).fill('次の入力');
  await expect(main(page)).toHaveAttribute('data-drafts','1');
  await compose(scene(page),'別の変換');
  await scene(page).dispatchEvent('compositionend');
  await project.selectOption('product');
  await expect(scene(page)).toHaveValue('前の入力');
  await review(page).click();
  await expect(page.locator('[data-draft]')).toHaveAttribute('data-phase','editing');
  await page.locator('[data-discard]').click();
  await expect(main(page)).toHaveAttribute('data-drafts','0');
});

test('removing the composing key field leaves a recoverable draft',async({page})=>{
  await saved(page);
  await compose(value(page),'途中の値');
  await page.locator('[data-seek]').fill('3000');
  await page.locator('[data-edit=add-key]').click();
  await review(page).click();
  await expect(page.locator('[data-draft]')).toHaveAttribute('data-phase','editing');
  await page.locator('[data-discard]').click();
  await expect(main(page)).toHaveAttribute('data-drafts','0');
});

for(const drawing of [false,true])test('a late composing input keeps the new target draft, drawing='+drawing,async({page})=>{
  await open(page);
  if(drawing)await page.locator('[data-mode=base]').click();
  const field=drawing?page.locator('[data-field=width]'):scene(page);
  const select=async(first:boolean)=>{
    if(!drawing)return page.locator('#example').selectOption(first?'product':'lesson');
    const target=page.locator('[data-object-id='+(first?'packet':'caption')+']');
    await target.click();
    await expect(target).toHaveAttribute('aria-pressed','true');
  };
  if(drawing)await select(true);
  await compose(field,'途中');
  await select(false);
  await field.fill('57');
  await field.evaluate((input:HTMLInputElement)=>{
    input.value='遅着';
    input.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true,data:'遅着'}));
    input.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true}));
  });
  await expect(field).toHaveValue('57');
  for(const inputType of ['insertFromComposition','insertCompositionText','']){
    await field.dispatchEvent('compositionend');
    await field.evaluate((input:HTMLInputElement,inputType)=>{
      input.value='83';
      input.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:false,data:'83',inputType}));
    },inputType);
    await expect(field).toHaveValue('57');
  }
  await field.dispatchEvent('compositionend');
  await field.fill('59');
  await expect(field).toHaveValue('59');
  // A final input with the same payload can be a replay. A different
  // payload is a new edit even when the browser omits inputType.
  for(const data of ['83','61']){
    await field.evaluate((input:HTMLInputElement,data)=>{
      input.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'83'}));
      input.value=data;
      input.dispatchEvent(new InputEvent('input',{bubbles:true,data}));
    },data);
    await expect(field).toHaveValue(data==='83'?'59':'61');
  }
  await compose(field,'62');
  await field.dispatchEvent('compositionend');
  await expect(field).toHaveValue('62');
  if(drawing){
    // Keep the pointer down through the blur commit. Its status update must not
    // move the packet button out from under the pointer before release.
    const packet=page.locator('[data-object-id=packet]');
    await packet.hover();
    await page.mouse.down();
    await expect(status(page)).toHaveText('未保存・未確定の入力あり');
    await page.mouse.up();
    await expect(packet).toHaveAttribute('aria-pressed','true');
    await page.setViewportSize({width:320,height:844});
    await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    const statusBox=await status(page).evaluate(el=>{
      const rect=el.getBoundingClientRect();
      const button=el.parentElement!.querySelector('[data-review]')!.getBoundingClientRect();
      const range=document.createRange();
      range.selectNodeContents(el);
      return {
        glyphs:rect.width/parseFloat(getComputedStyle(el).fontSize),
        covered:Array.from(range.getClientRects()).some(r=>r.left<button.right&&r.right>button.left&&
          r.top<button.bottom&&r.bottom>button.top),
      };
    });
    expect(statusBox.covered).toBe(false);
    expect(statusBox.glyphs).toBeGreaterThanOrEqual(4);
    await expect(review(page)).toBeVisible();
  }else await select(true);
  await expect(field).toHaveValue('途中');
});

test('disabling a field interrupts composition and permits a new edit after re-enabling',async({page})=>{
  await open(page);
  // The app can change editability without a pointerdown or a native blur.
  const toggle=()=>page.locator('[data-disable-fields]').evaluate((button:HTMLButtonElement)=>button.click());
  for(const drawing of [false,true]){
    if(drawing){
      await page.locator('[data-mode=base]').click();
      await page.locator('[data-object-id=packet]').click();
    }
    const field=drawing?page.locator('[data-field=width]'):scene(page);
    for(const ended of [false,true]){
      await compose(field,'途中');
      await toggle();
      await expect(field).toBeDisabled();
      if(ended)await field.dispatchEvent('compositionend');
      await toggle();
      await expect(field).toBeEnabled();
      await expect(field).toHaveValue('途中');
      await field.fill('65');
      await field.press(ended?'Enter':'Escape');
      await expect(main(page)).toHaveAttribute('data-drafts','0');
      if(ended)await expect(field).toHaveValue('65');
    }
  }
});

test('review identifies the object and discards only its invalid width',async({page})=>{
  await open(page);
  await page.locator('[data-mode=base]').press('Enter');
  const width=page.locator('[data-field=width]');
  for(const [id,text] of [['packet','-3'],['caption','-4']]){
    const object=page.locator('[data-object-id='+id+']');
    await expect(object).toBeVisible();
    await object.press('Enter');
    // The page and a selected object both expose a width field.
    await expect(object).toHaveAttribute('aria-pressed','true');
    await width.fill(text);await width.press('Enter');
  }
  await review(page).press('Enter');
  const rows=modal(page).locator('[data-draft]');
  await expect(rows).toHaveCount(2);
  await rows.filter({hasText:'packet'}).locator('[data-discard]').press('Enter');
  await expect(rows).toHaveCount(1);
  await rows.filter({hasText:'caption'}).locator('[data-reveal]').press('Enter');
  await expect(width).toBeFocused();
  await expect(width).toHaveValue('-4');
});

for (const switchObject of [false,true]) test(switchObject
  ? 'review restores the drafted vertex after another object was selected'
  : 'unresolved vertex coordinates cannot move to another point on insertion or deletion',async({page})=>{
  await open(page);
  await page.locator('[data-mode=base]').click();
  await page.locator('[data-drawing-tool]').selectOption('polygon');
  await page.locator('ui-drawing-toolbar [data-action=add]').click();
  const point=page.locator('[data-field=pointIndex]'),x=page.locator('[data-field=pointX]');
  const insert=page.locator('[data-action=add-point]'),remove=page.locator('[data-action=remove-point]');
  await point.fill('6');await point.press('Enter');
  await expect(x).toHaveValue('25');
  await x.fill('-');await x.press('Enter');
  await expect(x).toHaveAttribute('aria-invalid','true');
  if(switchObject){
    await page.locator('[data-object-id=packet]').press('Enter');
    await expect(point).toHaveCount(0);
  }else{
    await point.fill('1');await point.press('Enter');
    await expect(x).toHaveValue('0');
    await expect(insert).toBeDisabled();
    await expect(remove).toBeDisabled();
  }
  await review(page).press('Enter');
  await modal(page).locator('[data-reveal]').click();
  await expect(x).toBeFocused();
  await expect(point).toHaveValue('6');
  await expect(x).toHaveValue('-');
  await expect(remove).toBeDisabled();
  await x.press('Escape');
  await expect(main(page)).toHaveAttribute('data-drafts','0');
  await expect(insert).toBeEnabled();
  await remove.click();
  await expect(point).toHaveValue('5');
  await expect(x).not.toHaveValue('-');
});

test('an older vertex list with the same length never inherits an edited coordinate',async({page})=>{
  await open(page);
  await page.locator('[data-mode=base]').click();
  await page.locator('[data-drawing-tool]').selectOption('polygon');
  await page.locator('ui-drawing-toolbar [data-action=add]').click();
  const point=page.locator('[data-field=pointIndex]'),x=page.locator('[data-field=pointX]');
  const insert=page.locator('[data-action=add-point]'),remove=page.locator('[data-action=remove-point]');
  async function choose(index:string){
    await point.fill(index);await point.press('Enter');
    await expect(point).toHaveValue(index);
  }
  await insert.click();
  await expect(point).toHaveValue('2');
  await choose('7');
  await expect(x).toHaveValue('25');
  await remove.click();
  await expect(point).toHaveValue('6');
  await choose('2');
  await expect(x).toHaveValue('12.5');
  await x.fill('-');await x.press('Enter');
  await expect(remove).toBeDisabled();
  await undo(page).click();
  await expect(insert).toBeEnabled();
  await undo(page).click();
  await choose('2');
  await expect(x).toHaveValue('25');
  await expect(remove).toBeEnabled();
  await review(page).press('Enter');
  const parked=modal(page).locator('[data-availability=detached]');
  await expect(parked).toHaveCount(1);
  await parked.locator('[data-reveal]').press('Enter');
  await expect(page.locator('ui-drawing-inspector [data-recovered-draft]')).toHaveValue('-');
  const redo=page.locator('header [data-action=redo]');
  await redo.click();await redo.click();
  await choose('2');
  await expect(x).toHaveValue('-');
  await expect(insert).toBeDisabled();
});
