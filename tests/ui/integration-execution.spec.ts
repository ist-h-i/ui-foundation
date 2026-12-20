import {randomUUID} from 'node:crypto';
import AxeBuilder from '@axe-core/playwright';
import type {Locator,Page} from '@playwright/test';
import {test,expect} from './catalog-test';

test.use({viewport:{width:1440,height:1050},reducedMotion:'no-preference'});

function service(page:Page,actor:string,key:string) {
  const url='/fixture/integration/'+actor+'/'+key;
  const summary=async()=> (await page.request.get(url+'/summary')).json();
  const set=async(data:object)=>expect((await page.request.put(url+'/control',{data})).ok()).toBe(true);
  const held=async(stage:string)=>expect.poll(async()=>(await summary()).waiting).toBe(stage);
  return {summary,set,held};
}
const doubleClick=async(target:Locator)=>target.evaluate((button:HTMLButtonElement)=>{button.click();button.click();});
const accessible=async(page:Page)=>{
  const result=await new AxeBuilder({page}).include('main').analyze();
  expect(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
};
const noOverflow=async(page:Page)=>expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
const move=(page:Page,id:string)=>page.locator('[data-item-key='+id+'] [data-collection-control]');

test('U1 commits only changed order and pane sizes, keeps an adjacent selection and rechecks permission on detail navigation',async({page})=>{
  const actor=randomUUID(), server=service(page,actor,'business');
  const posts:string[]=[];
  page.on('request',r=>{if(r.method()==='POST')posts.push(r.url());});
  await page.goto('/catalog/integration/business?actor='+actor);
  const app=page.locator('[data-business]'), handle=move(page,'A').first(), splitter=page.getByRole('separator');
  await expect(app).toHaveAttribute('data-ready','true');
  const note=page.locator('[data-note=B]');
  await note.fill('見積を確認する');
  await note.evaluate((e:HTMLInputElement)=>e.setSelectionRange(2,5));
  await handle.press('Enter');
  await handle.press('ArrowDown');
  await handle.press('Escape');
  await expect(app).toHaveAttribute('data-order','ABC');
  await server.set({hold:'delivery'});
  await handle.press('Enter');
  await handle.press('ArrowDown');
  await handle.press('Enter');
  await expect(app).toHaveAttribute('data-order','BAC');
  await server.held('delivery');
  await splitter.press('Space');
  await splitter.press('ArrowRight');
  await expect(splitter).toHaveAttribute('aria-valuenow','60');
  await splitter.press('Escape');
  await expect(splitter).toHaveAttribute('aria-valuenow','55');
  await splitter.press('Space');
  await splitter.press('Enter');
  await splitter.press('Space');
  await splitter.press('ArrowRight');
  await splitter.press('Enter');
  await expect(app).toHaveAttribute('data-queued','2');
  expect(posts).toHaveLength(1);
  await server.set({release:true});
  await expect(app).toHaveAttribute('data-version','2');
  await expect(app).toHaveAttribute('data-queued','0');
  expect((await server.summary()).deliveries.map((v:{version:number})=>v.version)).toEqual([0,1]);
  await expect(note).toHaveValue('見積を確認する');
  expect(await note.evaluate((e:HTMLInputElement)=>[e.selectionStart,e.selectionEnd])).toEqual([2,5]);

  const detail=page.locator('[data-detail=B]');
  await server.set({hold:'permissions'});
  await detail.click();
  await server.held('permissions');
  await expect(page.locator('#review-details h2')).toBeFocused();
  await expect(page.locator('#review-details')).toContainText('見積書が未提出');
  await server.set({permitted:false,release:true});
  await expect(page.locator('[data-blocked]')).toContainText('閲覧のみ');
  await expect(handle).toBeDisabled();
  await page.locator('[data-close-detail]').click();
  await expect(detail).toBeFocused();
  const checked=page.waitForResponse(r=>r.url().endsWith('/business/permissions')&&r.ok());
  await detail.click();
  await checked;
  await expect(detail).toHaveAttribute('aria-pressed','true');
  await expect(app.locator('[data-blocked]')).toContainText('閲覧のみ');
  await expect(handle).toBeDisabled();
  await expect(splitter).toHaveAttribute('aria-disabled','true');
  await splitter.press('Space');
  await splitter.press('ArrowRight');
  await splitter.press('Enter');
  await expect(splitter).toHaveAttribute('aria-valuenow','60');
  await expect(app).toHaveAttribute('data-queued','0');
  await expect(note).toHaveValue('見積を確認する');
  expect(posts).toHaveLength(2);
  expect((await server.summary()).effects).toBe(2);
});

test('U1 uses pointer reordering, and a permission change during allocation pauses unsent changes',async({page})=>{
  const actor=randomUUID(),server=service(page,actor,'business');
  await page.goto('/catalog/integration/business?actor='+actor);
  const app=page.locator('[data-business]');
  await expect(app).toHaveAttribute('data-ready','true');
  const first=move(page,'A').first(),second=move(page,'B').first();
  await first.evaluate(button=>button.scrollIntoView({block:'start'}));
  const a=(await first.boundingBox())!, b=(await second.boundingBox())!;
  await page.mouse.move(a.x+a.width/2,a.y+a.height/2);
  await page.mouse.down();
  await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:15});
  await page.mouse.up();
  await expect(app).toHaveAttribute('data-order','BAC');
  await expect(app).toHaveAttribute('data-version','1');
  await server.set({hold:'issue'});
  await move(page,'A').nth(1).click();
  await server.held('issue');
  await server.set({permitted:false,release:true});
  await expect(page.locator('[data-blocked]')).toBeVisible();
  expect((await server.summary()).posts).toBe(1);
  await server.set({permitted:true});
  await page.locator('[data-refresh]').click();
  await expect(page.locator('[data-resume]')).toBeVisible();
  expect((await server.summary()).posts).toBe(1);
  await page.locator('[data-resume]').click();
  await expect(app).toHaveAttribute('data-version','2');
  expect((await server.summary()).effects).toBe(2);
});

