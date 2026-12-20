// Additional observations for the standard series. The original click path
// runs on its own mount. Focus a button directly to isolate Enter and its
// aftermath from the separate tests for sequential keyboard navigation.
export async function keyboardActions({page,field,task,round,result,rendered,check,note}){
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
      }
    }
  }else{
    await press('next','first','state','1/2');
    if(round){
      await press('fail','fail','result','partial');
      await press('retry','retry','result','done');
    }
    await press('next','second','state','2/2');
    if(round===2){
      await press('approve','approve','status','unknown');
      await check(field('count')).toHaveText('1');
      await press('inspect','inspect','status','approved');
      await check(field('count')).toHaveText('1');
    }
  }
}

export async function playbackLock({page,field,rendered},phase){
  const observe=()=>page.evaluate(phase=>{
    const get=name=>document.querySelector('[data-'+name+']');
    const text=name=>(get(name) instanceof HTMLInputElement?get(name).value:get(name)?.innerText)?.trim();
    const visible=el=>el?.checkVisibility({opacityProperty:true,visibilityProperty:true})&&
      el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0;
    const controls=document.querySelectorAll('[data-play],[data-step],[data-undo],[data-redo],'+
      'ui-playback-controls :is(button,input,select)');
    const blocked=!!visible(get('play'))&&[...controls].every(el=>
      !visible(el)||el.matches(':disabled')||el.closest('[inert],[aria-disabled=true]'));
    const explanations=document.querySelectorAll('[data-playback-status],ui-playback-controls p[role=status]');
    const reason=[...explanations].some(el=>visible(el)&&el.innerText.trim());
    return {blocked,reason,stopped:text('playing')==='off',
      protected:get('draft')?.value==='57'&&text('committed-x')==='10'&&
        text('warning')===(phase==='pending'?'pending':'conflict')};
  },phase);
  // Use the browser's pointer hit test even on an aria-disabled control.
  // An ARIA attribute alone does not prevent activation.
  const before=await observe();
  const play=field('play');
  if(await play.isVisible())await play.click({force:true});
  await rendered();
  const after=await observe();
  return Object.fromEntries(Object.keys(before).map(key=>[key,before[key]&&after[key]]));
}

// Take the three exposures at one fixed viewport clip. Repeated locator
// screenshots may independently scroll a fractional-sized surface. Keep
// every exposure for inspection, even on success. No recapture on mismatch.
export async function standardGraphic({page,surfaces,observations,rendered}){
  for(const surface of await surfaces.all()){
    await surface.evaluate(async el=>{
      await document.fonts.ready;
      el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
    });
    await rendered();
    const sample=await surface.evaluate(el=>new Promise(resolve=>{
      const observer=new IntersectionObserver(([entry])=>{
        observer.disconnect();
        const rect=entry.boundingClientRect,visible=entry.intersectionRect;
        const fits=el.checkVisibility({opacityProperty:true,visibilityProperty:true})&&
          visible.height>0&&visible.width>0&&visible.width>=rect.width-1;
        const x=Math.floor(visible.x),y=Math.floor(visible.y);
        const clip={x,y,width:Math.ceil(visible.right)-x,height:Math.ceil(visible.bottom)-y};
        const canvas=el instanceof HTMLCanvasElement;
        const context=canvas&&el.width&&el.height&&el.getContext('2d');
        const pixels=context&&new Uint32Array(context.getImageData(0,0,el.width,el.height).data.buffer);
        resolve({fits,clip,canvas,uniform:canvas&&(!pixels||!pixels.some(pixel=>pixel!==pixels[0]))});
      });
      observer.observe(el);
    }));
    observations.push(sample);
    if(!sample.fits||sample.uniform)continue;
    const capture=async()=> (await page.screenshot({clip:sample.clip,animations:'disabled',caret:'hide'})).toString('base64');
    const selector=sample.canvas?':is([data-standard] canvas,canvas[data-standard])':
      ':is([data-standard] svg,svg[data-standard]) :is(path,rect,circle,ellipse,polygon,polyline,line,use)';
    sample.before=await capture();
    const style=await page.addStyleTag({content:selector+'{transition:none!important;opacity:0!important}'});
    try{
      await rendered();
      sample.hidden=await capture();
    }finally{await style.evaluate(el=>el.remove());}
    await rendered();
    sample.restored=await capture();
    if(sample.before!==sample.hidden&&sample.before===sample.restored)return true;
  }
  return false;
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
