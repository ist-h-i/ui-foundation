// P6-QUALITY-VERIFY §4. Run unchanged against both builds. Tab counts and
// geometry are observations. Inspect the PNGs before judging legibility.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {mkdir,readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import {chromium,firefox,webkit,expect} from '@playwright/test';
import {hash,json,repository} from './integration-browser.mjs';

const [origin,output,mode]=process.argv.slice(2);
const fullKeyboard=mode==='--webkit-keyboard';
assert.ok(mode===undefined||fullKeyboard&&process.platform==='darwin','Use --webkit-keyboard on macOS only');
assert.ok(output&&/^http:\/\/127\.0\.0\.1:\d+$/.test(origin),'Expected loopback origin and fresh output directory');
await mkdir(output);
const targets={
  business:'[data-note=B]', agents:'[data-run]', editor:'[data-stage] [data-surface]',
  analysis:'[data-point="0"]', site:'[data-chapter=sea]',
};
const result={node:process.version,script:hash(await readFile(import.meta.filename)),targets,versions:{},assets:{},runs:[]};
const frames=()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));

// Observe focus without moving it or scrolling to the element under test.
function observe(target){
  const root=document.documentElement;
  const el=document.activeElement;
  const rect=el.getBoundingClientRect();
  const style=getComputedStyle(el);
  const center=document.elementFromPoint(rect.left+rect.width/2,rect.top+rect.height/2);
  const label=el.id||el.getAttribute('aria-label')||el.textContent.trim().slice(0,60);
  return {
    overflow:root.scrollWidth-root.clientWidth,scrollY,
    element:el.tagName,label,inMain:!!el.closest('main'),target:el.matches(target),
    fullyInViewport:rect.top>=0&&rect.bottom<=innerHeight&&rect.left>=0&&rect.right<=innerWidth,
    box:rect.toJSON(),centerVisible:el.contains(center),focusVisible:el.matches(':focus-visible'),
    outline:style.outline,offset:style.outlineOffset,
  };
}