test('U1 stops the queue on an unknown outcome, resolves conflicts explicitly and ignores old pointer releases',async({page})=>{
  const actor=randomUUID(),server=service(page,actor,'business');
  await page.goto('/catalog/integration/business?actor='+actor);
  const app=page.locator('[data-business]'),splitter=page.getByRole('separator');
  await expect(app).toHaveAttribute('data-ready','true');
  await server.set({fault:'lost',hold:'delivery'});
  await move(page,'A').last().click();
  await server.held('delivery');
  await splitter.press('ArrowRight');
  await server.set({release:true});
  const inspect=page.locator('ui-execution-status[data-phase=unknown] button');
  await expect(inspect).toBeVisible();
  expect((await server.summary()).posts).toBe(1);
  await inspect.click();
  await expect(app).toHaveAttribute('data-version','2');
  await server.set({fault:'conflict'});
  await move(page,'A').nth(1).click();
  await expect(page.locator('[data-use-remote]')).toBeVisible();
  await expect(app).toHaveAttribute('data-order','ABC');
  await page.locator('[data-resume]').click();
  await expect(app).toHaveAttribute('data-version','4');

  const box=(await splitter.boundingBox())!;
  await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
  await page.mouse.down();
  await page.mouse.move(box.x+120,box.y+box.height/2);
  await expect(splitter).toHaveAttribute('data-interaction','pointer');
  await page.locator('[data-detail=C]').press('Enter');
  await expect(splitter).toHaveAttribute('aria-valuenow','60');
  await page.mouse.up();
  await expect(splitter).toHaveAttribute('aria-valuenow','60');
  expect(await server.summary()).toMatchObject({posts:4,effects:3,inspections:1});
});

