import {randomUUID} from 'node:crypto';
import type {Locator} from '@playwright/test';
import {expect, test} from './catalog-test';

test.use({viewport:{width:1360,height:900},reducedMotion:'no-preference'});

test('switching jobs after reflow keeps both dependency diagrams and the selected check in view',async({page})=>{
  await page.goto('/catalog/integration/agents?actor='+randomUUID());
  await page.locator('[data-ready=true]').waitFor();
  const note=page.locator('[data-comment]');
  await note.fill('日程を確認');
  await page.locator('[data-select=evidence]').press('Enter');
  await note.fill('領収書を確認');
  const taxi=page.locator('[data-node=taxi]');
  await taxi.press('Enter');
  await expect(taxi).toHaveAttribute('aria-pressed','true');
  await page.setViewportSize({width:320,height:844});
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  const checkDiagram=async(ids:string[])=>{
    await expect.poll(()=>page.locator('[data-surface]').evaluate((surface,ids)=>{
      const box=surface.getBoundingClientRect();
      return ids.every(id=>{
        const node=surface.querySelector('[data-object="'+id+'"]');
        const rect=node?.getBoundingClientRect();
        return !!rect && !!node?.querySelector('text') && rect.width>0 && rect.height>0 &&
          rect.left>=box.left && rect.right<=box.right && rect.top>=box.top && rect.bottom<=box.bottom;
      });
    },ids)).toBe(true);
  };
  await checkDiagram(['source','rail','hotel','taxi']);
  await page.locator('[data-select=brief]').press('Enter');
  await expect(note).toHaveValue('日程を確認');
  await checkDiagram(['source','dates','policy']);
  await page.locator('[data-select=evidence]').press('Enter');
  await expect(note).toHaveValue('領収書を確認');
  await expect(taxi).toHaveAttribute('aria-pressed','true');
  await checkDiagram(['source','rail','hotel','taxi']);
});

test('a priority change keeps the amount, missing quotation and note with the same request',async({page})=>{
  await page.goto('/catalog/integration/business?lang=en&profile=dense&actor='+randomUUID());
  await page.locator('[data-ready=true]').waitFor();
  const note=page.locator('[data-note=B]');
  const request=page.getByRole('button',{name:'B · Equipment',exact:true});
  await note.fill('Check with purchasing');
  await request.press('Enter');
  await expect(request).toHaveAccessibleDescription('¥18,200');
  await expect(request.getByText('2',{exact:true})).toBeVisible();
  const move=page.locator('[data-item-key=B] [data-collection-control]').first();
  await move.press('Enter');
  await move.press('ArrowUp');
  await move.press('Enter');
  await expect(request.getByText('1',{exact:true})).toBeVisible();
  const detail=page.getByRole('region',{name:'Request details'});
  const amount=detail.getByText('¥18,200',{exact:true});
  const lines=()=>amount.evaluate(el=>{
    const range=document.createRange();
    range.selectNodeContents(el);
    return range.getClientRects().length;
  });
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  await page.getByRole('separator').press('End');
  await expect(page.getByRole('separator')).toHaveAttribute('aria-valuenow','75');
  await expect.poll(lines).toBe(1);
  await page.setViewportSize({width:320,height:844});
  await expect(request).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('main header')).toContainText('¥18,200');
  await expect(amount).toBeVisible();
  await expect.poll(lines).toBe(1);
  await detail.locator('summary').press('Enter');
  await expect(detail.getByText('The quotation is missing.')).toBeVisible();
  await detail.locator('[data-close-detail]').press('Enter');
  await expect(request).toBeFocused();
  await expect(note).toHaveValue('Check with purchasing');
});

test('a note being edited stays visible and keeps its selection when the queue reflows',async({page})=>{
  await page.goto('/catalog/integration/business?actor='+randomUUID());
  await page.locator('[data-ready=true]').waitFor();
  await page.locator('[data-detail=B]').press('Enter');
  const note=page.locator('[data-note=B]');
  await note.fill('見積書を依頼済み');
  await note.evaluate((field:HTMLInputElement)=>field.setSelectionRange(2,5));
  for(const width of [390,320]){
    await page.setViewportSize({width,height:844});
    if(width===320)await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    await expect(note).toBeInViewport({ratio:1});
    await expect(note).toBeFocused();
    await expect(note).toHaveValue('見積書を依頼済み');
    expect(await note.evaluate((field:HTMLInputElement)=>[field.selectionStart,field.selectionEnd])).toEqual([2,5]);
  }
});

