import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {cp,mkdtemp,readFile,realpath,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname,resolve} from 'node:path';
import {run} from '../../scripts/package-verification/run.mjs';
import {hash,json,repository} from '../../scripts/verification/integration-browser.mjs';

const base=['@angular/core','@angular/common','@angular/cdk','@angular/forms','@angular/platform-browser','rxjs'];

export async function withQualityConsumer(chart,callback,source=repository){
  assert.equal(typeof chart,'boolean');
  const root=await mkdtemp(resolve(await realpath(tmpdir()),'integration-quality-'));
  try{
    // Both ngc and esbuild can walk above the consumer looking for dependencies.
    for(let dir=dirname(root);;dir=dirname(dir)){
      assert.ok(!existsSync(resolve(dir,'node_modules')),'Consumer has an ancestor node_modules');
      if(dirname(dir)===dir)break;
    }
    const lockfile=resolve(root,'package-lock.json');
    await cp(resolve(repository,'package-lock.json'),lockfile);
    const pins=JSON.parse(await readFile(lockfile,'utf8')).packages;
    const dependencies=Object.fromEntries(base.map(name=>[name,pins['node_modules/'+name].version]));
    if(chart)dependencies.echarts='6.1.0';
    await json(resolve(root,'package.json'),{name:'integration-quality-consumer',private:true,type:'module',dependencies});
    await run('npm',['install','--prefix',root,'--logs-dir',resolve(root,'.npm-logs'),
      '--offline','--omit=optional','--ignore-scripts','--no-fund','--no-audit'],
      {cwd:root,timeout:180000});

    const bytes=await readFile(lockfile);
    const packages=JSON.parse(bytes).packages;
    const allowed=[...base,'tslib','parse5','entities','zod','@standard-schema/spec'];
    if(chart)allowed.push('echarts','zrender','echarts/node_modules/tslib','zrender/node_modules/tslib');
    assert.deepEqual(Object.keys(packages).filter(Boolean).sort(),allowed.map(name=>'node_modules/'+name).sort());
    const installed={};
    for(const name of allowed){
      const path='node_modules/'+name;
      const dir=resolve(root,path);
      assert.equal(await realpath(dir),dir);
      const {version}=JSON.parse(await readFile(resolve(dir,'package.json'),'utf8'));
      assert.equal(version,packages[path].version);
      assert.equal(version,pins[path].version);
      installed[name]=version;
    }
    await cp(resolve(source,'.ui/generated'),resolve(root,'.ui/generated'),{recursive:true});
    return await callback(root,{chart,lock:hash(bytes),installed});
  }finally{
    await rm(root,{recursive:true,force:true});
  }
}
