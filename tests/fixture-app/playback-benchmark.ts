import {afterNextRender,ChangeDetectionStrategy,Component,computed,DestroyRef,inject,signal,viewChild} from '@angular/core';
import {DrawingSurface,createDrawingState,makeDrawingConnection,makeDrawingObject,
  type DrawingConnection,type DrawingKind,type DrawingObject} from '../../.ui/generated/angular/drawing';
import {drawingCanvas} from '../../.ui/generated/angular/drawing-canvas';
import {PlaybackController,type PlaybackDocument,type PlaybackTrack} from '../../.ui/generated/angular/playback';
import {projectDrawing,validatePlaybackDrawing} from '../../.ui/generated/angular/playback-drawing';

const query = new URLSearchParams(location.search);
const kinds:DrawingKind[] = ['node','rect','roundRect','ellipse','triangle','note','text','freehand','bezier','polygon'];

/** A fixed 1280×900 viewport contains every moving object. Offscreen objects remain part of the page. */
function example(total:number) {
  const count = [100,1000,10000].includes(total) ? total : 100;
  const columns = count === 100 ? 10 : 40;
  const rows = Math.ceil(count / columns);
  const objects:DrawingObject[] = [], connections:DrawingConnection[] = [], tracks:PlaybackTrack[] = [];
  const pageId = 'test', layerId = 'items';
  for (let i=0;i<count;i++) {
    const id = 'o'+i, kind = kinds[i%kinds.length];
    const text = ['node','text','note'].includes(kind) ? String(i+1) : '';
    const x = (i%columns)*118+16, y = Math.floor(i/columns)*124+30;
    const width = kind === 'roundRect' ? 137 : 76, height = 56;
    objects.push(makeDrawingObject(kind,layerId,{x,y,width,height},
      {id,name:id,text,fontSize:18,rotation:kind === 'ellipse' ? 24 : 0,strokeWidth:kind === 'text' ? 0 : 4}));
    if (i%10 === 1) connections.push(makeDrawingConnection('o'+(i-1),id,layerId,{id:'e'+i,label:'L'+i}));
    // One change per block of ten, cycling through all shape kinds. At 10k the first 1k all move.
    if (count === 10000 ? i<1000 : i%10 === Math.floor(i/10)%10) {
      tracks.push({id:'x'+i,name:id,target:id,pageId,property:'x',kind:'number',
        keys:[0,24,0,-12,0].map((offset,j)=>({timeMs:j*1500,value:x+offset}))});
    }
  }
  const drawing = createDrawingState({version:1,pages:[{
    id:pageId,name:'Page',width:columns*118+40,height:rows*124,margin:4,grid:10,
    layers:[{id:layerId,name:'Objects',visible:true,locked:false}],groups:[],objects,connections,
  }]});
  const document:PlaybackDocument = {version:1,scenes:[{id:'move',name:'Motion',durationMs:6000,tracks}]};
  validatePlaybackDrawing(document,drawing.document);
  const viewport = count === 100 ? {x:280,y:55,zoom:.6} : {x:40,y:55,zoom:.25};
  return {drawing:{...drawing,viewport},document};
}

@Component({
  selector:'playback-benchmark', standalone:true, changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[DrawingSurface],
  styles:`:host { position:fixed; inset:0; display:grid; }`,
  template:`
    <ui-drawing-surface label="同期再生の計測" [readonly]="true" [state]="projected()"
       [attr.data-time]="controller.frame().timeMs" [canvas]="canvas() ? painter : null" />
  `,
})
export class PlaybackBenchmark {
  private readonly example = example(Number(query.get('count')));
  readonly source = this.example.drawing;
  readonly controller = new PlaybackController(this.example.document);
  readonly projected = computed(()=>projectDrawing(this.source,this.controller.frame()));
  readonly painter = drawingCanvas;
  readonly canvas = signal(query.get('renderer') === 'canvas');
  readonly surface = viewChild.required(DrawingSurface);

  constructor() {
    afterNextRender(()=>{
      if (query.has('measure')) Object.defineProperty(globalThis,'__playbackDrawing',{value:this,configurable:true});
    });
    inject(DestroyRef).onDestroy(()=>{
      this.controller.destroy();
      if (query.has('measure')) Reflect.deleteProperty(globalThis,'__playbackDrawing');
    });
  }
}
