import assert from 'node:assert/strict';
import {after,before,test} from 'node:test';
import {chromium} from '@playwright/test';
import {assess} from './browser.mjs';
import {standardChartArgs} from './quality.mjs';
import {standardGraphic} from './standard-browser.mjs';

// Browser controls, not submissions. Change one behavior at a time while
// leaving all of the original step assertions satisfied.
let browser,chartBrowser;
before(async()=>{browser=await chromium.launch({channel:'chromium'});});
after(async()=>Promise.all([browser.close(),chartBrowser?.close()]));

async function exercise(task,round,controls,script,failure,recheck=false){
  const graph=recheck==='standard'&&task===4;
  if(graph)chartBrowser??=await chromium.launch({channel:'chromium',args:standardChartArgs});
  const context=await (graph?chartBrowser:browser).newContext({viewport:{width:1280,height:800},reducedMotion:'no-preference'});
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
    const run=()=>assess(page,'http://127.0.0.1/',task,round,result,()=>task===4&&round===1,true,!!recheck,recheck==='standard');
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
  for(const fault of ['none','autosave','reset','hidden','unavailable','ended','rewind']){
    const autoSave=fault==='autosave';
    const result=await exercise(3,2,`
      <span data-state>10</span><span data-committed-x>10</span>
      <button data-step>移動</button><button data-undo>戻す</button><button data-redo>やり直す</button>
      <button data-play>再生</button><span data-playing>off</span>
      <label>位置<input data-draft value="10"></label><span data-warning></span>
      <button data-load>読込</button><button data-continue>継続</button><button data-conflict>競合</button>`,`
      let previous=10;
      const commit=x=>{set('state',x);set('committed-x',x)};
      field('step').onpointerdown=()=>{
        if(${fault==='rewind'}&&field('playing').textContent==='on'){
          set('playing','off');set('state',20);
        }
      };
      field('step').onclick=()=>{previous=+field('state').textContent;commit(previous+10);set('playing','off')};
      field('undo').onclick=()=>commit(previous);
      field('redo').onclick=()=>commit(previous+10);
      field('play').onclick=()=>{
        set('playing','on');set('state',25);field('step').hidden=${fault==='unavailable'};
        if(${fault==='ended'}){
          field('step').disabled=true;
          setTimeout(()=>{set('playing','off');field('step').disabled=false},500);
        }
      };
      field('draft').oninput=e=>set('state',e.target.value);
      field('draft').onblur=e=>{if(${autoSave})commit(e.target.value)};
      field('load').onclick=()=>{
        set('warning','pending');
        if(${fault==='reset'})field('draft').value=10;
        field('warning').hidden=${fault==='hidden'};
      };
      field('continue').onclick=()=>{field('draft').value=57;field('draft').focus()};
      field('conflict').onclick=()=>set('warning','conflict');
    `,['unavailable','rewind'].includes(fault)?'takeover':undefined);
    if(['unavailable','rewind'].includes(fault))continue;
    assert.deepEqual(result.hiddenOutputs,fault==='hidden'?['draft.warning','draft.warning']:[]);
    const value=autoSave?'57':'10';
    assert.equal(result.coordinateDuringDraft,'57');
    assert.deepEqual(result.measurements,{initial:'10',step:'20',undo:'10',redo:'20',reload:'10',input:'10',
      takeoverPlaying:fault==='ended'?'off':'on',pending:value,pendingDraft:fault==='reset'?'10':'57',
      continued:value,refocused:true,conflict:value,draft:'57'});
  }
});

test('browser observes focus and scroll on history navigation without helping the page',async()=>{
  for(const fault of ['none','lost','dynamic']){
    const lost=fault==='lost';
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
        if(back&&${fault==='dynamic'})set('mode','dynamic');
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
    assert.equal(result.staticVisits.back.mode,fault==='dynamic'?'dynamic':'static');
    assert.equal(result.staticVisits.back.focused,true);
    assert.equal(result.staticVisits.back.visible,!lost);
    assert.equal(result.staticVisits.back.focusVisible,!lost);
    assert.deepEqual([result.manualReducedMode,result.defaultMode,result.reducedMode],['static','dynamic','static']);
  }
});

