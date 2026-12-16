// Rebuild the local calibration film with Playwright's own FFmpeg binary.
// node scripts/verification/playback-media-source.mjs /path/to/ffmpeg /new/path/playback-link.webm
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {chromium} from 'playwright';

const [ffmpeg, destination] = process.argv.slice(2);
if (!ffmpeg || !destination) throw Error('Expected ffmpeg and a new .webm destination.');
const browser = await chromium.launch({channel:'chromium'});
try {
  const page = await browser.newPage();
  const images = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 144;
    const ctx = canvas.getContext('2d');
    const frames = [];
    const ink = '#173c62';
    const paper = '#f0f6fb';
    const blue = '#145db8';
    const mint = '#0a756f';

    function box(x,y,w,h,r,fill) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.roundRect(x,y,w,h,r);
      ctx.fill();
    }
    for (let i = 0; i < 240; ++i) {
      const x = 48 + 384*i/240;
      box(0,0,480,144,0,paper);
      box(0,0,480,32,0,ink);
      // Byte in the first eight squares, then white and dark calibration cells.
      for (let bit = 0; bit < 10; ++bit) {
        box(16 + 14*bit,10,12,12,2,bit === 8 || (i & (1 << bit)) ? 'white' : '#415572');
      }
      ctx.font = 'bold 16px monospace';
      ctx.fillStyle = 'white';
      ctx.textAlign = 'right';
      ctx.fillText(String(Math.floor(i/30)) + ' s   ' + String(i).padStart(3,'0') + ' / 240',464,22);
      box(48,82,384,4,2,'#b3cedf');
      box(48,82,x-48,4,2,blue);
      for (const at of [48,240,432]) {
        const color = at === 48 || x>=at ? mint : ink;
        box(at-26,58,52,52,13,color);
        if (at === 240) {
          for (const y of [70,88]) {
            box(at-17,y,34,11,3,'white');
            box(at+6,y+3,6,5,2,color);
          }
        } else {
          box(at-17,69,34,23,4,'white');
          box(at-14,72,28,17,2,color);
          box(at-3,92,6,7,0,'white');
          box(at-10,97,20,3,1,'white');
        }
      }
      ctx.fillStyle = 'white';
      ctx.beginPath();ctx.arc(x,84,10,0,Math.PI*2);ctx.fill();
      ctx.fillStyle = '#c33e22';
      ctx.beginPath();ctx.arc(x,84,7,0,Math.PI*2);ctx.fill();
      box(16,128,448,5,3,'#c9deec');
      box(16,128,448*(i+1)/240,5,3,blue);
      frames.push(canvas.toDataURL('image/jpeg', 0.94).split(',')[1]);
    }
    return frames;
  });
  const task = spawn(ffmpeg, ['-hide_banner','-loglevel','error','-n','-f','image2pipe',
    '-framerate','30','-vcodec','mjpeg','-i','pipe:0','-an','-c:v','libvpx','-g','15',
    '-b:v','280k','-pix_fmt','yuv420p','-threads','1','-f','webm',destination],{stdio:['pipe','ignore','inherit']});
  task.stdin.on('error', e=>{if (e.code !== 'EPIPE') throw e;});
  task.stdin.end(Buffer.concat(images.map(frame=>Buffer.from(frame,'base64'))));
  const [code] = await once(task,'exit');
  if (code !== 0) throw Error('FFmpeg exited with code ' + code);
} finally {
  await browser.close();
}
