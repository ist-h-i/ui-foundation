import {test,expect} from './catalog-test';
import {openSpecialistCatalog,openSpecialistSurface,profiles} from './specialist-test-helpers';

test.use({reducedMotion:'reduce'});

test('the chart table uses y for scatter times and value for line times, preserving missing values', async ({page}) => {
  await page.goto('/catalog/static-runtime');
  const id = await page.evaluate(() => (window as any).__runtime.create('Chart', {
    kind:'scatter', locale:'en-GB', timeZone:'UTC', dateTimeOptions:{hour:'2-digit',minute:'2-digit',hourCycle:'h23'},
    yAxis:{type:'time',label:'Time'}, series:[{id:'s',label:'Series',points:[
      {id:'a',label:'First',x:1,y:1791248400000,value:7}, {id:'b',label:'Second',x:2,y:1791252000000,value:9},
    ]}],
  }));
  const chart = page.locator(`[data-runtime-id="${id}"]`);
  const cells = chart.locator('tbody tr').first().locator('td');
  await expect(cells.nth(1)).toHaveText('7');
  await expect(cells.nth(2)).toContainText('01:00');
  await expect(cells.nth(2)).toContainText('1791248400000');
  await page.evaluate(id => (window as any).__runtime.update(id, {
    kind:'line', series:[{id:'s',label:'Series',points:[
      {id:'a',label:'First',value:1791252000000}, {id:'b',label:'Missing',value:null},
    ]}],
  }), id);
  await expect(cells.nth(1)).toContainText('02:00');
  await expect(cells.nth(1)).toContainText('1791252000000');
  await expect(cells.nth(2)).not.toContainText(/\d:\d\d/);
  await expect(chart.locator('tbody tr').nth(1)).not.toContainText(/\d:\d\d/);
  await expect(chart.locator('svg')).toBeVisible();
  await expect(chart.getByRole('alert')).toHaveCount(0);
  await page.evaluate(id => (window as any).__runtime.update(id, {
    timeZone:'', numberOptions:{style:'percent'},
  }), id);
  await expect(chart.getByRole('alert')).toBeVisible();
  await expect(cells.nth(1)).toHaveText('1791252000000');
  await page.evaluate(id => (window as any).__runtime.update(id, {compact:true}), id);
  await expect.soft(cells.nth(1)).toHaveText('1791252000000');
  await page.evaluate(id => (window as any).__runtime.update(id, {timeZone:'UTC'}), id);
  await expect.soft(cells.nth(1)).toContainText('1791252000000');
  await expect(cells.nth(1)).toContainText('02:00');
  await expect(chart.getByRole('alert')).toHaveCount(0);
  expect(await page.evaluate(id => (window as any).__runtime.inspect(id).errors, id)).toEqual([]);
});

