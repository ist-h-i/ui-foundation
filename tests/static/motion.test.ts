import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { test, type TestContext } from 'node:test';
import { stringify } from 'yaml';
import { parseConfig, resolveConfig } from '../../src/config.ts';
import { renderCheckerFiles } from '../../src/check/bundle.ts';
import { createSourcePolicy } from '../../src/check/policy.ts';
import { checkSources } from '../../src/check/scanner.ts';
import { compilerWorkspace } from './compiler-workspace.ts';

const example = await readFile(new URL('../../examples/ui.config.example.yaml', import.meta.url), 'utf8');

async function scan(t: TestContext, files: Record<string, string>, strictNullChecks?: boolean) {
  const root = await compilerWorkspace(t);
  const input = parseConfig(example);
  input.output = 'foundation';
  input.checks = { source_roots: ['app'], tsconfig: 'tsconfig.json', approved_components: [], exceptions: [] };
  const config = resolveConfig(input);
  const policy = createSourcePolicy(config);
  await mkdir(resolve(root, 'app'));
  await writeFile(resolve(root, 'tsconfig.json'), JSON.stringify({
    compilerOptions: { strictNullChecks, paths: { 'motion/local': ['./app/local.ts'] } },
  }));
  for (const [name, source] of Object.entries(files)) {
    await writeFile(resolve(root, 'app', name + '.ts'), source + "\nthrow new Error('Do not execute app code');");
  }
  const { diagnostics, valid } = await checkSources({ root, config, policy });
  const at = (name: string) => diagnostics.filter(d => d.file === 'app/' + name + '.ts');
  return { root, input, policy, diagnostics, valid, at };
}

test('Web Animations timing values use the motion token rules on real DOM elements', async t => {
  const { at, diagnostics } = await scan(t, {
    bad: `export {}; declare const panel: HTMLElement; declare const slow: boolean;
      panel.animate(null, 125);
      panel.animate([], { duration: slow ? 400 : 0, delay: 25, endDelay: -20, easing: 'ease-out' });
      document.querySelector('svg')?.['animate']([], 80 * 2);
      const duration = 250;
      panel.animate([], { duration });
      panel.animate([], { ...(slow ? { duration: 150 } : { duration: 0 }) });
      panel.animate([], { delay: 35, ...(slow ? { delay: 0 } : {}) });
      const rate = 'easing';
      panel.animate([], { [rate]: 'ease-in' });`,
    ok: `export {}; declare const panel: Element; declare const id: string;
      panel.animate([{transform:'translateX(48px)'},{transform:'none'}], {duration:0, delay:0, id});
      panel.animate([], 0); panel.animate([]); panel.animate([], {duration:'auto'});
      panel.animate([], { ...(id ? {duration: 99} : {}), duration: 0 });
      const player = {animate(data: number[], duration: number) {}};
      player.animate([1,2], 200);
      const event = 'panel.animate([], 180)';`,
    dynamic: `export {}; declare const panel: Element; declare const dynamicDelay: number;
      declare const ease: string; declare const options: KeyframeAnimationOptions;
      panel.animate([], {duration:dynamicDelay, easing:ease});
      panel.animate([], options);
      panel.animate([], {duration: dynamicDelay > 0 ? dynamicDelay : 120});`,
  });
  const literals = (file: string) => at(file).filter(d => d.severity === 'error' && d.rule === 'literal-token').map(d => d.source).sort();
  assert.deepEqual(literals('bad'), [
    'animation-duration:125ms', 'animation-duration:400ms', 'animation-delay:25ms',
    'animation-delay:-20ms', 'animation-timing-function:ease-out', 'animation-duration:160ms', 'animation-duration:250ms',
    'animation-duration:150ms', 'animation-delay:35ms', 'animation-timing-function:ease-in',
  ].sort(), JSON.stringify(diagnostics));
  assert.deepEqual(at('ok'), []);
  assert.deepEqual(literals('dynamic'), ['animation-duration:120ms']);
  assert.deepEqual(at('dynamic').filter(d => d.severity === 'warning').map(d => d.line).sort(), [3,4,5]);
});

test('animation options retain conditional writes through type wrappers, constants and nested spreads', async t => {
  const { at } = await scan(t, {
    wrapped: `export {}; declare const el: Element; declare const flag: boolean;
      el.animate([], {...(flag ? {duration:100} : {duration:0})} satisfies KeyframeAnimationOptions);
      el.animate([], ({...(flag ? {duration:110} : {duration:0})}));
      el.animate([], {...{...(flag ? {duration:120} : {duration:0})}});
      const options = {...(flag ? {duration:130} : {duration:0})} as const;
      el.animate([], options);
      el.animate([], {...options, delay: 140, ...(flag ? {delay: 0} : {})});
      el.animate([], <KeyframeAnimationOptions>{...(flag ? {duration:150} : {duration:0})});
      el.animate([], ({...(flag ? {duration:160} : {duration:0})})!);`,
    cycle: `export {}; declare const el: Element;
      const options: KeyframeAnimationOptions = {...options};
      el.animate([], options);`,
  });
  assert.deepEqual(at('wrapped').filter(d => d.rule === 'literal-token').map(d => d.source).sort(),
    ['animation-delay:140ms', ...[100, 110, 120, 130, 130, 150, 160].map(n => 'animation-duration:' + n + 'ms')]);
  assert.deepEqual(at('cycle').map(d => d.rule), ['unresolved']);
});

