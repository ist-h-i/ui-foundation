// Two actual Angular roots sharing a document and event loop. Bootstrapping
// and counters are confined to this consumer, not exposed by the library.
import assert from 'node:assert/strict';
import {cp,mkdir,mkdtemp,readdir,rm,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {chromium,firefox,webkit,expect} from '@playwright/test';
import {compile,inventory,withApplication,repository,json} from './integration-browser.mjs';

const [output]=process.argv.slice(2);
assert.ok(output,'Expected a fresh directory');
await mkdir(output);
await mkdir(resolve(repository,'.local'),{recursive:true});
const root=await mkdtemp(resolve(repository,'.local/pair-'));
const fixture='tests/fixture-app';
const result={node:process.version,runs:[]};
try{
  await cp(resolve(repository,'.ui/generated'),resolve(root,'.ui/generated'),{recursive:true});
  const files=(await readdir(resolve(repository,fixture))).filter(f=>f.startsWith('playback-'));
  for(const file of [...files,'drawing-save.ts','integration/url.ts','integration/transport.ts'])
    await cp(resolve(repository,fixture,file),resolve(root,fixture,file));
  await writeFile(resolve(root,'main.ts'),`
    import {bootstrapApplication} from '@angular/platform-browser';
    import {PlaybackCatalog} from './tests/fixture-app/playback-catalog';
    bootstrapApplication(PlaybackCatalog).then(app=>{
      const first=app.components[0];
      const host=document.body.appendChild(document.createElement('section'));
      host.id='secondary';
      const second=app.bootstrap(PlaybackCatalog,host);
      const clock=second.instance.player();
      Object.assign(window,{
        detach(){second.destroy();host.remove();},
        state:()=>clock.state(),
        release(){first.destroy();app.destroy();}
      });
    });`);
  const bundle=await compile(root,['main.ts'],{main:'compiled/main.js'});
  result.chunks=inventory(root,bundle).map(({sha256,bytes})=>({sha256,bytes}));
  await withApplication(root,bundle,'/catalog/integration/editor',async url=>{
    for(const [engine,launcher] of Object.entries({chromium,firefox,webkit})){
      const browser=await launcher.launch(engine==='chromium'?{channel:'chromium'}:{});
      try{
        const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'no-preference'});
        const errors=[],posts=[];
        page.on('pageerror',error=>errors.push(error.message));
        page.on('request',request=>{if(request.method()==='POST')posts.push(request.url());});
        await page.goto(url+'?example=product&probe=1');
        const one=page.locator('fixture-app main'),two=page.locator('#secondary main');
        await expect(two).toBeVisible();
        for(const scope of [one,two])await scope.locator('[data-playback-controls] [data-play]').click();
        await expect(one).toHaveAttribute('data-playing','true');
        await expect(two).toHaveAttribute('data-playing','true');
        await one.locator('[data-stage] [data-surface]').press('ArrowRight');
        await expect(one).toHaveAttribute('data-playing','false');
        const position=await one.getAttribute('data-time');
        await expect(two).toHaveAttribute('data-playing','true');
        const start=Number(await two.getAttribute('data-time'));
        await expect.poll(async()=>Number(await two.getAttribute('data-time'))).toBeGreaterThan(start);
        const frozen=await page.evaluate(()=>{window.detach();return window.state();});
        assert.equal(frozen.playing,false);
        await expect(two).toHaveCount(0);
        await expect(one).toHaveAttribute('data-time',position);
        await one.locator('[data-seek]').fill('2000');
        await expect(one).toHaveAttribute('data-time','2000');
        await one.locator('[data-playback-controls] [data-play]').click();
        await expect.poll(async()=>Number(await one.getAttribute('data-time'))).toBeGreaterThan(2100);
        assert.deepEqual(await page.evaluate(()=>window.state()),frozen);
        await page.evaluate(()=>window.release());
        await expect(one).toHaveCount(0);
        assert.deepEqual(errors,[]);
        assert.deepEqual(posts,[]);
        result.runs.push({engine,version:browser.version(),posts:posts.length,frozen});
        console.log(engine,'independent pause, disposal, seek and resume');
      }finally{await browser.close();}
    }
  });
}finally{
  await json(resolve(output,'editors.json'),result);
  await rm(root,{force:true,recursive:true});
}
