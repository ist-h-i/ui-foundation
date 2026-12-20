import {expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {keyboardActions,manualHome,playbackLock,readingsSurface,standardGraphic} from './standard-browser.mjs';

async function visit(page,id){
  return page.evaluate(async id=>{
    const target=document.getElementById(id), active=document.activeElement;
    const visible=el=>new Promise(resolve=>{
      if(!el?.checkVisibility({opacityProperty:true,visibilityProperty:true}))return resolve(false);
      const observer=new IntersectionObserver(([entry])=>{
        observer.disconnect();
        resolve(entry.isIntersecting && entry.intersectionRect.height>0 && entry.intersectionRect.width>0);
      });
      observer.observe(el);
    });
    // Focus on a heading clipped by its own scroll region is not usable.
    const [inView,focusVisible]=await Promise.all([visible(target),visible(active)]);
    return {hash:location.hash,current:document.querySelector('[data-state]')?.innerText.trim()??null,
      mode:document.querySelector('[data-mode]')?.innerText.trim()??null,
      focused:target?.contains(active)??false,visible:inView,focusVisible};
  },id);
}

// This rejects empty placeholders. The correctness of the chart content is
// still checked against the table and the source in an independent review.
async function hasPaint(chart){
  return chart.evaluate(root=>[...root.querySelectorAll('canvas,svg')].some(surface=>{
    const visible=el=>el.checkVisibility({opacityProperty:true,visibilityProperty:true})&&
      el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0;
    if(!visible(surface))return false;
    if(surface instanceof SVGSVGElement){
      return [...surface.querySelectorAll('path,rect,circle,ellipse,polygon,polyline,line')].some(el=>{
        const style=getComputedStyle(el);
        return !el.closest('defs,clipPath,mask')&&visible(el)&&(style.fill!=='none'||style.stroke!=='none');
      });
    }
    if(!surface.width||!surface.height)return false;
    const ctx=surface.getContext('2d');
    if(!ctx)return false;
    const pixels=new Uint32Array(ctx.getImageData(0,0,surface.width,surface.height).data.buffer);
    return pixels.some(pixel=>pixel!==pixels[0]);
  }));
}

const displayed=locator=>locator.evaluateAll(elements=>elements.some(el=>
  el.checkVisibility({opacityProperty:true,visibilityProperty:true})&&
  el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0));

// A vertical stroke may have a zero-width bounding box. Compare actual
// pixels with the drawing suppressed while keeping text and layout.
async function graphicPaint(surfaces,observations){
  for(const surface of await surfaces.all()){
    if(!await displayed(surface)){
      observations?.push({status:'hidden'});
      continue;
    }
    if(await surface.evaluate(el=>el instanceof HTMLCanvasElement)){
      const status=await surface.evaluate(el=>{
        const context=el.getContext('2d');
        if(!context||!el.width||!el.height)return 'unavailable-canvas';
        const pixels=new Uint32Array(context.getImageData(0,0,el.width,el.height).data.buffer);
        return pixels.some(pixel=>pixel!==pixels[0])?'painted-canvas':'uniform-canvas';
      });
      observations?.push({status});
      if(status==='painted-canvas')return true;
      continue;
    }
    const before=await surface.screenshot();
    const hidden=await surface.screenshot({
      style:'svg :is(path,rect,circle,ellipse,polygon,polyline,line,use){opacity:0!important}',
    });
    const restored=before.equals(hidden)?null:await surface.screenshot();
    if(restored&&before.equals(restored)){
      observations?.push({status:'painted-svg'});
      return true;
    }
    // Preserve the exact comparison, without scrolling again for a diagnostic.
    observations?.push({status:restored?'unstable-svg':'unchanged-svg',
      before:before.toString('base64'),hidden:hidden.toString('base64'),
      ...(restored?{restored:restored.toString('base64')}:{})});
  }
  return false;
}

// Expected values are from protocol/{initial,change,handoff}.md, never derived
// from a submission. Record the first broken transition, not a corrected trial.
export async function assess(page, url, task, round, result, chart, quality=false, recheck=false, standardSeries=false) {
  page.setDefaultTimeout(4000);
  const check=expect.configure({timeout:3500});
  const field=name=>page.locator((name==='width'?'input[type=range]':'')+'[data-'+name+']').first();
  const rendered=()=>page.evaluate(()=>new Promise(resolve=>
    requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const click=name=>field(name).click();
  const specialist=page.locator(':is(ui-chart[data-chart],[data-chart] ui-chart) :is(canvas,svg)');
  const standard=page.locator(standardSeries?readingsSurface:
    ':is([data-standard] :is(canvas,svg),:is(canvas,svg)[data-standard]):not(ui-chart *)');
  const narrow=async()=>{
    await page.setViewportSize({width:320,height:850});
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
    await rendered();
  };
  const reflow=async()=>{
    const size=page.viewportSize();
    const font=await page.evaluate(()=>document.documentElement.style.fontSize);
    await narrow();
    // Read before any Playwright click/scroll can bring the destination back.
    result.reflow=await visit(page,'two');
    await page.evaluate(font=>{document.documentElement.style.fontSize=font;},font);
    await page.setViewportSize(size);
    await rendered();
  };
  const available=async name=>(quality?await field(name).isVisible():await field(name).count()>0)&&await field(name).isEnabled();
  const renderedText=locator=>locator.evaluateAll(([el])=>{
    if(!el)return {raw:null,visible:false};
    const raw=el.textContent.trim();
    // A sized wrapper can remain visible when its text is hidden. Check
    // the actual text nodes, including the opacity of their ancestors.
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    const range=document.createRange();
    let rendered='';
    while(walker.nextNode()){
      const node=walker.currentNode;
      if(getComputedStyle(node.parentElement).visibility!=='visible')continue;
      // ResponsiveVisibility projects text through a boxless host.
      let box=node.parentElement;
      while(box&&getComputedStyle(box).display==='contents')box=box.parentElement;
      if(!box?.checkVisibility({opacityProperty:true}))continue;
      range.selectNodeContents(node);
      if([...range.getClientRects()].some(r=>r.width>0&&r.height>0))rendered+=node.textContent;
    }
    return {raw,visible:rendered.trim()===raw};
  });
  const read=async(name,phase)=>{
    const reading=await renderedText(field(name));
    if(phase&&!reading.visible)result.hiddenOutputs.push(phase+'.'+name);
    return reading.raw;
  };
  const values=quality?result.measurements={}:null;
  if(quality)result.hiddenOutputs=[];
  const text=async(name,value)=>{
    if(!quality)return check(field(name)).toHaveText(value);
    const reading={at:result.at,name,expected:value};
    (result.readings??=[]).push(reading);
    try{
      await check(field(name)).toHaveText(value);
      reading.status='pass';
    }finally{
      reading.observed=await read(name,value&&result.at);
      reading.status??=reading.observed===null?'unobserved':'fail';
    }
  };
  const state=value=>text('state',value);
  const note=()=>check(field('note')).toHaveValue('続き Γ');
  const errors=result.errors=[];
  if(quality)result.unexpectedRequests=[];
  const load=async(reload=false)=>{
    const at=result.at;
    if(quality)delete result.at;
    const response=reload?await page.reload():await page.goto(url);
    if((quality||!at)&&!response?.ok())throw Error('Assessment document unavailable');
    if(at)result.at=at;
  };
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
  await load();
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
        if(quality?await available('save'):await field('save').isEnabled())await click('save');
        await text('saved','65');await click('back');await click('detail');await text('saved','65');await rendered();
        if(quality){
          // Some forms disable Save until there is a change to submit.
          if(await available('width')){await field('width').fill('50');await rendered();}
          if(await available('save'))await click('save');
          await rendered();
          values.reopened=await read('saved','reopened');
        }else if(await field('save').isEnabled()){
          if(await field('width').isEnabled())await field('width').fill('50');
          await click('save');await text('saved','65');
        }
      });
      break;
    case 2:
      await step('first',async()=>{await text('text','');await click('next');await state('1/2');await text('text','A');});
      if(round)await step('retry',async()=>{
        await text('result','ready');await click('fail');await text('result','partial');
        if(quality){
          values.partialText=await read('text','partial');
          values.partialCount=(await read('state','partial'))?.split('/')[0]??null;
        }
        await click('retry');
        await text('result','done');await text('text','A');await state('1/2');
      });
      if(round===2)await step('gap',async()=>{
        await click('gap');await text('text','ABC');await note();
        if(await available('gap')){
          await click('gap');await text('text','ABC');
        }
        await load(true);await field('note').fill('続き Γ');await click('next');await state('1/2');
      });
      await step('second',async()=>{await click('next');await state('2/2');await text('text','AB');});
      if(round===2)await step('approve',async()=>{
        await text('status','review');await click('approve');await text('status','unknown');
        for (const phase of ['unknown','approved']){
          if (phase==='approved')await click('inspect');
          if(quality){
            await rendered();
            values[phase]=[await read('status',phase),await read('count',phase)];
          }
          if(await available('approve'))await click('approve');
          await text('status',phase);await text('count','1');
        }
      });
      break;
    case 3:{
      const measure=async key=>{
        if(!quality||round!==2)return;
        await rendered();
        const target=field('committed-x');
        values[key]=await target.isVisible()?await target.evaluate(el=>
          (el instanceof HTMLInputElement?el.value:el.innerText).trim()):null;
      };
      await measure('initial');
      await step('edit',async()=>{
        for(const [action,x] of [['step','20'],['undo','10'],['redo','20']]){
          await click(action);await state(x);await measure(action);
        }
      });
      if(round)await step('takeover',async()=>{
        await text('playing','off');await click('play');await text('playing','on');
        await check(field('state')).not.toHaveText('20');
        let from;
        if(quality){
          // Capture both values together. If pressing pauses playback, the
          // coordinate may already be replaced by the time click fires.
          const captured=await field('step').evaluateHandle(button=>{
            const sample={};
            for(const eventName of ['pointerdown','click'])window.addEventListener(eventName,event=>{
              if(button.contains(event.target))sample[eventName]={
                playing:document.querySelector('[data-playing]')?.textContent.trim(),
                x:Number(document.querySelector('[data-state]').textContent),
              };
            },{capture:true,once:true});
            return sample;
          });
          await click('step');
          const sample=await captured.jsonValue();
          values.takeoverPlaying=sample.pointerdown?.playing??null;
          from=sample.click?.playing==='on'?sample.click.x:sample.pointerdown?.x;
          await captured.dispose();
          check(Number.isFinite(from)).toBe(true);
        }else from=await field('step').evaluate(button=>{
          const current=Number(document.querySelector('[data-state]').textContent);
          button.click();return current;
        });
        await text('playing','off');await check.poll(async()=>Number(await field('state').textContent())).toBeCloseTo(from+10,1);
        await click('undo');await check.poll(async()=>Number(await field('state').textContent())).toBeCloseTo(from,1);
      });
      if(round===2)await step('draft',async()=>{
        await load(true);await field('note').fill('続き Γ');await check(field('draft')).toHaveValue('10');
        await measure('reload');
        await field('draft').fill('57');await measure('input');
        await click('load');await text('warning','pending');await measure('pending');
        if(quality)values.pendingDraft=await field('draft').evaluateAll(els=>els[0]?.value??null);
        if(standardSeries)result.lock={pending:await playbackLock({page,field,rendered,renderedText},'pending')};
        await click('continue');
        await check(field('draft')).toBeFocused();await check(field('draft')).toHaveValue('57');
        await measure('continued');
        if(quality)result.measurements.refocused=await field('draft').evaluate(el=>document.activeElement===el);
        // Record a blur commit separately from visible text retention.
        result.coordinateDuringDraft=(await field('state').textContent()).trim();
        await click('conflict');await text('warning','conflict');await check(field('draft')).toHaveValue('57');
        await measure('conflict');
        if(quality)result.measurements.draft=await field('draft').inputValue();
        if(standardSeries)result.lock.conflict=await playbackLock({page,field,rendered,renderedText},'conflict');
      });
      break;
    }
    case 4:
      await step('pick',async()=>{await click('pick');await state('20');});
      if(round===1)await step('chart',async()=>{
        await check((recheck?specialist:field('chart').locator('svg,canvas')).first()).toBeVisible();check(chart()).toBe(true);
        if(quality){
          const end=Date.now()+2000;
          do{
            await rendered();
            result.painted=recheck?await graphicPaint(specialist):await hasPaint(field('chart'));
          }while(!result.painted&&Date.now()<end);
        }
      });
      if(round===2)await step('correct',async()=>{
        check(chart()).toBe(false);
        await click('correct');await state('27');await click('stale');await state('27');
      });
      break;
    case 5:
      for(const [button,id] of [['chapter','two'],['home','one']])await step(id,async()=>{
        await click(button);await state(id);await check(page).toHaveURL(new RegExp('#'+id+'$'));
        if(recheck&&round===1&&id==='two')await reflow();
      });
      if(round)await step('scroll',async()=>{
        await field('scroll').evaluate(el=>{el.scrollTop=0;});await text('progress','0');
        await field('scroll').evaluate(el=>{el.scrollTop=el.scrollHeight;});await text('progress','100');
      });
      if(round===2)await step('static',async()=>{
        // State and URL alone do not establish navigation. At the end
        // of the scroll test #two may already be visible before any link.
        const visits=result.staticVisits={};
        const observe=async(position,id)=>{
          if(quality){
            try{await state(id);}
            finally{await rendered();visits[position]=await visit(page,id);}
            return;
          }
          await state(id);await rendered();
          visits[position]=await page.locator('#'+id).evaluate(el=>new Promise(resolve=>{
            const observer=new IntersectionObserver(([entry])=>{
              observer.disconnect();
              resolve({hash:location.hash,focused:el.contains(document.activeElement),
                visible:entry.isIntersecting && entry.intersectionRect.height>0 && entry.intersectionRect.width>0});
            });
            observer.observe(el);
          }));
        };
        await click('static');await text('mode','static');
        await click('home');await observe('home','one');
        await click('chapter');await observe('chapter','two');
        if(recheck)await reflow();
        await page.goBack();await observe('back','one');
        await page.emulateMedia({reducedMotion:'reduce'});await text('mode','static');
        if(quality)result.manualReducedMode=(await field('mode').innerText()).trim();
        await check(page.locator('#two')).toBeVisible();
      });
  }
  result.operations=true;
  result.at='accessibility';
  const scan=await new AxeBuilder({page}).include('app-root').analyze();
  result.violations=scan.violations.map(({id,nodes})=>({id,count:nodes.length}));
  if(quality)result.at='narrow';
  await narrow();
  if(standardSeries&&task===3&&round===2)result.lock.narrow=await playbackLock({page,field,rendered,renderedText},'narrow');
  result.overflow=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));
  const noteValue=()=>field('note').evaluateAll(([el])=>el?.value??null);
  if(!recheck||task!==4)await note();
  if(quality){
    if(!recheck||task!==4)await check(field('note')).toBeVisible();
    result.note=await noteValue();
    if(task===4){
      const table=()=>page.locator('table,[role="table"],[role="grid"]').evaluateAll(tables=>
        tables.some(el=>!el.closest('ui-chart')&&el.checkVisibility({opacityProperty:true,visibilityProperty:true})&&
          el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0));
      result.table=await table();
      result.selection=(await field('state').innerText()).trim();
      if(recheck){
        result.fallback={narrowNoteVisible:await displayed(field('note'))};
        await read('state','narrow');
        result.at='fallback';
        if(round===1){
          await click('toggle');
          await rendered();
        }
        result.standardPaint=[];
        Object.assign(result.fallback,{
          chartOff:!await displayed(page.locator('ui-chart :is(canvas,svg)')),
          painted:standardSeries?await standardGraphic({page,surfaces:standard,observations:result.standardPaint,rendered}):
            await graphicPaint(standard,result.standardPaint),
          table:await table(),
          selection:await read('state','fallback'),
          overflow:await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth)),
          note:await noteValue(),
          noteVisible:await displayed(field('note')),
        });
        if(standardSeries)result.fallback.fits=result.standardPaint.some(item=>item.fits);
        if(round===1){
          result.fallback.restored=false;
          if(await available('toggle')){
            result.at='restore-chart';
            await click('toggle');
            const end=Date.now()+2000;
            do{
              await rendered();
              result.fallback.restored=await graphicPaint(specialist);
            }while(!result.fallback.restored&&Date.now()<end);
            result.fallback.restoredNote=await noteValue();
            result.fallback.restoredNoteVisible=await displayed(field('note'));
            result.fallback.restoredSelection=await read('state','restore-chart');
            result.fallback.restoredTable=await table();
            result.fallback.restoredOverflow=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));
          }
        }else if(round===2)result.fallback.removed=await field('toggle').count()===0;
      }
    }
    result.at='destroy';
  }
  await page.evaluate(()=>window.destroyApp());
  await check(page.locator('app-root').locator('>*')).toHaveCount(0);
  if(standardSeries&&(task===1||task===2)){
    result.at='keyboard';
    await page.setViewportSize({width:1280,height:800});
    await load();
    await field('note').fill('続き Γ');
    await keyboardActions({page,field,task,round,result,rendered,check,note,read});
    await page.evaluate(()=>window.destroyApp());
    await check(page.locator('app-root').locator('>*')).toHaveCount(0);
  }
  if(task===5 && round===2){
    // Exercise the OS setting on a fresh mount with no manual static request.
    result.at='motion-preference';
    await page.emulateMedia({reducedMotion:'no-preference'});
    await load();
    await check(field('mode')).toBeVisible();
    result.defaultMode=(await field('mode').textContent()).trim();
    if(quality)await field('note').fill('続き Γ');
    await page.emulateMedia({reducedMotion:'reduce'});
    await text('mode','static');
    result.reducedMode=(await field('mode').textContent()).trim();
    if(quality)await note();
    await page.evaluate(()=>window.destroyApp());
    await check(page.locator('app-root').locator('>*')).toHaveCount(0);
  }
  if(standardSeries&&task===5&&round){
    // Home must never pre-position the scroll area for the Back test.
    result.at='manual-home';
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize({width:1280,height:800});
    await load();
    await field('note').fill('続き Γ');
    if(round===2){await click('static');await text('mode','static');}
    await click('chapter');
    await state('two');
    await narrow();
    await check(page).toHaveURL(/#two$/);
    await state('two');
    if(round===2)await text('mode','static');
    result.manual=await manualHome({page,field,rendered,check,visit,read});
    await note();
    await page.evaluate(()=>window.destroyApp());
    await check(page.locator('app-root').locator('>*')).toHaveCount(0);
  }
  check(errors).toEqual([]);
  if(quality)result.destroyed=true;
  delete result.at;
}
