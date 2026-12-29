import {test} from 'node:test';import assert from 'node:assert/strict';
import {chartOptions} from '../../.ui/generated/angular/chart-options';
import {chartLocaleProblem} from '../../.ui/generated/angular/specialist-model';
import type {SpecialistTheme} from '../../.ui/generated/angular/specialist-browser';
const theme:SpecialistTheme={text:'#000',muted:'#555',surface:'#fff',background:'#eee',border:'#999',action:'#00f',onAction:'#fff',success:'#080',danger:'#900',focus:'#00f',font:'sans-serif',codeFont:'monospace',fontSize:16,controlSize:44,gap:8,radius:4,borderWidth:1,mapRegionOpacity:.25,reducedMotion:true};
const series=[{id:'a',label:'App label',points:[{id:'p',label:'Unmodified data',value:1234.5}]}];
test('chart numeric view format reaches axes and gauge without converting application points or labels',()=>{
 const presentation={locale:'de-DE',timeZone:null,numberOptions:{minimumFractionDigits:2,maximumFractionDigits:2},dateTimeOptions:{}};
 const options=chartOptions('bar',series,{label:'App X',type:'category'},{label:'App Y',type:'value'},true,null,theme,false,[],presentation) as any;
 assert.equal(options.yAxis.axisLabel.formatter(1234.5),'1.234,50');assert.equal(options.xAxis.axisLabel.formatter,undefined);assert.equal(options.xAxis.name,'App X');assert.equal((options.series as any[])[0].data[0].value,1234.5);assert.equal(series[0].points[0].value,1234.5);
 const gauge=chartOptions('gauge',series,{label:'X',type:'category'},{label:'Y',type:'value'},false,null,theme,false,[],presentation) as any;
 assert.equal(gauge.series[0].detail.formatter(1234.5),'1.234,50');
});
test('chart time formatter requires explicit zone and uses app date options rather than host timezone',()=>{
 const presentation={locale:'en-US',timeZone:'UTC',numberOptions:{},dateTimeOptions:{hour:'2-digit' as const,minute:'2-digit' as const,hourCycle:'h23' as const}};
 const options=chartOptions('line',series,{label:'Clock',type:'time'},{label:'Y',type:'value'},false,null,theme,false,[],presentation) as any;
 assert.equal(options.xAxis.axisLabel.formatter(Date.parse('2026-10-06T01:00:00Z')),'01:00');assert.equal(chartLocaleProblem('en-US',null,{},presentation.dateTimeOptions,true),'時間軸のタイムゾーンを明示してください。');assert.equal(chartLocaleProblem('en-US',null,{},presentation.dateTimeOptions,false),null);assert.match(chartLocaleProblem('bad_locale','UTC',{},presentation.dateTimeOptions,true)!,/書式/);assert.match(chartLocaleProblem('en-US','UTC',{}, {timeZone:'Asia/Tokyo'},true)!,/独立/);
});
test('each chart axis keeps its own numeric or time presentation',()=>{
 const presentation={locale:'en-US',timeZone:'UTC',numberOptions:{minimumFractionDigits:2,maximumFractionDigits:2},dateTimeOptions:{hour:'2-digit' as const,minute:'2-digit' as const,hourCycle:'h23' as const}};
 const options=chartOptions('scatter',series,{label:'Amount',type:'value'},{label:'Clock',type:'time'},false,null,theme,false,[],presentation) as any;
 assert.equal(options.xAxis.axisLabel.formatter(1234.5),'1,234.50');
 assert.equal(options.yAxis.axisLabel.formatter(Date.parse('2026-10-06T01:00:00Z')),'01:00');
});
test('time labels switch rows as an axis even when adjacent clock digits have different widths', () => {
 const presentation = {
   locale:'ja-JP', timeZone:'UTC', numberOptions:{},
   dateTimeOptions:{year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hourCycle:'h23'} as const,
 };
 const earlier = Date.UTC(2026,9,6,10), later = Date.UTC(2026,9,6,11);
 const points = [{id:'before',label:'Before',x:earlier,value:1},{id:'after',label:'After',x:later,value:2}];
 const render = (width: number) => {
   const geometry = {width, lineHeight:28, measureText:(text:string)=>text.endsWith('10:00') ? 300 : 280};
   const options = chartOptions('line', [{id:'clock',label:'Clock',points}],
     {label:'Time',type:'time'}, {label:'Value',type:'value'}, false,null,theme,false,[],presentation,geometry) as any;
   return points.map(p=>options.xAxis.axisLabel.formatter(p.x));
 };
 const full = new Intl.DateTimeFormat(presentation.locale,{...presentation.dateTimeOptions,timeZone:'UTC'});
 assert.deepEqual(render(301), points.map(p=>full.format(p.x)));
 const small = render(288);
 assert.deepEqual(small.map(label=>label.split('\n').at(-1)), ['10:00','11:00']);
 assert.deepEqual(small.map(label=>label.replace('\n',' ')),render(301));
});

