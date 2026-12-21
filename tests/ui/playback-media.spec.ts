import type {Page} from '@playwright/test';
import {expect, test} from './catalog-test';

const panel = (page:Page) => page.locator('playback-media-demo');
const status = (page:Page) => panel(page).locator('[data-sync]');
const clock = (page:Page) => panel(page).locator('[data-media-clock]');
const play = (page:Page) => page.locator('[data-play]');
const seek = (page:Page) => page.locator('[data-seek]');
const choose = (page:Page, name:string) => panel(page).locator('[data-source='+name+']').click();

async function open(page:Page) {
  await page.goto('/catalog/playback?example=product');
  await panel(page).locator('summary').filter({hasText:'動画・音声と同期'}).click();
}

async function at(page:Page, ms:number) {
  await expect.poll(async()=>panel(page).evaluate((root,time)=>{
    const media = root.querySelector<HTMLMediaElement>('video,audio')!;
    const display = Number(root.querySelector('[data-media-clock]')!.textContent);
    return media.paused && !media.seeking && media.readyState>=2 &&
      Math.abs(media.currentTime*1000-time)<=34 && Math.abs(display-time)<=34;
  }, ms)).toBe(true);
}

test('動画の実フレームと説明を正逆シークし、速度・字幕・停止位置を維持する',async({page,request})=>{
  const bytes=await request.get('/assets/media/playback-link.webm',{headers:{Range:'bytes=4-19'}});
  expect(bytes.status()).toBe(206);
  expect(bytes.headers()['content-range']).toMatch(/^bytes 4-19\/\d+$/);
  expect((await bytes.body()).length).toBe(16);
  const outside=await request.get('/assets/media/tone.wav',{headers:{Range:'bytes=9999999-'}});
  expect(outside.status()).toBe(416);
  await open(page);
  await choose(page,'video');
  await at(page,0);
  await expect(page.locator('[data-reverse]')).toBeDisabled();
  const video=panel(page).locator('video');
  await panel(page).locator('select').last().selectOption('ja');
  for(const ms of [600,1500,5600,1800]) {
    await seek(page).fill(String(ms));
    await at(page,ms);
    // Independently read the frame byte baked into this 30 fps movie.
    await expect.poll(()=>video.evaluate((node,time)=>{
      const frame=document.createElement('canvas');
      const ctx=frame.getContext('2d')!;
      ctx.drawImage(node as HTMLVideoElement,16,16,140,1,0,0,140,1);
      const row=ctx.getImageData(0,0,140,1).data;
      const bit=(i:number)=>row[(6+i*14)*4]>144;
      let id=0;
      for(let i=0;i<8;i++)if(bit(i))id|=1<<i;
      return bit(8) && !bit(9) && Math.abs(id-time*30/1000)<=1;
    },ms)).toBe(true);
    await expect(panel(page).locator('.ui-media-caption')).toHaveText(ms>4000?'中継点から受信先へ':'送信元から中継点へ');
    await expect.poll(async()=>Math.abs(parseFloat((await page.locator('[data-amount]').textContent())!)-ms/80))
      .toBeLessThanOrEqual(34/80);
  }
  await page.locator('[data-speed]').selectOption('0.25');
  await expect.poll(()=>video.evaluate(v=>(v as HTMLVideoElement).playbackRate)).toBe(.25);
  await expect(panel(page).locator('select').first()).toHaveValue('0.25');
  await panel(page).locator('select').first().selectOption('2');
  await expect(page.locator('[data-speed]')).toHaveValue('2');
  await seek(page).fill('7400');
  await at(page,7400);
  await play(page).click();
  await expect(status(page)).toHaveAttribute('data-sync','ended');
  await at(page,8000);
  await page.locator('[data-stop]').click();
  await at(page,0);
});

test('読込中の連続シークでは完了前に指定時刻を表示せず、最後の位置に移動する',async({page})=>{
  await open(page);
  let release!:()=>void;
  const ready = new Promise<void>(resolve=>{release=resolve;});
  await page.route('**/assets/media/tone.wav',async route=>{await ready;await route.continue();});
  try {
    await choose(page,'audio');
    await expect(status(page)).toHaveAttribute('data-sync','loading');
    await seek(page).fill('6200');
    await seek(page).fill('2400');
    await expect(clock(page)).toHaveText('0');
  } finally {release();}
  await at(page,2400);
  await expect(status(page)).toHaveAttribute('data-sync',/^(ready|paused)$/);
});

