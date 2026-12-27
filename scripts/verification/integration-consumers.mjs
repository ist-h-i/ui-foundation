// Run from the checkout. Only the compiler, browser driver and application-owned code
// come from this checkout. The UI implementation must come from the supplied tarball.
import assert from 'node:assert/strict';
import {cp,mkdir,mkdtemp,realpath,readdir,readFile,rm,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {stripVTControlCharacters} from 'node:util';
import {chromium,firefox,webkit,expect} from '@playwright/test';
import {prepareCandidate} from '../package-verification/candidate.mjs';
import {run} from '../package-verification/run.mjs';
import {compile,inventory,withApplication,repository,hash,json} from './integration-browser.mjs';

const [source,old,output]=process.argv.slice(2);
assert.ok(source&&old&&output,'Expected candidate.tgz baseline.tgz fresh-output-directory');
await mkdir(output);
const evidence={node:process.version,cases:[],upgrade:[]};
const fixture=resolve(repository,'tests/fixture-app');
const packages=['@angular/core','@angular/common','@angular/cdk','@angular/forms','@angular/platform-browser','rxjs'];
const names={business:'BusinessApp',agents:'AgentsApp',analysis:'AnalysisApp',site:'StoryApp',editor:'PlaybackCatalog'};
const temp=await mkdtemp(resolve(await realpath(tmpdir()),'integration-consumers-'));
const execute=(file,args,cwd)=>run(file,args,{cwd,timeout:180000});
const fingerprint=async dir=>{
  const record=[];
  let bytes=0;
  for(const file of (await readdir(dir,{withFileTypes:true,recursive:true})).filter(d=>d.isFile()))
  {
    const path=resolve(file.parentPath,file.name);
    const content=await readFile(path);
    bytes+=content.length;
    record.push([path.slice(dir.length),hash(content)]);
  }
  record.sort(([a],[b])=>a.localeCompare(b));
  return {count:record.length,bytes,hash:hash(JSON.stringify(record))};
};
async function unpack(tarball,folder){
  const root=resolve(temp,folder);
  await mkdir(root);
  const pkg=await prepareCandidate({repository,root,execute,env:{
    UI_FOUNDATION_PACKAGE_TARBALL:resolve(tarball),
    UI_FOUNDATION_PACKAGE_SHA256:hash(await readFile(tarball))
  }});
  assert.ok(!pkg.paths.some(file=>/^(research|tests|docs\/verification)\//.test(file)));
  await execute('tar',['-xzf',pkg.tarball],root);
  evidence[folder]={hash:pkg.sha256,bytes:pkg.size,files:pkg.paths.length};
  return {cli:resolve(root,'package/dist/cli.js'),versions:pkg.manifest.devDependencies};
}
async function sync(app,pkg,initial){
  const command=(...args)=>execute(process.execPath,[pkg.cli,...args],app);
  if(initial)await command('init');
  const owned=async()=>hash(JSON.stringify([
    await fingerprint(resolve(app,'tests')),await readFile(resolve(app,'ui.config.yaml'),'utf8'),
    (await readdir(app)).includes('ui')?await fingerprint(resolve(app,'ui')):null,
  ]));
  const before=await owned();
  const all=await fingerprint(app);
  await command('sync','--dry-run');
  assert.deepEqual(await fingerprint(app),all);
  await command('sync');
  const generated=await fingerprint(resolve(app,'.ui/generated'));
  await command('sync');
  assert.deepEqual(await fingerprint(resolve(app,'.ui/generated')),generated);
  assert.equal(await owned(),before);
  return generated;
}

async function prepare(app,screen,chart,animated=screen==='site'){
  const sourceDir=resolve(app,'tests/fixture-app');
  await mkdir(resolve(sourceDir,'integration'),{recursive:true});
  const files=screen==='editor'?(await readdir(fixture)).filter(name=>name.startsWith('playback-')).concat('drawing-save.ts'):
    ['integration/shell.ts','integration/'+screen+'.ts'];
  files.push('integration/url.ts');
  if(['business','agents','editor'].includes(screen))files.push('integration/transport.ts');
  if(['site','analysis'].includes(screen))files.push('integration/reading.css');
  if(animated)files.push('integration/site-playback.ts');
  else if(screen==='site')await rm(resolve(sourceDir,'integration/site-playback.ts'),{force:true});
  if(chart)files.push('integration/optional-chart.ts');
  else if(screen==='analysis')await rm(resolve(sourceDir,'integration/optional-chart.ts'),{force:true});
  for(const name of files)await cp(resolve(fixture,name),resolve(sourceDir,name));
  const component=names[screen];
  const entry=screen;
  const main=screen==='editor'?
    "import {PlaybackCatalog} from './tests/fixture-app/playback-catalog';\nbootstrapApplication(PlaybackCatalog);":
    animated?`import {IntegrationShell,INTEGRATION_VIEW} from './tests/fixture-app/integration/shell';
      import {StoryApp} from './tests/fixture-app/integration/site';
      import('./tests/fixture-app/integration/site-playback')
        .then(m=>m.AnimatedStoryApp,()=>StoryApp)
        .then(view=>bootstrapApplication(IntegrationShell,{providers:[{provide:INTEGRATION_VIEW,useValue:view}]}));`:
    `import {IntegrationShell,INTEGRATION_VIEW} from './tests/fixture-app/integration/shell';
     import {${component}${chart?',CHART_LOADER':''}} from './tests/fixture-app/integration/${entry}';
     bootstrapApplication(IntegrationShell,{providers:[{provide:INTEGRATION_VIEW,useValue:${component}},
     ${chart?"{provide:CHART_LOADER,useValue:()=>import('./tests/fixture-app/integration/optional-chart').then(m=>m.OptionalChart)}":''}]});`;
  await writeFile(resolve(app,'main.ts'),"import {bootstrapApplication} from '@angular/platform-browser';\n"+main);
}

async function exercise(browser,url,screen,chart,animated,chunks,{denyPlayback=false,trackChapters=false}={}){
  let story;
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  if(screen==='site'||screen==='analysis'){
    // The HTTP fixture records delivered assets only. Also fail attempted requests
    // for removed or unknown resources, even if the app catches a loading error.
    const origin=new URL(url).origin;
    const resources=new Set([url,origin+'/styles.css',origin+'/favicon.ico',
      ...chunks.map(chunk=>origin+chunk.path.slice('dist'.length))]);
    page.on('request',req=>{
      if(!resources.has(req.url().split('#')[0]))errors.push('Unexpected request '+req.url());
    });
    page.on('response',res=>{if(res.status()>=400)errors.push('HTTP '+res.status()+' '+res.url());});
  }
  try{
    let denied=0;
    if(denyPlayback)await page.route('**/site-playback-*.js',r=>{denied++;return r.abort();});
    page.setDefaultTimeout(12000);
    await page.goto(screen==='site'?url+'#rain':url);
    await page.locator('main h1').first().waitFor();
    const checkPoint=async(time,value,note)=>{
      await expect(page.locator('[data-point="'+time+'"]')).toHaveAttribute('aria-pressed','true');
      await expect(page.locator('[data-seek]')).toHaveValue(String(time));
      await expect(page.locator('[data-reading]')).toHaveText(value);
      await expect(page.locator('[data-annotation]')).toHaveValue(note);
    };
    if(screen==='analysis'){
      await page.click('[data-point="2000"]');
      await page.fill('[data-annotation]','draft');
      if(chart){
        await page.click('[data-load-chart]');
        await page.locator('ui-chart canvas,ui-chart svg').first().waitFor();
      }
      await checkPoint(2000,'32','draft');
    } else if(screen==='editor'){
      await page.fill('[data-seek]','2000');
      await page.waitForSelector('main[data-time="2000"]');
    } else if(screen==='site'){
      await expect(page.locator('#rain')).toBeFocused();
      const links=await page.locator('[data-chapter]').evaluateAll(nodes=>nodes.map(a=>[a.getAttribute('href'),a.textContent]));
      const headings=await page.locator('article h2').allTextContents();
      const body=await page.locator('article p').allTextContents();
      const diagram=await page.locator('figure svg').getAttribute('aria-label');
      assert.equal(headings.length,3);
      assert.equal(body.length,3);
      assert.ok(diagram && [...body,...headings].every(text=>text.trim()));
      assert.deepEqual(links,['sea','cloud','rain'].map((id,i)=>['#'+id,headings[i]]));
      story=hash(JSON.stringify({links,headings,body,diagram}));
      await expect(page.locator('[data-story-scroll]')).toHaveCount(animated?1:0);
      await expect(page.locator('[data-progress]')).toHaveCount(animated?1:0);
      await page.click('[data-chapter="cloud"]');
      await expect(page.locator('#cloud')).toBeFocused();
      await expect(page).toHaveURL(/#cloud$/);
      if(animated)await expect(page.locator('[data-progress]')).toHaveText('50');
      await page.goBack();
      await expect(page).toHaveURL(/#rain$/);
      await expect(page.locator('#rain')).toBeFocused();
      await expect(page.locator('figcaption')).toContainText(headings[2]);
      if(animated)await expect(page.locator('[data-progress]')).toHaveText('100');
      if(trackChapters){
        const current=page.locator('[data-chapter][aria-current]');
        await page.setViewportSize({width:320,height:850});
        await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
        const heading=page.locator('#rain');
        await expect(heading).toBeInViewport({ratio:1});
        // Finish the native Back/resize positioning before exercising a new
        // keyboard scroll. One intersecting frame can precede a layout shift.
        await expect.poll(()=>heading.evaluate(async target=>{
          const position=window.scrollY, top=target.getBoundingClientRect().top;
          if(position<=0||top<0||target.getBoundingClientRect().bottom>innerHeight)return false;
          for(let frame=0;frame<3;frame++){
            await new Promise(resolve=>requestAnimationFrame(resolve));
            if(window.scrollY!==position||target.getBoundingClientRect().top!==top)return false;
          }
          return document.activeElement===target;
        })).toBe(true);
        await expect(current).toHaveAttribute('data-chapter','rain');
        await page.keyboard.press('Home');
        await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(0);
        await expect(current).toHaveAttribute('data-chapter','sea');
        await expect(page.locator('#rain')).toBeFocused();
        await expect(page).toHaveURL(/#rain$/);
        if(animated)await expect(page.locator('[data-progress]')).toHaveText('100');
        else await expect(page.locator('figcaption')).toContainText(headings[0]);
      }
    } else if(screen==='agents'){
      await page.click('[data-select=evidence]');
      await page.waitForSelector('[data-agents][data-selected=evidence]');
    } else {
      await page.click('[data-detail=B]');
      await page.waitForSelector('[data-close-detail]');
    }
    assert.deepEqual(errors,[]);
    if(chart){
      await page.route('**/optional-chart-*.js',r=>{denied++;return r.abort();});
      await page.reload();
      await page.click('[data-point="2000"]');
      await page.fill('[data-annotation]','retain on failure');
      await checkPoint(2000,'32','retain on failure');
      await page.click('[data-load-chart]');
      await page.locator('p[role=status]').filter({hasText:'追加できません'}).waitFor();
      await checkPoint(2000,'32','retain on failure');
      await page.click('[data-point="0"]');
      await checkPoint(0,'12','retain on failure');
    }
    assert.equal(denied,chart||denyPlayback?1:0);
    assert.deepEqual(errors,[]);
    return story;
  }catch(error){throw new Error([String(error),...errors].join('\n'),{cause:error});}
  finally{await page.close();}
}

async function verify(browsers,app,screen,pkg,chart,phase,{animated=screen==='site',upgrade=false}={}){
  const trackChapters=screen==='site'&&!upgrade;
  await rm(resolve(app,'node_modules'),{recursive:true,force:true});
  await rm(resolve(app,'compiled'),{recursive:true,force:true});
  const dependencies=Object.fromEntries(packages.map(p=>[p,pkg.versions[p]]));
  if(chart)dependencies.echarts=chart;
  await json(resolve(app,'package.json'),{private:true,type:'module',dependencies});
  await cp(resolve(repository,'package-lock.json'),resolve(app,'package-lock.json'));
  await execute('npm',['install','--offline','--omit=optional','--ignore-scripts','--no-fund','--no-audit'],app);
  const lockBytes=await readFile(resolve(app,'package-lock.json'));
  const lock=JSON.parse(lockBytes);
  const installed=Object.keys(lock.packages).filter(Boolean).sort();
  const forbidden=/node_modules\/(?:echarts|zrender|konva|animejs|motion|@motion-canvas|@codemirror|pdfjs-dist|maplibre-gl|@dagrejs)(?:\/|$)/;
  assert.deepEqual(installed.filter(p=>forbidden.test(p)&&!p.endsWith('/node_modules/tslib')),chart?['node_modules/echarts','node_modules/zrender']:[]);
  const bundle=await compile(app,['main.ts'],{main:'compiled/main.js'});
  const chunks=inventory(app,bundle);
  const chartCode=chunks.filter(c=>c.inputs.some(file=>file.includes('/echarts/')));
  assert.equal(chartCode.length>0,!!chart);
  assert.ok(chartCode.every(c=>!c.initial));
  if(!chart)assert.ok(chunks.every(c=>!c.inputs.some(name=>forbidden.test(name))));
  let story;
  const delivery={};
  await withApplication(app,bundle,'/catalog/integration/'+screen,async(url,calls)=>{
    for(const [engine,browser] of Object.entries(browsers)){
      const start=calls.length;
      const content=await exercise(browser,url,screen,chart,animated,chunks,{trackChapters});
      if(engine==='chromium')story=content;
      else assert.equal(content,story,'Different chapter content in '+engine);
      // A fresh context exercises removal and the fallback independently of cached modules.
      const requests=delivery[engine]=calls.slice(start).sort((a,b)=>a.path.localeCompare(b.path));
      if(chart)assert.ok(requests.some(r=>chartCode.some(c=>r.sha256===c.sha256)));
      if(animated)assert.equal(await exercise(browser,url,screen,chart,false,chunks,{trackChapters,denyPlayback:true}),story,'Static fallback changed the story');
    }
  },screen==='agents'||chart?['angular/specialist.css']:[]);
  const {chromium:requests,...otherRequests}=delivery;
  const packagesByPath=Object.fromEntries(installed.map(path=>{
    const {version,license}=lock.packages[path];
    return [path,{version,license}];
  }));
  const record={screen,phase,chart,installed,requests,otherRequests,chunks:chunks.map(({inputs,...c})=>c),
    direct:dependencies,lockSha256:hash(lockBytes),packagesByPath};
  if(screen==='analysis'&&!chart){
    // Prove that a reference to this optional entry cannot silently resolve
    // via a parent checkout. Keep the positive app and compiled files intact.
    await json(resolve(app,'tsconfig.absent.json'),{
      extends:'./tsconfig.json',files:['.ui/generated/angular/chart.ts'],compilerOptions:{noEmit:true},
    });
    await assert.rejects(execute(process.execPath,[
      resolve(repository,'node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js'),'-p','tsconfig.absent.json',
    ],app),error=>{
      assert.equal(error.code,1);
      assert.match(stripVTControlCharacters(error.stderr),/TS2307: Cannot find module 'echarts\/core'/);
      return true;
    });
    record.absentImport='TS2307 echarts/core';
  }
  if(screen==='site'){
    const modules=chunks=>[...new Set(chunks.flatMap(c=>c.inputs).filter(name=>/\/(?:site-)?playback(?:-[^/]+)?\.js$/.test(name)))].sort();
    const bundled=modules(chunks);
    const transferred=modules(chunks.filter(c=>requests.some(r=>r.sha256===c.sha256)));
    for(const actual of Object.values(otherRequests))
      assert.deepEqual(modules(chunks.filter(c=>actual.some(r=>r.sha256===c.sha256))),bundled);
    assert.equal(bundled.some(name=>name.endsWith('/playback.js')),animated);
    if(!animated)assert.deepEqual(bundled,[]);
    assert.deepEqual(transferred,bundled);
    record.site={animated,story,bundled,transferred,fallbackTested:animated,trackChapters};
  }
  console.log(screen,phase,animated?'animated':chart||'basic',record.chunks.reduce((n,c)=>n+c.gzip,0),'gzip');
  return record;
}
try{
  // Keep exactly the same app across upgrade and rollback. The new chapter
  // directive isn't available in the baseline and is exercised separately.
  const revision='6f48d9c8f3c3b4380cd2313ce40db30ebb4af50c';
  const path='tests/fixture-app/integration/site.ts';
  const previous=await execute('git',['show',revision+':'+path],repository);
  evidence.upgradeStory={revision,path,sha256:hash(previous)};
  const candidate=await unpack(source,'candidate');
  const baseline=await unpack(old,'baseline');
  const browsers={};
  try {
    for(const [name,launcher] of Object.entries({chromium,firefox,webkit}))
      browsers[name]=await launcher.launch(name==='chromium'?{channel:'chromium'}:{});
    evidence.browsers=Object.fromEntries(Object.entries(browsers).map(([k,b])=>[k,b.version()]));
    for(const screen of ['analysis','business','agents','site','editor']){
      const app=await mkdtemp(resolve(temp,screen+'-'));
      let original;
      const configurations=screen==='analysis'?[null,'6.0.0','6.1.0',null].map(chart=>[chart,false]):
        screen==='site'?[[null,false],[null,true],[null,false]]:[[null,false]];
      for(const [chart,animated] of configurations){
        await prepare(app,screen,chart,animated);
        const generated=await sync(app,candidate,!original);
        const record=await verify(browsers,app,screen,candidate,chart,'candidate',{animated});
        if(original&&screen==='site')assert.equal(record.site.story,original.site.story,'Story content changed');
        if(original&&!chart&&!animated)assert.deepEqual({...record,generated},original,'Removal changed the basic consumer');
        original??={...record,generated};
        evidence.cases.push({...record,generated});
        await json(resolve(output,'consumers.json'),evidence);
      }
      await rm(app,{recursive:true});
    }
    const app=await mkdtemp(resolve(temp,'upgrade-'));
    await prepare(app,'site');
    await writeFile(resolve(app,path),previous);
    for(const [phase,pkg] of [['baseline',baseline],['candidate',candidate],['restored',baseline]]){
      const generated=await sync(app,pkg,phase==='baseline');
      const record=await verify(browsers,app,'site',pkg,null,phase,{upgrade:true});
      evidence.upgrade.push({...record,generated});
      await json(resolve(output,'consumers.json'),evidence);
    }
    const [first,,last]=evidence.upgrade;
    assert.deepEqual({...first,phase:'restored'},last);
  }finally{await Promise.all(Object.values(browsers).map(browser=>browser.close()));}
}finally{await rm(temp,{recursive:true,force:true});}