test('U2 reconciles the contiguous stream, isolates partial retry and checks a dropped approval after reopening',async({page})=>{
  const actor=randomUUID(),brief=service(page,actor,'brief'),evidence=service(page,actor,'evidence');
  const url='/catalog/integration/agents?actor='+actor;
  const posts:string[]=[];
  page.on('request',r=>{if(r.method()==='POST')posts.push(r.url());});
  await page.goto(url);
  const app=page.locator('[data-agents]'),log=page.locator('[data-log]');
  await expect(app).toHaveAttribute('data-ready','true');
  await brief.set({hold:'stream'});
  await doubleClick(page.locator('[data-run]'));
  await brief.held('stream');
  await expect(log).toHaveAttribute('data-count','2');
  await expect(page.locator('[data-recovery]')).toContainText('欠番');
  await expect(page.locator('[data-job=evidence] ui-execution-status')).toHaveAttribute('data-phase','partial');
  await brief.set({release:true});
  const review=page.locator('[data-job=brief] ui-execution-status');
  await expect(review).toHaveAttribute('data-phase','review');
  await expect(log).toHaveAttribute('data-count','4');
  await expect(log.locator('ol > li > p:last-of-type')).toHaveText([
    '申請書を受け取りました。','出張日程を確認しました。','社内規程と照合しました。','審査の準備ができました。',
  ]);
  expect((await brief.summary()).deliveries[0].sequence).toEqual([1,2,2,4,3]);
  expect((await brief.summary()).snapshots).toBe(1);
  await page.locator('[data-select=evidence]').click();
  await page.locator('[data-comment]').fill('領収書メモ');
  const taxi=page.locator('[data-node=taxi]');
  await taxi.click();
  await expect(taxi).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('[data-object=taxi]')).toContainText('要再試行');
  await expect(page.locator('[data-nodes]')).toContainText('要再試行');
  await accessible(page);
  await doubleClick(page.locator('[data-job=evidence] ui-execution-status button'));
  await expect(page.locator('[data-job=evidence]')).toHaveAttribute('data-completed','3');
  await expect(page.locator('[data-object=taxi]')).toContainText('確認済み');
  await expect(taxi).toHaveAttribute('aria-pressed','true');
  expect((await evidence.summary()).runs).toEqual(['rail','hotel','taxi']);

  await brief.set({fault:'lost'});
  await doubleClick(review.locator('button').first());
  await expect(review).toHaveAttribute('data-phase','unknown');
  await page.goto('/catalog/integration/business?actor='+actor);
  await page.goto(url);
  await expect(review).toHaveAttribute('data-phase','unknown');
  await brief.set({fault:'inspect'});
  await review.locator('button').click();
  await expect.poll(async()=>(await brief.summary()).inspections).toBe(1);
  await expect(review).toHaveAttribute('data-phase','unknown');
  await review.locator('button').click();
  await expect(review).toHaveAttribute('data-phase','succeeded');
  await page.locator('[data-select=evidence]').click();
  await expect(page.locator('[data-comment]')).toHaveValue('領収書メモ');
  await expect(log).toHaveAttribute('data-count','5');
  await page.locator('[data-select=brief]').click();
  await expect(log).toHaveAttribute('data-count','4');
  expect(posts).toHaveLength(4);
  expect(await brief.summary()).toMatchObject({posts:2,effects:2,decisions:1,inspections:2});
  await accessible(page);
});

test('U2 retains notes in dense RTL, rejects a stale permission and never turns a missing lookup into a retry',async({page})=>{
  const actor=randomUUID(),brief=service(page,actor,'brief');
  await page.setViewportSize({width:320,height:900});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/catalog/integration/agents?lang=en&dir=rtl&profile=dense&actor='+actor);
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  await page.locator('[data-comment]').fill('Check dates');
  await page.locator('[data-run]').press('Enter');
  const review=page.locator('[data-job=brief] ui-execution-status');
  await expect(review).toHaveAttribute('data-phase','review');
  await brief.set({permitted:false});
  await review.locator('button').first().press('Enter');
  await expect(page.locator('[data-job=brief] [data-blocked]')).toBeVisible();
  expect((await brief.summary()).posts).toBe(1);
  await brief.set({permitted:true,fault:'lost'});
  await page.locator('[data-job=brief] [data-refresh]').press('Enter');
  await review.locator('button').last().press('Enter');
  await expect(review).toHaveAttribute('data-phase','unknown');
  for (const [index,fault] of ['missing','processing'].entries()) {
    await brief.set({fault});
    await review.locator('button').press('Enter');
    await expect.poll(async()=>(await brief.summary()).inspections).toBe(index+1);
    await expect(review).toHaveAttribute('data-phase','unknown');
  }
  await review.locator('button').press('Enter');
  await expect(review).toHaveAttribute('data-phase','returned');
  await expect(page.locator('[data-comment]')).toHaveValue('Check dates');
  expect(await brief.summary()).toMatchObject({posts:2,effects:2,decisions:1,inspections:3});
  await noOverflow(page);
});

