import { expect, test } from './catalog-test';

test('the hourly plot keeps an absolute time across ranges, shows zero, and removes controls for missing readings', async ({page}) => {
  await page.setViewportSize({width:1360,height:880});
  await page.goto('/catalog/display');
  const panel = page.getByRole('region',{name:'時間帯別の申請件数'});
  const plot = panel.locator('ui-reading-plot');
  const allHours = panel.getByLabel('24時間を表示');
  const before = panel.getByLabel('集計前のデータを表示');
  await expect(plot.getByRole('button')).toHaveCount(9);
  await plot.getByRole('button',{name:'15時台の申請 50件',exact:true}).press('Enter');
  await expect(panel.locator('[data-reading]')).toHaveText('15時台の申請 50件');
  await allHours.check();
  const slider = plot.getByRole('slider',{name:'申請受付時刻'});
  await expect(plot.getByRole('button')).toHaveCount(0);
  await expect(slider).toHaveAttribute('aria-valuetext','15時台の申請 50件');
  await slider.press('Home');
  await expect(panel.locator('[data-reading]')).toHaveText('0時台の申請 0件');
  await before.check();
  await expect(panel.locator('[data-reading]')).toHaveText('未集計');
  await expect(plot.getByRole('status')).toContainText('まだ集計していません');
  await expect(plot.getByRole('slider')).toHaveCount(0);
  await before.uncheck();
  await expect(slider).toHaveValue('0');
  await allHours.uncheck();
  await expect(plot.getByRole('button',{pressed:true})).toHaveAccessibleName('9時台の申請 31件');
});

test('the current time stays in the plot even at both ends of a full day on a narrow screen',async({page})=>{
  await page.goto('/catalog/display');
  const plot = page.locator('ui-reading-plot');
  await page.getByLabel('24時間を表示').check();
  const slider = plot.getByRole('slider');
  for(const [width,zoom] of [[1360,100],[390,100],[320,100],[320,200]]){
    await page.setViewportSize({width,height:880});
    await page.evaluate(zoom=>document.documentElement.style.fontSize=zoom+'%',zoom);
    await slider.press('Home');
    for(const [key,index] of [['Home',0],['ArrowRight',1],['End',23],['ArrowLeft',22]] as const){
      await slider.press(key);
      await expect(slider).toHaveValue(String(index));
      const bounds=await plot.evaluate(el=>{
        const box=el.getBoundingClientRect();
        const current=el.querySelector('.current bdi')!.getBoundingClientRect();
        return {text:el.querySelector('.current bdi')!.textContent,
          outside:Math.max(box.left-current.left,current.right-box.right,el.scrollWidth-el.clientWidth)};
      });
      expect(bounds.text).toBe(String(index).padStart(2,'0')+':00');
      expect.soft(bounds.outside, `${width}px ${zoom}% ${index}:00`).toBeLessThanOrEqual(1);
    }
  }
});
