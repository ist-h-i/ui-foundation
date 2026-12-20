import assert from 'node:assert/strict';
import {access,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {test} from 'node:test';
import {stripVTControlCharacters} from 'node:util';
import {compile,hash,inventory} from '../../scripts/verification/integration-browser.mjs';
import {withQualityConsumer} from './quality-consumer.mjs';

async function bundle(root,chart){
  const source=chart?`
    import {Chart} from './.ui/generated/angular/chart';
    @Component({imports:[Chart],template:'<ui-chart [series]="[]"/>'})`:`
    import {ActionControl} from './.ui/generated/angular/action-control';
    @Component({imports:[ActionControl],template:'<button uiAction>Save</button>'})`;
  await writeFile(resolve(root,'main.ts'),`import {Component} from '@angular/core';
    ${source}
    export class App {}`);
  const build=await compile(root,['main.ts'],{main:'compiled/main.js'});
  return inventory(root,build).filter(chunk=>chunk.inputs.some(file=>/node_modules\/(echarts|zrender)\//.test(file)));
}

test('ordinary consumer compiles but cannot resolve ECharts from the checkout',async()=>{
  const app=await withQualityConsumer(false,async(root,evidence)=>{
    assert.equal(evidence.chart,false);
    assert.equal(evidence.lock,hash(await readFile(resolve(root,'package-lock.json'))));
    assert.equal(evidence.installed.echarts,undefined);
    assert.equal(evidence.installed.zrender,undefined);
    assert.deepEqual(await bundle(root,false),[]);
    await assert.rejects(bundle(root,true),error=>
      /TS2307: Cannot find module 'echarts\/core'/.test(stripVTControlCharacters(error.message)));
    return root;
  });
  await assert.rejects(access(app),{code:'ENOENT'});
});

test('chart consumer compiles the generated Chart with lazy ECharts and cleans up on failure',async()=>{
  let app;
  const failure=new Error('callback failed');
  await assert.rejects(withQualityConsumer(true,async(root,evidence)=>{
    app=root;
    assert.equal(evidence.chart,true);
    assert.equal(evidence.installed.echarts,'6.1.0');
    assert.equal(evidence.installed.zrender,'6.1.0');
    assert.ok(!JSON.stringify(evidence).includes(root));
    const chunks=await bundle(root,true);
    assert.ok(chunks.length>0&&chunks.every(chunk=>!chunk.initial));
    throw failure;
  }),error=>error===failure);
  await assert.rejects(access(app),{code:'ENOENT'});
});