test('動画の古い通知は音声・解除後の位置を変更せず、再生中の非表示で停止する',async({page})=>{
  await open(page);
  await choose(page,'video');
  await at(page,0);
  const old=await panel(page).locator('video').elementHandle();
  if(!old)throw Error('Missing video');
  await old.evaluate(node=>{
    const video=node as HTMLVideoElement & {deliver?:()=>void};
    if(!video.requestVideoFrameCallback)return;
    const observe=video.requestVideoFrameCallback.bind(video);
    video.requestVideoFrameCallback=fn=>observe((now,frame)=>{
      video.deliver=()=>fn(now,frame);
      fn(now,frame);
    });
  });
  await play(page).click();
  await expect.poll(async()=>Number(await clock(page).textContent())).toBeGreaterThan(120);
  await choose(page,'audio');
  await at(page,0);
  await seek(page).fill('4500');
  await at(page,4500);
  await old.evaluate(node=>{
    const video=node as HTMLVideoElement & {deliver?:()=>void};
    if(typeof video.requestVideoFrameCallback==='function' && !video.deliver)throw Error('Missing real callback');
    video.deliver?.();
    video.dispatchEvent(new Event('ended'));
    video.dispatchEvent(new Event('seeked'));
  });
  await at(page,4500);
  await play(page).click();
  await expect.poll(async()=>Number(await clock(page).textContent())).toBeGreaterThan(4650);
  const host=panel(page).locator('ui-video-player');
  await host.evaluate(node=>{(node as HTMLElement).hidden=true;});
  await expect.poll(()=>host.locator('audio').evaluate(audio=>(audio as HTMLAudioElement).paused)).toBe(true);
  await expect(status(page)).toHaveAttribute('data-sync','paused');
  const final=await clock(page).textContent();
  await host.evaluate(node=>{(node as HTMLElement).hidden=false;});
  await choose(page,'off');
  await expect(page.locator('[data-reverse]')).toBeEnabled();
  await old.evaluate(node=>(node as HTMLVideoElement & {deliver?:()=>void}).deliver?.());
  await expect(clock(page)).toHaveText(final!);
  await old.dispose();
});

test('音声再生の拒否と再試行、短い停止・再開、動き低減と破棄',async({page})=>{
  await open(page);
  await choose(page,'audio');
  await at(page,0);
  const audio=panel(page).locator('audio');
  await audio.evaluate(node=>{
    const media=node as HTMLAudioElement;
    const native=media.play.bind(media);
    media.play=()=>{media.play=native;return Promise.reject(new DOMException('blocked','NotAllowedError'));};
  });
  await play(page).click();
  await expect(status(page)).toHaveAttribute('data-sync','play-rejected');
  await at(page,0);
  await play(page).click();
  await expect.poll(async()=>Number(await clock(page).textContent())).toBeGreaterThan(150);
  await audio.evaluate(async node=>{
    const media=node as HTMLAudioElement;
    media.pause();
    await media.play();
  });
  await expect(status(page)).toHaveAttribute('data-sync','playing');
  await expect.poll(async()=>Number(await clock(page).textContent())).toBeGreaterThan(375);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(status(page)).toHaveAttribute('data-sync','paused');
  await expect(play(page)).toBeDisabled();
  const reduced=await clock(page).textContent();
  await audio.evaluate(node=>(node as HTMLAudioElement).play());
  await expect.poll(()=>audio.evaluate(node=>(node as HTMLAudioElement).currentTime*1000)).toBeGreaterThan(Number(reduced)+175);
  await expect(clock(page)).toHaveText(reduced!);
  await expect(page.locator('main')).toHaveAttribute('data-playing','false');
  await seek(page).fill('2300');
  await at(page,2300);
  const final=await clock(page).textContent();
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(play(page)).toBeEnabled();
  await panel(page).locator('summary').filter({hasText:'動画・音声と同期'}).click();
  await expect(page.locator('[data-reverse]')).toBeEnabled();
  await expect(clock(page)).toHaveText(final!);
  await expect(audio).toHaveCount(0);
});

test('メタデータの読込前に媒体で停止したら予約したシークを破棄する',async({page})=>{
  await open(page);
  let release!:()=>void;
  const gate=new Promise<void>(ok=>{release=ok;});
  await page.route('**/assets/media/tone.wav',async route=>{await gate;await route.continue();});
  try {
    await choose(page,'audio');
    await expect(status(page)).toHaveAttribute('data-sync','loading');
    await seek(page).fill('6200');
    await page.locator('main > details > summary').first().click();
    const scroll=page.locator('[data-scroll]');
    await scroll.dispatchEvent('pointerdown');
    await panel(page).getByRole('button',{name:'停止',exact:true}).click();
    await scroll.evaluate(el=>{el.scrollTop=el.scrollHeight;el.dispatchEvent(new Event('scroll'));});
  } finally {release();}
  await at(page,0);
  await expect(status(page)).toHaveAttribute('data-sync',/^(ready|paused)$/);
});