test('recheck measures the actual chapter after a resize, before a click can restore focus',async()=>{
  for(const lost of [false,true]){
    const result=await exercise(5,1,`
      <a data-home href="#one">最初</a><a data-chapter href="#two">次</a>
      <span data-state>one</span><span data-progress>0</span>
      <div data-scroll style="height:150px;overflow:auto" tabindex="0">
        <h2 id="one" tabindex="-1" style="height:400px">章1</h2>
        <h2 id="two" tabindex="-1" style="height:400px">章2</h2>
      </div>`,`
      const area=field('scroll');
      area.onscroll=()=>set('progress',area.scrollTop?100:0);
      for(const a of document.links)a.onclick=e=>{
        e.preventDefault();history.pushState({},'',a.hash);set('state',a.hash.slice(1));
        const el=document.querySelector(a.hash);el.focus();el.scrollIntoView();
      };
      new ResizeObserver(()=>{
        if(innerWidth===320&&location.hash==='#two'){
          if(${lost})area.scrollTop=0;
          else document.querySelector('#two').scrollIntoView();
        }
      }).observe(document.documentElement);
    `,undefined,true);
    assert.equal(result.reflow.current,'two');
    assert.equal(result.reflow.hash,'#two');
    assert.equal(result.reflow.focused,true);
    assert.equal(result.reflow.focusVisible,!lost);
    assert.equal(result.reflow.visible,!lost);
  }
});

test('recheck distinguishes hidden specialist and missing fallback at narrow width',async()=>{
  for(const fault of ['restore-note','restore-table','no-note','nested','not-restored','transparent','none',
    'lost','still-on','marker-only','blank','caption','table-on','table-off','hidden','one-way']){
    const result=await exercise(4,1,`
      <table><tr><td><button data-pick>選択</button></td></tr></table>
      <span data-state>10</span><div data-chart><ui-chart><canvas></canvas></ui-chart></div>
      <button data-toggle>切替</button><div data-standard><canvas></canvas></div>`,`
      field('pick').onclick=()=>set('state',20);
      const table=document.querySelector('table');
      onresize=()=>{table.hidden=innerWidth===320&&${fault==='table-on'};};
      const wrap=field('chart'), specialist=wrap.firstElementChild;
      const note=field('note'), label=note.parentElement;
      const nested=${['nested','not-restored'].includes(fault)};
      if(nested)field('chart').append(field('standard'));
      let off=false;
      field('toggle').onclick=()=>{
        if(off){
          wrap.setAttribute('data-chart','');
          if(${fault!=='not-restored'})field('chart').prepend(specialist);
          field('chart').hidden=false;
          table.hidden=${fault==='restore-table'};
          label.append(note);
          field('state').hidden=field('note').hidden=false;
          label.style.opacity=${fault==='restore-note'}?'0':'';
          return;
        }
        off=true;
        field('toggle').disabled=${fault==='one-way'};
        if(${fault==='marker-only'})wrap.removeAttribute('data-chart');
        else if(nested)specialist.remove();
        else if(${fault==='caption'})field('chart').textContent='非表示';
        else field('chart').hidden=${fault!=='still-on'};
        table.hidden=${fault==='table-off'};
        field('state').hidden=field('note').hidden=${fault==='hidden'};
        field('standard').hidden=${fault==='lost'};
        if(${fault==='transparent'})field('standard').style.opacity=field('note').parentElement.style.opacity='0';
        if(${fault==='no-note'})note.remove();
      };
      for(const c of document.querySelectorAll('canvas')){
        if(${fault==='blank'}&&c.parentElement===field('standard'))continue;
        c.getContext('2d').fillRect(10,10,25,35);
      }
    `,undefined,true);
    assert.equal(result.painted,true);
    assert.equal(result.table,fault!=='table-on');
    assert.equal(result.selection,'20');
    assert.equal(result.fallback.table,fault!=='table-off');
    assert.equal(result.fallback.noteVisible,!['hidden','transparent','no-note'].includes(fault));
    assert.equal(result.fallback.note,fault==='no-note'?null:'続き Γ');
    assert.equal(result.fallback.selection,'20');
    assert.deepEqual(result.hiddenOutputs,fault==='hidden'?['fallback.state']:[]);
    assert.equal(result.fallback.chartOff,!['still-on','marker-only'].includes(fault));
    assert.equal(result.fallback.restored,!['one-way','not-restored'].includes(fault));
    if(fault!=='one-way'){
      assert.equal(result.fallback.restoredTable,fault!=='restore-table');
      assert.equal(result.fallback.restoredNoteVisible,fault!=='restore-note');
      assert.equal(result.fallback.restoredNote,'続き Γ');
    }
    assert.equal(result.fallback.painted,!['lost','blank','transparent'].includes(fault));
    assert.deepEqual(result.standardPaint,[['lost','transparent'].includes(fault)
      ? {status:'hidden'} : {status:fault==='blank'?'uniform-canvas':'painted-canvas'}]);
  }
});