async function duration(page:Page,ms:number) {
  const field=page.locator('ui-playback-editor [data-scene-duration]');
  if (!await field.isVisible()) await page.locator('ui-playback-editor ui-scene-list summary').press('Enter');
  await field.fill(String(ms));
  await field.press('Enter');
  await expect.poll(()=>durationValue(page)).toBe(ms);
}
async function durationValue(page:Page) {
  const state=await page.locator('#playback-state').getAttribute('data-value');
  return JSON.parse(state!).project.playback.scenes[0].durationMs;
}

test('U3 preserves a later edit across a lost response and a reload, then saves it only on a new explicit request',async({page})=>{
  const actor=randomUUID(),server=service(page,actor,'playback-product');
  const posts:string[]=[];
  page.on('request',r=>{if(r.method()==='POST')posts.push(r.url());});
  await page.goto('/catalog/integration/editor?actor='+actor+'&probe=1');
  const save=page.locator('[data-save]'),status=page.locator('[data-save-status]');
  await expect(status).toHaveText('保存済み');
  await duration(page,9000);
  expect(posts).toHaveLength(0);
  await server.set({fault:'lost',hold:'delivery'});
  await doubleClick(save);
  await server.held('delivery');
  await duration(page,10000);
  await doubleClick(save);
  await page.locator('[data-leave]').click();
  await expect(page.locator('[data-proceed]')).toBeDisabled();
  await page.locator('[data-continue]').click();
  await server.set({release:true});
  await expect(status).toHaveText('保存結果が不明です');
  expect((await server.summary()).document.playback.scenes[0].durationMs).toBe(9000);
  page.once('dialog',dialog=>dialog.accept());
  await page.reload();
  await expect(status).toHaveText('保存結果が不明です');
  expect(await durationValue(page)).toBe(10000);
  await server.set({fault:'inspect'});
  await doubleClick(save);
  await expect.poll(async()=>(await server.summary()).inspections).toBe(1);
  await expect(status).toHaveText('保存結果が不明です');
  await save.click();
  await expect(status).toHaveText('未保存');
  expect(await durationValue(page)).toBe(10000);
  expect(posts).toHaveLength(1);
  expect(await server.summary()).toMatchObject({posts:1,effects:1,inspections:2});
  await save.click();
  await expect(status).toHaveText('保存済み');
  expect(posts).toHaveLength(2);
  expect(await server.summary()).toMatchObject({posts:2,effects:2,inspections:2});
  expect((await server.summary()).document.playback.scenes[0].durationMs).toBe(10000);
});

test('U3 checks permission after allocation and rejects acknowledgements for the wrong revision',async({page})=>{
  const actor=randomUUID(),server=service(page,actor,'playback-product');
  await page.goto('/catalog/integration/editor?actor='+actor+'&probe=1');
  const save=page.locator('[data-save]'),status=page.locator('[data-save-status]');
  await expect(status).toHaveText('保存済み');
  await duration(page,9000);
  await server.set({hold:'issue'});
  await save.click();
  await server.held('issue');
  await server.set({permitted:false,release:true});
  await expect(page.locator('[data-resume]')).toBeVisible();
  await expect(save).toBeDisabled();
  expect((await server.summary()).posts).toBe(0);
  await server.set({permitted:true});
  await page.locator('[data-resume]').click();
  await expect(save).toBeEnabled();
  await page.route('**/fixture/drawing/**',async route=>{
    const response=await route.fetch();
    await route.fulfill({response,json:{...await response.json(),version:99}});
  },{times:1});
  await save.click();
  await expect(status).toHaveText('保存結果が不明です');
  await expect(page.locator('main')).toHaveAttribute('data-dirty','true');
  await save.click();
  await expect(status).toHaveText('保存済み');
  expect(await server.summary()).toMatchObject({posts:1,effects:1,inspections:1,maximum:3});
});

