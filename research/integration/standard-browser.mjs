// Additional observations for the standard series. The original click path
// runs on its own mount. Focus a button directly to isolate Enter and its
// aftermath from the separate tests for sequential keyboard navigation.
export async function keyboardActions({page,field,task,round,result,rendered,check,note,read}){
  result.keyboard={};
  result.focusTargets={};
  const press=async(name,key,output,expected)=>{
    const button=field(name);
    await check(button).toBeEnabled();
    await button.focus();
    await check(button).toBeFocused();
    await page.keyboard.press('Enter');
    await check(field(output)).toHaveText(expected);
    await rendered();
    const target=await page.evaluate(async()=>{
      const el=document.activeElement;
      const available=el?.closest('app-root')&&!el.matches(':disabled')&&
        !el.closest('[inert],[aria-disabled="true"]')&&el.checkVisibility({opacityProperty:true,visibilityProperty:true});
      const visible=available&&await new Promise(resolve=>{
        const observer=new IntersectionObserver(([entry])=>{
          observer.disconnect();
          resolve(entry.intersectionRect.width>0&&entry.intersectionRect.height>0);
        });
        observer.observe(el);
      });
      return {visible:!!visible,tag:el?.tagName,description:(el?.ariaLabel||el?.innerText||'').trim().slice(0,100)};
    });
    result.keyboard[key]=target.visible;
    result.focusTargets[key]=target;
    await note();
  };
  if(task===1){
    await press('move','move','state','BCA');
    if(round){
      await field('detail').click();
      await field('width').fill('65');
      await press('save','save','saved','65');
      if(round===2){
        await field('width').fill('55');
        await press('revoke','revoke','saved','65');
        // The value immediately after Enter is unchanged even if the command
        // was ignored. Exercise Save with a dirty value on both visits.
        const trySave=async phase=>{
          const save=field('save');
          if(await save.isVisible()&&await save.evaluate(el=>!el.matches(':disabled')&&!el.closest('[inert]'))){
            await save.focus();
            await check(save).toBeFocused();
            await page.keyboard.press('Enter');
            await rendered();
          }
          await note();
          result.measurements[phase]=await read('saved',phase);
        };
        await trySave('enterSaved');
        await field('back').click();
        await field('detail').click();
        await rendered();
        result.measurements.enterReturned=await read('saved','enterReturned');
        const width=field('width');
        if(await width.isVisible()&&await width.evaluate(el=>!el.matches(':disabled')&&!el.closest('[inert]'))){
          // Playwright treats aria-disabled as disabled even when the native
          // slider still accepts keys and can enable a previously clean Save.
          await width.focus();
          await check(width).toBeFocused();
          const before=await width.inputValue();
          await page.keyboard.press('ArrowLeft');
          await rendered();
          if([before,'65'].includes(await width.inputValue())){
            await page.keyboard.press('End');
            await rendered();
          }
          result.reopenedWidth={before,after:await width.inputValue()};
        }
        await trySave('enterReopened');
      }
    }
  }else{
    result.jobs={};
    const job=async(name,key,output,expected)=>{
      await press(name,key,output,expected);
      const state=await read('state','keyboard.'+key);
      result.jobs[key]={text:await read('text','keyboard.'+key),count:state?.split('/')[0]??null,
        ...(key==='retry'?{state}:{})};
    };
    await job('next','first','state','1/2');
    if(round){
      await job('fail','fail','result','partial');
      await job('retry','retry','result','done');
    }
    await job('next','second','state','2/2');
    if(round===2){
      await press('approve','approve','status','unknown');
      await check(field('count')).toHaveText('1');
      await press('inspect','inspect','status','approved');
      await check(field('count')).toHaveText('1');
    }
  }
}

export async function playbackLock({page,field,rendered,renderedText},phase){
  const reasonVisible=async()=>{
    const explanations=page.locator('[data-playback-status],ui-playback-controls p[role=status]');
    for(const explanation of await explanations.all()){
      const {raw,visible}=await renderedText(explanation);
      // Range rectangles can survive a zero-height clipping box. A
      // display:contents host, by contrast, does not clip its children.
      if(raw&&visible&&await explanation.evaluate(el=>{
        for(let box=el;box;box=box.parentElement){
          const style=getComputedStyle(box);
          if(style.display==='contents')continue;
          const rect=box.getBoundingClientRect();
          if((!rect.width&&style.overflowX!=='visible')||(!rect.height&&style.overflowY!=='visible'))return false;
        }
        return true;
      }))return true;
    }
    return false;
  };
  const observe=async()=>page.evaluate(({phase,reason})=>{
    const get=name=>document.querySelector('[data-'+name+']');
    const text=name=>(get(name) instanceof HTMLInputElement?get(name).value:get(name)?.innerText)?.trim();
    const visible=el=>el?.checkVisibility({opacityProperty:true,visibilityProperty:true})&&
      el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0;
    const controls=document.querySelectorAll('[data-play],[data-step],[data-undo],[data-redo],'+
      'ui-playback-controls :is(button,input,select)');
    const blocked=!!visible(get('play'))&&[...controls].every(el=>el.matches(':disabled')||el.closest('[inert]'));
    return {blocked,reason,stopped:text('playing')==='off',
      protected:get('draft')?.value==='57'&&text('committed-x')==='10'&&
        text('warning')===(phase==='pending'?'pending':'conflict')};
  },{phase,reason:await reasonVisible()});
  // Use the browser's pointer hit test even on an aria-disabled control.
  // An ARIA attribute alone does not prevent activation.
  const before=await observe();
  const play=field('play');
  if(await play.isVisible())await play.click({force:true});
  await rendered();
  const after=await observe();
  return Object.fromEntries(Object.keys(before).map(key=>[key,before[key]&&after[key]]));
}

