import assert from 'node:assert/strict';
import {after,before,test} from 'node:test';
import {chromium} from '@playwright/test';
import {assess} from './browser.mjs';

// Browser controls, not submissions. Change one behavior at a time while
// leaving all of the original step assertions satisfied.
let browser;
before(async()=>{browser=await chromium.launch({channel:'chromium'});});
after(async()=>browser.close());

async function exercise(task,round,controls,script,failure){
  const context=await browser.newContext({viewport:{width:1280,height:800},reducedMotion:'no-preference'});
  try{
    const page=await context.newPage();
    const body=`<!DOCTYPE html><html lang="ja"><title>対照</title>
      <app-root><main><h1>対照</h1><label>メモ<input data-note></label>${controls}</main></app-root>
      <script>
        const field=name=>document.querySelector('[data-'+name+']');
        const set=(name,value)=>field(name).textContent=value;
        window.destroyApp=()=>document.querySelector('app-root').replaceChildren();
        ${script}
      </script></html>`;
    await page.route('http://127.0.0.1/**',route=>route.fulfill({contentType:'text/html; charset=utf-8',body}));
    const result={};
    const run=()=>assess(page,'http://127.0.0.1/',task,round,result,()=>task===4&&round===1,true);
    if(failure){
      await assert.rejects(run());
      assert.equal(result.at,failure);
      return result;
    }
    await run();
    assert.equal(result.operations,true);
    assert.equal(result.destroyed,true);
    assert.equal(result.note,'続き Γ');
    assert.deepEqual(result.errors,[]);
    return result;
  }finally{await context.close();}
}

test('browser reads the committed document independently of the preview after blur',async()=>{
  for(const autoSave of [false,true]){
    const result=await exercise(3,2,`
      <span data-state>10</span><span data-committed-x>10</span>
      <button data-step>移動</button><button data-undo>戻す</button><button data-redo>やり直す</button>
      <button data-play>再生</button><span data-playing>off</span>
      <label>位置<input data-draft value="10"></label><span data-warning></span>
      <button data-load>読込</button><button data-continue>継続</button><button data-conflict>競合</button>`,`
      let previous=10;
      const commit=x=>{set('state',x);set('committed-x',x)};
      field('step').onclick=()=>{previous=+field('state').textContent;commit(previous+10);set('playing','off')};
      field('undo').onclick=()=>commit(previous);
      field('redo').onclick=()=>commit(previous+10);
      field('play').onclick=()=>{set('playing','on');set('state',25)};
      field('draft').oninput=e=>set('state',e.target.value);
      field('draft').onblur=e=>{if(${autoSave})commit(e.target.value)};
      field('load').onclick=()=>set('warning','pending');
      field('continue').onclick=()=>field('draft').focus();
      field('conflict').onclick=()=>set('warning','conflict');
    `);
    const value=autoSave?'57':'10';
    assert.equal(result.coordinateDuringDraft,'57');
    assert.deepEqual(result.measurements,{initial:'10',step:'20',undo:'10',redo:'20',reload:'10',input:'10',
      pending:value,continued:value,refocused:true,conflict:value,draft:'57'});
  }
});

test('browser observes focus and scroll on history navigation without helping the page',async()=>{
  for(const lost of [false,true]){
    const result=await exercise(5,2,`
      <a href="#one" data-home>最初</a><a href="#two" data-chapter>次</a>
      <span data-state>one</span><button data-static>静止</button><span data-mode>dynamic</span>
      <span data-progress>0</span>
      <div data-scroll style="height:150px;overflow:auto" tabindex="0">
        <section id="one" tabindex="-1" style="height:320px"><h2>章1</h2></section>
        <section id="two" tabindex="-1" style="height:320px"><h2>章2</h2></section>
      </div>`,`
      const area=field('scroll');
      area.onscroll=()=>set('progress',area.scrollTop?100:0);
      field('static').onclick=()=>set('mode','static');
      const update=back=>{
        const id=location.hash.slice(1), target=document.getElementById(id);
        set('state',id);
        target.focus({preventScroll:true});
        area.scrollTop=back&&${lost}?area.scrollHeight:id==='one'?0:320;
      };
      for(const a of document.links)a.onclick=e=>{e.preventDefault();history.pushState({},'',a.hash);update(false)};
      history.scrollRestoration='manual';
      onpopstate=()=>update(true);
      matchMedia('(prefers-reduced-motion: reduce)').onchange=e=>{if(e.matches)set('mode','static')};
    `);
    assert.equal(result.staticVisits.home.focusVisible,true);
    assert.equal(result.staticVisits.chapter.current,'two');
    assert.equal(result.staticVisits.back.hash,'#one');
    assert.equal(result.staticVisits.back.focused,true);
    assert.equal(result.staticVisits.back.visible,!lost);
    assert.equal(result.staticVisits.back.focusVisible,!lost);
    assert.deepEqual([result.manualReducedMode,result.defaultMode,result.reducedMode],['static','dynamic','static']);
  }
});

test('receiving a chart module with an empty canvas is insufficient',async()=>{
  for(const drawn of [false,true]){
    const result=await exercise(4,1,`
      <table><tr><td><button data-pick>選択</button></td></tr></table>
      <span data-state>10</span><div data-chart><canvas></canvas></div>`,`
      field('pick').onclick=()=>set('state',20);
      if(${drawn})document.querySelector('canvas').getContext('2d').fillRect(10,10,25,35);
    `);
    assert.equal(result.painted,drawn);
    assert.equal(result.table,true);
    assert.equal(result.selection,'20');
  }
});

test('U1 rejects saving on preview and losing revocation when the panel is reopened',async()=>{
  for(const fault of ['none','preview','reset']){
    const result=await exercise(1,2,`
      <span data-state>ABC</span><button data-move>移動</button><button data-detail>詳細</button>
      <section hidden><label>幅<input type="range" min="20" max="80" value="40" data-width></label>
      <button data-save>保存</button><button data-revoke>失効</button><button data-back>戻る</button>
      <span data-saved>40</span></section>`,`
      const panel=document.querySelector('section');
      field('move').onclick=()=>{const order=field('state').textContent;set('state',order.slice(1)+order[0])};
      field('detail').onclick=()=>{panel.hidden=false;if(${fault==='reset'})field('save').disabled=false};
      field('save').onclick=()=>set('saved',field('width').value);
      field('width').oninput=()=>{if(${fault==='preview'})field('save').click()};
      field('revoke').onclick=()=>field('save').disabled=true;
      field('back').onclick=()=>panel.hidden=true;
    `,{preview:'resize',reset:'revoke'}[fault]);
    if(fault!=='none')assert.equal(result.readings.at(-1).name,'saved');
  }
});

test('U2 rejects a partial failure that temporarily drops the successful output',async()=>{
  for(const drop of [false,true]){
    const result=await exercise(2,1,`
      <span data-state>0/0</span><span data-text></span><span data-result>ready</span>
      <button data-next>進む</button><button data-fail>失敗</button><button data-retry>再試行</button>`,`
      let count=0;
      field('next').onclick=()=>{set('state',++count+'/2');set('text','AB'.slice(0,count))};
      field('fail').onclick=()=>{set('result','partial');if(${drop})set('text','')};
      field('retry').onclick=()=>{set('result','done');set('text','A')};
    `,drop?'retry':undefined);
    if(drop)assert.equal(result.readings.at(-1).observed,'');
  }
});