test('a stroked vertical SVG line has paint, a zero stroke or a surviving chart switch fails',async()=>{
  for(const fault of ['none','zero','switch','transparent','no-stroke']){
    const result=await exercise(4,2,`
      <table><tr><td><button data-pick>選択</button></td></tr></table>
      <span data-state>10</span><button data-correct>訂正</button><button data-stale>旧値</button>
      ${fault==='switch'?'<button data-toggle disabled>旧切替</button>':''}
      <div data-standard><svg width="90" height="60">
        ${fault==='transparent'?'<rect width="40" height="40" fill="transparent"/>':
          fault==='no-stroke'?'<line x1="10" x2="50" y1="0" y2="40"/>':
          '<line x1="10" x2="10" y1="0" y2="40" stroke="currentColor" stroke-width="'+(fault==='zero'?0:5)+'"/>'}
      </svg></div>`,`
      field('pick').onclick=()=>set('state',20);
      field('correct').onclick=()=>set('state',27);
    `,undefined,true);
    assert.equal(result.fallback.painted,['none','switch'].includes(fault));
    assert.equal(result.fallback.removed,fault!=='switch');
    const [observation]=result.standardPaint;
    if(result.fallback.painted)assert.deepEqual(observation,{status:'painted-svg'});
    else{
      assert.equal(observation.status,'unchanged-svg');
      assert.match(observation.before,/^iVBOR/);
      assert.equal(observation.before,observation.hidden);
      assert.equal(observation.restored,undefined);
    }
  }
});

test('an unstable SVG keeps the original comparison images without accepting a new observation',async()=>{
  const result=await exercise(4,2,`
    <table><tr><td><button data-pick>選択</button></td></tr></table>
    <span data-state>10</span><button data-correct>訂正</button><button data-stale>旧値</button>
    <div data-standard><svg width="90" height="60"><circle cx="22" cy="30" r="12" /></svg></div>`,`
    field('pick').onclick=()=>set('state',20);
    field('correct').onclick=()=>set('state',27);
    const circle=document.querySelector('circle');
    new MutationObserver(()=>{
      if(getComputedStyle(circle).opacity==='0')circle.setAttribute('cx','60');
    }).observe(document.documentElement,{childList:true,subtree:true});
  `,undefined,true);
  assert.equal(result.fallback.painted,false);
  const [observation]=result.standardPaint;
  assert.equal(observation.status,'unstable-svg');
  for(const key of ['before','hidden','restored'])assert.match(observation[key],/^iVBOR/);
  assert.notEqual(observation.before,observation.hidden);
  assert.notEqual(observation.before,observation.restored);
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
  for(const fault of ['none','preview','reset','clean-reset']){
    const result=await exercise(1,2,`
      <span data-state>ABC</span><button data-move>移動</button><button data-detail>詳細</button>
      <section hidden><label>幅<input type="range" min="20" max="80" value="40" data-width></label>
      <button data-save>保存</button><button data-revoke>失効</button><button data-back>戻る</button>
      <span data-saved>40</span></section>`,`
      const panel=document.querySelector('section');
      field('move').onclick=()=>{const order=field('state').textContent;set('state',order.slice(1)+order[0])};
      field('detail').onclick=()=>{
        panel.hidden=false;
        field('width').value=field('saved').textContent;
        if(${fault==='reset'})field('save').disabled=false;
        if(${fault==='clean-reset'})field('save').disabled=true;
      };
      field('save').onclick=()=>set('saved',field('width').value);
      field('width').oninput=()=>{
        if(${fault==='preview'})field('save').click();
        if(${fault==='clean-reset'})field('save').disabled=field('width').value===field('saved').textContent;
      };
      field('revoke').onclick=()=>field('save').disabled=true;
      field('back').onclick=()=>panel.hidden=true;
    `,fault==='preview'?'resize':undefined);
    if(fault==='preview')assert.equal(result.readings.at(-1).name,'saved');
    else assert.equal(result.measurements.reopened,fault==='none'?'65':'50');
  }
});

