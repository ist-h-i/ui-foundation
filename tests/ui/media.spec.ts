import {test,expect} from './catalog-test';import type {Page} from '@playwright/test';import AxeBuilder from '@axe-core/playwright';
import {readNativeAudioState,readNativeVideoState,readNativeCanvasSize} from './media-test-dom';
const files=(name:string,size=5,type='text/plain')=>({name,mimeType:type,buffer:Buffer.alloc(size,65)});
async function open(page:Page){await page.goto('/catalog/media');await expect(page.getByRole('heading',{name:'添付・画像・メディアの操作'})).toBeVisible();await expect.poll(()=>page.evaluate(()=>!!window.__mediaCatalog&&!!window.__mediaApplication)).toBe(true);await expect(page.getByTestId('pdf').locator('canvas')).toBeVisible();}
for(const profile of ['guided','dense'] as const){
 test(`native volume burst retains every step ${profile} playing and paused`,async({page})=>{
  await open(page);const audio=page.getByTestId('audio'),media=audio.locator('audio'),range=audio.getByLabel('音量',{exact:true});
  if(profile==='dense')await page.getByRole('button',{name:'プロファイル guided',exact:true}).click();
  await expect.poll(()=>media.evaluate(readNativeAudioState).then(state=>state.readyState)).toBeGreaterThan(0);
  await audio.getByRole('button',{name:'再生',exact:true}).click();
  for(const playback of ['playing','paused'] as const){
   if(playback==='paused')await audio.getByRole('button',{name:'停止',exact:true}).click();
   await expect.poll(()=>media.evaluate(readNativeAudioState).then(state=>state.paused)).toBe(playback==='paused');
   await range.focus();await page.keyboard.press('Home');for(let index=0;index<25;index++)await page.keyboard.press('ArrowRight');
   expect(await media.evaluate(readNativeAudioState).then(state=>state.volume)).toBe(.25);expect(await range.inputValue()).toBe('25');
   const retained=await media.evaluate(async node=>{
    if(!(node instanceof HTMLAudioElement))throw new TypeError('Expected native audio');
    // A transient rollback between two samples must also fail.
    const values=new Set([node.volume]);
    const record=()=>values.add(node.volume);
    node.addEventListener('volumechange',record);
    await new Promise(resolve=>setTimeout(resolve,1000));
    node.removeEventListener('volumechange',record);
    values.add(node.volume);
    return [...values];
   });
   expect(retained).toEqual([.25]);await expect(range).toHaveValue('25');await expect(range).toBeFocused();
   await page.keyboard.press('ArrowLeft');expect(await media.evaluate(readNativeAudioState).then(state=>state.volume)).toBe(.24);
   await page.keyboard.press('Home');expect(await media.evaluate(readNativeAudioState).then(state=>state.volume)).toBe(0);
   await page.keyboard.press('End');expect(await media.evaluate(readNativeAudioState).then(state=>state.volume)).toBe(1);await expect(range).toHaveValue('100');
   expect(await media.evaluate(readNativeAudioState).then(state=>state.paused)).toBe(playback==='paused');
  }
 });
}
test('actual Files, intake/type/size/count/drop, indeterminate/known progress, cancel/retry/id, individual failure, removal focus',async({page})=>{await open(page);const upload=page.getByTestId('upload');await upload.getByLabel('申請の添付ファイル',{exact:true}).setInputFiles([files('first.txt'),files('bad.pdf',3,'application/pdf'),files('large.txt',1001),files('next.txt')]);await expect(upload.getByText('bad.pdf: 受付形式に合いません。')).toBeVisible();await expect(upload.getByText('large.txt: 容量の上限を超えています。')).toBeVisible();await expect(upload.locator('progress')).toHaveCount(2);expect(await upload.locator('progress').first().getAttribute('value')).toBeNull();expect(await page.evaluate(()=>{const app=window.__mediaCatalog;return app.uploads().every(item=>item.file instanceof File&&item.file.size===5)})).toBe(true);await upload.getByRole('button',{name:'進捗40%'}).click();await expect(upload.locator('progress').first()).toHaveAttribute('value','40');await upload.getByRole('button',{name:'first.txtの送信を取消'}).click();await expect(upload.getByText('取消済み',{exact:false})).toBeVisible();await upload.getByRole('button',{name:'first.txtを再試行'}).click();await expect(upload.getByTestId('upload-requests')).toHaveText('3');expect(await page.evaluate(()=>{const app=window.__mediaCatalog;const item=app.uploads().find(item=>item.name==='first.txt');if(!item)throw new Error('Expected first.txt upload');return item.requestId})).toBe(3);await upload.getByRole('button',{name:'個別失敗'}).click();await expect(upload.getByText('送信先を確認して再試行してください。')).toBeVisible();await expect(upload.getByRole('button',{name:'next.txtの送信を取消'})).toBeVisible();await upload.getByRole('button',{name:'next.txtの送信を取消'}).click();await upload.getByRole('button',{name:'next.txtを削除'}).focus();await page.keyboard.press('Enter');await expect(upload.locator('.ui-media-list-status')).toBeFocused();const transfer=await page.evaluateHandle(()=>{const data=new DataTransfer();data.items.add(new File(['data'],'drop.txt',{type:'text/plain'}));return data;});await upload.locator('.ui-dropzone').dispatchEvent('drop',{dataTransfer:transfer});await expect(upload.getByText('drop.txt',{exact:true})).toBeVisible();await transfer.dispose();await upload.getByLabel('申請の添付ファイル',{exact:true}).setInputFiles([files('one-more.txt'),files('over-count.txt')]);await expect(upload.getByText('over-count.txt: 件数の上限を超えています。')).toBeVisible();await upload.getByRole('button',{name:'結果不明'}).click();await expect(upload.getByText('結果を確認できません',{exact:false})).toHaveCount(3);});
test('image alt/ratio/fit/lazy/error/recovery; viewer actual modal focus, zoom/rotate/navigation/close; profile state retained',async({page})=>{await open(page);const image=page.getByTestId('image');await expect(image.locator('ui-image img').first()).toHaveAttribute('alt','申請画像');await expect(image.locator('ui-image img').first()).toHaveAttribute('loading','lazy');expect(await image.locator('ui-image img').first().evaluate(node=>getComputedStyle(node).objectFit)).toBe('cover');await image.getByRole('button',{name:'画像取得失敗・復旧'}).click();await expect(image.getByText('申請画像を取得できません。')).toBeVisible();await image.getByRole('button',{name:'画像取得失敗・復旧'}).click();await expect(image.locator('ui-image img').first()).toBeVisible();await image.getByRole('button',{name:'画像ビューアーを開く'}).click();const dialog=page.locator('dialog:modal');await expect(dialog).toBeVisible();await dialog.getByLabel('拡大率',{exact:true}).focus();await page.keyboard.press('End');await dialog.getByRole('button',{name:'右へ90度回転'}).click();await expect(dialog.getByRole('status').first()).toContainText('400% · 90度');await dialog.getByRole('button',{name:'次の画像'}).click();await expect(dialog.getByRole('img',{name:'青い写真'})).toBeVisible();await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await expect(page.locator('#viewer-trigger')).toBeFocused();const sourceHandle=await image.locator('ui-image img').first().elementHandle();await page.getByRole('button',{name:'プロファイル guided'}).click();expect(await sourceHandle!.evaluate(node=>node===document.querySelector('[data-testid=image] ui-image img'))).toBe(true);});
test('carousel interval/navigation/pages/focus/hidden/disabled/reduced-motion stop and disposal',async({page})=>{await open(page);await page.clock.install();const gallery=page.getByTestId('gallery');await gallery.getByRole('button',{name:'自動送りを開始'}).click();await page.mouse.move(0,0);await expect(gallery.getByRole('button',{name:'自動送りを停止'})).toBeVisible();await page.clock.runFor(400);await expect(gallery.getByRole('img',{name:'青い写真'})).toBeVisible();await gallery.getByRole('button',{name:'次へ',exact:true}).focus();await expect(gallery.getByRole('button',{name:'自動送りを開始'})).toBeVisible();await page.clock.runFor(800);await expect(gallery.getByRole('img',{name:'青い写真'})).toBeVisible();await gallery.getByRole('button',{name:'次へ',exact:true}).click();await expect(gallery.getByRole('img',{name:'緑の写真'})).toBeVisible();await gallery.getByRole('button',{name:'画像1を表示: 赤い写真'}).click();await expect(gallery.getByRole('img',{name:'赤い写真'})).toBeVisible();await gallery.getByRole('button',{name:'自動送りを開始'}).click();await page.mouse.move(0,0);await page.getByRole('button',{name:'媒体を表示・非表示'}).click();await expect(gallery).toBeHidden();await page.clock.runFor(900);await page.getByRole('button',{name:'媒体を表示・非表示'}).click();await expect(gallery.getByRole('img',{name:'赤い写真'})).toBeVisible();await page.emulateMedia({reducedMotion:'reduce'});await expect(gallery.getByRole('button',{name:'自動送りを開始'})).toBeVisible();await gallery.getByRole('button',{name:'外部自動送り切替'}).click();await page.clock.runFor(900);await expect(gallery.getByRole('img',{name:'赤い写真'})).toBeVisible();await page.getByRole('button',{name:'媒体を生成・破棄'}).click();await expect(gallery).toHaveCount(0);await page.clock.runFor(1000);});
test('image compare native keyboard/boundary endpoints, direction and RTL',async({page})=>{await open(page);const compare=page.getByTestId('compare'),range=compare.getByRole('slider');await range.focus();await page.keyboard.press('End');await expect(range).toHaveValue('100');expect(await compare.locator('img').last().evaluate(node=>getComputedStyle(node).clipPath)).toBe('inset(0px 0% 0px 0px)');await page.keyboard.press('Home');await expect(range).toHaveValue('0');await compare.getByRole('button',{name:'比較方向を変更'}).click();await expect(compare.locator('.ui-image-compare-line')).toHaveAttribute('data-direction','vertical');await page.getByRole('button',{name:'RTL false'}).click();await expect(page.locator('main')).toHaveAttribute('dir','rtl');await range.focus();await page.keyboard.press('End');await expect(range).toHaveValue('100');await page.keyboard.press('ArrowLeft');await expect(range).toHaveValue('99');await compare.getByRole('button',{name:'比較方向を変更'}).click();await expect(compare.locator('.ui-image-compare-line')).toHaveAttribute('data-direction','horizontal');const geometry=await compare.locator('.ui-image-compare-line').evaluate(line=>{const frame=line.parentElement!.getBoundingClientRect(),bounds=line.getBoundingClientRect();return {position:100*(bounds.left-frame.left)/frame.width,direction:getComputedStyle(line.parentElement!.parentElement!.parentElement!.querySelector('input[type=range]')!).direction};});expect(geometry.direction).toBe('ltr');expect(geometry.position).toBeCloseTo(99,0);});
test('crop actual image, geometry/aspect/rotation/confirmation Blob pixels and source coordinates',async({page})=>{await open(page);const bytes=await page.evaluate(()=>{const canvas=document.createElement('canvas');canvas.width=200;canvas.height=100;const context=canvas.getContext('2d')!;context.fillStyle='red';context.fillRect(0,0,100,100);context.fillStyle='blue';context.fillRect(100,0,100,100);return canvas.toDataURL().split(',')[1]!;});const crop=page.getByTestId('crop');await crop.getByLabel('切抜くファイル').setInputFiles({name:'two-colors.png',mimeType:'image/png',buffer:Buffer.from(bytes,'base64')});await expect(crop.getByRole('button',{name:'切抜きを確定'})).toBeEnabled();const displayed=await crop.locator('ui-image-cropper canvas').evaluate(readNativeCanvasSize);await crop.getByRole('combobox',{name:'比率',exact:true}).selectOption('1');await expect(crop.getByLabel('高さ',{exact:true})).toBeDisabled();await crop.getByLabel('X',{exact:true}).fill('0');await crop.getByLabel('X',{exact:true}).press('Tab');await crop.getByLabel('Y',{exact:true}).fill('0');await crop.getByLabel('Y',{exact:true}).press('Tab');await crop.getByLabel('幅',{exact:true}).fill(String(displayed.height));await crop.getByLabel('幅',{exact:true}).press('Tab');await crop.getByRole('button',{name:'切抜きを確定'}).click();await expect(crop.getByTestId('crop-size')).toContainText('100×100');const result=await page.evaluate(async()=>{const output=window.__mediaCatalog.cropOutput();if(!output)throw new Error('Expected confirmed crop output');const bitmap=await createImageBitmap(output.blob),canvas=document.createElement('canvas');canvas.width=bitmap.width;canvas.height=bitmap.height;const context=canvas.getContext('2d')!;context.drawImage(bitmap,0,0);const pixel=Array.from(context.getImageData(30,30,1,1).data);return {type:output.blob.type,size:output.blob.size,width:bitmap.width,height:bitmap.height,bounds:output.sourceBounds,pixel};});expect(result.type).toBe('image/png');expect(result.size).toBeGreaterThan(0);expect(result.bounds).toEqual({x1:0,y1:0,x2:100,y2:100});expect(result.pixel).toEqual([255,0,0,255]);await crop.getByRole('button',{name:'右へ90度回転'}).click();await expect(crop.locator('ui-image-cropper [role=status]').first()).toContainText('回転 90度');await crop.getByRole('button',{name:'切抜きを確定'}).click();await expect(crop.getByTestId('crop-size')).toContainText('回転90');});
test('PDF.js actual worker rendering pages/zoom/rapid updates/download/error/recovery',async({page})=>{await open(page);const pdf=page.getByTestId('pdf');await pdf.getByText('ページの文字',{exact:true}).click();await expect(pdf.locator('.ui-pdf-text')).toContainText('First PDF page');const oldSize=await pdf.locator('canvas').evaluate(readNativeCanvasSize);await pdf.getByRole('combobox',{name:'拡大率',exact:true}).selectOption('2');await expect(pdf.getByRole('status')).toContainText('ページを表示しました');await expect.poll(()=>pdf.locator('canvas').evaluate(readNativeCanvasSize).then(size=>size.width)).toBe(oldSize.width*2);await pdf.getByRole('button',{name:'次のページ'}).click();await expect(pdf.locator('.ui-pdf-text')).toContainText('Second PDF page');await pdf.getByLabel('ページ',{exact:true}).fill('1');await pdf.getByLabel('ページ',{exact:true}).press('Tab');await expect(pdf.locator('.ui-pdf-text')).toContainText('First PDF page');await pdf.getByRole('combobox',{name:'拡大率',exact:true}).selectOption('3');await pdf.getByRole('combobox',{name:'拡大率',exact:true}).selectOption('1');await expect.poll(()=>pdf.locator('canvas').evaluate(readNativeCanvasSize).then(size=>size.width)).toBe(oldSize.width);const downloaded=page.waitForEvent('download');await pdf.getByRole('button',{name:'PDFをダウンロード'}).click();const download=await downloaded;expect(download.suggestedFilename()).toBe('document.pdf');expect(await download.failure()).toBeNull();await pdf.getByRole('button',{name:'PDF表示対象を変更'}).click();await expect(pdf.getByText(/PDFを読み込めません/)).toBeVisible();await pdf.getByRole('button',{name:'PDF表示対象を変更'}).click();await expect(pdf.locator('canvas')).toBeVisible();});
test('actual QR/Barcode encoding independently decodes raster; data change/error recovery',async({page})=>{await open(page);const codes=page.getByTestId('codes');await expect(codes.locator('ui-qr-code canvas')).toBeVisible();await expect.poll(()=>codes.locator('ui-qr-code canvas').evaluate(node=>{if(!(node instanceof HTMLCanvasElement))throw new TypeError('Expected a native canvas element');try{return window.__mediaDecodeCanvas(node)}catch{return null}})).toBe('UI123456');await expect.poll(()=>codes.locator('ui-barcode canvas').evaluate(node=>{if(!(node instanceof HTMLCanvasElement))throw new TypeError('Expected a native canvas element');try{return window.__mediaDecodeCanvas(node,'code128')}catch{return null}})).toBe('UI123456');await codes.getByLabel('コード内容').fill('https://example.invalid/application/007');await expect.poll(()=>codes.locator('ui-qr-code canvas').evaluate(node=>{if(!(node instanceof HTMLCanvasElement))throw new TypeError('Expected a native canvas element');try{return window.__mediaDecodeCanvas(node)}catch{return null}})).toBe('https://example.invalid/application/007');await codes.getByLabel('コード内容').fill('');await expect(codes.getByText(/QRコードを作成できません/)).toBeVisible();await codes.getByLabel('コード内容').fill('復旧123');await expect.poll(()=>codes.locator('ui-qr-code canvas').evaluate(node=>{if(!(node instanceof HTMLCanvasElement))throw new TypeError('Expected a native canvas element');try{return window.__mediaDecodeCanvas(node)}catch{return null}})).toBe('復旧123');});
test('native audio playback/stop/volume/rate/caption/hidden/disabled and actual generated video/fullscreen',async({page})=>{await open(page);const audio=page.getByTestId('audio');await expect.poll(()=>audio.locator('audio').evaluate(readNativeAudioState).then(media=>media.readyState)).toBeGreaterThan(0);await audio.getByRole('button',{name:'再生',exact:true}).click();await expect.poll(()=>audio.locator('audio').evaluate(readNativeAudioState).then(media=>media.paused)).toBe(false);// The burst matrix covers Home and 25 native key steps. Here check that speed and caption changes preserve the volume.
  const volume=audio.getByLabel('音量',{exact:true});
  await volume.press('Home');await page.keyboard.press('ArrowRight');
  expect(await audio.locator('audio').evaluate(readNativeAudioState).then(state=>state.volume)).toBe(.01);
  await audio.getByRole('combobox',{name:'再生速度',exact:true}).selectOption('1.5');expect(await audio.locator('audio').evaluate(readNativeAudioState).then(media=>media.playbackRate)).toBe(1.5);await audio.getByRole('combobox',{name:'字幕',exact:true}).selectOption('ja');await expect.poll(()=>audio.locator('audio').evaluate(readNativeAudioState).then(media=>media.modes[0])).toBe('showing');
  await expect(volume).toHaveValue('1');
  expect(await audio.locator('audio').evaluate(readNativeAudioState).then(state=>state.volume)).toBe(.01);
  await audio.getByRole('button',{name:'停止',exact:true}).click();await expect.poll(()=>audio.locator('audio').evaluate(readNativeAudioState).then(media=>media.currentTime)).toBe(0);await audio.getByRole('button',{name:'再生',exact:true}).click();await page.getByRole('button',{name:'媒体を表示・非表示'}).click();await expect.poll(()=>audio.locator('audio').evaluate(readNativeAudioState).then(media=>media.paused)).toBe(true);await page.getByRole('button',{name:'媒体を表示・非表示'}).click();await audio.getByRole('button',{name:'再生',exact:true}).click();await page.getByRole('button',{name:'無効 false'}).click();await expect.poll(()=>audio.locator('audio').evaluate(readNativeAudioState).then(media=>media.paused)).toBe(true);await expect(audio.getByRole('button',{name:'再生',exact:true})).toBeDisabled();expect(await audio.locator('audio').evaluate(readNativeAudioState).then(media=>media.controls)).toBe(false);await page.getByRole('button',{name:'無効 true'}).click();const encoded=await page.evaluate(async()=>{const canvas=document.createElement('canvas');canvas.width=100;canvas.height=80;const context=canvas.getContext('2d')!,stream=canvas.captureStream(10),recorder=new MediaRecorder(stream,{mimeType:'video/webm'}),chunks:Blob[]=[];recorder.ondataavailable=event=>chunks.push(event.data);const result=new Promise<string>(resolve=>{recorder.onstop=async()=>{stream.getTracks().forEach(track=>track.stop());const blob=new Blob(chunks,{type:'video/webm'}),reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]!);reader.readAsDataURL(blob);};});recorder.start();context.fillStyle='blue';context.fillRect(0,0,100,80);await new Promise(resolve=>setTimeout(resolve,350));recorder.stop();return result;});const video=page.getByTestId('video');await video.getByLabel('動画ファイル').setInputFiles({name:'generated.webm',mimeType:'video/webm',buffer:Buffer.from(encoded,'base64')});await expect(video.locator('video')).toHaveAttribute('src',/^blob:/);await expect.poll(()=>video.locator('video').evaluate(readNativeVideoState).then(media=>media.readyState)).toBeGreaterThan(0);await video.getByRole('button',{name:'再生',exact:true}).click();await expect.poll(()=>video.locator('video').evaluate(readNativeVideoState).then(media=>media.videoWidth)).toBe(100);await video.getByRole('combobox',{name:'字幕',exact:true}).selectOption('ja');await video.getByRole('button',{name:'全画面',exact:true}).click();await expect.poll(()=>page.evaluate(()=>document.fullscreenElement?.localName)).toBe('ui-video-player');await page.evaluate(()=>document.exitFullscreen());});
