import AxeBuilder from '@axe-core/playwright';
import type {Page} from '@playwright/test';
import {test,expect} from './catalog-test';

test.use({reducedMotion:'no-preference',viewport:{width:1440,height:1050}});
const open=async(page:Page,example='product')=>{
  await page.goto('/catalog/playback?probe=1&example='+example);
  await expect(page.locator('[data-amount]')).toBeVisible();
};
const seek=async(page:Page,ms:number)=>{
  await page.locator('[data-seek]').fill(String(ms));
  await expect(page.locator('main')).toHaveAttribute('data-time',String(ms));
};
const read=async(page:Page)=>JSON.parse((await page.locator('#playback-state').getAttribute('data-value'))!);
const time=async(page:Page)=>Number(await page.locator('main').getAttribute('data-time'));

test('Home and End synchronize the playback boundaries even without a final scroll event',async({page})=>{
  await open(page);
  await page.locator('main > details > summary').first().click();
  const scroll=page.locator('[data-scroll]');
  // Simulate a missed final notification. Actual positions must still
  // agree, including a second End after a manual seek at the bottom.
  await scroll.evaluate(el=>{
    el.addEventListener('scroll',event=>{if(event.isTrusted)event.stopImmediatePropagation();},{capture:true});
  });
  const at=async(key:'Home'|'End')=>{
    await scroll.press(key);
    await expect.poll(()=>scroll.evaluate((el,end)=>end?el.scrollHeight-el.clientHeight-el.scrollTop:el.scrollTop,key==='End')).toBe(0);
    await expect.poll(()=>time(page)).toBe(key==='End'?8000:0);
    await expect(scroll).toBeFocused();
  };
  await at('End');
  await seek(page,2300);
  await at('End');
  await at('Home');
  await seek(page,2300);
  await at('Home');
  await seek(page,900);
  await scroll.evaluate(el=>{
    el.scrollTop=15;
    el.dispatchEvent(new Event('scroll'));
    el.dispatchEvent(new Event('scrollend'));
  });
  await expect.poll(()=>scroll.evaluate(el=>el.scrollTop)).toBe(15);
  await expect(page.locator('main')).toHaveAttribute('data-time','900');
  // A boundary command is not a scrollend for the current wheel gesture.
  // Keep these events in the same task, before the browser's scrollend.
  await scroll.evaluate(el=>{
    const seek=document.querySelector<HTMLInputElement>('[data-seek]')!;
    el.dispatchEvent(new WheelEvent('wheel',{deltaY:1}));
    el.dispatchEvent(new KeyboardEvent('keydown',{key:'End',cancelable:true}));
    seek.value='2300';
    seek.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new WheelEvent('wheel',{deltaY:1}));
    el.scrollTop=25;
    el.dispatchEvent(new Event('scroll'));
  });
  await expect(page.locator('main')).toHaveAttribute('data-time','2300');
});

test('正逆、速度、区間ループ、スクロールへの介入と動き低減',async({page})=>{
  await open(page);
  const controls=page.locator('[data-playback-controls]');
  const play=controls.locator('[data-play]');
  const reverse=controls.locator('[data-reverse]');
  await seek(page,4000);
  await expect(page.locator('[data-amount]')).toHaveText('50 件');
  await controls.locator('[data-speed]').selectOption('2');
  await reverse.click();
  await expect.poll(()=>time(page)).toBeLessThan(3950);
  await play.click();
  await expect(page.locator('main')).toHaveAttribute('data-playing','false');
  await controls.locator('[data-loop]').check();
  const bounds=controls.getByRole('spinbutton');
  await bounds.first().fill('3000');
  await bounds.last().fill('2000');
  await controls.locator('.actions').last().getByRole('button').click();
  await expect(controls.getByRole('alert')).toBeVisible();
  await bounds.last().fill('3400');
  await controls.locator('.actions').last().getByRole('button').click();
  await expect(controls.getByRole('alert')).toHaveCount(0);
  await play.click();
  await page.waitForTimeout(330);
  await expect(page.locator('main')).toHaveAttribute('data-playing','true');
  const stamp=await time(page);
  expect(stamp).toBeGreaterThanOrEqual(3000);
  expect(stamp).toBeLessThan(3400);
  await controls.locator('[data-stop]').click();
  await expect(page.locator('[data-amount]')).toHaveText('0 件');
  await page.locator('main > details > summary').first().click();
  const scroll=page.locator('[data-scroll]');
  await scroll.press('End');
  await expect.poll(()=>time(page)).toBe(8000);
  await seek(page,2300);
  await scroll.evaluate(el=>{el.scrollTop=0;});
  await expect.poll(()=>scroll.evaluate(el=>el.scrollTop)).toBe(0);
  await expect(page.locator('main')).toHaveAttribute('data-time','2300');
  await play.click();
  await expect(page.locator('main')).toHaveAttribute('data-playing','true');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(play).toBeDisabled();
  await expect(reverse).toBeDisabled();
  await page.locator('[data-seek]').press('End');
  await expect(page.locator('[data-amount]')).toHaveText('100 件');
  await expect(page.locator('main')).toHaveAttribute('data-revision','0');
});