test('媒体再生を始めた後の古いスクロール通知は再生を止めない',async({page})=>{
  await open(page);
  await choose(page,'audio');
  await at(page,0);
  await page.locator('main > details > summary').first().click();
  const scroll=page.locator('[data-scroll]');
  await scroll.dispatchEvent('pointerdown');
  await play(page).click();
  await expect(status(page)).toHaveAttribute('data-sync','playing');
  await scroll.evaluate(el=>{el.scrollTop=el.scrollHeight;});
  await expect.poll(async()=>Number(await clock(page).textContent())).toBeGreaterThan(350);
  await expect(status(page)).toHaveAttribute('data-sync','playing');
  expect(Number(await clock(page).textContent())).toBeLessThan(8000);
});

test('動き低減中は動画だけを再生し、設定解除で実際のフレームに追いつく',async({page})=>{
  await open(page);
  await choose(page,'video');
  await at(page,0);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(play(page)).toBeDisabled();
  const video=panel(page).locator('video');
  await video.evaluate(el=>{const m=el as HTMLVideoElement;m.muted=true;return m.play();});
  await expect.poll(()=>video.evaluate(el=>(el as HTMLVideoElement).currentTime)).toBeGreaterThan(.25);
  await expect(clock(page)).toHaveText('0');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(page.locator('main')).toHaveAttribute('data-playing','true');
  await expect.poll(async()=>Number(await clock(page).textContent())).toBeGreaterThan(250);
  await play(page).click();
  await expect.poll(()=>video.evaluate(el=>(el as HTMLVideoElement).paused)).toBe(true);
});

// Drive the native event order independently of the decoder. Real playback and the
// frame byte are covered separately above. Keep the sampled state distinct from DOM.
test('音声の段階的な更新を受け取り、待機・一時停止中は先に進めない',async({page})=>{
  await open(page);
  await choose(page,'audio');
  await at(page,0);
  const observations=await panel(page).evaluate(async root=>{
    const audio=root.querySelector('audio')!;
    const {ng}=window as unknown as {ng:{getComponent(root:Element):{controller():{state():{timeMs:number}}}}};
    const controller=ng.getComponent(root).controller();
    const observations=[];
    let paused=false,ready=4,seconds=.6;
    Object.defineProperties(audio,{
      paused:{get:()=>paused},readyState:{get:()=>ready},currentTime:{get:()=>seconds},
    });
    function read(event:string,sampled:number) {
      const displayed=Number(root.querySelector('[data-media-clock]')!.getAttribute('data-media-clock'));
      const slider=document.querySelector<HTMLInputElement>('[data-seek]')!.valueAsNumber;
      const stamp=document.querySelector('[data-clock]')!.textContent;
      return {event,sampled,displayed,slider,stamp};
    }
    async function emit(event:string) {
      audio.dispatchEvent(new Event(event));
      const sampled=controller.state().timeMs;
      await new Promise<void>(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok())));
      return read(event,sampled);
    }
    observations.push(await emit('playing'),await emit('timeupdate'));
    seconds=.650146;
    observations.push(await emit('timeupdate'));
    ready=2;
    observations.push(await emit('waiting'));
    seconds=.700292;
    observations.push(await emit('timeupdate'));
    ready=4;
    observations.push(await emit('playing'));
    paused=true;
    observations.push(await emit('pause'));
    seconds=.750438;
    observations.push(await emit('timeupdate'));
    paused=false;
    observations.push(await emit('playing'));
    // Without timeupdate, the next frame must sample the new native position.
    // A later observer in that same frame must see all three views agree.
    seconds=.800584;
    await new Promise<void>(ok=>requestAnimationFrame(()=>ok()));
    const sampled=controller.state().timeMs;
    observations.push(read('frame',sampled));
    return observations;
  });
  const positions=[600,600,650.146,650.146,650.146,700.292,700.292,700.292,750.438,800.584];
  expect(observations).toHaveLength(positions.length);
  observations.forEach(({event,sampled,displayed,slider,stamp},i)=>{
    expect(sampled,event).toBeCloseTo(positions[i],5);
    expect(displayed,event).toBeCloseTo(positions[i],5);
    expect(slider,event).toBe(Math.round(positions[i]));
    expect(stamp,event).toBe('00:00.'+Math.floor(positions[i]));
  });
});