test('U1 restores only the unsent tail after a lost acknowledgement',async({page})=>{
  const actor=randomUUID(),server=service(page,actor,'business');
  const app=page.locator('[data-business]');
  await page.goto('/catalog/integration/business?actor='+actor);
  await expect(app).toHaveAttribute('data-ready','true');
  await server.set({hold:'delivery'});
  await page.route('**/business/ack',async route=>{await route.fetch();await route.fulfill({json:{}});},{times:1});
  await move(page,'A').last().click();
  await server.held('delivery');
  await page.getByRole('separator').press('ArrowRight');
  await server.set({release:true});
  await expect(page.locator('ui-execution-status')).toHaveAttribute('data-phase','unknown');
  await page.reload();
  await expect(app).toHaveAttribute('data-ready','true');
  await expect(app).toHaveAttribute('data-queued','1');
  await page.locator('[data-resume]').click();
  await expect(app).toHaveAttribute('data-queued','0');
  expect(await server.summary()).toMatchObject({effects:2,posts:2,document:{order:['B','A','C'],ratio:60}});
});

test('U2 retries just the last receipt after a confirmed retry failure',async({page})=>{
  const actor=randomUUID(),server=service(page,actor,'evidence');
  await page.goto('/catalog/integration/agents?actor='+actor);
  await page.locator('[data-run]').click();
  const item=page.locator('[data-job=evidence] ui-execution-status');
  await expect(item).toHaveAttribute('data-phase','partial');
  await server.set({fault:'fail'});
  await item.locator('button').click();
  await expect(item).toHaveAttribute('data-phase','failed');
  await item.locator('button').click();
  await expect(item).toHaveAttribute('data-phase','succeeded');
  expect(await server.summary()).toMatchObject({runs:['rail','hotel','taxi'],posts:3,effects:2});
});

for(const later of [false,true])test('U3 reconciles a lost acknowledgement, later edit='+later,async({page})=>{
  const actor=randomUUID(),server=service(page,actor,'playback-product');
  const status=page.locator('[data-save-status]');
  await page.goto('/catalog/integration/editor?actor='+actor+'&probe=1');
  await expect(status).toHaveText('保存済み');
  await duration(page,9000);
  await page.route('**/playback-product/ack',async route=>{await route.fetch();await route.fulfill({json:{}});},{times:1});
  await page.locator('[data-save]').click();
  await expect(status).toHaveText('保存結果が不明です');
  if(later)await duration(page,10000);
  page.once('dialog',dialog=>dialog.accept());
  await page.reload();
  await expect(status).toHaveText(later?'未保存':'保存済み');
  expect(await durationValue(page)).toBe(later?10000:9000);
  if(later)await page.locator('[data-save]').click();
  await expect(status).toHaveText('保存済み');
  expect(await server.summary()).toMatchObject({effects:later?2:1,posts:later?2:1});
});

test('U1 never consumes a different window’s queued edit when inspecting an earlier operation',async({page,context})=>{
  const actor=randomUUID(),server=service(page,actor,'business'),second=await context.newPage();
  const url='/catalog/integration/business?actor='+actor;
  await Promise.all([page.goto(url),second.goto(url)]);
  const queue=second.locator('[data-business]');
  await expect(queue).toHaveAttribute('data-ready','true');
  await server.set({fault:'lost'});
  await move(page,'A').last().click();
  await expect(page.locator('ui-execution-status')).toHaveAttribute('data-phase','unknown');
  await second.getByRole('separator').press('ArrowRight');
  await expect(second.locator('[data-blocked]')).toBeVisible();
  await second.reload();
  await second.locator('ui-execution-status[data-phase=unknown] button').click();
  await expect(second.locator('[data-use-remote]')).toBeVisible();
  await expect(queue).toHaveAttribute('data-queued','1');
  expect(await server.summary()).toMatchObject({posts:1,effects:1});
  await second.locator('[data-resume]').click();
  await expect(queue).toHaveAttribute('data-queued','0');
  expect(await server.summary()).toMatchObject({posts:2,effects:2,document:{ratio:60}});
  await second.close();
});