test('animation options separate definite timing writes from unrelated dynamic properties', async t => {
  const { at } = await scan(t, {
    ok: `export {}; declare const el: Element; declare const id: string; declare const flag: boolean;
      const from = {duration:100}, override = {duration:0,id};
      el.animate([], {...from, ...override});
      el.animate([], {duration:0, ...{id}});
      el.animate([], {...from, ...(flag ? override : {duration:0})});
      el.animate([], {...from, ...{...override}});
      el.animate([], override);
      el.animate([], {duration:0, ...(false ? {duration:250} : {id})});
      const base = {duration:0,id};
      const alias = (base satisfies KeyframeAnimationOptions);
      el.animate([], {...from, ...alias});`,
    mixed: `export {}; declare const el: Element; declare const id: string; declare const flag: boolean;
      declare const duration: number;
      el.animate([], {duration:80, delay:35, ...(flag ? {duration:0, delay:0, id} : {duration:0})});
      el.animate([], {duration:100, ...{duration,id}});
      const mutable = { duration: 0 }; mutable.duration = duration;
      el.animate([], mutable);
      const base = {duration:0}, alias = base;
      alias.duration = duration;
      el.animate([], base);`,
  });
  assert.deepEqual(at('ok'), []);
  assert.deepEqual(at('mixed').filter(d => d.rule === 'literal-token').map(d => d.source), ['animation-delay:35ms']);
  assert.deepEqual(at('mixed').filter(d => d.rule === 'unresolved').map(d => d.line), [4,6,9]);
});

test('animation options reflect straight-line writes before each use, including aliases and spread copies', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement;
      const zero = {duration:150}; zero.duration=0; el.animate([],zero);
      const changed = {duration:0}; changed.duration=240; el.animate([],changed);
      const toChange = {duration:150}; el.animate([],toChange); toChange.duration=0;
      el.animate([],toChange);
      const opts = {duration:200}; const alias = opts; alias.duration=0; el.animate([],opts);
      const copy = {...changed}; changed.duration=0; el.animate([],copy);
      const indirect = alias; opts.duration=10; indirect['duration']=20; el.animate([],alias);
      opts.duration=0; el.animate([],indirect);
      const settings = {duration:100, delay: 0}; settings.duration=0; settings.delay=50; el.animate([], {...settings});
      el.animate([], {...settings, delay:0});`,
  });
  assert.deepEqual(at('page').map(d => [d.line, d.rule, d.source]), [
    [3, 'literal-token', 'animation-duration:240ms'],
    [4, 'literal-token', 'animation-duration:150ms'],
    [7, 'literal-token', 'animation-duration:240ms'],
    [8, 'literal-token', 'animation-duration:20ms'],
    [10, 'literal-token', 'animation-delay:50ms'],
  ]);
});

test('timing expressions use the value at the scalar read, including member aliases and arithmetic', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag: boolean;
      const p = {duration:100, easing:'ease-in'}, alias = p;
      p.duration=0;
      el.animate([],p.duration);
      el.animate([],{duration:p.duration});
      const amount=p.duration;
      el.animate([],amount);
      el.animate([],{duration:alias['duration']});
      alias.duration=240;
      el.animate([],p.duration);
      el.animate([],{duration:alias.duration});
      el.animate([],amount);
      const p1={time:300}; p1.time=0; el.animate([],{duration:p1.time});
      const p2={duration:100}; p2.duration=0; el.animate([],p2.duration*2);
      el.animate([],flag ? p2.duration : 200);
      const p3={duration:0}; p3.duration=250; const once=p3.duration; p3.duration=0; el.animate([],once);
      const p4={duration:0}; p4.duration=250; el.animate([],{delay:p4.duration,easing:p.easing});
      const opts={duration:p4.duration}; p4.duration=0; el.animate([],opts);
      let delay=100; delay=0; el.animate([],{delay});
      delay=35; const copied=delay; delay=0; el.animate([],{delay:copied});
      const mixed={time:0}; mixed.time=15; el.animate([],{endDelay:mixed.time*2});
      const late={duration:0}; late.duration=alias.duration; alias.duration=0; el.animate([],late);`,
  });
  assert.deepEqual(at('page').map(d => [d.line, d.source]), [
    [10, 'animation-duration:240ms'], [11, 'animation-duration:240ms'],
    [15, 'animation-duration:200ms'], [16, 'animation-duration:250ms'],
    [17, 'animation-delay:250ms'], [17, 'animation-timing-function:ease-in'],
    [18, 'animation-duration:250ms'], [20, 'animation-delay:35ms'],
    [21, 'animation-delay:30ms'], [22, 'animation-duration:240ms'],
  ]);
});