// A paused picture can arrive before seeked. Keep the callback that was
// registered when the native seek started, including after cancellation.
test('停止中のシークは最初の正しい画像で確定し、移動中や古い画像の通知では進めない',async({page})=>{
  await open(page);
  await choose(page,'video');
  await at(page,0);
  const observed=await panel(page).evaluate(root=>{
    const video=root.querySelector('video')!;
    type Clock={seek(ms:number):void;state():{timeMs:number}};
    const {ng}=window as unknown as {ng:{getComponent(root:Element):{controller():Clock}}};
    const player=ng.getComponent(root).controller();
    const requests:number[]=[];
    let position=0,seeking=false,handle=0;
    let pending:VideoFrameRequestCallback|undefined,atSeek:VideoFrameRequestCallback|undefined;
    Object.defineProperties(video,{
      seeking:{get:()=>seeking},
      currentTime:{get:()=>position,set:(seconds:number)=>{
        atSeek=pending;
        requests.push(seconds*1000);
        position=seconds;
        seeking=true;
      }},
    });
    video.requestVideoFrameCallback=fn=>{pending=fn;return ++handle;};
    video.cancelVideoFrameCallback=id=>{if(handle===id)pending=undefined;};
    const event=(type:string)=>video.dispatchEvent(new Event(type));
    function move(ms:number) {
      player.seek(ms);
      event('seeking');
      return atSeek;
    }
    function deliver(callback:VideoFrameRequestCallback|undefined,ms:number) {
      if(callback===pending)pending=undefined;
      callback?.(performance.now(),{mediaTime:ms/1000} as VideoFrameCallbackMetadata);
      return player.state().timeMs;
    }
    const initial=move(600);
    seeking=false;
    const correct=deliver(initial,600);
    event('seeked');
    const moving=deliver(move(1500),1500);
    seeking=false;
    event('seeked');
    const settled=player.state().timeMs;
    const mismatched=move(4100);
    seeking=false;
    const ahead=deliver(mismatched,4500);
    event('seeked');
    const old=move(900);
    const fresh=move(900);
    seeking=false;
    const superseded=deliver(old,900);
    const reverse=deliver(fresh,900);
    event('seeked');
    move(1200);
    seeking=false;
    event('seeked');
    const released=!pending;
    video.requestVideoFrameCallback=()=>{throw new DOMException('Unsupported while paused','NotSupportedError');};
    move(2050);
    seeking=false;
    event('seeked');
    const fallback=player.state().timeMs;
    return {correct,moving,settled,ahead,superseded,reverse,released,fallback,requests};
  });
  expect(observed).toEqual({
    correct:600,moving:600,settled:1500,ahead:1500,superseded:4100,reverse:900,
    released:true,fallback:2050,requests:[600,1500,4100,900,900,1200,2050],
  });
  await expect(clock(page)).toHaveText('2050');
});