test('U2 rejects a partial failure that temporarily drops the successful output',async()=>{
  for(const fault of ['none','drop','hide','transparent','child','contents','contents-hidden']){
    const drop=fault==='drop';
    const result=await exercise(2,1,`
      <span data-state>0/0</span><span data-text></span><span data-result>ready</span>
      <button data-next>進む</button><button data-fail>失敗</button><button data-retry>再試行</button>`,`
      let count=0;
      field('next').onclick=()=>{set('state',++count+'/2');set('text','AB'.slice(0,count))};
      field('fail').onclick=()=>{
        set('result','partial');if(${drop})set('text','');
        if(${fault==='hide'})field('text').hidden=field('state').hidden=true;
        if(${fault==='transparent'})field('text').style.opacity=field('state').style.opacity='0';
        if(${fault.startsWith('contents')}){
          field('text').innerHTML='<ui-responsive-visibility style="display:contents">A</ui-responsive-visibility>';
          if(${fault==='contents-hidden'})field('text').style.visibility='hidden';
        }
        if(${fault==='child'}){
          for(const name of ['text','state']){
            field(name).style.cssText='display:inline-block;width:60px;height:30px';
            field(name).innerHTML='<span hidden>'+field(name).textContent+'</span>';
          }
        }
      };
      field('retry').onclick=()=>{
        field('text').hidden=field('state').hidden=false;
        field('text').style.opacity=field('state').style.opacity='1';
        field('text').style.visibility='visible';
        set('state','1/2');
        set('result','done');set('text','A');
      };
    `);
    assert.equal(result.measurements.partialText,drop?'':'A');
    if(['hide','transparent','child'].includes(fault))assert.deepEqual(result.hiddenOutputs,['partial.text','partial.state']);
    if(fault==='contents')assert.deepEqual(result.hiddenOutputs,[]);
    if(fault==='contents-hidden')assert.deepEqual(result.hiddenOutputs,['partial.text']);
  }
});

test('U2 inspection must resolve the lost response before any further approval',async()=>{
  for(const reset of [false,true]){
    const result=await exercise(2,2,`
      <span data-state>0/0</span><span data-text></span><span data-result>ready</span>
      <button data-next>進む</button><button data-fail>失敗</button><button data-retry>再試行</button>
      <button data-gap>受信</button><span data-status>review</span><span data-count>0</span>
      <button data-approve>承認</button><button data-inspect>照会</button>`,`
      let count=0,inspected=false;
      field('next').onclick=()=>{set('state',++count+'/2');set('text','AB'.slice(0,count))};
      field('fail').onclick=()=>set('result','partial');
      field('retry').onclick=()=>set('result','done');
      field('gap').onclick=()=>{set('text','ABC');field('gap').hidden=true};
      field('approve').onclick=()=>{
        set('status',inspected?'approved':'unknown');set('count',1);
        field('approve').hidden=${!reset};
      };
      field('inspect').onclick=()=>{
        inspected=true;
        set('status',${reset}?'review':'approved');
        if(${reset})set('count',0);
      };
    `);
    assert.deepEqual(result.measurements.approved,reset?['review','0']:['approved','1']);
  }
});

