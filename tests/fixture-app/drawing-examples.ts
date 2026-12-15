import {createDrawingState,makeDrawingConnection,makeDrawingObject,newDrawingPage,
  type DrawingConnection,type DrawingKind,type DrawingObject,type DrawingPage} from '../../.ui/generated/angular/drawing-model';

export const examples={
  network:['ネットワーク構成図','Network map'], board:['アイデアボード','Idea board'],
  form:['申請用紙','Request form'], layout:['画面レイアウト','Screen layout'], flow:['承認フロー','Review flow'],
};
export type Example=keyof typeof examples;

export function drawingExample(example:Example,count=0,mixed=true){
  const objects:DrawingObject[]=[],connections:DrawingConnection[]=[];
  const layerId='network';
  let page:DrawingPage={...newDrawingPage(examples[example][0]),objects,connections,
    layers:[{id:layerId,visible:true,locked:false,name:example==='network'?'機器':'レイヤー 1'}]};
  function add(kind:DrawingKind,id:string,text:string,x:number,y:number,width:number,height:number,changes:Partial<DrawingObject>={}){
    objects.push(makeDrawingObject(kind,layerId,{x,y,width,height},{id,name:text||id,text,fontSize:20,...changes}));
  }
  function edge(from:string,to:string,label='',changes:Partial<DrawingConnection>={}){
    connections.push(makeDrawingConnection(from,to,layerId,{id:from+'-'+to,label,...changes}));
  }
  function heading(text:string, x=64,y=38,w=620){
    add('text','title',text,x,y,w,54,{align:'left',fontSize:32});
  }
  const mint={fill:'#d8f6ee',stroke:'#24725d'},blue={fill:'#dfebff',stroke:'#3466cf'};
  const sand={fill:'#fff1ce',stroke:'#98651f'},paper={fill:'#ffffff',stroke:'#bbc8d9'};
  if(count){
    const cols=Math.ceil(Math.sqrt(count*1.5)),rows=Math.ceil(count/cols);
    const kinds:DrawingKind[]=['node','rect','roundRect','ellipse','triangle','note','text','freehand','bezier','polygon'];
    page={...page,width:cols*135+80,height:rows*100+80};
    for(let i=0;i<count;i++){
      const kind=mixed?kinds[i%kinds.length]:'rect',name='obj-'+i;
      const text=mixed&&['node','text','note'].includes(kind)?'No. '+(i+1):'';
      add(kind,name,text,i%cols*135+40,Math.floor(i/cols)*100+40, mixed&&i%10===1?147:105,64,
        {name,fontSize:14,rotation:mixed&&i%10===2?24:0});
      if(mixed&&i%10===3)edge('obj-'+(i-3),name,'L'+i);
    }
  }else if(example==='network'){
    heading('本社ネットワーク');
    add('text','region','東京オフィス　 /　 3F',64,95,418,32,{align:'left',fontSize:18});
    add('node','router','ルーター',130,225,148,88,blue);
    add('node','switch','スイッチ',425,225,148,88,mint);
    add('node','server','ファイルサーバー',716,115,212,88,blue);
    add('node','pc','業務端末',716,225,212,88,blue);
    add('node','access','無線 AP',716,350,212,88,sand);
    add('node','guest','ゲスト端末',425,445,148,88,sand);
    edge('router','switch','1 Gbps');
    edge('switch','server','LAN 1',{start:'top',end:'left'});
    edge('switch','pc','LAN 2');
    edge('switch','access','LAN 3',{start:'bottom',end:'left'});
    edge('access','guest','Wi-Fi',{start:'bottom',end:'right'});
  }else if(example==='board'){
    heading('次のリリースで試すこと');
    add('note','first','はじめての操作を\n短くする',110,163,210,196,{...sand,rotation:-5,fontSize:22});
    add('note','second','選択したまま\n比較する',391,188,210,196,{...mint,rotation:3,fontSize:22});
    add('note','third','試した結果を\n記録する',683,158,210,196,{...blue,rotation:-3,fontSize:22});
    add('freehand','underline','',107,390,206,23,{points:[{x:0,y:.6},{x:.18,y:0},{x:.58,y:.4},{x:1,y:.2}],strokeWidth:5});
    add('bezier','curve','',255,397,400,105,{strokeWidth:4});
    add('arrow','next','',642,420,106,18,{rotation:-30,strokeWidth:4});
  }else if(example==='form'){
    page={...page,width:210*96/25.4,height:297*96/25.4,margin:16*96/25.4,grid:5*96/25.4};
    heading('備品購入申請書',70,75);
    const fields=['申請日','申請者','所属部署','品名','数量','金額','使用目的'];
    fields.forEach((text,i)=>{
      const y=194+i*84,h=i===6?210:84;
      add('rect','key-'+i,text,70,y,165,h,blue);
      add('rect','value-'+i,'',235,y,490,h,paper);
    });
    add('line','rule','',70,960,655,1);
    add('text','signature','承認者　　　　　　　　　　　印',365,984,360,52);
  }else if(example==='layout'){
    heading('プロジェクト一覧');
    const groups=[{id:'active'},{id:'complete'}];
    page={...page,groups};
    groups.forEach(({id:groupId},i)=>{
      const x=67+i*445;
      add('roundRect','panel-'+i,'',x,146,415,330,{...paper,groupId});
      add('text','label-'+i,i?'完了':'進行中',x+27,173,230,46,{align:'left',fontSize:25,groupId});
      add('text','count-'+i,i?'18 件':'6 件',x+27,233,240,90,{fontSize:52,align:'left',groupId});
      add('roundRect','button-'+i,'一覧を表示',x+27,367,361,70,{...i?mint:blue,groupId});
    });
  }else{
    heading('購入の承認フロー');
    add('node','request','申請',69,263,151,74,blue);
    add('node','review','内容を確認',337,263,170,74,sand);
    add('node','ok','発注',704,147,166,74,mint);
    add('node','revise','修正',704,365,166,74,blue);
    edge('request','review','提出');
    edge('review','ok','承認',{start:'top',end:'left'});
    edge('review','revise','差し戻し',{start:'right',end:'left'});
    edge('revise','request','再申請',{start:'bottom',end:'bottom',route:'curve'});
  }
  return createDrawingState({version:1,pages:[page]});
}
