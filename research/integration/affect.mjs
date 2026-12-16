// Only public components. Downloads remain in this private experiment, including the original license.
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
const pin='2ade127c5eaf36fa367a3e9353037c1b9f2a736c';
const files={
  'LICENSE':'3b02a57acfb985557a9a8244a0e84d8765c10ad4892ab6345c66fd688d998a14',
  'components/tool-call-card.tsx':'6bb552abe963f414e0cba767f5623bc4ac81b0272b8f6b6fafa6197ec4743385',
  'components/decision-inbox.tsx':'2ace7c51a22611b4ef581a8d5598973e75ee25b616a1f83a8900aa410a2d32fe',
};
await mkdir('vendor/affectui/components',{recursive:true});
for (const [path,hash] of Object.entries(files)){
  const target='vendor/affectui/'+path;
  let data;
  if (process.argv[2]) data=await readFile(join(process.argv[2],path));
  else {
    const response=await fetch('https://raw.githubusercontent.com/flohoeller/affectui/'+pin+'/'+path);
    if(!response.ok)throw Error(path+': '+response.status);
    data=Buffer.from(await response.arrayBuffer());
  }
  if(createHash('sha256').update(data).digest('hex')!==hash)throw Error('affectUI integrity: '+path);
  await writeFile(target,data);
  console.log(path,hash);
}