async function exercise(page,run,capture){
  const {screen,actor,viewport,lang}=run;
  const find=selector=>page.locator(selector);
  const enter=selector=>find(selector).press('Enter');
  const control=async(key,data)=>assert.ok((await page.request.put(
    origin+'/fixture/integration/'+actor+'/'+key+'/control',{data})).ok());
  const summary=async key=>(await page.request.get(origin+'/fixture/integration/'+actor+'/'+key+'/summary')).json();
  const note='続き Γ';
  if(screen==='business'){
    const field=find(targets.business);
    await field.fill(note);
    await field.evaluate(el=>el.setSelectionRange(1,3));
    const handle=find('[data-item-key=A] [data-collection-control]').first();
    for(const key of ['Enter','ArrowDown','Enter'])await handle.press(key);
    await expect(find('[data-business]')).toHaveAttribute('data-order','BAC');
    const split=page.getByRole('separator');
    for(const key of ['Space',viewport.width===320?'ArrowDown':lang==='en'?'ArrowLeft':'ArrowRight','Enter'])
      await split.press(key);
    await expect(split).toHaveAttribute('aria-valuenow','60');
    await expect(find('[data-business]')).toHaveAttribute('data-version','2');
    await control('business',{permitted:false});
    await enter('[data-detail=B]');
    await expect(find('[data-blocked]')).toBeVisible();
    await expect(find('#review-details h2')).toBeFocused();
    await capture('blocked');
    await enter('[data-close-detail]');
    await expect(find('[data-detail=B]')).toBeFocused();
    await expect(handle).toBeDisabled();
    await expect(field).toHaveValue(note);
    assert.deepEqual(await field.evaluate(el=>[el.selectionStart,el.selectionEnd]),[1,3]);
    run.saved=await summary('business');
    assert.deepEqual(run.saved.document,{order:['B','A','C'],ratio:60});
    assert.equal(run.saved.posts,2);
    assert.equal(run.saved.effects,2);
    await capture('return');
  }else if(screen==='agents'){
    const request=find('[data-job=brief] ui-execution-status');
    const receipts=find('[data-job=evidence] ui-execution-status');
    await enter('[data-run]');
    await expect(request).toHaveAttribute('data-phase','review');
    await expect(receipts).toHaveAttribute('data-phase','partial');
    await find('[data-comment]').fill(note);
    await control('brief',{fault:'lost'});
    await request.locator('button').first().press('Enter');
    await expect(request).toHaveAttribute('data-phase','unknown');
    await capture('unknown');
    await enter('[data-select=evidence]');
    await expect(find('[data-comment]')).toHaveValue('');
    await capture('partial');
    await receipts.locator('button').press('Enter');
    await expect(receipts).toHaveAttribute('data-phase','succeeded');
    await request.locator('button').press('Enter');
    await expect(request).toHaveAttribute('data-phase','succeeded');
    await enter('[data-select=brief]');
    await expect(find('[data-comment]')).toHaveValue(note);
    run.brief=await summary('brief');
    run.receipts=await summary('evidence');
    assert.deepEqual([run.brief.posts,run.brief.effects,run.brief.decisions,run.brief.inspections],[2,2,1,1]);
    assert.deepEqual(run.receipts.runs,['rail','hotel','taxi']);
    await capture('resolved');
  }else if(screen==='editor'){
    await page.keyboard.press('Tab');
    run.afterSurface=await page.evaluate(observe,targets.editor);
    assert.ok(!run.afterSurface.target);
    await enter('ui-scene-list summary');
    const field=find('[data-scene-duration]');
    await field.fill('-');
    await expect(find('[data-review]')).toBeVisible();
    await capture('editing');
    await enter('[data-review]');
    await expect(find('dialog [data-phase=invalid]')).toBeVisible();
    await capture('confirm');
    await enter('[data-reveal]');
    await expect(field).toBeFocused();
    await expect(field).toHaveValue('-');
    await expect(find('main')).toHaveAttribute('data-revision','0');
    await capture('return');
  }else if(screen==='analysis'){
    const point=find('[data-point="2000"]');
    const value=find('[data-reading]');
    await point.press('Enter');
    await find('[data-annotation]').fill(note);
    await enter('[data-load-chart]');
    await find('ui-chart canvas,ui-chart svg').first().waitFor();
    await expect(point).toHaveAttribute('aria-pressed','true');
    await enter('[data-correct]');
    await expect(value).toHaveText('32');
    await capture('pinned');
    await enter('[data-live]');
    await point.press('Enter');
    await expect(value).toHaveText('39');
    await enter('[data-gap]');
    await enter('[data-live]');
    await point.press('Enter');
    await expect(value).toHaveText('—');
    await expect(find('[data-annotation]')).toHaveValue(note);
    await capture('missing');
    const table=find('ui-table-container');
    run.tableOverflow=await table.evaluate(el=>el.scrollWidth-el.clientWidth);
    if(run.tableOverflow>0){
      await table.focus();
      const right=lang==='en'?'ArrowLeft':'ArrowRight';
      for(let i=0;i<Math.ceil(run.tableOverflow/20)+1;i++)await page.keyboard.press(right);
      await expect.poll(()=>table.evaluate(el=>Math.round(Math.abs(el.scrollLeft)))).toBe(run.tableOverflow);
      await capture('table-end');
    }
    await find('[data-point]').last().press('Tab');
    await expect(find('[data-annotation]')).toBeFocused();
  }else{
    const chapter=async(id,state)=>{
      await expect(page).toHaveURL(new RegExp('#'+id+'$'));
      await expect(find('#'+id)).toBeFocused();
      await expect(find('[data-chapter='+id+']')).toHaveAttribute('aria-current','page');
      await capture(state);
    };
    const url=page.url();
    for(const mode of ['','static-']){
      if(mode){
        await page.emulateMedia({reducedMotion:lang==='en'?'reduce':'no-preference'});
        await page.goto(url+'&static=1');
        await find('[data-chapter=sea]').waitFor();
        await page.evaluate(scale=>document.documentElement.style.fontSize=scale+'%',run.scale);
        await expect(find('[data-progress]')).toHaveCount(0);
      }
      await enter('[data-chapter=sea]');
      await chapter('sea',mode+'sea');
      await enter('[data-chapter=cloud]');
      await chapter('cloud',mode+'cloud');
      await page.goBack();
      await chapter('sea',mode+'back');
      await page.emulateMedia({reducedMotion:lang==='ja'?'reduce':'no-preference'});
      await expect(find('[data-story-scroll]')).toHaveCount(mode||lang==='ja'?0:1);
      await chapter('sea',mode+'motion');
    }
  }
}