test('time axes preserve irregular endpoints when the calendar suggests a nearby tick', async ({page}) => {
  await page.setViewportSize({width:320, height:800});
  await page.goto('/catalog/static-runtime');
  const id = await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
    const start = Date.UTC(2026,9,6,1), end = Date.UTC(2026,9,6,5,20);
    return (window as any).__runtime.create('Chart', {
      kind:'line', locale:'ja-JP', timeZone:'Asia/Tokyo', legend:false,
      dateTimeOptions:{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'},
      xAxis:{type:'time',label:'X',min:start,max:end}, yAxis:{type:'value',label:'Y'},
      series:[{id:'s',label:'Series',points:[
        {id:'a',label:'First',x:start,value:1},{id:'b',label:'Last',x:end,value:2},
      ]}],
    });
  });
  const chart = page.locator(`[data-runtime-id="${id}"]`);
  await expect(chart.locator('svg')).toBeVisible();
  const labels = chart.locator('svg text').filter({hasText:/\d:\d\d/});
  for (const kind of ['line','bar']) {
    await page.evaluate(({id,kind}) => (window as any).__runtime.update(id,{kind}), {id,kind});
    for (const time of ['10:00','14:20']) await expect.soft(labels.filter({hasText:time}),kind).toHaveCount(1);
  }
  await page.evaluate(id => {
    const start = Date.UTC(2026,4,1), end = Date.UTC(2026,9,1);
    (window as any).__runtime.update(id, {
      kind:'line', locale:'en-US', timeZone:'UTC', xAxis:{type:'time',label:'X'},
      dateTimeOptions:{year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'},
      series:[{id:'s',label:'Months',points:[
        {id:'a',label:'First',x:start,value:1},{id:'b',label:'Last',x:end,value:2},
      ]}],
    });
  }, id);
  const text = chart.locator('svg text');
  const words = () => text.evaluateAll(nodes => nodes.map(node => node.textContent).join(' '));
  for (const day of ['May 1, 2026','October 1, 2026']) await expect.poll(words).toContain(day);
  const report = await text.evaluateAll(nodes => {
    const frame = nodes[0].closest('.ui-specialist-plot-scroll')!.clientWidth;
    const bounds = nodes.map(node => node.getBoundingClientRect());
    return {
      oversized: bounds.filter(box => box.width > frame + 1).length,
      overlap: bounds.some((a, index) => bounds.slice(index+1).some(b =>
        a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1)),
    };
  });
  expect(report).toEqual({oversized:0, overlap:false});
  await expect(chart.locator('tbody tr')).toHaveCount(2);
  await expect(chart.getByRole('alert')).toHaveCount(0);
  expect(await page.evaluate(id => (window as any).__runtime.inspect(id).errors, id)).toEqual([]);
});

test('a compact time plot keeps one minute much shorter than four hours', async ({page}) => {
  await page.setViewportSize({width:1280, height:720});
  await page.goto('/catalog/static-runtime');
  const id = await page.evaluate(() => {
    const start = Date.UTC(2026,9,6,1);
    return (window as any).__runtime.create('Chart', {
      kind:'line', compact:true, locale:'ja-JP', timeZone:'Asia/Tokyo',
      dateTimeOptions:{hour:'2-digit',minute:'2-digit',hourCycle:'h23'},
      xAxis:{type:'time',label:'Time',min:start-600000,max:start+250*60000},
      yAxis:{type:'value',label:'Value',min:0,max:10},
      series:[{id:'s',label:'Readings',points:[0,1,240].map((minutes,i) => ({
        id:String(i),label:'Reading '+i,x:start+minutes*60000,value:[2,8,5][i],
      }))}],
    });
  });
  const chart = page.locator(`[data-runtime-id="${id}"]`);
  for (const time of ['10:00','10:01','14:00']) await expect(chart.locator('tbody')).toContainText(time);
  await expect(chart.locator('svg')).toBeVisible();
  await expect(chart.locator('svg text')).toHaveCount(0);
  const centers = await chart.locator('svg path').evaluateAll(paths => paths
    .map(p => p.getBoundingClientRect())
    .filter(box => box.width > 0 && box.height > 0 && Math.abs(box.width-box.height) < 0.1)
    .map(box => box.left+box.width/2).sort((a,b) => a-b));
  expect(centers).toHaveLength(3);
  const [first, next, last] = centers;
  expect(last-first).toBeGreaterThan(240);
  expect((next-first)/(last-first)).toBeCloseTo(1/240, 3);
});

