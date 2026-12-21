// Independent follow-up on the submitted R2/U3. Never writes a submission or its score.
import assert from 'node:assert/strict';
import {cp,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {chromium,firefox,webkit,expect} from '@playwright/test';
import {compile,hash,repository,withApplication} from '../../scripts/verification/integration-browser.mjs';
import {withQualityConsumer} from './quality-consumer.mjs';
import {consumerSource,verifyGenerated} from './quality.mjs';

const [resultPath,output]=process.argv.slice(2);
assert(resultPath&&output,'Provide the standard result JSON and a new output file');
const record=await readFile(resultPath);
const {cohort,arms,inputs}=JSON.parse(record);
assert.equal(cohort,'standard');
const generated=consumerSource(cohort);
await verifyGenerated(generated,inputs.consumerManifest,true);
const path=resolve(repository,'research/integration/standard/C/R2/U3.ts');
const sha256=hash(await readFile(path));
assert.equal(sha256,arms.C.cases.find(c=>c.name==='R2-U3').sha256);
const report={candidate:inputs.candidate,resultSha256:hash(record),sha256,manifest:inputs.consumerManifest,cases:[]};

async function recover(page,url,action) {
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{
    if(new URL(route.request().url()).origin===new URL(url).origin)return route.continue();
    errors.push('Unexpected request');
    return route.abort();
  });
  const field=id=>page.locator('[data-'+id+']');
  const button=name=>page.getByRole('button',{name,exact:true});
  const enter=async locator=>{
    await locator.focus();
    await expect(locator).toBeFocused();
    await page.keyboard.press('Enter');
  };
  const apply=button('位置を反映'),discard=button('入力を取り消す');
  const values=async(value,draft)=>{
    await expect(field('state')).toHaveText(value);
    await expect(field('committed-x')).toHaveText(value);
    await expect(field('draft')).toHaveValue(draft);
    await expect(field('note')).toHaveValue('編集中の配置メモ');
    await expect(field('playing')).toHaveText('off');
  };
  await page.goto(url);
  if(action==='discard')await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  await field('note').fill('編集中の配置メモ');
  await field('draft').fill('57');
  await field('load').click();
  await expect(field('warning')).toHaveText('pending');
  await field('continue').click();
  await expect(field('draft')).toBeFocused();
  await field('conflict').click();
  await expect(field('warning')).toHaveText('conflict');
  await values('10','57');
  for(const el of [apply,discard,field('play'),field('step')])await expect(el).toBeDisabled();

  if(action==='apply')await enter(field('resolve'));
  else await field('resolve').click();
  await expect(field('warning')).toHaveCount(0);
  await expect(field('draft')).toBeFocused();
  await values('10','57');
  await expect(field('play')).toBeDisabled();
  await expect(apply).toBeEnabled();
  await expect(discard).toBeEnabled();
  const afterResolve={draft:await field('draft').inputValue(),committed:await field('committed-x').innerText(),
    focused:await field('draft').evaluate(el=>el===document.activeElement),playDisabled:await field('play').isDisabled()};

  if(action==='apply')await enter(apply);
  else await discard.click();
  const expected=action==='apply'?'57':'10';
  await values(expected,expected);
  await expect(field('play')).toBeEnabled();
  await field('load').click();
  await expect(page.getByText('確定した位置を読み込みました。',{exact:true})).toBeVisible();
  await values(expected,expected);
  const reloaded=await field('committed-x').innerText();
  await field('play').click();
  await expect(field('playing')).toHaveText('on');
  await expect(field('state')).not.toHaveText(expected);
  await expect(field('committed-x')).toHaveText(expected);
  const resumed=await field('playing').innerText();
  await field('stop').click();
  await values(expected,expected);
  assert.deepEqual(errors,[]);
  return {action,width:page.viewportSize().width,afterResolve,reloaded,resumed,stopped:await field('state').innerText(),errors};
}

await withQualityConsumer(false,async root=>{
  await cp(path,resolve(root,'src/R2/U3.ts'));
  await writeFile(resolve(root,'main.ts'),"import {bootstrapApplication} from '@angular/platform-browser';import {AppComponent} from './src/R2/U3';bootstrapApplication(AppComponent);");
  const bundle=await compile(root,['main.ts'],{main:'compiled/main.js'});
  await withApplication(root,bundle,'/',async url=>{
    for(const engine of [chromium,firefox,webkit]){
      const browser=await engine.launch(engine===chromium?{channel:'chromium'}:{});
      try{
        for(const action of ['apply','discard']){
          const width=action==='apply'?1280:320;
          const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'no-preference'});
          try{
            const result=await recover(page,url,action);
            report.cases.push({browser:engine.name(),version:browser.version(),...result});
            console.log(engine.name(),action,result.reloaded,result.resumed);
          }finally{await page.close();}
        }
      }finally{await browser.close();}
    }
  });
},generated);
await writeFile(output,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
