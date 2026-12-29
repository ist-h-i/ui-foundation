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
      // The browser updates the native input before Angular renders the accepted reading.
      const label=String(index).padStart(2,'0')+':00';
      await expect(plot.locator('.current bdi')).toHaveText(label);
      await expect(slider).toHaveValue(String(index));
      await expect(slider).toHaveAttribute('aria-valuetext',new RegExp('^'+index+'時台の申請 '));
      const bounds=await plot.evaluate(el=>{
        const box=el.getBoundingClientRect();
        const current=el.querySelector('.current bdi')!.getBoundingClientRect();
        const overlaps=Array.from(el.querySelectorAll('.sample:not(.current) bdi')).filter(label=>{
          const r=label.getBoundingClientRect();
          return r.width>0&&r.left<current.right&&r.right>current.left;
        }).map(label=>label.textContent);
        return {overlaps,text:el.querySelector('.current bdi')!.textContent,
          outside:Math.max(box.left-current.left,current.right-box.right,el.scrollWidth-el.clientWidth)};
      });
      expect(bounds.text).toBe(label);
      expect.soft(bounds.overlaps, `${width}px ${zoom}% ${index}:00`).toEqual([]);
      expect.soft(bounds.outside, `${width}px ${zoom}% ${index}:00`).toBeLessThanOrEqual(1);
    }
  }
});

test('a parent can hold a request without moving the native range or its accessible value',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/catalog/display');
  const plot=page.locator('ui-reading-plot');
  const range=plot.getByRole('slider',{name:'申請受付時刻'});
  await page.getByLabel('時刻の変更を保留').check();
  for(const key of ['ArrowRight','ArrowRight','ArrowLeft']){
    await range.press(key);
    await expect(page.locator('[data-proposal]')).toContainText(key==='ArrowRight'?'13時台':'11時台');
    await expect(range).toHaveValue('3');
    await expect(range).toHaveAttribute('aria-valuetext','12時台の申請 16件');
    await expect(plot.locator('.current bdi')).toHaveText('12:00');
  }
  await page.getByLabel('時刻の変更を保留').uncheck();
  await range.press('ArrowRight');
  await expect(range).toHaveValue('4');
  await expect(range).toHaveAttribute('aria-valuetext','13時台の申請 23件');
  await plot.evaluate(el=>(el as HTMLElement).hidden=true);
  await expect(plot).toBeHidden();
  await plot.evaluate(el=>(el as HTMLElement).hidden=false);
  await page.getByLabel('グラフの名前').fill('  ');
  await expect(plot.getByRole('slider')).toHaveCount(0);
  await expect(plot.getByRole('status')).toContainText('グラフの名前');
});

test('forced colors never turn a zero into a taller bar than a small positive value',async({page,browserName})=>{
  test.skip(browserName!=='chromium','Chromium emulates the forced-colors media feature.');
  await page.emulateMedia({forcedColors:'active'});
  await page.goto('/catalog/display');
  const plot=page.locator('ui-reading-plot');
  await page.getByLabel('24時間を表示').check();
  const slider=plot.getByRole('slider');
  await slider.press('Home');
  await expect(slider).toHaveValue('0');
  const heights=()=>plot.locator('.mark').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().height));
  const bars=await heights();
  expect(bars[0]).toBe(0);
  expect(bars[2]).toBeGreaterThan(0);
  expect(bars[5]).toBeGreaterThan(bars[2]);
  await slider.press('ArrowRight');
  await slider.press('ArrowRight');
  await expect(slider).toHaveValue('2');
  expect(await heights()).toEqual(bars);
});

test('the last hour in a twelve-point series never obscures the previous tick', async ({page})=>{
  await page.goto('/gallery.html?scene=signal&profile=print&lang=ja');
  const plot=page.locator('ui-reading-plot');
  for(const [width,zoom] of [[351,100],[390,100],[500,150]]){
    await page.setViewportSize({width,height:900});
    await page.evaluate(zoom=>document.documentElement.style.fontSize=zoom+'%',zoom);
    const slider=plot.getByRole('slider');
    await slider.press('End');
    await expect(plot.locator('.current bdi')).toHaveText('19:00');
    const gaps=await plot.locator('.tick bdi:visible').evaluateAll(labels=>{
      const boxes=labels.map(el=>el.getBoundingClientRect());
      return boxes.slice(1).map((rect,i)=>rect.left-boxes[i].right);
    });
    expect(gaps.length).toBeGreaterThan(1);
    expect.soft(Math.min(...gaps),width+'px at '+zoom+'%').toBeGreaterThanOrEqual(0);
  }
});