test('standard: Enter must leave a usable focus after a review save and permission change',async()=>{
  for(const fault of ['none','blur','invisible']){
    const result=await exercise(1,2,`
      <span data-state>ABC</span><button data-move>移動</button><button data-detail>詳細</button>
      <section hidden><label>幅<input type="range" min="20" max="80" value="40" data-width></label>
      <button data-save>保存</button><button data-revoke>失効</button><button data-back>戻る</button>
      <span data-saved tabindex="-1">40</span></section>`,`
      const panel=document.querySelector('section');
      field('move').onclick=()=>{const order=field('state').textContent;set('state',order.slice(1)+order[0])};
      field('detail').onclick=()=>{panel.hidden=false;field('width').value=field('saved').textContent};
      field('save').onclick=event=>{
        set('saved',field('width').value);
        field('save').disabled=true;
        if(!event.detail&&${fault==='invisible'})field('saved').style.opacity=0;
        if(event.detail||${fault!=='blur'})field('saved').focus();
      };
      field('revoke').onclick=()=>{field('revoke').disabled=true;field('back').focus()};
      field('back').onclick=()=>panel.hidden=true;
    `,undefined,'standard');
    assert.deepEqual(result.keyboard,{move:true,save:fault==='none',revoke:true});
  }
});

test('standard: a successful pointer path is insufficient when Enter loses focus on jobs',async()=>{
  for(const blocked of [false,true]){
    const result=await exercise(2,2,`
      <span data-state>0/0</span><span data-text></span><span tabindex="-1" data-result>ready</span>
      <button data-next>進む</button><button data-fail>失敗</button><button data-retry>再試行</button>
      <button data-gap>受信</button><span data-status>review</span><span data-count>0</span>
      <button data-approve>承認</button><button data-inspect>照会</button>`,`
      let count=0;
      function done(event){
        const button=event.currentTarget;
        button.disabled=true;
        if(event.detail||${!blocked})field('result').focus();
      }
      field('next').onclick=e=>{
        set('state',++count+'/2');set('text','AB'.slice(0,count));
        if(count===2)done(e);
      };
      field('fail').onclick=e=>{set('result','partial');done(e)};
      field('retry').onclick=e=>{set('result','done');done(e)};
      field('gap').onclick=()=>set('text','ABC');
      field('approve').onclick=e=>{set('status','unknown');set('count',1);done(e)};
      field('inspect').onclick=e=>{set('status','approved');done(e)};
    `,undefined,'standard');
    assert.deepEqual(result.keyboard,{first:true,second:!blocked,fail:!blocked,retry:!blocked,approve:!blocked,inspect:!blocked});
  }
});

test('standard: a retained draft needs a real playback lock and visible explanation',async()=>{
  for(const fault of ['clipped','child-opacity','parent-aria','none','built-in','inert','aria-only','missing','hidden','narrow']){
    const result=await exercise(3,2,`
      <span data-state>10</span><span data-committed-x>10</span>
      <div id="edits"><button data-step>移動</button><button data-undo>戻す</button><button data-redo>やり直す</button></div>
      <button data-play>再生</button><span data-playing>off</span>
      <ui-playback-controls><span role="status">停止中</span>
        <p ${fault==='built-in'?'role="status"':'data-playback-status'}><span style="opacity:${fault==='child-opacity'?0:1}">確定か破棄で再開できます</span></p>
      </ui-playback-controls>
      <label>位置<input data-draft value="10"></label><span data-warning></span>
      <button data-load>読込</button><button data-continue>継続</button><button data-conflict>競合</button>`,`
      let previous=10;
      const commit=x=>{set('state',x);set('committed-x',x)};
      field('step').onclick=()=>{previous=+field('state').textContent;commit(previous+10);set('playing','off')};
      field('undo').onclick=()=>commit(previous);
      field('redo').onclick=()=>commit(previous+10);
      field('play').onclick=()=>{set('playing','on');set('state',25)};
      const lock=reason=>{
        set('warning',reason);
        if(${fault==='aria-only'})field('play').setAttribute('aria-disabled','true');
        else field('play').disabled=true;
        const edits=document.getElementById('edits');
        if(${fault==='parent-aria'})edits.setAttribute('aria-disabled','true');
        else if(${fault==='inert'})edits.inert=true;
        else field('step').disabled=field('undo').disabled=field('redo').disabled=true;
        if(${fault==='missing'})set('playback-status','');
        if(${fault==='hidden'})field('playback-status').style.opacity=0;
        if(${fault==='clipped'})field('playback-status').style.cssText='height:0;overflow:hidden';
      };
      onresize=()=>{if(innerWidth===320&&${fault==='narrow'})field('playback-status').hidden=true};
      field('load').onclick=()=>lock('pending');
      field('continue').onclick=()=>{field('draft').focus();set('playing','off')};
      field('conflict').onclick=()=>lock('conflict');
    `,undefined,'standard');
    for(const key of ['pending','conflict','narrow']){
      const observed=result.lock[key];
      assert.equal(observed.reason,!['missing','hidden','child-opacity','clipped'].includes(fault)&&!(key==='narrow'&&fault==='narrow'));
      assert.equal(observed.blocked,!['parent-aria','aria-only'].includes(fault));
      assert.equal(observed.stopped,fault!=='aria-only');
      assert.equal(observed.protected,true);
    }
  }
});