test('U2 stale return accepts the other window’s confirmed approval without repeating it',async({page,context})=>{
  const actor=randomUUID(),server=service(page,actor,'brief'),second=await context.newPage();
  const url='/catalog/integration/agents?actor='+actor;
  const job='[data-job=brief] ui-execution-status';
  await page.goto(url);
  await page.locator('[data-run]').click();
  await expect(page.locator(job)).toHaveAttribute('data-phase','review');
  await second.goto(url);
  await expect(second.locator(job)).toHaveAttribute('data-phase','review');
  await page.locator(job+' button').first().click();
  await expect(page.locator(job)).toHaveAttribute('data-phase','succeeded');
  await server.set({fault:'lost'});
  await second.locator(job+' button').last().click();
  await expect(second.locator(job)).toHaveAttribute('data-phase','unknown');
  await second.locator(job+' button').click();
  await expect(second.locator(job)).toHaveAttribute('data-phase','succeeded');
  await second.reload();
  await expect(second.locator(job)).toHaveAttribute('data-phase','succeeded');
  expect(await server.summary()).toMatchObject({decisions:1,effects:2,inspections:1,pending:null});
  await second.close();
});

for(const pending of [false,true])test('U3 keeps edits made before reconnecting to a saved original, unknown='+pending,async({page,context})=>{
  const actor=randomUUID(),server=service(page,actor,'playback-product'),second=await context.newPage();
  const url='/catalog/integration/editor?probe=1&actor='+actor;
  await page.goto(url);
  await expect(page.locator('[data-save-status]')).toHaveText('保存済み');
  await duration(page,9000);
  if(pending)await server.set({fault:'lost'});
  await page.locator('[data-save]').click();
  await expect(page.locator('[data-save-status]')).toHaveText(pending?'保存結果が不明です':'保存済み');
  await second.route('**/playback-product/state',r=>r.fulfill({json:{}}),{times:1});
  await second.goto(url);
  const reconnect=second.locator('[data-resume]');
  await expect(reconnect).toBeVisible();
  await second.locator('[data-seek]').fill('3000');
  await second.locator('[data-edit=add-key]').click();
  await expect(second.locator('main')).toHaveAttribute('data-revision','1');
  await reconnect.click();
  if(pending){
    await expect(second.locator('[data-save]')).toHaveText('保存結果を照会');
    await second.locator('[data-save]').click();
  }
  await expect(second.locator('[data-save]')).toHaveText('手元の版で上書き');
  await expect(second.locator('main')).toHaveAttribute('data-revision','1');
  await expect(second.locator('main')).toHaveAttribute('data-time','3000');
  second.once('dialog',dialog=>dialog.accept());
  await second.reload();
  await expect(second.locator('[data-save]')).toHaveText('手元の版で上書き');
  expect(await server.summary()).toMatchObject({posts:1,effects:1,inspections:pending?1:0});
  await second.close();
});