test('guided/dense, 320px 200% text, RTL semantic styles, keyboard and axe',async({page})=>{
 await open(page);
 await page.setViewportSize({width:320,height:900});
 await page.evaluate(()=>document.documentElement.style.fontSize='200%');
 await page.getByRole('button',{name:/RTL /}).press('Enter');
 for(const profile of ['guided','dense']){
  if(profile==='dense')await page.getByRole('button',{name:'プロファイル guided'}).press('Enter');
  await page.locator('main[data-ui-profile="'+profile+'"][dir="rtl"]').waitFor();
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const results=await new AxeBuilder({page}).include('main').analyze();
  expect(results.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>node.target)}))).toEqual([]);
  await page.screenshot({path:'evidence/media-'+profile+'-320-200-rtl.png',fullPage:true});
 }
});

test('only explicit stop notifies a controlling host', async ({page}) => {
  await open(page);
  const audio = page.getByTestId('audio');
  const media = audio.locator('audio');
  const stops = audio.getByTestId('explicit-stops');
  await expect.poll(() => media.evaluate(readNativeAudioState).then(state => state.readyState)).toBeGreaterThan(0);
  await audio.getByRole('button', {name: '再生', exact: true}).click();
  await expect.poll(() => media.evaluate(readNativeAudioState).then(state => state.paused)).toBe(false);
  await audio.getByRole('button', {name: '一時停止', exact: true}).click();
  await expect.poll(() => media.evaluate(readNativeAudioState).then(state => state.paused)).toBe(true);
  await expect(stops).toHaveText('0');
  await audio.getByRole('button', {name: '再生', exact: true}).click();
  await expect.poll(() => media.evaluate(readNativeAudioState).then(state => state.paused)).toBe(false);
  await page.getByRole('button', {name: '媒体を表示・非表示'}).click();
  await expect.poll(() => media.evaluate(readNativeAudioState).then(state => state.paused)).toBe(true);
  await page.getByRole('button', {name: '媒体を表示・非表示'}).click();
  await expect(stops).toHaveText('0');
  await audio.getByRole('button', {name: '停止', exact: true}).focus();
  await page.keyboard.press('Enter');
  await expect(stops).toHaveText('1');
  await expect.poll(() => media.evaluate(readNativeAudioState).then(state => state.currentTime)).toBe(0);
  await page.getByRole('button', {name: '無効 false'}).click();
  await expect(audio.getByRole('button', {name: '停止', exact: true})).toBeDisabled();
  await page.evaluate(() => window.__mediaCatalog.audioPlayer()?.stop());
  await expect(stops).toHaveText('1');
});