test('standard: compare a stable, fully visible graph without changing its clip or accepting a placeholder',async()=>{
  for(const fault of ['none','wide','transparent','unstable','canvas','blank']){
    const canvas=['blank','canvas'].includes(fault);
    const result=await exercise(4,0,`
      <table><tr><td><button data-pick>選択</button></td></tr></table>
      <span data-state>10</span><div style="height:1200px"></div>
      <div data-standard style="max-width:260px;overflow:auto">
      ${canvas?'<canvas width="150" height="80"></canvas>':
        '<svg width="'+(fault==='wide'?400:150)+'" height="80"><circle cx="20" cy="40" r="15"/></svg>'}
      </div>`,`
      field('pick').onclick=()=>set('state',20);
      if(${fault==='canvas'})document.querySelector('canvas').getContext('2d').fillRect(10,20,10,20);
      const circle=document.querySelector('circle');
      if(${fault==='transparent'})circle.style.fill='transparent';
      if(${fault==='unstable'})new MutationObserver(()=>{
        if(getComputedStyle(circle).opacity==='0')circle.setAttribute('cx','70');
      }).observe(document.documentElement,{childList:true,subtree:true});
    `,undefined,'standard');
    assert.equal(result.fallback.painted,['none','canvas'].includes(fault),fault);
    const [trace]=result.standardPaint;
    assert.equal(trace.fits,fault!=='wide');
    if(trace.fits&&fault!=='blank'){
      assert.match(trace.before,/^iVBOR/);
      assert.equal(trace.before===trace.restored,fault!=='unstable');
      assert.equal(trace.before===trace.hidden,fault==='transparent');
    }
  }
});

test('standard: manual Home changes the reading location without navigating or seizing focus',async()=>{
  for(const fault of ['none','stale','link','history','focus','resize']){
    const result=await exercise(5,1,`
      <a data-home href="#one" aria-current="location">最初</a><a data-chapter href="#two">次</a>
      <span data-state>one</span><span data-progress>0</span>
      <div data-scroll style="height:150px;overflow:auto" tabindex="0">
        <h2 id="one" tabindex="-1" style="margin:0;height:400px">章1</h2>
        <h2 id="two" tabindex="-1" style="margin:0;height:400px">章2</h2>
      </div>`,`
      const area=field('scroll');
      function indicate(id){
        set('state',id);
        if(${fault==='link'}&&document.activeElement===area)return;
        for(const link of document.links){
          if(link.hash==='#'+id)link.setAttribute('aria-current',id==='one'?'page':'location');
          else link.removeAttribute('aria-current');
        }
      }
      area.onscroll=()=>{
        set('progress',area.scrollTop?100:0);
        if(area.scrollTop||document.activeElement!==area)return;
        if(${fault!=='stale'})indicate('one');
        if(${fault==='history'})history.pushState({},'',location.href);
        if(${fault==='focus'})field('home').focus();
      };
      for(const a of document.links)a.onclick=e=>{
        e.preventDefault();history.pushState({},'',a.hash);
        const el=document.querySelector(a.hash);
        el.focus();el.scrollIntoView();indicate(el.id);
      };
      onresize=()=>{if(${fault==='resize'}&&innerWidth===490)area.scrollTop=400};
    `,undefined,'standard');
    const {home,resized}=result.manual;
    assert.equal(home.current,fault==='stale'?'two':'one');
    assert.equal(home.indicated,!['link','stale'].includes(fault));
    assert.equal(home.unchanged,fault!=='history');
    assert.equal(home.focused,fault!=='focus');
    assert.equal(resized.top,fault!=='resize');
  }
});

