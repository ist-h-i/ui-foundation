import {randomUUID} from 'node:crypto';
import {expect,test} from './catalog-test';

test.use({viewport:{width:1280,height:900},reducedMotion:'no-preference'});
// Firefox warns when the trace recorder reads layout in the new document
// before its stylesheets load. Keep screenshots and all console checks.
test.use({trace:{mode:'retain-on-failure',snapshots:false}});
test('each project can be discarded independently before leaving, retaining the actor on return',async({page})=>{
  const actor=randomUUID();
  const scene=()=>page.locator('[data-scene-name]');
  const status=()=>page.locator('[data-save-status]');
  const rename=async(text:string)=>{
    await scene().fill(text);
    await scene().press('Enter');
    await expect(status()).toHaveText('未保存');
  };
  await page.goto('/catalog/integration/editor?example=product&probe=1&actor='+actor);
  await page.locator('ui-scene-list summary').press('Enter');
  await expect(status()).toHaveText('保存済み');
  await rename('保存する原本');
  await page.locator('[data-save]').click();
  await expect(status()).toHaveText('保存済み');
  await rename('変更1');
  const project=page.locator('#example');
  await project.selectOption('lesson');
  await expect(status()).toHaveText('保存済み');
  await rename('変更2');
  for(const id of ['lesson','product']){
    await expect(project).toHaveValue(id);
    await page.locator('[data-leave]').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.locator('[data-proceed]').press('Enter');
  }
  // Wait for each document before Playwright requests layout in the new page.
  await page.waitForURL('/catalog/integration/?actor='+actor,{waitUntil:'load'});
  await page.locator('main a[href*="/editor?"]').press('Enter');
  await page.waitForURL('**/integration/editor?*',{waitUntil:'load'});
  await expect(scene()).toHaveValue('保存する原本');
});

// On macOS WebKit, Option+Tab includes native links in the keyboard traversal.
const linkStep=(browserName:string)=>browserName==='webkit'&&process.platform==='darwin'?'Alt+Tab':'Tab';