test('timing member reads follow conditional receivers and object copies at the point of use', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag:boolean;
      const a = {duration:100}; a.duration=0;
      el.animate([], (flag ? a : {duration:0}).duration);
      el.animate([], ({...a}).duration);
      const b = {duration:0}; b.duration=150;
      el.animate([], (flag ? b : {duration:0}).duration);
      el.animate([], ({...b}).duration);
      el.animate([], {duration:(flag ? b : {duration:0}).duration * 2});
      el.animate([], ({duration:0,...b}).duration);
      const c = {duration:0}; c.duration=80; const choice=flag ? c : {duration:0}; el.animate([],choice.duration);
      const original={duration:120}; const copy={...original}; original.duration=0; el.animate([],copy.duration);
      const key='duration'; el.animate([],({...(flag ? a : {duration:0})})[key]);
      el.animate([],flag ? ({...a}).duration : 0);
      el.animate([], (a ?? {duration:10}).duration);
      el.animate([], (flag ? b : b).duration);
      const off=0 as number; const t={duration:99}; t.duration=off; el.animate([],{duration:t.duration||0});
      el.animate([], {...(flag && {duration:170})});
      el.animate([], {duration:(flag ? a.duration : 0)*2});`,
  });
  assert.deepEqual(at('page').map(d => [d.line, d.source]), [
    [6, 'animation-duration:150ms'], [7, 'animation-duration:150ms'],
    [8, 'animation-duration:300ms'], [9, 'animation-duration:150ms'],
    [10, 'animation-duration:80ms'], [11, 'animation-duration:120ms'],
    [15, 'animation-duration:150ms'], [17, 'animation-duration:170ms'],
  ]);
});

test('unsupported and escaped timing reads stay unresolved without reusing stale initializers', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag:boolean; declare function update(o:{duration:number}):void;
      const u={duration:200}; if(flag) u.duration=0; el.animate([],({...u}).duration);
      const m={duration:30}; update(m); el.animate([],({...m}).duration);
      const t={duration:22}; t.duration=0; el.animate([],({wrapper:t}).wrapper.duration);
      const opt={time:30}; opt.time=0; el.animate([],[opt][0].time);
      const pair={duration:50}; pair.duration=0; const {duration}=pair; el.animate([],duration);
      const nested = { data: {duration:70} }; nested.data.duration=0; el.animate([],nested.data.duration);`,
  });
  assert.deepEqual(at('page').map(d => [d.line,d.rule]), [2,3,4,5,6,7].map(line => [line,'unresolved']));
});

test('assignment right-hand sides read the earlier timing before updating the target', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement;
      let d=120; d=d*2; el.animate([],d);
      const p={duration:120,delay:0}; p.duration=p.duration*2; el.animate([],p);
      p.delay=p.duration; el.animate([],p);
      p.duration=p.duration-p.delay; p.delay=0; el.animate([],p);
      d=d-d; el.animate([],d);
      const v={duration:10}; const alias=v; v.duration=alias.duration+5; el.animate([],v);
      const tricky = {duration:55}; tricky.duration = (tricky.duration=0, tricky.duration); el.animate([],tricky);`,
  });
  assert.deepEqual(at('page').filter(d => d.rule === 'literal-token').map(d => [d.line, d.source]), [
    [2,'animation-duration:240ms'], [3,'animation-duration:240ms'],
    [4,'animation-delay:240ms'], [4,'animation-duration:240ms'], [7,'animation-duration:15ms'],
  ]);
  assert.deepEqual(at('page').filter(d => d.rule === 'unresolved').map(d => d.line), [8]);
});

test('optional properties keep the absent branch when a numeric fallback is reachable', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag:boolean;
      const options = { ...(flag ? {duration:0} : {}) };
      el.animate([], options.duration ?? 120);
      el.animate([], {duration:options.duration ?? 180});
      const copy = options.duration;
      el.animate([], copy ?? 200);
      const mixed = flag ? {duration:100} : {};
      el.animate([], mixed.duration ?? 130);
      el.animate([], ({duration:0,...options}).duration ?? 150);
      const partial = { ...(flag && {delay:0}) };
      el.animate([], {delay:partial.delay ?? 75});
      el.animate([], options.duration ?? 0);
      el.animate([], options);
      const always = { ...(flag ? {duration:0} : {duration:0}) };
      el.animate([], always.duration ?? 170);
      const ease = { ...(flag ? {easing:'ease-out'} : {}) };
      el.animate([], {easing:ease.easing ?? 'linear'});`,
  });
  assert.deepEqual(at('page').map(d => [d.line, d.source]), [
    [3, 'animation-duration:120ms'], [4, 'animation-duration:180ms'], [6, 'animation-duration:200ms'],
    [8, 'animation-duration:100ms'], [8, 'animation-duration:130ms'], [11, 'animation-delay:75ms'],
    [17, 'animation-timing-function:ease-out'], [17, 'animation-timing-function:linear'],
  ]);
});

