// Loopback-only test service. Each editor gets a separate namespace and operation journal.
const records=new Map();
export async function serveDrawing(request,response){
  const url=new URL(request.url,'http://localhost');
  const [, , ,key,operation]=url.pathname.split('/');
  const reply=(status,value)=>response.writeHead(status,{'content-type':'application/json','cache-control':'no-store'}).end(JSON.stringify(value));
  if(!key||!/^[0-9]+$/.test(operation))return reply(400,{});
  if(!records.has(key)){
    if(records.size>=64)records.delete(records.keys().next().value);
    records.set(key,{version:0,document:null,journal:new Map()});
  }
  const record=records.get(key);
  if(request.method==='GET'){
    if(operation==='0')return reply(200,{version:record.version,document:record.document});
    return record.journal.has(operation)?reply(200,record.journal.get(operation)):reply(404,{});
  }
  if(request.method!=='POST'||operation==='0')return reply(405,{});
  let input='';
  request.setEncoding('utf8');
  for await(const chunk of request){
    input+=chunk;
    if(input.length>32*1024*1024)return reply(413,{});
  }
  const {version,document}=JSON.parse(input);
  const mode=url.searchParams.get('mode');
  if(!record.journal.has(operation)){
    if(mode==='conflict'){
      record.document=document.playback?document:{...document,pages:document.pages.map(page=>({...page,name:'共有版'}))};
      record.version++;
    }
    const phase=version!==record.version?'conflict':mode==='fail'?'failed':'succeeded';
    if(phase==='succeeded'){
      record.version++;
      record.document=document;
    }
    record.journal.set(operation,{key,operationId:Number(operation),version:record.version,phase});
  }
  if(mode==='lost')return reply(200,{});
  if(mode==='slow')await new Promise(resolve=>setTimeout(resolve,900));
  return reply(200,record.journal.get(operation));
}
