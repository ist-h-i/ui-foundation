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
  await panel(page).locator('summary').filter({hasText:'動画・音声に合わせる'}).click();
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
  for(const ms of [5600,1800]) {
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
  await panel(page).locator('summary').filter({hasText:'動画・音声に合わせる'}).click();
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