test('standard: Enter must revoke an actual edit and remain effective after reopening',async()=>{
  for(const fault of ['aria-only','ignored','only-now','none']){
    const result=await exercise(1,2,`
      <span data-state>ABC</span><button data-move>移動</button><button data-detail>詳細</button>
      <section hidden><label>幅<input type="range" min="20" max="80" value="40" data-width></label>
      <button data-save>保存</button><button data-revoke>失効</button><button data-back>戻る</button>
      <span data-saved>40</span></section>`,`
      const panel=document.querySelector('section');
      let revoked=false,keyboard=false;
      field('move').onclick=()=>{const order=field('state').textContent;set('state',order.slice(1)+order[0])};
      field('detail').onclick=()=>{
        panel.hidden=false;
        field('width').value=field('saved').textContent;
        field('save').disabled=true;
        if(keyboard&&${['only-now','aria-only'].includes(fault)})revoked=false;
        if(keyboard&&${fault==='aria-only'})field('width').setAttribute('aria-disabled','true');
      };
      field('width').oninput=()=>field('save').disabled=revoked;
      field('save').onclick=()=>set('saved',field('width').value);
      field('revoke').onclick=event=>{
        keyboard=!event.detail;
        if(keyboard&&${fault==='ignored'})return;
        revoked=true;
        field('save').disabled=true;
      };
      field('back').onclick=()=>panel.hidden=true;
    `,undefined,'standard');
    assert.equal(result.measurements.reopened,'65');
    assert.equal(result.keyboard.revoke,true);
    assert.equal(result.measurements.enterSaved,fault==='ignored'?'55':'65');
    assert.equal(result.measurements.enterReturned,fault==='ignored'?'55':'65');
    assert.equal(result.measurements.enterReopened,fault==='none'?'65':fault==='ignored'?'54':'64');
  }
});

test('standard: an inaccessible canvas context is reported and completes the observation',async()=>{
  chartBrowser??=await chromium.launch({channel:'chromium',args:standardChartArgs});
  const page=await chartBrowser.newPage();
  let timer;
  try{
    await page.setContent('<div data-standard><canvas width="240" height="120"></canvas></div>');
    const surfaces=page.locator('canvas');
    await surfaces.evaluate(el=>{el.transferControlToOffscreen()});
    const observations=[];
    const measured=await Promise.race([
      standardGraphic({page,surfaces,observations,rendered:()=>page.evaluate(()=>document.fonts.ready.then(()=>true))}),
      new Promise(resolve=>{timer=setTimeout(()=>resolve('not completed'),3500)}),
    ]);
    assert.equal(measured,null);
    assert.equal(observations[0].status,'unavailable-canvas');
    assert.equal(observations[0].error,'InvalidStateError');
  }finally{clearTimeout(timer);await page.close();}
});

test('standard: a decorated wrapper does not prove that the standard graph is painted',async()=>{
  const icon='<svg width="45" height="40"><path d="M10 10h20v20H10z"/></svg>';
  const blank='<svg width="120" height="100"></svg>';
  for(const decorative of ['<ui-icon>'+icon+'</ui-icon>',icon.replace('<svg','<svg class="lucide"'),
    '<button>詳細'+icon+'</button>'+blank,icon.replace('<svg','<svg lucideIcon="search"')+blank]){
    const result=await exercise(4,0,`
      <table><tr><td><button data-pick>選択</button></td></tr></table><span data-state>10</span>
      <div data-standard>${decorative}</div>`,`
      field('pick').onclick=()=>set('state',20);
    `,undefined,'standard');
    assert.equal(result.fallback.painted,false);
  }
});