test('two point buttons before a render can return to the original hour, including a held request',async({page})=>{
  await page.setViewportSize({width:1360,height:900});
  await page.goto('/catalog/display');
  const plot=page.locator('ui-reading-plot');
  const now='12時台の申請 16件';
  const later='14時台の申請 28件';
  const reading=page.locator('[data-reading]');
  const candidate=page.locator('[data-proposal]');
  const pressed=plot.getByRole('button',{pressed:true});
  await expect(pressed).toHaveAccessibleName(now);
  const choose=(...labels:string[])=>plot.evaluate(async (host,labels)=>{
    const points=Array.from(host.querySelectorAll('button'));
    for(const label of labels){
      const point=points.find(button=>button.getAttribute('aria-label')===label);
      if(!point?.getClientRects().length)throw new Error('Missing point: '+label);
      point.click();
    }
    // A reversal starts and ends on the same label. Check it after the queued render.
    await new Promise<void>(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
  },labels);
  await choose(later,now);
  await expect(reading).toHaveText(now);
  await expect(pressed).toHaveAccessibleName(now);
  await expect(plot.locator('.current bdi')).toHaveText('12:00');
  await page.getByLabel('時刻の変更を保留').check();
  await choose(now);
  await expect(candidate).toHaveCount(0);
  await choose(later,now);
  await expect(candidate).toHaveText('候補　'+now);
  await choose(later);
  await expect(candidate).toHaveText('候補　'+later);
  await expect(reading).toHaveText(now);
  await expect(pressed).toHaveAccessibleName(now);
});

test('successive native steps in one frame accumulate, including a return to the starting position',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/catalog/display');
  await page.getByLabel('24時間を表示').check();
  const slider=page.getByRole('slider',{name:'申請受付時刻'});
  await slider.press('Home');
  await expect(slider).toHaveValue('0');
  await expect(page.locator('[data-reading]')).toHaveText('0時台の申請 0件');
  const steps=(deltas:number[])=>slider.evaluate((el,deltas)=>{
    const range=el as HTMLInputElement;
    for(const d of deltas){
      range.stepUp(d);
      range.dispatchEvent(new Event('input',{bubbles:true}));
    }
  },deltas);
  await steps(Array(10).fill(1));
  await expect(slider).toHaveValue('10');
  await expect(slider).toHaveAttribute('aria-valuetext',/^10時台/);
  await steps([1,-1]);
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await expect(slider).toHaveValue('10');
  await expect(slider).toHaveAttribute('aria-valuetext',/^10時台/);
});

test('a dense line keeps the painted selection on the requested time even when a point is wider than one slot',async({page})=>{
  await page.setViewportSize({width:1050,height:830});
  await page.goto('/catalog/static-runtime');
  const count=96,selected=48;
  const points=Array.from({length:count},(_,i)=>({value:5,tick:String(i),label:i+'分',description:i+'分、5件'}));
  await expect.poll(()=>page.evaluate(()=>typeof (window as any).__runtime?.create)).toBe('function');
  const id=await page.evaluate(inputs=>(window as any).__runtime.create('ReadingPlot',inputs),{
    points,selected,kind:'line',maximum:10,label:'毎分の件数',unavailableLabel:'未集計',
  });
  const chart=page.locator(`[data-runtime-id="${id}"]`);
  const graph=chart.getByRole('group',{name:'毎分の件数'});
  await expect(chart.getByRole('slider')).toHaveValue(String(selected));
  await chart.evaluate(el=>{
    el.style.inlineSize='740px';
    // Distinguish selection ink from the series when inspecting actual paint.
    el.style.setProperty('--ui-color-link','var(--ui-color-danger)');
    el.style.setProperty('--ui-color-series','var(--ui-color-muted)');
  });
  for(const index of [selected,0,count-1]){
    await page.evaluate(({id,index})=>(window as any).__runtime.update(id,{selected:index}),{id,index});
    await expect(chart.getByRole('slider')).toHaveValue(String(index));
    const png=(await graph.screenshot({scale:'css',animations:'disabled'})).toString('base64');
    const metrics=await graph.evaluate(async (node,{png,count,index})=>{
      const image=new Image();
      image.src='data:image/png;base64,'+png;
      await image.decode();
      const canvas=document.createElement('canvas');
      canvas.width=image.width;
      canvas.height=image.height;
      const ctx=canvas.getContext('2d',{willReadFrequently:true})!;
      ctx.drawImage(image,0,0);
      const origin=node.getBoundingClientRect();
      const line=node.querySelector('svg')!.getBoundingClientRect();
      const x=line.left-origin.left+line.width*index/(count-1);
      const y=Math.round(line.top-origin.top+line.height/2);
      const data=ctx.getImageData(0,y-12,image.width,24).data;
      ctx.fillStyle=getComputedStyle(node.querySelector('.current .mark')!,'::before').borderTopColor;
      ctx.fillRect(0,0,1,1);
      const color=ctx.getImageData(0,0,1,1).data;
      const pixels:number[]=[];
      for(let i=0;i<data.length;i+=4){
        if([0,1,2].every(c=>Math.abs(data[i+c]-color[c])<16))pixels.push((i/4)%image.width+.5);
      }
      return {ink:pixels.length,delta:Math.abs((Math.min(...pixels)+Math.max(...pixels))/2-x),
        overflow:node.scrollWidth-node.clientWidth};
    },{png,count,index});
    expect.soft(metrics.ink).toBeGreaterThan(0);
    expect.soft(metrics.delta,`time ${index}`).toBeLessThanOrEqual(1);
    expect.soft(metrics.overflow).toBeLessThanOrEqual(1);
  }
});

test('the slider focus outline encloses the axis labels at 200% without crossing them',async({page,browserName})=>{
  await page.setViewportSize({width:320,height:850});
  await page.goto('/gallery.html?scene=signal&profile=coast&lang=en');
  const plot=page.locator('ui-reading-plot');
  const slider=plot.getByRole('slider');
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  const modes = browserName === 'chromium' ? ['none','active'] as const : ['none'] as const;
  for (const forcedColors of modes) {
    await page.emulateMedia({forcedColors});
    await slider.press('End');
    await expect(slider).toBeFocused();
    const enclosed=await plot.evaluate(host=>{
      const top=host.querySelector('.grid-line.narrow span')!.getBoundingClientRect().top;
      const ring=Array.from(host.querySelectorAll('*')).find(el=>{
        const style=getComputedStyle(el);
        return style.outlineStyle!=='none'&&parseFloat(style.outlineWidth)>0;
      });
      return !!ring&&ring.getBoundingClientRect().top-parseFloat(getComputedStyle(ring).outlineOffset)<top;
    });
    expect.soft(enclosed,forcedColors).toBe(true);
  }
});