async function visit(browser,run){
  const {id,actor,lang,screen,viewport,scale}=run;
  const rtl=lang==='en';
  const context=await browser.newContext({viewport,reducedMotion:rtl?'reduce':'no-preference'});
  const page=await context.newPage();
  page.setDefaultTimeout(6000);
  const target=targets[screen];
  const assets=[];
  page.on('pageerror',e=>run.errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')run.errors.push(m.text());});
  page.on('response',res=>{
    if(!['script','stylesheet'].includes(res.request().resourceType()))return;
    const path=new URL(res.url()).pathname;
    if(!result.assets[path])assets.push(res.body().then(body=>{result.assets[path]=hash(body);},e=>run.errors.push(e.message)));
  });
  const capture=async state=>{
    await page.evaluate(frames);
    const view=run.states[state]=await page.evaluate(observe,target);
    view.image=id+'-'+state+'.png';
    await page.screenshot({path:resolve(output,view.image)});
    if(state!=='tab' && (rtl?viewport.width===320&&scale===200:viewport.width===1280&&scale===100)){
      const {violations}=await new AxeBuilder({page}).analyze();
      view.axe=violations.map(({id,impact,nodes})=>({id,impact,targets:nodes.map(n=>n.target)}));
    }
  };
  try{
    const url=origin+'/catalog/integration/'+screen+'?actor='+actor+
      (rtl?'&lang=en&profile=dense&dir=rtl':'')+(screen==='analysis'?'&chart=1':'');
    await page.goto(url);
    const heading=page.locator('main h1');
    await heading.waitFor();
    if(screen==='business'||screen==='agents')await page.locator('[data-ready=true]').waitFor();
    await page.evaluate(async scale=>{document.documentElement.style.fontSize=scale+'%';await document.fonts.ready;},scale);
    await page.evaluate(frames);
    run.settings=await heading.evaluate(h=>({
      lang:h.closest('[lang]').lang,dir:getComputedStyle(h).direction,profile:h.closest('[data-ui-profile]').dataset.uiProfile,
      reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,font:getComputedStyle(document.documentElement).fontSize,
    }));
    assert.equal(run.settings.lang.split('-')[0],lang);
    assert.equal(run.settings.dir,rtl?'rtl':'ltr');
    assert.equal(run.settings.profile,rtl?'dense':'guided');
    assert.equal(run.settings.reduce,rtl);
    run.heading=await heading.boundingBox();
    run.target=await page.locator(target).boundingBox();
    await capture('initial');
    for(let i=0;i<40;i++){
      await page.keyboard.press('Tab');
      const step=await page.evaluate(observe,target);
      run.tabs.push(step);
      if(step.target)break;
    }
    run.tabCount=run.tabs.at(-1).target?run.tabs.length:null;
    run.firstMainTab=run.tabs.findIndex(step=>step.inMain)+1||null;
    await capture('tab');
    await exercise(page,run,capture);
  }finally{
    await Promise.all(assets);
    await context.close();
  }
}

// WebKit on macOS can skip buttons and links by default. Keep that result
// and compare a separate process with the full keyboard setting enabled.
const launcher=resolve(repository,'scripts/webkit-keyboard-launcher.sh');
result.keyboard=fullKeyboard?{mode,launcher:hash(await readFile(launcher))}:{mode:'default'};
for(const engine of fullKeyboard?[webkit]:[chromium,firefox,webkit]){
  const name=engine.name();
  const browser=await engine.launch(fullKeyboard?{
    executablePath:launcher,env:{...process.env,UI_RADIO_WEBKIT_EXECUTABLE:webkit.executablePath()},
  }:name==='chromium'?{channel:'chromium'}:{});
  result.versions[name]=browser.version();
  try{
    for(const lang of ['ja','en'])for(const viewport of [{width:1280,height:800},{width:320,height:850}])
      for(const scale of [100,200])for(const screen of Object.keys(targets)){
        const id=[name,lang,viewport.width,scale,screen].join('-');
        const run={id,screen,lang,viewport,scale,actor:randomUUID(),states:{},tabs:[],errors:[]};
        result.runs.push(run);
        try{await visit(browser,run);}catch(error){run.errors.push(error.message);}
        const states=Object.values(run.states);
        const overflow=Math.max(...states.map(s=>s.overflow));
        const serious=states.flatMap(s=>s.axe??[]).filter(v=>['serious','critical'].includes(v.impact));
        if(!run.tabCount||overflow>0||serious.length||run.errors.length)process.exitCode=1;
        console.log(id,'tabs',run.tabCount,'top',run.target?.y,'overflow',overflow,'serious',serious.length,run.errors);
        await json(resolve(output,'usability.json'),result);
      }
  }finally{await browser.close();}
}