test('the plot uses a common baseline and supports direct picks before and after a gap and reflow',async({page})=>{
  await page.goto('/catalog/integration/analysis');
  const surface=page.locator('[data-surface]');
  const point=page.locator('[data-point="2000"]');
  const bar=page.locator('[data-object=bar2000]');
  const pick=async(id:string)=>{
    const object=page.locator('[data-object="'+id+'"]');
    await object.scrollIntoViewIfNeeded();
    const box=await object.boundingBox();
    if (!box) throw new Error('Missing plot target '+id);
    await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
    await expect(point).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('[data-seek]')).toHaveValue('2000');
  };
  await expect(bar).toBeVisible();
  await expect.poll(()=>surface.evaluate(el=>{
    const bars=Array.from(el.querySelectorAll('[data-object^=bar]'),b=>b.getBoundingClientRect());
    const readings=[12,24,32,49,53];
    return bars.length===readings.length && bars[0].height>0 && bars.every((box,i)=>
      Math.abs(box.bottom-bars[0].bottom)<1 && Math.abs(box.height/bars[0].height-readings[i]/readings[0])<.01);
  })).toBe(true);
  await pick('bar2000');
  await expect(page.locator('[data-reading]')).toHaveText('32');
  await page.setViewportSize({width:320,height:844});
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  await page.locator('[data-gap]').press('Enter');
  await page.locator('[data-live]').press('Enter');
  await expect(bar).toHaveCount(0);
  await pick('value2000');
  await expect(page.locator('[data-reading]')).toHaveText('—');
  await expect(page.getByRole('row').filter({has:point}).getByRole('cell')).toHaveText('欠測');
});

test('static and animated chapters place the drop over the same sea, cloud and river',async({page})=>{
  await page.setViewportSize({width:320,height:844});
  for(const animated of [true,false]){
    await page.goto('/catalog/integration/site'+(animated?'':'?static=1'));
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    const progress=page.getByRole('progressbar',{name:'水滴の位置'});
    await expect(progress).toHaveCount(animated?1:0);
    const chapters=['sea','cloud','rain'];
    for(const [index,id] of chapters.entries()){
      const link=page.locator('[data-chapter='+id+']');
      await link.press('Enter');
      await expect(page.locator('#'+id)).toBeFocused();
      await expect(page.locator('figcaption')).toContainText((await link.innerText()).trim());
      if(animated)await expect(progress).toHaveJSProperty('value',index*50);
      await expect.poll(()=>page.locator('[data-drop]').evaluate(el=>{
        const figure=el.closest('svg')!.getBoundingClientRect(),drop=el.getBoundingClientRect();
        const x=(drop.x+drop.width/2-figure.x)/figure.width;
        const y=(drop.y+drop.height/2-figure.y)/figure.height;
        if(x<.1 || x>.9 || y<.1 || y>.9)return 'outside';
        if(y<.4)return 'cloud';
        if(y<.65)return 'in transit';
        return x<.4?'sea':'rain';
      })).toBe(id);
    }
  }
});

test('keyboard picks move one observation at a time and announce the reading, including gaps',async({page})=>{
  await page.goto('/catalog/integration/analysis?lang=en');
  const surface=page.locator('[data-surface]');
  const selection=page.locator('ui-drawing-surface [role=status]');
  const pick=async(key:string,second:number,value:string)=>{
    await surface.press(key);
    await expect(page.locator('[data-seek]')).toHaveValue(String(second*1000));
    await expect(page.locator('[data-point="'+second*1000+'"]')).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('[data-reading]')).toHaveText(value);
    await expect(selection).toContainText(second+' s');
    await expect(selection).toContainText(value==='—'?'No data':value+' L/s');
  };
  await expect(surface.locator('[data-object=bar4000]')).toBeVisible();
  await pick('End',4,'53');
  await pick('PageUp',3,'49');
  await pick('Home',0,'12');
  await pick('PageDown',1,'24');
  await page.locator('[data-gap]').press('Enter');
  await page.locator('[data-live]').press('Enter');
  await page.locator('[data-point="1000"]').click();
  await pick('PageDown',2,'—');
  await pick('PageDown',3,'49');
  await pick('PageUp',2,'—');
});