test.describe('narrow screen at 200% text',()=>{
  test.use({viewport:{width:320,height:850},reducedMotion:'reduce'});

  test('application links stay available without tabbing through five destinations or losing a note',async({page,browserName})=>{
    const actor=randomUUID();
    await page.goto('/catalog/integration/business?lang=en&dir=rtl&profile=dense&actor='+actor);
    await page.locator('[data-ready=true]').waitFor();
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    const note=page.locator('[data-note=B]');
    await note.fill('Continue here');
    const toggle=page.locator('header summary');
    await toggle.press('Enter');
    const links=page.locator('header nav a');
    await expect(links).toHaveCount(5);
    await page.keyboard.press(linkStep(browserName));
    await expect(links.first()).toBeFocused();
    await expect(links.first()).toHaveAttribute('aria-current','page');
    await expect(links.last()).toHaveAttribute('href','/catalog/integration/site?dir=rtl&lang=en&profile=dense&actor='+actor);
    await toggle.press('Space');
    await expect(links.first()).toBeHidden();
    await page.keyboard.press('Tab');
    await expect(page.locator('main :focus')).toHaveCount(1);
    await expect(note).toHaveValue('Continue here');
  });

  test('keyboard access to both pane edges and the request stays intact after permission loss',async({page})=>{
    const actor=randomUUID();
    await page.goto('/catalog/integration/business?actor='+actor);
    await page.locator('[data-ready=true]').waitFor();
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    const note=page.locator('[data-note=B]');
    await note.fill('確認中');
    const list=page.getByRole('region',{name:'審査一覧',exact:true});
    const detail=page.getByRole('region',{name:'申請の詳細',exact:true});
    const edges=async(pane:typeof list)=>{
      await pane.press('End');
      // Wait for the native End scroll to settle before reversing direction.
      await expect.poll(()=>pane.evaluate(async el=>{
        const top=el.scrollTop;
        if(top<=0||el.scrollHeight-el.clientHeight-top>1)return false;
        for(let frame=0;frame<3;frame++){
          await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
          if(el.scrollTop!==top||el.scrollHeight-el.clientHeight-top>1)return false;
        }
        return true;
      })).toBe(true);
      await pane.press('Home');
      await expect.poll(()=>pane.evaluate(el=>el.scrollTop)).toBe(0);
    };
    await edges(list);
    const last=list.locator('[data-item-key=C] [data-collection-control]').first();
    await last.press('Enter');
    await expect(last).toBeFocused();
    await expect(last).toBeInViewport({ratio:1});
    await page.keyboard.press('Escape');
    const deny=await page.request.put('/fixture/integration/'+actor+'/business/control',{data:{permitted:false}});
    expect(deny.ok()).toBe(true);
    const opener=list.locator('[data-detail=B]');
    await opener.press('Enter');
    await expect(page.locator('[data-blocked]')).toContainText('閲覧のみ');
    await expect(detail.getByRole('heading',{name:'備品購入'})).toBeFocused();
    await expect(detail.getByRole('heading',{name:'備品購入'})).toBeInViewport({ratio:1});
    await edges(detail);
    const close=detail.locator('[data-close-detail]');
    await close.focus();
    await expect(close).toBeInViewport({ratio:1});
    await page.keyboard.press('Enter');
    await expect(opener).toBeFocused();
    await expect(opener).toBeInViewport({ratio:1});
    await expect(note).toHaveValue('確認中');
    await expect(last).toBeDisabled();
  });

  test('reading units follow the numeric value in RTL, including after a missing observation',async({page})=>{
    await page.goto('/catalog/integration/analysis?lang=en&dir=rtl&profile=dense');
    const point=page.locator('[data-point="2000"]');
    await point.waitFor();
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    await point.press('Enter');
    await expect(point).toHaveText('2 s');
    await expect(point).toHaveCSS('direction','ltr');
    await page.locator('[data-annotation]').fill('Follow up');
    await page.locator('[data-gap]').press('Enter');
    await page.locator('[data-live]').press('Enter');
    await point.press('Enter');
    await expect(point).toHaveAttribute('aria-pressed','true');
    await expect(point).toHaveCSS('direction','ltr');
    await expect(page.locator('bdi').filter({has:page.locator('[data-reading]')})).toHaveText('— No data');
    await expect(page.locator('[data-annotation]')).toHaveValue('Follow up');
  });

  test('display options preserve the drawing and an invalid draft while changing language and density',async({page})=>{
    await page.goto('/catalog/integration/editor?actor='+randomUUID());
    await page.locator('main h1').waitFor();
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    const options=page.locator('[data-display-options] summary');
    const stage=page.locator('[data-stage] [data-surface]');
    await expect(page.locator('#lang')).toBeHidden();
    await options.press('Tab');
    await expect(stage).toBeFocused();
    const original=await stage.elementHandle();
    await page.locator('ui-scene-list summary').press('Enter');
    const field=page.locator('[data-scene-duration]');
    await field.fill('-');
    await options.press('Enter');
    for(const id of ['#lang','#dense','#rtl'])await page.locator(id).press('Enter');
    await options.press('Space');
    await expect(options).toBeFocused();
    await expect(page.locator('#lang')).toBeHidden();
    await expect(page.locator('main')).toHaveAttribute('data-ui-profile','dense');
    await expect(page.locator('main')).toHaveAttribute('dir','rtl');
    await expect(page.locator('main h1')).toHaveText('Playback studio');
    expect(await original.evaluate(el=>el.isConnected)).toBe(true);
    await page.locator('[data-review]').press('Enter');
    await page.locator('[data-reveal]').press('Enter');
    await expect(field).toBeFocused();
    await expect(field).toHaveValue('-');
    await expect(page.locator('main')).toHaveAttribute('data-revision','0');
  });

  for(const mode of ['animated','static'])test('the entire heading focus ring stays visible on Back in '+mode+' mode',async({page,browserName})=>{
    await page.emulateMedia({reducedMotion:mode==='static'?'reduce':'no-preference'});
    await page.goto('/catalog/integration/site'+(mode==='static'?'?static=1':''));
    await page.locator('main h1').waitFor();
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    const visit=async(id:string)=>{
      const heading=page.locator('#'+id);
      await expect(heading).toBeFocused();
      await expect(page).toHaveURL(new RegExp('#'+id+'$'));
      await expect(page.locator('[data-chapter='+id+']')).toHaveAttribute('aria-current','page');
      // Measure the browser's own final scroll position before any locator interaction.
      await expect.poll(()=>heading.evaluate(el=>{
        const rect=el.getBoundingClientRect(),style=getComputedStyle(el);
        const margin=parseFloat(style.outlineWidth)+parseFloat(style.outlineOffset);
        return el.matches(':focus-visible')&&style.outlineStyle==='solid'&&parseFloat(style.outlineWidth)>0&&
          rect.top>=margin&&rect.bottom+margin<=innerHeight&&rect.left>=margin&&rect.right+margin<=innerWidth;
      })).toBe(true);
    };
    const sea=page.locator('[data-chapter=sea]');
    for(let i=0;i<8&&!await sea.evaluate(el=>el===document.activeElement);i++)
      await page.keyboard.press(linkStep(browserName));
    await expect(sea).toBeFocused();
    await page.keyboard.press('Enter');
    await visit('sea');
    await page.locator('[data-chapter=cloud]').press('Enter');
    await visit('cloud');
    await page.goBack();
    await visit('sea');
  });
});