test('time ticks follow visible coordinates and measure the calendar between the endpoints', () => {
 const from = Date.UTC(2026,4,1), to = Date.UTC(2027,4,1), mid = (from + to) / 2;
 const presentation = {locale:'en-US', timeZone:'UTC', numberOptions:{}, dateTimeOptions:{
   year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit', hourCycle:'h23',
 } as const};
 const items = [
   {id:'hidden',label:'Other',points:[{id:'z',label:'Outside',x:0,y:0,value:1}]},
   {id:'shown',label:'Selected',points:[
     {id:'a',label:'First',x:to,y:from,value:3},{id:'b',label:'Last',x:from,y:to,value:0},
     {id:'c',label:'No marker',x:0,y:0,value:null},
   ]},
 ];
 const snapshot = structuredClone(items);
 const axis = {label:'Time', type:'time' as const};
 const geometry = {width:300, lineHeight:48, measureText:(s:string)=>s.length*13};
 const options = chartOptions('scatter',items,axis,axis,true,null,theme,false,['hidden'],presentation,geometry) as any;
 for (const {axisLabel,axisTick} of [options.xAxis,options.yAxis]) {
   assert.deepEqual(axisLabel.customValues,[from,mid,to]);
   assert.deepEqual(axisTick.customValues,axisLabel.customValues);
   for (const instant of [from,mid,to]) {
     const label = axisLabel.formatter(instant);
     assert.match(label,/\n/);
     assert.equal(label.replace(/\s+/g,' ').trim(),new Intl.DateTimeFormat('en-US',{...presentation.dateTimeOptions,timeZone:'UTC'}).format(instant));
   }
 }
 assert.deepEqual(items,snapshot);
});

test('long dates keep the day and suffix together on a narrow time axis', () => {
 const x = Date.UTC(2026,9,6,1);
 const data = [{id:'s',label:'Series',points:[{id:'p',label:'First',x,value:1}]}];
 const geometry = {width:225,lineHeight:48,measureText:(text:string)=>[...text].length*25};
 for (const locale of ['ja-JP','zh-CN','ko-KR']) {
   const dateTimeOptions = {year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'} as const;
   const presentation = {locale,timeZone:'Asia/Tokyo',dateTimeOptions,numberOptions:{}};
   const options = chartOptions('line',data,{label:'Time',type:'time'},{label:'Value',type:'value'},
     false,null,theme,false,[],presentation,geometry) as any;
   const rows:string[] = options.xAxis.axisLabel.formatter(x).split('\n');
   assert.ok(rows.every(s => geometry.measureText(s) <= geometry.width),rows.join(' / '));
   assert.match(rows.at(-2)!, /6(?:日|일)$/u);
   assert.equal(rows.at(-1),'10:00');
   const formatted = new Intl.DateTimeFormat(locale,{...dateTimeOptions,timeZone:presentation.timeZone}).format(x);
   assert.equal(rows.join('').replace(/\s/g,''),formatted.replace(/\s/g,''));
 }
});
test('compact Cartesian charts hide guides and retain coordinates, domains and missing readings', () => {
  const start = Date.UTC(2026, 9, 6, 1);
  const x = {label:'Time', type:'time' as const, min:start-600000, max:start+250*60000};
  const y = {label:'Reading', type:'value' as const, min:0, max:10};
  const presentation = {locale:'ja-JP',timeZone:'Asia/Tokyo',numberOptions:{},dateTimeOptions:{}};
  const points = [0, 1, 120, 240].map((minute, i) => ({
    id:String(i), label:'Reading '+i, x:start+minute*60000, y:i+2, value:i === 2 ? null : i+3,
  }));
  for (const kind of ['line','area','bar','scatter'] as const) {
    const compact = chartOptions(kind, [{id:'s',label:'Series',points}], x, y, true, null, theme,
      true, [], presentation) as any;
    assert.equal(compact.legend.show, false);
    for (const [axis, spec] of [[compact.xAxis, x], [compact.yAxis, y]]) {
      assert.equal(axis.show, false);
      assert.deepEqual([axis.type, axis.min, axis.max], [spec.type, spec.min, spec.max], kind);
    }
    const values = kind === 'scatter'
      ? points.filter(p => p.value !== null).map(p => [p.x, p.y, p.value])
      : points.map(p => [p.x, p.value]);
    assert.deepEqual(compact.series[0].data.map((d: {value:unknown}) => d.value), values, kind);
  }
});

test('wrapping long categories preserves graphemes and the original selection keys', () => {
  const name = '島のか\u3099け👩‍🔬観測地点';
  const data = [{id:'s',label:'Stations',points:[{id:'p',label:name,value:1}]}];
  const geometry = {width:80,lineHeight:24,measureText:(text:string) => [...text].length*16};
  const options = chartOptions('bar',data,{type:'category',label:'Name'},{type:'value',label:'Value'},
    false,{seriesId:'s',pointId:'p'},theme,false,[],undefined,geometry) as any;
  const lines = options.xAxis.axisLabel.formatter(name).split('\n') as string[];
  assert.ok(lines.length > 1 && lines.every(line => geometry.measureText(line) <= geometry.width));
  assert.equal(lines.join(''),name);
  assert.ok(lines.some(line => line.includes('か\u3099')) && lines.some(line => line.includes('👩‍🔬')));
  assert.deepEqual(options.xAxis.data,[name]);
  const datum = options.series[0].data[0];
  assert.deepEqual([datum.name,datum.id,datum.selected],[name,'p',true]);
});