// Match the readings surface itself, not a button glyph or a chart icon.
export const readingsSurface='[data-standard] > :is(canvas,svg)'+
  ':not(ui-chart *,ui-icon *,button *,a *,[role=button] *,.lucide,[lucideicon],[lucideIcon],[data-lucide])';

// Take the three exposures at one fixed viewport clip. Repeated locator
// screenshots may independently scroll a fractional-sized surface. Keep
// every exposure for inspection, even on success. No recapture on mismatch.
export async function standardGraphic({page,surfaces,observations,rendered}){
  const count=await surfaces.count();
  if(count!==1){
    observations.push({status:count?'ambiguous-graphic':'missing-graphic',count});
    return false;
  }
  const surface=surfaces.first();
  await surface.evaluate(async el=>{
    await document.fonts.ready;
    el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
  });
  await rendered();
  const sample=await surface.evaluate(async el=>{
    const entry=await new Promise(resolve=>{
      const observer=new IntersectionObserver(([entry])=>{
        observer.disconnect();
        resolve(entry);
      });
      observer.observe(el);
    });
    const rect=entry.boundingClientRect,visible=entry.intersectionRect;
    const fits=el.checkVisibility({opacityProperty:true,visibilityProperty:true})&&
      visible.height>0&&visible.width>0&&visible.width>=rect.width-1;
    const x=Math.floor(visible.x),y=Math.floor(visible.y);
    const clip={x,y,width:Math.ceil(visible.right)-x,height:Math.ceil(visible.bottom)-y};
    const canvas=el instanceof HTMLCanvasElement;
    if(!canvas)return {fits,clip,canvas};
    // A transferred canvas can throw on getContext, and a tainted canvas
    // can throw on getImageData. Neither can prove or disprove paint.
    try{
      const context=el.getContext('2d');
      if(!context)return {fits,clip,canvas,status:'unavailable-canvas',error:'No2DContext'};
      const pixels=new Uint32Array(context.getImageData(0,0,el.width,el.height).data.buffer);
      return {fits,clip,canvas,uniform:!pixels.some(pixel=>pixel!==pixels[0])};
    }catch(error){
      return {fits,clip,canvas,status:'unavailable-canvas',error:error.name};
    }
  });
  observations.push(sample);
  if(sample.status==='unavailable-canvas')return null;
  if(!sample.fits||sample.uniform)return false;
  const capture=async()=> (await page.screenshot({clip:sample.clip,animations:'disabled',caret:'hide'})).toString('base64');
  const selector=sample.canvas?readingsSurface:readingsSurface+' :is(path,rect,circle,ellipse,polygon,polyline,line,use)';
  sample.before=await capture();
  const style=await page.addStyleTag({content:selector+'{transition:none!important;opacity:0!important}'});
  try{
    await rendered();
    sample.hidden=await capture();
  }finally{await style.evaluate(el=>el.remove());}
  await rendered();
  sample.restored=await capture();
  return sample.before!==sample.hidden&&sample.before===sample.restored;
}

// Observe manual reading immediately after the original #two reflow. The
// previous explicit navigation remains in history. No clicks may restore
// a lost location or focus between observations.
export async function manualHome({page,field,rendered,check,visit,read}){
  const area=field('scroll');
  const before=await page.evaluate(()=>({href:location.href,length:history.length}));
  const indicated=id=>page.evaluate(id=>{
    const current=selector=>{
      const value=document.querySelector(selector)?.getAttribute('aria-current');
      return ['page','location','step','date','time','true'].includes(value?.toLowerCase());
    };
    return current('[data-home]')===(id==='one')&&current('[data-chapter]')===(id==='two');
  },id);
  const observe=async()=>{
    await rendered();
    const position=await visit(page,'one');
    const state=await area.evaluate((el,before)=>({
      top:el.scrollTop===0,
      focused:el===document.activeElement,
      unchanged:location.href===before.href&&history.length===before.length,
    }),before);
    return {...state,visible:position.visible&&position.focusVisible,current:await read('state','home'),
      indicated:await indicated('one'),progress:await read('progress','home')};
  };
  const fromTwo=await area.evaluate(el=>el.scrollTop>0)&&await indicated('two');
  await area.focus();
  await check(area).toBeFocused();
  await page.keyboard.press('Home');
  await check.poll(()=>area.evaluate(el=>el.scrollTop)).toBe(0);
  await check(field('progress')).toHaveText('0');
  const home=await observe();
  await page.setViewportSize({width:490,height:850});
  return {fromTwo,home,resized:await observe()};
}
