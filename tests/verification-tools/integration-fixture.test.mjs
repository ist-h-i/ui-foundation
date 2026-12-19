import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {once} from 'node:events';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';

// A real process restart, including the interval when there is no pending operation.
async function service(t) {
  const dir=await mkdtemp(join(tmpdir(),'integration-check-'));
  const actor=randomUUID();
  let processHandle,base;
  async function stop() {
    if (processHandle?.exitCode===null && !processHandle.killed) {
      const stopped=once(processHandle,'exit');
      processHandle.kill();
      await stopped;
    }
  }
  async function restart() {
    await stop();
    processHandle=spawn(process.execPath,['--input-type=module','-e',`
      import {createServer} from 'node:http';
      import {serveIntegration} from './scripts/verification/integration-fixture.mjs';
      const server=createServer(serveIntegration);
      server.listen(0,'127.0.0.1',()=>console.log(server.address().port));
    `],{env:{...process.env,UI_INTEGRATION_DIR:dir},stdio:['ignore','pipe','inherit']});
    const [port]=await once(processHandle.stdout,'data');
    base='http://127.0.0.1:'+String(port).trim()+'/fixture/integration/'+actor+'/business/';
  }
  t.after(async()=>{await stop();await rm(dir,{recursive:true,force:true});});
  await restart();
  const get=async step=>(await fetch(base+step)).json();
  const put=async(step,value)=>(await fetch(base+step,{method:'PUT',body:JSON.stringify(value)})).json();
  const issue=async(purpose='write')=>(await put('issue',{purpose})).requestId;
  const write=(id,ratio=50)=>fetch(base+'command?operation='+id,{
    method:'POST',body:JSON.stringify({action:'run',version:0,document:{order:['B','A','C'],ratio}}),
  });
  return {restart,issue,get,put,write};
}

test('allocate serially, deduplicate the same body and recover an unacknowledged commit across server restarts',async t=>{
  const {restart,issue,get,put,write}=await service(t);
  const issued=await Promise.all(Array.from({length:4},()=>issue()));
  assert.deepEqual(issued.sort(),[1,2,3,4]);
  await put('control',{fault:'disconnect'});
  await assert.rejects(()=>write(4),/fetch failed/);
  await restart();
  const metadata=await get('state');
  assert.equal(metadata.pending.operationId,4);
  assert.equal(metadata.current,null);
  const request=await issue('inspect');
  assert.equal(request,5);
  const receipt=await get('inspect?request=5&operation=4');
  assert.equal(receipt.version,1);
  assert.equal(receipt.phase,'succeeded');
  assert.equal(receipt.digest,metadata.pending.digest);
  assert.equal((await (await write(4)).json()).digest,receipt.digest);
  assert.equal((await write(4,55)).status,409);
  assert.equal((await get('summary')).effects,1);
  await put('ack',{operationId:4,digest:receipt.digest});
  await restart();
  assert.equal((await get('state')).pending,null);
  assert.equal(await issue(),6);
  assert.equal((await get('summary')).effects,1);
});

test('the server rejects stale authority, issued numbers, pending writes and stale versions independently',async t=>{
  const {issue,get,put,write}=await service(t);
  const old=await issue();
  await put('control',{permitted:false});
  await put('control',{permitted:true});
  assert.equal((await (await write(old)).json()).rejected,true);
  const stale=await issue();
  const first=await issue();
  assert.equal((await (await write(stale)).json()).rejected,true);
  const receipt=await (await write(first)).json();
  assert.equal(receipt.phase,'succeeded');
  assert.equal((await (await write(await issue())).json()).rejected,true);
  await put('ack',receipt);
  const conflict=await (await write(await issue(),70)).json();
  assert.equal(conflict.phase,'conflict');
  const summary=await get('summary');
  assert.equal(summary.effects,1);
  assert.equal(summary.document.ratio,50);
});