test('stop() emits stopped before the reset playback state in the same call', async ({page}) => {
  await open(page);
  const audio = page.getByTestId('audio');
  const media = audio.locator('audio');
  await audio.getByRole('button', {name: '再生', exact: true}).click();
  await expect.poll(() => media.evaluate(readNativeAudioState).then(state => state.currentTime)).toBeGreaterThan(0);

  const events = await media.evaluate(element => {
    const player = window.__mediaCatalog.audioPlayer();
    if (!player || !(element instanceof HTMLAudioElement)) throw new Error('Expected the audio player');
    const trace: {event: string; playing: boolean; currentTime: number}[] = [];
    const stopped = player.stopped.subscribe(() => {
      trace.push({event: 'stopped', playing: !element.paused, currentTime: element.currentTime});
    });
    const state = player.stateChange.subscribe(({playing, currentTime}) => {
      trace.push({event: 'stateChange', playing, currentTime});
    });
    try {
      player.stop();
    } finally {
      // Later native pause/timeupdate events must not satisfy the ordering assertion.
      stopped.unsubscribe();
      state.unsubscribe();
    }
    return trace;
  });
  expect(events).toEqual([
    {event: 'stopped', playing: false, currentTime: 0},
    {event: 'stateChange', playing: false, currentTime: 0},
  ]);
});