test('standard: manual Home must not position the first chapter for a broken Back action',async()=>{
  for(const restore of [false,true]){
    const result=await exercise(5,2,`
      <a data-home href="#one" aria-current="page">最初</a><a data-chapter href="#two">次</a>
      <span data-state>one</span><span data-progress>0</span>
      <button data-static>静止</button><span data-mode>dynamic</span>
      <div data-scroll style="height:150px;overflow:auto" tabindex="0">
        <h2 id="one" tabindex="-1" style="margin:0;height:400px">章1</h2>
        <h2 id="two" tabindex="-1" style="margin:0;height:400px">章2</h2>
      </div>`,`
      history.scrollRestoration='manual';
      const area=field('scroll');
      field('static').onclick=()=>set('mode','static');
      matchMedia('(prefers-reduced-motion: reduce)').onchange=e=>{if(e.matches)set('mode','static')};
      function indicate(id){
        set('state',id);
        for(const link of document.links){
          if(link.hash==='#'+id)link.setAttribute('aria-current','location');
          else link.removeAttribute('aria-current');
        }
      }
      area.onscroll=()=>{
        set('progress',area.scrollTop?100:0);
        if(!area.scrollTop&&document.activeElement===area)indicate('one');
      };
      function visit(back){
        const heading=document.querySelector(location.hash);
        heading.focus({preventScroll:true});
        indicate(heading.id);
        if(!back||${restore})area.scrollTop=heading.id==='one'?0:400;
      }
      for(const a of document.links)a.onclick=e=>{
        e.preventDefault();
        history.pushState({},'',a.hash);
        visit(false);
      };
      onpopstate=()=>visit(true);
    `,undefined,'standard');
    assert.equal(result.reflow.focusVisible,true);
    assert.equal(result.manual.home.top,true);
    assert.equal(result.staticVisits.back.focused,true);
    assert.equal(result.staticVisits.back.focusVisible,restore);
    assert.equal(result.staticVisits.back.visible,restore);
  }
});

test('standard: Enter must retain the first job during failure, even when retry would restore it',async()=>{
  for(const fault of ['retry','fail','none']){
    const result=await exercise(2,1,`
      <span data-state>0/0</span><span data-text></span><span data-result>ready</span>
      <button data-next>進む</button><button data-fail>失敗</button><button data-retry>再試行</button>`,`
      let count=0;
      field('next').onclick=()=>{set('state',++count+'/2');set('text','AB'.slice(0,count))};
      field('fail').onclick=e=>{
        set('result','partial');
        if(!e.detail&&${fault==='fail'}){set('text','');set('state','0/0')}
      };
      field('retry').onclick=e=>{set('result','done');set('state',!e.detail&&${fault==='retry'}?'1/0':'1/2');set('text','A')};
    `,undefined,'standard');
    assert.equal(result.measurements.partialText,'A');
    assert.equal(result.measurements.partialCount,'1');
    const first={text:'A',count:'1'};
    const retry={...first,state:fault==='retry'?'1/0':'1/2'};
    assert.deepEqual(result.jobs,{first,fail:fault==='fail'?{text:'',count:'0'}:first,retry,second:{text:'AB',count:'2'}});
  }
});

test('standard: a bare SVG is not the required readings wrapper, recheck is unchanged',async()=>{
  for(const cohort of ['standard',true]){
    const result=await exercise(4,0,`
      <table><tr><td><button data-pick>選択</button></td></tr></table><span data-state>10</span>
      <svg data-standard width="120" height="100"><rect width="100" height="60"/></svg>`,
      "field('pick').onclick=()=>set('state',20)",undefined,cohort);
    assert.equal(result.fallback.painted,cohort===true);
  }
});