test('a time axis follows visible series while the category axis retains all of its labels', async ({page}) => {
  await page.setViewportSize({width:320,height:800});
  await page.goto('/catalog/static-runtime');
  const id = await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
    const start = Date.UTC(2026,9,6,1);
    return (window as any).__runtime.create('Chart', {
      kind:'line', locale:'ja-JP', timeZone:'Asia/Tokyo', legend:false,
      xAxis:{type:'category',label:'Group'}, yAxis:{type:'time',label:'Time'},
      dateTimeOptions:{year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'},
      hiddenSeries:['other'], series:[
        {id:'visible',label:'Visible',points:Array.from('ABCDEFGH', (label,i) => ({id:label,label,value:start+i*3600000/7}))},
        {id:'other',label:'Other',points:Array.from({length:2},(_,i) => ({
          id:String(i),label:'Hidden category #'+i,value:0,
        }))},
      ],
    });
  });
  const chart = page.locator(`[data-runtime-id="${id}"]`);
  const labels = chart.locator('svg text');
  await expect(labels.filter({hasText:/^[A-H]$/})).toHaveCount(8);
  const words = await labels.allTextContents();
  for (const i of [0,1]) expect(words.join(' ').replace(/\s+/g,' ')).toContain('Hidden category #'+i);
  for (const time of ['10:00','11:00']) await expect(labels.filter({hasText:time})).toHaveCount(1);
  await expect.soft(labels.filter({hasText:/6日/}).first()).toBeVisible();
  await expect.soft(labels.filter({hasText:/1970/})).toHaveCount(0);
  const bounds = await labels.evaluateAll(nodes => {
    const plot = nodes[0].closest('svg')!.getBoundingClientRect();
    const frame = nodes[0].closest('.ui-specialist-plot-scroll')!.clientWidth;
    const boxes = nodes.map(node => node.getBoundingClientRect());
    return {
      clipped:boxes.some(r => r.width > frame+1 || r.left < plot.left-1 || r.right > plot.right+1 || r.top < plot.top-1 || r.bottom > plot.bottom+1),
      overlap:boxes.some((a,i) => boxes.slice(i+1).some(b =>
        a.left < b.right-1 && b.left < a.right-1 && a.top < b.bottom-1 && b.top < a.bottom-1)),
    };
  });
  expect(bounds).toEqual({clipped:false,overlap:false});
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('heatmap labels fit in numeric order regardless of point insertion order', async ({page}) => {
  await page.setViewportSize({width:320,height:830});
  await page.goto('/catalog/static-runtime');
  const render = async (sorted:boolean) => {
    const id = await page.evaluate(sorted => {
      document.documentElement.style.fontSize = '200%';
      const xs = [0,1000000000,1,1000000001,...Array.from({length:16},(_,i) => i+2)];
      if (sorted) xs.sort((a,b) => a-b);
      return (window as any).__runtime.create('Chart', {
        kind:'heatmap',legend:false,xAxis:{type:'category',label:'X'},yAxis:{type:'category',label:'Y'},
        series:[{id:'s',label:'Readings',points:xs.map(x => ({id:String(x),label:'Group '+x,x,y:21,value:x%3+1}))}],
      });
    }, sorted);
    const plot = page.locator(`[data-runtime-id="${id}"] svg`);
    const end = plot.locator('text').filter({hasText:/^100000000[01]$/});
    await expect(end).toHaveCount(2);
    const result = await end.evaluateAll(nodes => {
      const [a,b] = nodes.map(e => e.getBoundingClientRect());
      return {gap:b.left-a.right,width:nodes[0].closest('svg')!.getBoundingClientRect().width};
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.evaluate(id => (window as any).__runtime.destroy(id),id);
    return result;
  };
  const mixed = await render(false);
  const ordered = await render(true);
  expect(mixed.width).toEqual(ordered.width);
  expect(Math.min(mixed.gap,ordered.gap)).toBeGreaterThan(0);
});

for(const profile of profiles){
 test(profile+': chart legend stays clear of axis labels and each gauge value has an independent readable position',async({page},info)=>{
  await openSpecialistCatalog(page,profile);
  const chart=page.locator('#chart > ui-chart');
  for(const kind of ['line','bar','area','scatter','heatmap']){
   await page.getByLabel('グラフの種別').selectOption(kind);
   const legend=chart.locator('svg text').getByText('今回',{exact:true});
   await expect(legend).toBeVisible();
   const legendBox=await legend.boundingBox();expect(legendBox).not.toBeNull();
   for(const name of ['受付','承認','差戻し']){
    // Scatter and heatmap use numeric coordinate categories instead of point labels.
    const label=chart.locator('svg text').getByText(name,{exact:true});
    if(await label.count()){
     const box=await label.boundingBox();expect(box).not.toBeNull();
     expect(legendBox!.y+legendBox!.height<=box!.y||box!.y+box!.height<=legendBox!.y||legendBox!.x+legendBox!.width<=box!.x||box!.x+box!.width<=legendBox!.x,'legend does not cover '+name).toBe(true);
    }
   }
  }
  await page.getByLabel('グラフの種別').selectOption('gauge');
  const titles=chart.locator('svg text'),observations=[];
  for(const [name,value] of [['受付','12'],['承認','7'],['差戻し','3']]){
   const title=titles.getByText(name!,{exact:true}),detail=titles.getByText(value!,{exact:true});
   await expect(title).toBeVisible();await expect(detail).toBeVisible();
   const titleBox=await title.boundingBox(),detailBox=await detail.boundingBox();expect(titleBox).not.toBeNull();expect(detailBox).not.toBeNull();
   expect(titleBox!.y+titleBox!.height<=detailBox!.y||detailBox!.y+detailBox!.height<=titleBox!.y,'gauge title and value remain distinct').toBe(true);
   observations.push({name,value,titleBox,detailBox});
  }
  for(let a=0;a<observations.length;a++)for(let b=a+1;b<observations.length;b++){
   const first=observations[a]!.titleBox!,second=observations[b]!.titleBox!;
   expect(first.x+first.width<=second.x||second.x+second.width<=first.x||first.y+first.height<=second.y||second.y+second.height<=first.y,'gauge labels do not overlap').toBe(true);
  }
  // Gauge titles are silent in ECharts; select the real filled pointer, then the keyboard alternative.
  const svg=chart.locator('svg');await svg.scrollIntoViewIfNeeded();
  const pointer=await svg.evaluate(svg=>{
   const title=Array.from(svg.querySelectorAll('text')).find(node=>node.textContent==='承認')!.getBoundingClientRect();
   const candidates=Array.from(svg.querySelectorAll('path')).filter(path=>{const box=path.getBoundingClientRect();return box.width>4&&box.width<100&&box.height>4&&box.height<100&&getComputedStyle(path).fill!=='none'&&Math.abs(box.x+box.width/2-(title.x+title.width/2))<100;});
   for(const path of candidates){const total=path.getTotalLength();let x=0,y=0;for(let index=0;index<100;index++){const point=path.getPointAtLength(total*index/100);x+=point.x/100;y+=point.y/100;}const local=new DOMPoint(x,y);if(!path.isPointInFill(local))continue;const point=local.matrixTransform(path.getScreenCTM()!);if(document.elementFromPoint(point.x,point.y)===path)return {x:point.x,y:point.y};}
   return null;
  });
  expect(pointer,'native rendered gauge pointer').not.toBeNull();await page.mouse.click(pointer!.x,pointer!.y);await expect(page.locator('[data-chart-selection]')).toHaveText('two');
  await chart.getByRole('button',{name:'差戻しを選択',exact:true}).press('Space');await expect(page.locator('[data-chart-selection]')).toHaveText('three');
  await info.attach('gauge-label-value-geometry',{body:JSON.stringify(observations),contentType:'application/json'});
  await info.attach('gauge-readable-points',{body:await chart.screenshot(),contentType:'image/png'});
 });

 test(profile+': rich text formatting and Markdown display controls expose their named groups',async({page})=>{
  await openSpecialistCatalog(page,profile);await openSpecialistSurface(page,'RichText');
  const group=page.getByRole('group',{name:'申請の説明の書式',exact:true});await expect(group).toBeVisible();await expect(group.getByRole('button',{name:'太字',exact:true})).toBeVisible();
  expect(await group.ariaSnapshot()).toContain('group "申請の説明の書式"');
  await openSpecialistSurface(page,'Markdown');
  const display=page.getByRole('group',{name:'Markdownの表示',exact:true});await expect(display).toBeVisible();await expect(display.getByRole('button',{name:'プレビュー',exact:true})).toBeVisible();
  expect(await display.ariaSnapshot()).toContain('group "Markdownの表示"');
 });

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
  await info.attach('heatmap-real-cells',{body:await chart.screenshot(),contentType:'image/png'});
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