test('教材の入力とシーン境界、振幅比較、処理履歴の読取専用再生',async({page})=>{
  const posts:string[]=[];
  page.on('request',req=>{if(req.method()==='POST')posts.push(req.url());});
  await open(page,'lesson');
  const amount=page.locator('[data-amount]'), chooser=page.locator('#example');
  const answer=page.locator('.readout input[inputmode="decimal"]');
  await answer.fill('50');
  await page.getByRole('button',{name:'半分を確認'}).click();
  await expect(amount).toHaveText('50%');
  await expect(page.locator('.readout h2')).toHaveText('全体まで');
  await seek(page,3999);
  await expect(page.locator('.readout h2')).toHaveText('半分まで');
  await chooser.selectOption('oscillator');
  await expect(amount).toHaveText('50.00');
  await page.locator('.readout input[type=range]').fill('25');
  await expect(amount).toHaveText('25.00');
  const point=async()=> (await read(page)).page.objects.find((o:{id:string})=>o.id==='point').y;
  expect(await point()).toBeCloseTo(127.75);
  await seek(page,360);
  expect(await point()).toBeCloseTo(161.5);
  await chooser.selectOption('workflow');
  await page.getByRole('button',{name:'失敗箇所へ'}).click();
  await expect(amount).toHaveText('2 / 4');
  await expect(page.locator('.readout')).toContainText('B 失敗');
  await seek(page,8000);
  await expect(amount).toHaveText('4 / 4');
  await expect(page.locator('.readout')).toContainText('承認済み');
  await seek(page,2500);
  await expect(amount).toHaveText('1 / 4');
  await chooser.selectOption('lesson');
  await expect(answer).toHaveValue('50');
  expect(posts).toEqual([]);
});

test('観測版の固定、追従、欠損と訂正、切断、明示的な記録と履歴',async({page})=>{
  await open(page,'series');
  const amount=page.locator('[data-amount]'), news=page.locator('[data-update]');
  await seek(page,7000);
  await news.click();
  await expect(amount).toHaveText('A 69 · B 44');
  await expect(page.locator('.readout')).toContainText('新しいデータあり');
  await page.locator('[data-latest]').click();
  await expect(amount).toHaveText('A 54 · B 65');
  await news.click();
  await expect(amount).toHaveText('A 61 · B 56');
  await expect(page.locator('main')).toHaveAttribute('data-time','8000');
  const path=()=>page.locator('[data-object="line0"] path').first().getAttribute('d');
  const previous=await path();
  await page.locator('[data-gap]').click();
  await expect(amount).toHaveText('A — · B 56');
  await expect.poll(path).not.toBe(previous);
  await news.click();
  await expect(amount).toHaveText('A 75 · B 56');
  await page.getByRole('button',{name:'切断'}).click();
  await expect(news).toBeDisabled();
  await page.getByRole('button',{name:'再接続'}).click();
  await expect(page.locator('main')).toHaveAttribute('data-dirty','false');
  await page.locator('[data-capture]').click();
  await expect.poll(async () => (await read(page)).project.data.version).toBe(5);
  await page.locator('[data-action="undo"]').click();
  await expect(amount).toHaveText('A 69 · B 44');
  await page.locator('[data-action="redo"]').click();
  await expect(amount).toHaveText('A 75 · B 56');
});

