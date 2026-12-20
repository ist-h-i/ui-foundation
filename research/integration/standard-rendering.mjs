// Synthetic comparison, never a submission. See README for the measurement
// conditions. One capture per state, with the same chart at 15 page offsets.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {chromium} from '@playwright/test';
import {standardGraphic} from './standard-browser.mjs';
import {standardChartArgs} from './quality.mjs';

const out=process.argv[2];
assert.ok(out,'Expected a new output directory');
await mkdir(out);
const report={};
const save=(name,data)=>writeFile(resolve(out,name),data,{flag:'wx'});

async function compare(page,name,shots){
  const hashes={};
  for(const [key,data] of Object.entries(shots)){
    const png=Buffer.from(data,'base64');
    await save(name+'-'+key+'.png',png);
    hashes[key]=createHash('sha256').update(png).digest('hex');
  }
  const painted=hashes.before!==hashes.hidden;
  const restored=hashes.before===hashes.restored;
  if(restored)return {hashes,painted,restored};
  const difference=await page.evaluate(async({before,restored})=>{
    const decode=async bytes=>{
      const png=new Blob([Uint8Array.fromBase64(bytes)],{type:'image/png'});
      const image=await createImageBitmap(png);
      const {width,height}=image;
      const ctx=new OffscreenCanvas(width,height).getContext('2d');
      ctx.drawImage(image,0,0);
      image.close();
      return {width,height,data:ctx.getImageData(0,0,width,height).data};
    };
    const a=await decode(before),b=await decode(restored);
    if(a.width!==b.width||a.height!==b.height)return {resized:true};
    let pixels=0,maxChannelDelta=0;
    for(let i=0;i<a.data.length;i+=4){
      let delta=0;
      for(let j=i;j<i+4;j++)delta=Math.max(delta,Math.abs(a.data[j]-b.data[j]));
      if(delta)pixels++;
      maxChannelDelta=Math.max(maxChannelDelta,delta);
    }
    return {width:a.width,height:a.height,pixels,maxChannelDelta};
  },shots);
  return {hashes,painted,restored,difference};
}

for(const [mode,args] of [['default',[]],['chart',standardChartArgs]]){
  const browser=await chromium.launch({channel:'chromium',args});
  try{
    const page=await browser.newPage();
    const rendered=()=>page.evaluate(()=>new Promise(resolve=>
      requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    const samples=[];
    report[mode]={version:browser.version(),args,samples};
    for(let i=0;i<15;i++){
      await page.setViewportSize({width:1280,height:800});
      await page.setContent(`<html><style>svg{display:block;width:100%}figure{margin:auto 1.1rem;}
        body{margin:.5rem}polyline{stroke:gray;fill:none;stroke-width:.12rem}</style>
        <main><h1>標準図の内部対照</h1><div style="height:${(i+1)*3.1}rem"></div>
          <figure data-standard><figcaption>計測値</figcaption><svg viewBox="0 0 290 120">
            <polyline points="11,30 150,60 270,90"/>
            <circle cx="11" cy="30" r="5"/><circle cx="150" cy="60" r="5"/><circle cx="270" cy="90" r="5"/>
          </svg></figure>
          <table><tr><th>一</th><th>二</th></tr><tr><td>12</td><td><button>23</button></td></tr></table>
        </main></html>`);
      await page.locator('button').click();
      await page.setViewportSize({width:320,height:850});
      await page.evaluate(()=>document.documentElement.style.fontSize='200%');
      await rendered();
      const surface=page.locator('[data-standard] svg');
      const sample=async style=>(await surface.screenshot({style})).toString('base64');
      const locatorShots={
        before:await sample(),
        hidden:await sample('svg :is(path,rect,circle,ellipse,polygon,polyline,line,use){opacity:0!important}'),
        restored:await sample(),
      };
      const observations=[];
      await standardGraphic({page,surfaces:surface,rendered,observations});
      const [{fits,clip,before,hidden,restored}]=observations;
      assert.ok(fits&&before&&hidden&&restored,'Missing fixed exposure at offset '+i);
      samples.push({i,clip,locator:await compare(page,mode+'-'+i+'-locator',locatorShots),
        fixed:await compare(page,mode+'-'+i+'-fixed',{before,hidden,restored})});
    }
    for(const method of ['locator','fixed']){
      console.log(mode,method,samples.filter(s=>s[method].painted&&s[method].restored).length,'/',samples.length);
    }
  }finally{await browser.close();}
}
await save('comparison.json',JSON.stringify(report,null,2)+'\n');
if(report.chart.samples.some(s=>!s.fixed.painted||!s.fixed.restored))process.exitCode=1;