test('combining uncertain timing operands never invents a violation from incompatible branches', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag:boolean;
      let d=flag ? 100 : 200; d=d-d; el.animate([],d);
      const opts={duration:flag ? 0 : 200}; const saved=opts.duration;
      opts.duration=opts.duration-saved; el.animate([],opts);
      const a=flag ? -20 : 0, b=flag ? 20 : 0;
      el.animate([],a+b);
      const v=flag ? 0 : 60; el.animate([],v*2);
      el.animate([],flag ? d : 180);
      const override={...(flag ? {duration:0} : {})};
      el.animate([],{duration:flag ? 120 : 0,...override});
      const time=flag ? 80 : 0;
      el.animate([],flag ? 0 : time);`,
  });
  assert.deepEqual(at('page').filter(d => d.rule === 'unresolved'), []);
  assert.deepEqual(at('page').filter(d => d.rule === 'literal-token').map(d => [d.line, d.source]),
    [[7, 'animation-duration:120ms'], [8, 'animation-duration:180ms']]);
});

test('timing branches correlate stable parameters and aliases but keep distinct inputs independent', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, left:boolean, right:boolean;
      function run(visible: boolean) {
        const reversed = !visible;
        el.animate([], (visible ? 20 : 0) + (reversed ? 0 : -20));
        const options = {...(visible ? {duration:0} : {})};
        el.animate([], options.duration ?? (visible ? 180 : 0));
      }
      el.animate([], (left ? 50 : 0) - (right ? 50 : 0));
      const base = left ? 10 : 0;
      el.animate([], (left ? base : 0) * (right ? 2 : 3));`,
    bounded: `export {}; declare const el: HTMLElement, a:boolean, b:boolean, c:boolean, d:boolean, e:boolean;
      const n=(a?1:0)+(b?1:0)+(c?1:0)+(d?1:0)+(e?1:0);
      el.animate([], n-n);
      function run(changing: boolean) {
        const t = changing ? 120 : 0;
        changing = !changing;
        el.animate([], t - (changing ? 120 : 0));
      }
      declare function visible():boolean;
      const amount = visible() ? 60 : 80; el.animate([],amount-amount);`,
  });
  assert.deepEqual(at('page').map(d => [d.line, d.source]), [
    [8, 'animation-duration:-50ms'], [8, 'animation-duration:50ms'],
    [10, 'animation-duration:20ms'], [10, 'animation-duration:30ms'],
  ]);
  assert.deepEqual(at('bounded').map(d => [d.line,d.rule]), [[3,'unresolved'],[7,'unresolved'],[10,'unresolved']]);
});

test('super follows the actual inherited animate implementation', async t => {
  const { at } = await scan(t, {
    page: `export {};
      class Panel extends HTMLElement { run() { super.animate([],165); } }
      class Local extends HTMLElement {
        override animate(frames:Keyframe[] | PropertyIndexedKeyframes | null, time?:number | KeyframeAnimationOptions) { return new Animation(); }
      }
      class Derived extends Local { run() { super.animate([],166); } }`,
  });
  assert.deepEqual(at('page').map(d => [d.line, d.source]), [[2, 'animation-duration:165ms']]);
});

test('uncertain scalar writes do not turn an earlier timing into a confirmed error', async t => {
  const { at } = await scan(t, {
    uncertain: `export {}; declare const el: HTMLElement, flag:boolean, unknownTime:number;
      const p={duration:100}; if(flag) p.duration=0; el.animate([],p.duration);
      el.animate([],{duration:p.duration*2});
      let delay=100; if(flag) delay=0; el.animate([],{delay});
      let duration=250; duration=unknownTime; el.animate([],duration);
      const captured = p.duration; el.animate([],captured);
      el.animate([],{duration:flag ? captured : 120});`,
  });
  assert.deepEqual(at('uncertain').filter(d => d.rule === 'unresolved').map(d => d.line), [2,3,4,5,6,7]);
  assert.deepEqual(at('uncertain').filter(d => d.rule === 'literal-token').map(d => d.source), ['animation-duration:120ms']);
});

test('the native animate declaration controls timing checks and whether options can escape', async t => {
  const { at } = await scan(t, {
    page: `export {};
      class Detail extends HTMLElement { override setAttribute(n:string,v:string){} }
      declare const detail:Detail; detail.animate([],128);
      const zero={duration:0}; detail.animate([],zero); document.body.animate([],zero);
      class Player extends HTMLElement {
        override animate(frames: Keyframe[] | PropertyIndexedKeyframes | null, options?: number | KeyframeAnimationOptions) {
          if(typeof options === 'object') options.duration=0; return new Animation();
        }
      }
      declare const player:Player; player.animate([],130);
      const p={duration:100}; player.animate([],p); document.body.animate([],p);
      class Delegate extends HTMLElement { override animate: HTMLElement['animate'] = () => new Animation(); }
      declare const delegate:Delegate; delegate.animate([],140);
      const q={duration:150}; delegate.animate([],q); document.body.animate([],q);`,
  });
  assert.deepEqual(at('page').map(d => [d.line,d.rule]), [[3,'literal-token'],[11,'unresolved'],[14,'unresolved']]);
});