for(const reload of [false,true])for(const tail of [false,true])
test('U1 checks its own receipt when a second tab already saved a later revision, tail='+tail+', reload='+reload,async({page,context})=>{
  const actor=randomUUID(),server=service(page,actor,'business'),second=await context.newPage();
  const url='/catalog/integration/business?actor='+actor;
  await page.goto(url);
  await expect(page.locator('[data-business]')).toHaveAttribute('data-ready','true');
  await server.set({hold:'delivery'});
  await page.route('**/business/ack',async route=>{await route.fetch();await route.fulfill({json:{}});},{times:1});
  await move(page,'A').last().click();
  await server.held('delivery');
  if(tail)await page.getByRole('separator').press('ArrowRight');
  await server.set({release:true});
  await expect(page.locator('ui-execution-status')).toHaveAttribute('data-phase','unknown');
  await second.goto(url);
  await expect(second.locator('[data-business]')).toHaveAttribute('data-ready','true');
  await second.getByRole('separator').press('ArrowLeft');
  await expect.poll(server.summary).toMatchObject({effects:2,posts:2,pending:null,document:{order:['B','A','C'],ratio:50}});
  if(reload)await page.reload();
  else await page.locator('ui-execution-status[data-phase=unknown] button').click();
  await expect(page.locator('[data-business]')).toHaveAttribute('data-ready','true');
  await expect(page.locator('[data-business]')).toHaveAttribute('data-queued',tail?'1':'0');
  if(tail){
    await expect(page.locator('[data-resume]')).toHaveText('手元の設定で上書き');
    await expect(page.getByRole('separator')).toHaveAttribute('aria-valuenow','60');
    await page.locator('[data-use-remote]').click();
  }
  await expect(page.getByRole('separator')).toHaveAttribute('aria-valuenow','50');
  await expect(page.locator('[data-resume]')).toHaveCount(0);
  expect(await server.summary()).toMatchObject({effects:2,posts:2});
  await second.close();
});

test('U3 inspecting an earlier receipt keeps the conflict with a newer shared revision',async({page,context})=>{
  const actor=randomUUID(),server=service(page,actor,'playback-product'),second=await context.newPage();
  const url='/catalog/integration/editor?probe=1&actor='+actor;
  await page.goto(url);
  await expect(page.locator('[data-save-status]')).toHaveText('保存済み');
  await duration(page,9000);
  await page.route('**/playback-product/ack',async route=>{await route.fetch();await route.fulfill({json:{}});},{times:1});
  await page.locator('[data-save]').click();
  await expect(page.locator('[data-save-status]')).toHaveText('保存結果が不明です');
  await second.goto(url);
  await expect(second.locator('[data-save-status]')).toHaveText('保存済み');
  await duration(second,10000);
  await second.locator('[data-save]').click();
  await expect.poll(server.summary).toMatchObject({pending:null,effects:2});
  await page.locator('[data-save]').click();
  await expect(page.locator('[data-save]')).toHaveText('手元の版で上書き');
  expect(await durationValue(page)).toBe(9000);
  expect(await server.summary()).toMatchObject({posts:2,effects:2,inspections:1});
  await second.close();
});

test('U1 refreshes the shared content and version together after a second conflict lookup fails',async({page,context})=>{
  const actor=randomUUID(),server=service(page,actor,'business'),second=await context.newPage();
  const url='/catalog/integration/business?actor='+actor;
  await page.goto(url);
  await expect(page.locator('[data-business]')).toHaveAttribute('data-ready','true');
  await server.set({fault:'conflict'});
  await move(page,'A').last().click();
  await expect(page.locator('[data-use-remote]')).toBeVisible();
  await second.goto(url);
  await expect(second.locator('[data-business]')).toHaveAttribute('data-ready','true');
  await second.getByRole('separator').press('ArrowRight');
  await expect.poll(server.summary).toMatchObject({version:2,pending:null,document:{ratio:45}});
  await page.route('**/business/state*',route=>route.fulfill({json:{}}),{times:1});
  await page.locator('[data-resume]').click();
  await expect(page.locator('[data-blocked]')).toBeVisible();
  await expect(page.locator('[data-use-remote]')).toHaveCount(0);
  await page.locator('[data-refresh]').click();
  await page.locator('[data-use-remote]').click();
  await expect(page.getByRole('separator')).toHaveAttribute('aria-valuenow','45');
  await expect(page.locator('[data-business]')).toHaveAttribute('data-version','2');
  expect(await server.summary()).toMatchObject({posts:2,effects:1});
  await second.close();
});
