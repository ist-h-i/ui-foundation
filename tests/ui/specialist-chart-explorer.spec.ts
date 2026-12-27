import {test,expect} from './catalog-test';
import {openSpecialistCatalog,openSpecialistSurface,profiles} from './specialist-test-helpers';

test.use({reducedMotion:'reduce'});

for(const profile of profiles){
 test(profile+': heatmap paints real cells, rejects an incompatible explicit axis, and restores the same data',async({page},info)=>{
  await openSpecialistCatalog(page,profile);
  await page.getByLabel('グラフの種別').selectOption('heatmap');
  const chart=page.locator('#chart > ui-chart');
  const cells=()=>chart.locator('svg path').evaluateAll(paths=>paths.map(path=>({fill:path.getAttribute('fill'),d:path.getAttribute('d'),width:path.getBoundingClientRect().width,height:path.getBoundingClientRect().height})).filter(path=>/^rgb\(/.test(path.fill??'')&&!!path.d&&path.width>8&&path.height>8));
  await expect(chart.locator('[role=alert]')).toHaveCount(0);
  await expect.poll(async()=>(await cells()).length).toBeGreaterThanOrEqual(3);
  const before=await cells();
  await page.getByRole('button',{name:'承認を選択',exact:true}).press('Space');
  await expect(page.locator('[data-chart-selection]')).toHaveText('two');
  await page.getByLabel('数値軸',{exact:true}).check();
  await expect(chart.locator('[role=alert]')).toContainText('横軸・縦軸とも区分軸');
  await expect(page.locator('[data-chart-selection]')).toHaveText('two');
  await expect(chart.locator('table')).toContainText('承認');
  await page.getByLabel('数値軸',{exact:true}).uncheck();
  await expect(chart.locator('[role=alert]')).toHaveCount(0);
  await expect.poll(async()=>(await cells()).length).toBeGreaterThanOrEqual(3);
  await expect(page.locator('[data-chart-selection]')).toHaveText('two');
  await info.attach('heatmap-real-cell-geometry',{body:JSON.stringify({before,recovered:await cells()}),contentType:'application/json'});
 });

 test(profile+': FileExplorer skips a disabled first item and guards a selected item after controlled disable without losing its name',async({page})=>{
  await openSpecialistCatalog(page,profile);await openSpecialistSurface(page,'FileExplorer');
  const host=page.locator('#files ui-file-explorer'),root=page.locator('[data-explorer-id=root]');
  await page.getByLabel('先頭に無効項目を追加',{exact:true}).check();
  await expect(page.locator('[data-explorer-id=disabled-first]')).toBeDisabled();
  await page.getByLabel('表示方式',{exact:true}).focus();await page.keyboard.press('Tab');
  await expect(root).toBeFocused();await root.press('ArrowRight');await root.press('ArrowDown');
  const csv=page.locator('[data-explorer-id=csv]');await expect(csv).toBeFocused();await csv.press('Space');
  await expect(page.locator('[data-file-selection]')).toHaveText('csv');
  const draft=page.getByLabel('新しい名前',{exact:true});await draft.fill('保持する証憑名.txt');
  await page.getByLabel('選択した証憑を無効にする',{exact:true}).check();
  for(const name of ['開く','ダウンロード','削除を要求','名前変更を要求','フォルダー作成を要求'])await expect(host.getByRole('button',{name,exact:true})).toBeDisabled();
  await expect(draft).toHaveValue('保持する証憑名.txt');await expect(page.locator('[data-file-selection]')).toHaveText('csv');
  await expect(page.locator('[data-file-operation]')).toHaveText('なし');
  await page.getByLabel('選択した証憑を無効にする',{exact:true}).uncheck();
  await host.getByRole('button',{name:'開く',exact:true}).click();await expect(page.locator('[data-file-operation]')).toHaveText('open');
  await expect(draft).toHaveValue('保持する証憑名.txt');
 });

 test(profile+': FileExplorer retires owned focus on controlled disable or removal and leaves outside focus intact',async({page})=>{
  await openSpecialistCatalog(page,profile);await openSpecialistSurface(page,'FileExplorer');
  const host=page.locator('#files ui-file-explorer'),root=page.locator('[data-explorer-id=root]'),csv=page.locator('[data-explorer-id=csv]');
  await root.press('ArrowRight');await csv.focus();
  // A controlled app input update while the user remains in the collection.
  // The DOM click triggers the real Angular input binding without moving focus.
  await page.getByLabel('選択した証憑を無効にする',{exact:true}).evaluate((input:HTMLInputElement)=>input.click());
  await expect(csv).toBeDisabled();await expect(host).toBeFocused();await expect(host).toHaveAttribute('aria-label','添付管理の操作領域');
  await page.getByLabel('選択した証憑を無効にする',{exact:true}).uncheck();await expect(csv).toBeEnabled();await csv.focus();await expect(csv).toBeFocused();
  await page.getByLabel('証憑を取り除く',{exact:true}).evaluate((input:HTMLInputElement)=>input.click());
  await expect(csv).toHaveCount(0);await expect(host).toBeFocused();await expect(root).toHaveAttribute('tabindex','0');
  await page.getByLabel('証憑を取り除く',{exact:true}).uncheck();
  const outside=page.getByRole('navigation',{name:'専門部品'}).getByRole('button',{name:'Code',exact:true});await outside.focus();
  await page.getByLabel('証憑を取り除く',{exact:true}).evaluate((input:HTMLInputElement)=>input.click());
  await expect(csv).toHaveCount(0);await expect(outside).toBeFocused();
 });
}