test('structural animation lookalikes are not DOM elements and may mutate options', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement;
      const player: Pick<Element,'animate'> = { animate(){ return new Animation(); } };
      const api: Animatable = { animate(){ return new Animation(); }, getAnimations(){ return []; } };
      player.animate([],150); api.animate([],175);
      const opts={duration:240}; player.animate([],opts); el.animate([],opts);
      const settings={duration:240}; api.animate([],settings); el.animate([],settings);
      class Detail extends HTMLElement { override setAttribute(n:string,v:string) {} }
      declaredElement().animate([],100); declare function declaredElement(): Detail;
      function run<T extends Element>(target:T) { target.animate([],110); }
      declare const both: Element & {owner:string}; both.animate([],120);
      declare const either: HTMLElement | SVGElement; either.animate([],130);`,
  });
  assert.deepEqual(at('page').map(d => [d.line,d.rule]), [
    [5,'unresolved'], [6,'unresolved'], [8,'literal-token'], [9,'literal-token'], [10,'literal-token'], [11,'literal-token'],
  ]);
});

test('uncertain animation mutations request review without treating initial values as current', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag:boolean; declare function update(value: unknown): void;
      const d = {duration:0,reset(){this.duration=150;}}; d.reset(); el.animate([],d);
      const x = {duration:100}; if(flag) x.duration=0; el.animate([],x);
      const y = {duration:200}; update(y); el.animate([],y);
      const z = {duration:300}; const alias = z; update(alias); el.animate([],z);
      const w = {duration:400}; w.duration += 20; el.animate([],w);
      const maybe = {duration:500}; setTimeout(() => { maybe.duration=0; }); el.animate([],maybe);
      const reset = {duration:600, clear(){this.duration=0;}}; (reset.clear)(); el.animate([],reset);
      const setter = {get duration(){return 300;}, set duration(n: number){}}; setter.duration=0; el.animate([],setter);
      let mutable = {duration:300}; mutable.duration=0; el.animate([],mutable);`,
  });
  assert.deepEqual(at('page').map(d => [d.line, d.rule]), [2,3,4,5,6,7,8,9,10].map(line => [line, 'unresolved']));
});

