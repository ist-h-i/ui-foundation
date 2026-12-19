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