test('再シーク前の登録と新しい登録への古い画像時刻を区別し、正しい後方シークは許可する',async({page})=>{
  await open(page);
  await choose(page,'video');
  await at(page,0);
  await seek(page).fill('600');
  await at(page,600);
  const observations=await panel(page).evaluate(root=>{
    const video=root.querySelector('video')!;
    const {ng}=window as unknown as {ng:{getComponent(root:Element):{controller():{state():{timeMs:number}}}}};
    const controller=ng.getComponent(root).controller();
    const time=()=>controller.state().timeMs;
    const callbacks:VideoFrameRequestCallback[]=[];
    let paused=false,seeking=false,position=.6,rate=1,ready=4;
    Object.defineProperties(video,{
      paused:{get:()=>paused},seeking:{get:()=>seeking},readyState:{get:()=>ready},currentTime:{get:()=>position},
      playbackRate:{get:()=>rate},
    });
    // Keep cancelled callbacks available for intentional late delivery.
    video.requestVideoFrameCallback=fn=>callbacks.push(fn);
    video.cancelVideoFrameCallback=()=>{};
    const event=(type:string)=>video.dispatchEvent(new Event(type));
    function move(seconds:number) {
      seeking=true;
      position=seconds;
      event('seeking');
      seeking=false;
      event('seeked');
      return time();
    }
    function deliver(fn:VideoFrameRequestCallback,mediaTime:number) {
      fn(performance.now(),{mediaTime} as VideoFrameCallbackMetadata);
      return time();
    }
    event('playing');
    const old=callbacks.at(-1)!;
    const moved=move(1.5);
    const fresh=callbacks.at(-1)!;
    if (!old || !fresh || old===fresh) throw Error('Missing post-seek video callback');
    const late=deliver(old,2.2);
    position=1.54;
    const mismatched=deliver(fresh,2.2);
    const followup=callbacks.at(-1)!;
    if(followup===fresh)throw Error('No next frame after mismatched picture');
    const next=deliver(followup,1.533);
    // A correct first picture is not proof that the decoder queue has drained.
    move(1.5);
    const first=deliver(callbacks.at(-1)!,1.5);
    position=1.54;
    const delayed=deliver(callbacks.at(-1)!,2.2);
    const resumed=deliver(callbacks.at(-1)!,1.533);
    // A gap in callback delivery can leave a stale future picture closer
    // to the native position than the last accepted picture.
    position=1.9;
    const gap=deliver(callbacks.at(-1)!,2.2);
    const recovered=deliver(callbacks.at(-1)!,1.9);
    position=1.94;
    const trailing=deliver(callbacks.at(-1)!,1.88);
    // A decoded picture can legitimately lead currentTime at display time.
    const ahead=deliver(callbacks.at(-1)!,1.96);
    rate=2;
    position=2;
    const fast=deliver(callbacks.at(-1)!,2.041);
    rate=.25;
    event('ratechange');
    const slowed=time();
    const previousPicture=deliver(callbacks.at(-1)!,2.005);
    ready=2;
    event('waiting');
    ready=4;
    event('playing');
    const played=time();
    position=2.06;
    const slow=deliver(callbacks.at(-1)!,2.064);
    const early=deliver(callbacks.at(-1)!,2.09);
    rate=1;
    const reverse=move(.9);
    position=.94;
    const afterReverse=deliver(callbacks.at(-1)!,.933);
    const successive=[.966,.999,1.032].map(t=>{
      position=t-.001;
      return deliver(callbacks.at(-1)!,t);
    });
    const previous=callbacks.at(-1)!;
    paused=true;
    event('pause');
    const pausedMove=move(.6);
    const pausedLate=deliver(previous,1.566);
    return {moved,late,mismatched,next,first,delayed,resumed,gap,recovered,trailing,
      ahead,fast,slowed,previousPicture,played,slow,early,reverse,afterReverse,successive,pausedMove,pausedLate};
  });
  expect(observations).toEqual({
    moved:1500,late:1500,mismatched:1500,next:1533,first:1500,delayed:1500,resumed:1533,
    gap:1533,recovered:1900,trailing:1900,reverse:900,afterReverse:933,pausedMove:600,pausedLate:600,
    ahead:1960,fast:2041,slowed:2041,previousPicture:2041,played:2041,slow:2064,early:2064,
    successive:[966,999,1032],
  });
  await expect(clock(page)).toHaveText('600');
});

test('媒体の明示停止だけが1回通知し、一時停止と非表示では停止位置を保持する',async({page})=>{
  await open(page);
  await choose(page,'audio');
  await at(page,0);
  const host=panel(page).locator('ui-video-player');
  const stops=await host.evaluateHandle(el=>{
    const {ng}=window as unknown as {ng:{getComponent(el:Element):{stopped:{subscribe(fn:()=>void):void}}}};
    const result={count:0};
    ng.getComponent(el).stopped.subscribe(()=>++result.count);
    return result;
  });
  await seek(page).fill('1500');
  await at(page,1500);
  for(const reason of ['pause','hidden']){
    await play(page).click();
    await expect(status(page)).toHaveAttribute('data-sync','playing');
    if(reason==='pause') await play(page).click();
    else await host.evaluate(node=>{(node as HTMLElement).hidden=true;});
    await expect(status(page)).toHaveAttribute('data-sync','paused');
    expect(Number(await clock(page).textContent())).toBeGreaterThanOrEqual(1500);
    expect(await stops.jsonValue()).toEqual({count:0});
  }
  await host.evaluate(node=>{(node as HTMLElement).hidden=false;});
  await host.getByRole('button',{name:'停止',exact:true}).click();
  await at(page,0);
  await choose(page,'off');
  await expect(host).toHaveCount(0);
  expect(await stops.jsonValue()).toEqual({count:1});
  await stops.dispose();
});