test('motion checks recognize parenthesized and type-wrapped DOM methods and handler targets', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, anim: Animation, ready: () => void;
      (el.animate)([],180);
      (anim.finished.then)(ready);
      (el.animate as HTMLElement['animate'])([],190);
      ((anim.onfinish)) = ready;
      ((anim.finished as Promise<Animation>)!.then!)(ready);
      (anim.onfinish as Animation['onfinish']) ??= ready;
      (anim.addEventListener satisfies Animation['addEventListener'])('finish',ready);
      const opts = {duration:0}; (el.animate!)([],opts);
      (anim.onfinish) = null;
      const local = {animate(frames: never[], n: number){},onfinish:ready};
      (local.animate)([],210); ((local.onfinish)) = ready;
      (el.animate as (frames: Keyframe[], duration: number) => Animation)([],220);`,
  });
  assert.deepEqual(at('page').filter(d => d.rule === 'literal-token').map(d => d.source),
    ['animation-duration:180ms','animation-duration:190ms','animation-duration:220ms']);
  assert.deepEqual(at('page').filter(d => d.rule === 'unresolved').map(d => d.line), [3,5,6,7,8]);
});

test('DOM Animation completion needs review even when callback intent is unknown', async t => {
  const { at, valid } = await scan(t, {
    save: `export {}; const animation = document.body.animate([], 0);
      let saved = false;
      async function save() { await animation.finished; saved = true; }
      animation.finished.then(() => { saved = true; });
      animation.onfinish = () => { saved = true; };
      animation.addEventListener('finish', () => { saved = true; });`,
    unknown: `export {}; declare const animation: Animation | null; declare function cleanup(): void;
      animation?.['finished'].then(cleanup);
      if (animation) animation['onfinish'] = cleanup;
      const event = 'finish'; animation?.addEventListener(event, cleanup);
      async function done() { await (animation?.finished); }`,
    ok: `export {}; const animation = document.body.animate([], 0);
      animation.onfinish = null;
      animation.onfinish = animation.oncancel = null;
      animation.removeEventListener('finish', () => {});
      animation.addEventListener('cancel', () => {});
      animation.finished.then(null, () => {});
      animation.finish();
      const view = { finished: () => Promise.resolve() };
      async function done() { await view.finished(); }
      view.finished().then(() => {});
      document.body.addEventListener('finish', () => {});
      document.body.addEventListener('animationend', () => {});`,
    local: `export {}; class Animation {
        finished = Promise.resolve();
        onfinish = () => {};
        addEventListener(event: string, callback: () => void) {}
      }
      const animation = new Animation();
      async function done() { await animation.finished; }
      animation.finished.then(() => {});
      animation.onfinish = () => {};
      animation.addEventListener('finish', () => {});`,
  });
  assert.ok(valid);
  assert.deepEqual(at('ok'), []);
  assert.deepEqual(at('local'), []);
  for (const file of ['save', 'unknown']) {
    assert.deepEqual(at(file).map(d => d.line).sort(), file === 'save' ? [3,4,5,6] : [2,3,4,5]);
    for (const diagnostic of at(file)) {
      assert.equal(diagnostic.severity, 'warning');
      assert.equal(diagnostic.rule, 'unresolved');
      assert.match(diagnostic.message, /review.*animation completion/i);
      assert.match(diagnostic.suggestion, /save|approval/i);
    }
  }
});

test('Animation completion follows inherited DOM declarations and logical handler assignments', async t => {
  const hooks = `await animation.finished;
    animation.finished.then(handler);
    animation.onfinish = handler;
    animation.addEventListener('finish', handler);`;
  const { at } = await scan(t, {
    inherited: `export {}; interface Custom extends Animation {owner: string}
      declare function handler(): void;
      async function generic<T extends Animation>(animation: T) { ${hooks} }
      async function owned(animation: Animation & {owner: string}) { ${hooks} }
      async function custom(animation: Custom) { ${hooks} }`,
    logical: `export {}; declare const animation: Animation; declare function handler(): void;
      animation.onfinish ??= handler;
      animation.onfinish ||= handler;
      animation.onfinish &&= handler;
      animation.onfinish &&= null;
      animation.onfinish = null;`,
    local: `export {}; interface Animation { onfinish: (() => void) | null; finished: Promise<void>;
      addEventListener(event: string, handler: () => void): void; }
      declare function handler(): void;
      async function generic<T extends Animation>(animation: T) { ${hooks} animation.onfinish ??= handler; }`,
  });
  assert.deepEqual(at('local'), []);
  assert.deepEqual(at('inherited').map(d => d.rule), Array(12).fill('unresolved'));
  assert.deepEqual(at('logical').map(d => d.line), [2,3,4]);
});

test('engine imports request review, excluding types and locally resolved names', async t => {
  const { at, valid } = await scan(t, {
    local: 'export function animate() {}',
    use: `import { animate as move } from 'motion';
      import * as engine from 'animejs/animation';
      export {spring} from 'motion';
      const library = import('shifty');
      import ola = require('ola');
      import 'tweenjs';`,
    safe: `import type {Animation} from 'motion';
      import {type AnimationOptions} from 'animejs';
      export type {Tween} from 'shifty';
      type Config = import('motion').Config;
      import {animate} from 'motion/local';
      import * as motion from './local';
      const text = "import('motion')";
      animate(); motion.animate();`,
  });
  assert.ok(valid);
  assert.deepEqual(at('safe'), []);
  assert.deepEqual(at('use').map(d => d.line).sort(), [1,2,3,4,5,6]);
  for (const item of at('use')) {
    assert.equal(item.severity, 'warning');
    assert.equal(item.rule, 'unresolved');
    assert.match(item.message, /motion engine/i);
  }
});

test('standalone checker reports the same animation errors and warnings as the source scanner', async t => {
  const { root, input, policy, diagnostics } = await scan(t, {
    page: "import {animate} from 'motion';\ndocument.body.animate([], {duration: 100}).finished.then(() => {});",
  });
  await writeFile(resolve(root, 'ui.config.yaml'), stringify(input));
  for (const [file, source] of await renderCheckerFiles()) {
    const target = resolve(root, input.output, file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, source);
  }
  await writeFile(resolve(root, input.output, 'policy.json'), JSON.stringify({ source_policy: policy }));
  const result = spawnSync(process.execPath, ['foundation/check-ui.cjs', '--format', 'json'], {
    cwd: root, encoding: 'utf8', timeout: 60_000, env: { ...process.env, NODE_PATH: '' },
  });
  assert.equal(result.status, 1, result.stderr + result.stdout);
  assert.deepEqual(diagnostics.map(d => d.rule).sort(), ['literal-token', 'unresolved', 'unresolved']);
  assert.deepEqual(JSON.parse(result.stdout).diagnostics, JSON.parse(JSON.stringify(diagnostics)));
});

test('uncertainty in one timing field never masks other fields or a definite overwrite', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement; declare function visible(): boolean;
      const n = visible() ? 60 : 80;
      el.animate([], {duration:150, delay:n, endDelay:n});
      el.animate([], {duration:160, delay:n-n, easing:'ease-in'});
      el.animate([], {duration:191, ...{delay:n-n}, delay:0});
      el.animate([], {...{duration:n-n}, ...{duration:192}});
      const opts = {duration:n-n}; opts.duration = 193;
      el.animate([], opts);
      el.animate([], {...{duration:n-n}, duration:0});
      el.animate([], {duration:0, delay:n-n});
      declare const a:boolean, b:boolean, c:boolean, d:boolean, e:boolean;
      const x=(a?1:0)+(b?1:0)+(c?1:0)+(d?1:0)+(e?1:0);
      el.animate([], {duration:x-x, delay:175});`,
  });
  assert.deepEqual(at('page').filter(d => d.rule === 'literal-token').map(d => [d.line, d.source]), [
    [3,'animation-duration:150ms'], [3,'animation-delay:60ms'], [3,'animation-delay:80ms'],
    [4,'animation-duration:160ms'], [4,'animation-timing-function:ease-in'],
    [5,'animation-duration:191ms'], [6,'animation-duration:192ms'], [8,'animation-duration:193ms'],
    [13,'animation-delay:175ms'],
  ]);
  assert.deepEqual(at('page').filter(d => d.rule === 'unresolved').map(d => d.line), [4,10,13]);
});