test('保存中の編集を保持し、結果不明の照会、失敗の再試行、競合の明示解決と読込を分ける',async({page})=>{
  const requests:string[]=[];
  page.on('request',req=>{if(req.url().includes('/fixture/drawing/'))requests.push(req.method()+' '+new URL(req.url()).pathname);});
  await open(page);
  await page.locator('[data-mode=keys]').click();
  await seek(page,4000);
  const save=page.locator('[data-save]'),status=page.locator('[data-save-status]');
  const edit=async()=>{await page.locator('[data-stage] [data-surface]').press('ArrowRight');};
  const projected=page.locator('[data-object=packet] path').first();
  await expect.poll(()=>projected.evaluate(path=>(path as SVGGraphicsElement).getBBox().x)).toBeCloseTo(450);
  const packet=await projected.boundingBox();
  if(!packet)throw new Error('packet unavailable');
  await page.mouse.click(packet.x+packet.width/2,packet.y+packet.height/2);
  await expect(page.locator('[data-stage] [data-handle="rotate"]')).toBeVisible();
  await edit();
  await expect(status).toHaveText('未保存');
  await page.locator('main > details > summary').last().click();
  const fault=page.locator('#fault');
  await fault.selectOption('slow');
  await save.click();
  await expect(status).toHaveText('保存結果を確認中');
  await edit();
  await expect(status).toHaveText('未保存');
  await page.locator('[data-action=undo]').click();
  await expect(status).toHaveText('保存済み');
  await page.locator('[data-action=redo]').click();
  await fault.selectOption('fail');
  await save.click();
  await expect(status).toHaveText('保存できませんでした');
  await fault.selectOption('lost');
  await save.click();
  await expect(status).toHaveText('保存結果が不明です');
  await expect(page.locator('[data-reload]')).toBeDisabled();
  await edit();
  await save.click();
  await expect(status).toHaveText('未保存');
  expect(requests[3]).toBe(requests[2].replace('POST','GET'));
  await fault.selectOption('conflict');
  await save.click();
  await expect(status).toHaveText('保存先に別の版があります');
  await fault.selectOption('ok');
  await save.click();
  await expect(status).toHaveText('保存済み');
  const snapshot=(await read(page)).project;
  await page.locator('[data-export]').click();
  const json=page.locator('[data-json]');
  await expect(json).not.toHaveValue('');
  expect(JSON.parse(await json.inputValue())).toEqual(snapshot);
  await json.fill('{"version":2}');
  await page.locator('[data-import]').click();
  await expect(page.locator('main > .problem')).toBeVisible();
  expect((await read(page)).project).toEqual(snapshot);
  await page.locator('[data-reload]').click();
  await expect(page.locator('main')).toHaveAttribute('data-revision','0');
  expect((await read(page)).project).toEqual(snapshot);
});

test('プレビューと編集のアクセシビリティ、RTL・両プロファイル・320px・文字200%',async({page})=>{
  await open(page);
  const violations=(await new AxeBuilder({page}).include('main').analyze()).violations;
  expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
  await page.locator('#rtl').click();
  await page.locator('#lang').click();
  await page.locator('[data-mode=keys]').click();
  await page.setViewportSize({width:320,height:900});
  for(const scale of [100,200]){
    await page.evaluate(p=>document.documentElement.style.fontSize=p+'%',scale);
    for(const dense of [true,false]){
      await page.locator('#dense').click();
      await expect(page.locator('main')).toHaveAttribute('data-ui-profile',dense?'dense':'guided');
      await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
      await page.locator('[data-seek]').press('End');
      await expect(page.locator('[data-seek]')).toBeFocused();
      await expect(page.locator('[data-amount]')).toContainText('100 packets');
    }
  }
});