// Native key presses above cover browser defaults. Keep these events in a single
// JS task to exercise accepted changes before Angular paints the next selection.
test('table, chart and slider use the same accepted reading across a burst of input', async ({page}) => {
  await page.goto('/catalog/integration/analysis?lang=en');
  const chart = page.locator('[data-surface]');
  const status = page.locator('ui-drawing-surface [role=status]');
  const range = page.locator('[data-seek]');
  await expect(chart.locator('[data-object=bar4000]')).toBeVisible();
  await page.locator('[data-point="1000"]').click();
  await page.locator('[data-gap]').press('Enter');
  await page.locator('[data-live]').press('Enter');
  await expect(status).toContainText('4 s, 53 L/s');
  await expect(page.locator('tr:has([data-point="2000"]) td')).toContainText('No data');

  const burst = async (steps: Array<'table' | 'range' | 'PageDown' | 'PageUp' | 'End'>, second: number, reading: string) => {
    const consumed = await chart.evaluate(async (element, steps) => {
      const results: boolean[] = [];
      for (const step of steps) {
        if (step === 'table') {
          document.querySelector<HTMLButtonElement>('[data-point="1000"]')!.click();
        } else if (step === 'range') {
          const slider = document.querySelector<HTMLInputElement>('[data-seek]')!;
          slider.valueAsNumber = 1000;
          slider.dispatchEvent(new Event('input', {bubbles: true}));
        } else {
          element.focus();
          results.push(!element.dispatchEvent(new KeyboardEvent('keydown', {key: step, bubbles: true, cancelable: true})));
          element.dispatchEvent(new KeyboardEvent('keyup', {key: step, bubbles: true}));
        }
      }
      // A reversal can end at the initial reading. Check the committed frame,
      // so a stale value before change detection cannot satisfy the assertion.
      await new Promise<void>(done => requestAnimationFrame(() => requestAnimationFrame(() => done())));
      return results;
    }, steps);
    expect(consumed).toEqual(steps.filter(s => s !== 'range' && s !== 'table').map(() => true));
    await expect(chart).toBeFocused();
    await expect(range).toHaveValue(String(second * 1000));
    await expect(range).toHaveAttribute('aria-valuetext', '00:0' + second + '.000');
    await expect(page.locator('[data-point][aria-pressed="true"]')).toHaveAttribute('data-point', String(second * 1000));
    await expect(page.locator('[data-reading]')).toHaveText(reading);
    await expect(status).toContainText(second + ' s, ' + (reading === '—' ? 'No data' : reading + ' L/s'));
  };

  await burst(['table', 'PageDown'], 2, '—');
  await burst(['range', 'PageDown'], 2, '—');
  await burst(['PageDown', 'PageUp'], 2, '—');
  await burst(['PageUp', 'PageUp'], 0, '12');
  await burst(['End', 'PageUp'], 3, '49');
});