test('timing search can split known booleans even if initial exploration exceeds the read budget', async t => {
  const arm = (n: number) => '{duration:' + n + ', ' + '...{},'.repeat(63) + '}';
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag:boolean;
      const a=flag?20:10, b=a+a, c=b+b, d=c+c, e=d+d;
      el.animate([], e+d);
      el.animate([], flag ? ${arm(130)} : ${arm(160)});
      el.animate([], {duration:210, ${'...{},'.repeat(126)}});
      el.animate([], {duration:220, ${'...{},'.repeat(127)}});`,
  });
  assert.deepEqual(at('page').filter(d => d.rule === 'literal-token').map(d => [d.line,d.source]), [
    [3,'animation-duration:240ms'], [3,'animation-duration:480ms'],
    [4,'animation-duration:130ms'], [4,'animation-duration:160ms'],
    [5,'animation-duration:210ms'],
  ]);
  assert.deepEqual(at('page').filter(d => d.rule === 'unresolved').map(d => d.line), [6]);
});

test('a conditional spread observes flags only for timing fields it can supply', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement; declare function visible(): boolean;
      const n = visible() ? 20 : 0;
      el.animate([], {duration:151, ...(n ? {delay:1} : {}), ...(n ? {endDelay:2} : {})});
      el.animate([], {duration:152, ...(n && {id:'a'}), ...(n && {iterations:2})});
      const size = document.hidden ? 0 : 10;
      el.animate([], {duration:157, ...(size ? {delay:3} : {}), ...(size ? {endDelay:4} : {})});
      el.animate([], {duration:0, ...(size && {id:'b'}), ...(size && {iterations:1})});
      const other = {...(size ? {id:'a'} : {}), ...(size ? {iterations:1} : {})};
      el.animate([], {duration:159, ...other});
      el.animate([], {duration:n-n, ...(n && {id:'a'}), ...(n && {iterations:2})});`,
  });
  assert.deepEqual(at('page').filter(d => d.rule === 'literal-token').map(d => [d.line,d.source]), [
    [3,'animation-duration:151ms'], [3,'animation-delay:1ms'], [3,'animation-delay:2ms'],
    [4,'animation-duration:152ms'],
    [6,'animation-duration:157ms'], [6,'animation-delay:3ms'], [6,'animation-delay:4ms'],
    [9,'animation-duration:159ms'],
  ]);
  assert.deepEqual(at('page').filter(d => d.rule === 'unresolved').map(d => d.line), [10]);
});

test('a large spread without timing keys can still split the search by its boolean input', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag: boolean;
      const p0={id:'x'}, p1={...p0,...p0}, p2={...p1,...p1};
      const p3={...p2,...p2}, p4={...p3,...p3}, q4={...p3,...p3,iterations:1};
      el.animate([], {duration:212, ...(flag ? p4 : q4)});
      el.animate([], {duration:0, ...(flag ? p4 : q4)});
      el.animate([], {duration:0, delay:213, ...(flag ? p4 : q4)});`,
  });
  assert.deepEqual(at('page').map(d => [d.line,d.rule,d.source]), [
    [4,'literal-token','animation-duration:212ms'], [6,'literal-token','animation-delay:213ms'],
  ]);
});

test('unrelated flags cannot consume the split budget before a spread that overflows it', async t => {
  const other = ['a','b','c','d'].map(name => `...(${name} && {id:'${name}'})`).join(', ');
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag:boolean, a:boolean, b:boolean, c:boolean, d:boolean;
      const p0={id:'x'}, p1={...p0,...p0}, p2={...p1,...p1};
      const p3={...p2,...p2}, p4={...p3,...p3}, q4={...p3,...p3,iterations:1};
      el.animate([], {duration:218, ...(flag ? p4 : q4), ${other}});
      el.animate([], {duration:0, ...(flag ? p4 : q4), ${other}});
      el.animate([], {delay:219, ...(flag ? p4 : q4), ${other}});`,
  });
  assert.deepEqual(at('page').map(d => [d.line,d.rule,d.source]), [
    [4,'literal-token','animation-duration:218ms'], [6,'literal-token','animation-delay:219ms'],
  ]);
});

