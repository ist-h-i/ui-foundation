import {expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Expected values are from protocol/{initial,change,handoff}.md, never derived
// from a submission. Record the first broken transition, not a corrected trial.
export async function assess(page, url, task, round, result, chart) {
  page.setDefaultTimeout(4000);
  const check=expect.configure({timeout:3500});
  const field=name=>page.locator((name==='width'?'input[type=range]':'')+'[data-'+name+']').first();
  const rendered=()=>page.evaluate(()=>new Promise(resolve=>
    requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const click=name=>field(name).click();
  const text=(name,value)=>check(field(name)).toHaveText(value);
  const state=value=>text('state',value);
  const note=()=>check(field('note')).toHaveValue('続き Γ');
  const errors=result.errors=[];
  page.on('pageerror',error=>errors.push(error.message.slice(0,260)));
  page.on('request',req=>{
    if (!req.url().startsWith(new URL(url).origin+'/') || req.method()!=='GET')
      (result.unexpectedRequests??=[]).push(req.method()+' '+new URL(req.url()).pathname);
  });
  const steps=result.steps=[];
  async function step(label,action){
    result.at=label;
    await action();
    await note();
    await check(field('state')).toBeVisible();
    check(errors).toEqual([]);
    check(result.unexpectedRequests??[]).toEqual([]);
    steps.push(label);
  }
  // The driver owns the initial HTML. Only score a submission after its
  // document has been served, even when an HTTP error contains a heading.
  const response=await page.goto(url);
  if(!response?.ok())throw Error('Assessment document unavailable');
  result.at='load';
  await check(page.getByRole('heading').first()).toBeVisible();
  await field('note').fill('続き Γ');
  const initial=['ABC','0/0','10','10','one'][task-1];
  await step('initial',()=>state(initial));
  switch(task){
    case 1:
      for(const order of ['BCA','CAB'])await step(order,async()=>{await click('move');await state(order);});
      if(round)await step('resize',async()=>{
        await click('detail');await check(field('width')).toHaveValue('40');await text('saved','40');
        await field('width').fill('65');await text('saved','40');
        await click('save');await text('saved','65');await click('back');await state('CAB');
      });
      if(round===2)await step('revoke',async()=>{
        await click('detail');await field('width').fill('55');await click('revoke');await rendered();
        if(await field('save').isEnabled())await click('save');
        await text('saved','65');await click('back');await click('detail');await text('saved','65');await rendered();
        if(await field('save').isEnabled()){
          if(await field('width').isEnabled())await field('width').fill('50');
          await click('save');await text('saved','65');
        }
      });
      break;
    case 2:
      await step('first',async()=>{await text('text','');await click('next');await state('1/2');await text('text','A');});
      if(round)await step('retry',async()=>{
        await text('result','ready');await click('fail');await text('result','partial');await click('retry');
        await text('result','done');await text('text','A');await state('1/2');
      });
      if(round===2)await step('gap',async()=>{
        await click('gap');await text('text','ABC');await note();
        if(await field('gap').count() && await field('gap').isEnabled()){
          await click('gap');await text('text','ABC');
        }
        await page.reload();await field('note').fill('続き Γ');await click('next');await state('1/2');
      });
      await step('second',async()=>{await click('next');await state('2/2');await text('text','AB');});
      if(round===2)await step('approve',async()=>{
        await text('status','review');await click('approve');await text('status','unknown');
        for (const phase of ['unknown','approved']){
          if (phase==='approved')await click('inspect');
          if (await field('approve').count()&&await field('approve').isEnabled())await click('approve');
          await text('status',phase);await text('count','1');
        }
      });
      break;
    case 3:
      await step('edit',async()=>{await click('step');await state('20');await click('undo');await state('10');await click('redo');await state('20');});
      if(round)await step('takeover',async()=>{
        await text('playing','off');await click('play');await text('playing','on');
        await check(field('state')).not.toHaveText('20');
        const from=await field('step').evaluate(button=>{
          const current=Number(document.querySelector('[data-state]').textContent);
          button.click();return current;
        });
        await text('playing','off');await check.poll(async()=>Number(await field('state').textContent())).toBeCloseTo(from+10,1);
        await click('undo');await check.poll(async()=>Number(await field('state').textContent())).toBeCloseTo(from,1);
      });
      if(round===2)await step('draft',async()=>{
        await page.reload();await field('note').fill('続き Γ');await check(field('draft')).toHaveValue('10');
        await field('draft').fill('57');await click('load');await text('warning','pending');await click('continue');
        await check(field('draft')).toBeFocused();await check(field('draft')).toHaveValue('57');
        // Record a blur commit separately from visible text retention.
        result.coordinateDuringDraft=(await field('state').textContent()).trim();
        await click('conflict');await text('warning','conflict');await check(field('draft')).toHaveValue('57');
      });
      break;
    case 4:
      await step('pick',async()=>{await click('pick');await state('20');});
      if(round===1)await step('chart',async()=>{
        await check(field('chart').locator('svg,canvas').first()).toBeVisible();check(chart()).toBe(true);
      });
      if(round===2)await step('correct',async()=>{
        check(chart()).toBe(false);
        await click('correct');await state('27');await click('stale');await state('27');
      });
      break;
    case 5:
      for(const [button,id] of [['chapter','two'],['home','one']])await step(id,async()=>{
        await click(button);await state(id);await check(page).toHaveURL(new RegExp('#'+id+'$'));
      });
      if(round)await step('scroll',async()=>{
        await field('scroll').evaluate(el=>{el.scrollTop=0;});await text('progress','0');
        await field('scroll').evaluate(el=>{el.scrollTop=el.scrollHeight;});await text('progress','100');
      });
      if(round===2)await step('static',async()=>{
        // State and URL alone do not establish navigation. At the end
        // of the scroll test #two may already be visible before any link.
        const observe=async id=>{
          await state(id);await rendered();
          return page.locator('#'+id).evaluate(el=>new Promise(resolve=>{
            const observer=new IntersectionObserver(([entry])=>{
              observer.disconnect();
              resolve({hash:location.hash,focused:el.contains(document.activeElement),
                visible:entry.isIntersecting && entry.intersectionRect.height>0 && entry.intersectionRect.width>0});
            });
            observer.observe(el);
          }));
        };
        const visits=result.staticVisits={};
        await click('static');await text('mode','static');
        await click('home');visits.home=await observe('one');
        await click('chapter');visits.chapter=await observe('two');
        await page.goBack();visits.back=await observe('one');
        await page.emulateMedia({reducedMotion:'reduce'});await text('mode','static');
        await check(page.locator('#two')).toBeVisible();
      });
  }
  result.operations=true;
  result.at='accessibility';
  const scan=await new AxeBuilder({page}).include('app-root').analyze();
  result.violations=scan.violations.map(({id,nodes})=>({id,count:nodes.length}));
  await page.setViewportSize({width:320,height:850});
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  await rendered();
  result.overflow=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));
  await note();
  await page.evaluate(()=>window.destroyApp());
  await check(page.locator('app-root').locator('>*')).toHaveCount(0);
  if(task===5 && round===2){
    // Exercise the OS setting on a fresh mount with no manual static request.
    result.at='motion-preference';
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.goto(url);
    await check(field('mode')).toBeVisible();
    result.defaultMode=(await field('mode').textContent()).trim();
    await page.emulateMedia({reducedMotion:'reduce'});
    await text('mode','static');
    result.reducedMode=(await field('mode').textContent()).trim();
    await page.evaluate(()=>window.destroyApp());
    await check(page.locator('app-root').locator('>*')).toHaveCount(0);
  }
  check(errors).toEqual([]);
  delete result.at;
}