test('zoomed keyboard, table and slider navigation keeps the accepted observation inside the chart', async ({page}) => {
  await page.goto('/catalog/integration/analysis?lang=en');
  const chart=page.locator('[data-surface]');
  const middle=chart.locator('[data-object=bar2000]');
  await expect(middle).toBeVisible();
  await page.locator('[data-point="2000"]').click();
  await expect(page.locator('[data-seek]')).toHaveValue('2000');
  await chart.focus();
  await chart.scrollIntoViewIfNeeded();
  const width=await middle.evaluate(bar=>{
    const box=bar.getBoundingClientRect();
    bar.dispatchEvent(new WheelEvent('wheel',{ctrlKey:true,deltaY:-1000,clientX:box.x+box.width/2,
      clientY:box.y+box.height/2,bubbles:true,cancelable:true}));
    return box.width;
  });
  await expect.poll(()=>middle.evaluate(el=>el.getBoundingClientRect().width)).toBeGreaterThan(width*3);
  const zoomedWidth=await middle.evaluate(el=>el.getBoundingClientRect().width);
  await expect(middle).toBeInViewport();
  await chart.evaluate(async el=>{
    for(const key of ['PageDown','PageUp']) {
      el.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
      el.dispatchEvent(new KeyboardEvent('keyup',{key,bubbles:true}));
    }
    await new Promise<void>(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
  });
  await expect(page.locator('[data-seek]')).toHaveValue('2000');
  await expect(page.locator('[data-point][aria-pressed="true"]')).toHaveAttribute('data-point','2000');
  await expect(chart).toBeFocused();
  await expect(middle).toBeInViewport();
  await chart.press('PageDown');
  await expect(chart.locator('[data-object=bar3000]')).toBeInViewport();
  await expect(page.locator('[data-seek]')).toHaveValue('3000');
  // The table and the seek control can also own the final choice at high zoom.
  const first=chart.locator('[data-object=bar0]');
  const last=chart.locator('[data-object=bar4000]');
  await page.locator('[data-point="0"]').click();
  await expect(first).toBeInViewport();
  await expect(page.locator('[data-seek]')).toHaveValue('0');
  await page.locator('[data-seek]').press('End');
  await expect(last).toBeInViewport();
  await expect(page.locator('[data-point][aria-pressed="true"]')).toHaveAttribute('data-point','4000');
  await chart.focus();
  await chart.evaluate(el=>{
    for(const key of ['Home','-','-']) {
      el.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
      el.dispatchEvent(new KeyboardEvent('keyup',{key,bubbles:true}));
    }
  });
  await expect(first).toBeInViewport();
  await expect(page.locator('[data-seek]')).toHaveValue('0');
  // Zoom is capped at 4. Two zoom-out steps leave 4 * .8 * .8.
  await expect.poll(async()=>await first.evaluate(el=>el.getBoundingClientRect().width)/zoomedWidth).toBeCloseTo(.64,2);
});

async function inspectMiddleOfChart(chart:Locator){
  const middle=chart.locator('[data-object=bar2000]');
  await chart.scrollIntoViewIfNeeded();
  const width=await middle.evaluate(bar=>{
    const box=bar.getBoundingClientRect();
    bar.dispatchEvent(new WheelEvent('wheel',{ctrlKey:true,deltaY:-1000,clientX:box.x+box.width/2,
      clientY:box.y+box.height/2,bubbles:true,cancelable:true}));
    return box.width;
  });
  await expect.poll(()=>middle.evaluate(el=>el.getBoundingClientRect().width)).toBeGreaterThan(width*3);
  const position=()=>middle.evaluate(bar=>{
    // Corrections can change the value and height. Its baseline stays fixed.
    const plot=bar.closest('[data-surface]')!.getBoundingClientRect(),box=bar.getBoundingClientRect();
    return [box.x-plot.x,box.bottom-plot.y,box.width];
  });
  const before=await position();
  return async()=>{
    await chart.evaluate(()=>new Promise<void>(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    await expect(middle).toBeInViewport();
    const after=await position();
    for(const [i,value] of before.entries())expect(after[i]).toBeCloseTo(value,1);
  };
}

test('reselecting the same time reveals it after inspecting a different part of the chart', async ({page}) => {
  await page.goto('/catalog/integration/analysis?lang=en');
  const chart=page.locator('[data-surface]');
  const first=chart.locator('[data-object=bar0]');
  const middle=chart.locator('[data-object=bar2000]');
  const range=page.locator('[data-seek]');
  const row=page.locator('[data-point="0"]');
  await expect(middle).toBeVisible();
  await row.click();
  await expect(range).toHaveValue('0');
  const expectUnmoved=await inspectMiddleOfChart(chart);
  await expect(first).not.toBeInViewport();
  await expect(row).toHaveAttribute('aria-pressed','true');

  // Changing a playback option or pausing on page hide is not a new time choice.
  await page.locator('[data-speed]').selectOption('2');
  await expectUnmoved();
  await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')));
  await expectUnmoved();
  await expect(range).toHaveValue('0');
  await expect(first).not.toBeInViewport();

  // The intermediate selection has not painted. Reaffirming 0 via a different
  // input is still an accepted choice, even though the displayed time is unchanged.
  await chart.evaluate(el=>{
    el.focus();
    el.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true,cancelable:true}));
    el.dispatchEvent(new KeyboardEvent('keyup',{key:'End',bubbles:true}));
    document.querySelector<HTMLButtonElement>('[data-point="0"]')!.click();
  });
  await expect(first).toBeInViewport();
  await expect(range).toHaveValue('0');
  await expect(row).toHaveAttribute('aria-pressed','true');
});

test('a live update at an unchanged time preserves the chart area under inspection', async ({page})=>{
  await page.goto('/catalog/integration/analysis?lang=en');
  const chart=page.locator('[data-surface]');
  const last=chart.locator('[data-object=bar4000]');
  await expect(last).toBeVisible();
  await page.locator('[data-live]').click();
  await expect(page.locator('[data-seek]')).toHaveValue('4000');
  const expectUnmoved=await inspectMiddleOfChart(chart);
  await expect(last).not.toBeInViewport();
  await page.locator('[data-correct]').click();
  await expect(page.getByText('Version 2',{exact:true})).toBeVisible();
  await expect(page.locator('[data-seek]')).toHaveValue('4000');
  await expectUnmoved();
  await page.locator('[data-point="4000"]').click();
  await expect(last).toBeInViewport();
});

test('choosing the current label seeks to the start of that second while paused or playing',async({page})=>{
  await page.goto('/catalog/integration/analysis?lang=en');
  const range=page.locator('[data-seek]');
  const label=page.locator('[data-object=label1000]');
  await range.fill('1500');
  await expect(page.locator('[data-point="1000"]')).toHaveAttribute('aria-pressed','true');
  await label.scrollIntoViewIfNeeded();
  const click=async()=>{
    const box=await label.boundingBox();
    if(!box)throw new Error('Missing time label');
    await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
  };
  await click();
  await expect(range).toHaveValue('1000');
  await page.clock.install({time:new Date('2026-12-05T12:00:00Z')});
  await page.clock.pauseAt(new Date('2026-12-05T12:00:10Z'));
  await page.locator('[data-play]').click();
  await page.clock.runFor(240);
  await expect.poll(async()=>Number(await range.inputValue())).toBeGreaterThan(1000);
  await click();
  await page.clock.runFor(360);
  await expect(range).toHaveValue('1000');
});