test('split expensive alternatives before small optional timing overrides', async t => {
  const options = (key: string, value: number) => {
    const overrides = ['a','b','c','d'].map(name => `...(${name} && {${key}:0})`).join(', ');
    return `{${key}:${value}, ${overrides}, ...(flag ? y : z)}`;
  };
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, flag:boolean, a:boolean, b:boolean, c:boolean, d:boolean;
      const p0={id:'x'}, p1={...p0,...p0}, p2={...p1,...p1}, p3={...p2,...p2};
      const x={...p3,...p2,...p1,...p0}, y={...x,...p0}, z={...x,...p0,iterations:1};
      el.animate([], ${options('duration', 218)});
      el.animate([], ${options('duration', 0)});
      el.animate([], ${options('delay', 219)});
      el.animate([], ${options('endDelay', 220)});`,
  });
  assert.deepEqual(at('page').map(d => [d.line,d.rule,d.source]), [
    [4,'literal-token','animation-duration:218ms'], [6,'literal-token','animation-delay:219ms'],
    [7,'literal-token','animation-delay:220ms'],
  ]);
});

test('optional timing controls can be absent without strict null checking', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, a:boolean, b:boolean, c:boolean, d:boolean;
      const p0={id:'x'}, p1={...p0,...p0}, p2={...p1,...p1}, p3={...p2,...p2};
      const x={...p3,...p2,...p1,...p0}, y={...x,...p0}, z={...x,...p0,iterations:1};
      function run(flag?: boolean) {
        el.animate([], {duration:((flag ?? true) && !flag) ? 220 : 0, ...(a && {duration:0}), ...(b && {duration:0}),
          ...(c && {duration:0}), ...(d && {duration:0}), ...(flag ? y : z)});
        const copy = flag;
        el.animate([], {duration:((copy ?? true) && !copy) ? 221 : 0, delay:170});
      }
      run();
      type Toggle = boolean | null;
      declare const maybe: Toggle;
      el.animate([], ((maybe ?? true) && !maybe) ? 222 : 0);
      function known(flag: boolean) {
        el.animate([], ((flag ?? true) && !flag) ? 223 : 0);
      }
      known(null);`,
  }, false);
  // Even the required boolean parameter accepts null in this compiler mode.
  assert.deepEqual(at('page').filter(d => d.rule === 'unresolved').map(d => d.line), [5, 8, 13, 15]);
  assert.deepEqual(at('page').filter(d => d.rule === 'literal-token').map(d => [d.line, d.source]),
    [[8,'animation-delay:170ms']]);
});

test('a boolean default does not exclude an explicit null without strict null checking', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement;
      type Toggle = boolean | null;
      function run(flag: Toggle = true) {
        el.animate([], ((flag ?? true) && !flag) ? 224 : 0);
        const copy = flag;
        el.animate([], {duration: ((copy ?? true) && !copy) ? 225 : 0, delay: 50});
      }
      function direct(flag: boolean | null = false) {
        el.animate([], ((flag ?? true) && !flag) ? 226 : 0);
      }
      function inferred(flag = true) {
        el.animate([], {duration: ((flag ?? true) && !flag) ? 227 : 0, delay: 50});
        el.animate([], (flag ? 95 : 0) + (flag ? 95 : 0));
      }
      run(); run(null); direct(); direct(null); inferred(); inferred(null);`,
  }, false);
  assert.deepEqual(at('page').filter(d => d.rule === 'unresolved').map(d => d.line), [4,6,9,12]);
  assert.deepEqual(at('page').filter(d => d.rule === 'literal-token').map(d => [d.line, d.source]),
    [[6,'animation-delay:50ms'], [12,'animation-delay:50ms'], [13,'animation-duration:190ms']]);
});

test('repeated truth tests correlate stable booleans without strict null checking', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement, n: number; declare function visible(): boolean;
      const b = n > 0;
      el.animate([], {duration:(b ? 80 : 0) + (b ? 80 : 0), delay:50});
      el.animate([], (b ? 80 : 0) - (b ? 80 : 0));
      const hidden = document.hidden;
      el.animate([], (hidden ? 90 : 0) + (!hidden ? 0 : 90));
      const flag = visible();
      el.animate([], {duration:flag ? 100 : 0, ...(flag && {duration:0})});
      el.animate([], (flag ? 110 : 0) + (flag ? 110 : 0));`,
  }, false);
  assert.deepEqual(at('page').map(d => [d.line, d.rule, d.source]), [
    [3,'literal-token','animation-duration:160ms'], [3,'literal-token','animation-delay:50ms'],
    [6,'literal-token','animation-duration:180ms'], [9,'literal-token','animation-duration:220ms'],
  ]);
});

test('uncertainty in a conditional spread is limited to fields the spread may supply', async t => {
  const { at } = await scan(t, {
    page: `export {}; declare const el: HTMLElement;
      function run(flag: boolean) {
        const duration = (!flag ? 80 : 0) + (!flag ? 80 : 0);
        el.animate([], {duration, ...((flag ?? true) && {id:'a'})});
        el.animate([], {duration, ...((flag ?? true) && {delay:20})});
        el.animate([], {duration:0, ...(((flag ?? true) && !flag) && {duration:180}), delay:60});
        el.animate([], (flag && flag) ? 0 : 181);
        el.animate([], (flag || flag) ? 0 : 182);
        el.animate([], !(flag && flag) ? 183 : 0);
        el.animate([], (flag || !flag) ? 0 : 184);
      }
      run(false); run(null);`,
  }, false);
  assert.deepEqual(at('page').filter(d => d.rule === 'unresolved').map(d => d.line), [6]);
  assert.deepEqual(at('page').filter(d => d.rule === 'literal-token').map(d => [d.line, d.source]), [
    [4,'animation-duration:160ms'], [5,'animation-duration:160ms'], [5,'animation-delay:20ms'],
    [6,'animation-delay:60ms'], [7,'animation-duration:181ms'], [8,'animation-duration:182ms'],
    [9,'animation-duration:183ms'],
  ]);
});
