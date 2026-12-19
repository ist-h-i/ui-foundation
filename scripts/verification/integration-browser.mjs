import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {build} from 'esbuild';
import {transformAsync} from '@babel/core';
import linkerPlugin from '@angular/compiler-cli/linker/babel';
import {needsLinking} from '@angular/compiler-cli/linker';
import {run} from '../package-verification/run.mjs';
import {serveIntegration} from './integration-fixture.mjs';
import {serveDrawing} from './drawing-fixture.mjs';

export const repository=fileURLToPath(new URL('../../',import.meta.url));
export const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
export const json=(name,value)=>writeFile(name,JSON.stringify(value,null,2)+'\n');

// Only linker results for identical Angular libraries are shared. Each app has its own compiler root.
const linked=new Map();
const linker={name:'integration-angular-linker',setup(builder){
  builder.onLoad({filter:/[\\/]node_modules[\\/]@angular[\\/].*\.mjs$/},async({path})=>{
    const source=await readFile(path,'utf8');
    if(!needsLinking(path,source))return;
    const key=hash(source);
    if(!linked.has(key)){
      const result=await transformAsync(source,{filename:path,babelrc:false,configFile:false,plugins:[linkerPlugin]});
      assert.ok(result?.code);
      linked.set(key,{contents:result.code,loader:'js'});
    }
    return linked.get(key);
  });
}};

export async function compile(app,files,entryPoints,options={}){
  await json(resolve(app,'tsconfig.json'),{
    compilerOptions:{target:'ES2022',module:'ESNext',moduleResolution:'bundler',lib:['ES2022','DOM'],
      strict:true,experimentalDecorators:true,skipLibCheck:true,noEmitOnError:true,rootDir:'.',outDir:'compiled',...options},
    angularCompilerOptions:{strictTemplates:true,strictInjectionParameters:true,compilationMode:'full'},files,
  });
  await run(process.execPath,[resolve(repository,'node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js'),
    '-p','tsconfig.json'],{cwd:app,timeout:240000});
  return build({absWorkingDir:app,entryPoints,bundle:true,splitting:true,format:'esm',target:'es2022',
    write:false,outdir:'dist',metafile:true,define:{ngDevMode:'false'},plugins:[linker]});
}

export function inventory(app,bundle,entry='main'){
  const outputs=bundle.metafile.outputs;
  const eager=new Set();
  function walk(path){
    if(eager.has(path))return;
    eager.add(path);
    for(const dep of outputs[path].imports)if(dep.kind==='import-statement')walk(dep.path);
  }
  walk('dist/'+entry+'.js');
  return bundle.outputFiles.map(file=>{
    const path=relative(app,file.path);
    return {path,initial:eager.has(path),bytes:file.contents.length,gzip:gzipSync(file.contents).length,
      sha256:hash(file.contents),inputs:Object.keys(outputs[path].inputs).filter(name=>outputs[path].inputs[name].bytesInOutput)};
  });
}

export async function withApplication(app,bundle,screen,test,extraStyles=[],foundation=true){
  const served=new Map(bundle.outputFiles.map(file=>['/'+relative(resolve(app,'dist'),file.path),file.contents]));
  const styles=[];
  for (const file of foundation?['tokens.css','angular/styles.css',...extraStyles]:[])
    styles.push(await readFile(resolve(app,'.ui/generated',file),'utf8'));
  served.set('/styles.css',Buffer.from(styles.join('\n')));
  const requests=[];
  const server=createServer(async(req,res)=>{
    try {
      const url=new URL(req.url,'http://127.0.0.1');
      if(url.pathname.startsWith('/fixture/integration/'))return await serveIntegration(req,res);
      if(url.pathname.startsWith('/fixture/drawing/'))return await serveDrawing(req,res);
      const bytes=served.get(url.pathname);
      if(bytes){
        requests.push({path:url.pathname,bytes:bytes.length,sha256:hash(bytes)});
        res.writeHead(200,{'Content-Type':url.pathname.endsWith('.css')?'text/css':'text/javascript','Cache-Control':'no-store'});
        return res.end(bytes);
      }
      if(url.pathname===screen){
        const entry=url.searchParams.get('entry')??'main';
        if(!/^[a-zA-Z0-9-]+$/.test(entry)||!served.has('/'+entry+'.js'))return res.writeHead(404).end();
        res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
        return res.end('<!doctype html><html lang="ja"><head><meta name="viewport" content="width=device-width"><title>Integration</title>'+
          '<link rel="icon" href="data:,"><link rel="stylesheet" href="/styles.css"></head><body><fixture-app></fixture-app><app-root></app-root>'+
          '<script type="module" src="/'+entry+'.js"></script></body></html>');
      }
      res.writeHead(404).end();
    } catch {res.writeHead(500).end();}
  });
  await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok);});
  try {return await test('http://127.0.0.1:'+server.address().port+screen,requests);}
  finally {server.closeAllConnections();await new Promise(ok=>server.close(ok));}
}
