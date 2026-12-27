import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, relative, resolve } from 'node:path';
import ts from 'typescript';
import fsSync from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, type TestContext } from 'node:test';
import { parseConfig, resolveConfig } from '../../src/config.ts';
import { createSourcePolicy } from '../../src/check/policy.ts';
import { checkSources } from '../../src/check/scanner.ts';
import type { ChecksConfig, SourceReport } from '../../src/check/types.ts';

const repository = fileURLToPath(new URL('../../', import.meta.url));
const example = await readFile(resolve(repository, 'examples/ui.config.example.yaml'), 'utf8');
const checks = (): ChecksConfig => ({ source_roots: ['app'], approved_components: [], exceptions: [] });

async function fixture(t: TestContext, files: Record<string, string>, settings = checks()) {
  const root = await mkdtemp(resolve(tmpdir(), 'ui-static-scanner-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const input = parseConfig(example);
  input.checks = settings;
  const config = resolveConfig(input);
  for (const [file, content] of Object.entries(files)) {
    await mkdir(dirname(resolve(root, file)), { recursive: true });
    await writeFile(resolve(root, file), content);
  }
  const scan = (baselinePath?: string) => checkSources({ root, config, policy: createSourcePolicy(config), baselinePath });
  return { root, config, scan };
}

const errors = (report: SourceReport) => report.diagnostics.filter(item => item.severity === 'error');
const warnings = (report: SourceReport) => report.diagnostics.filter(item => item.severity === 'warning');
const component = (template: string, extra = '') => `import {Component} from '@angular/core';
@Component({selector:'app-test',standalone:true,template:${JSON.stringify(template)}${extra}})
export class App { condition = true; value!: string; }`;

test('finite conditional results and fixed class names do not warn about activation', async t => {
  const { scan } = await fixture(t, { 'app/app.ts': component('<p [style.color]="value ? \'var(--ui-color-text)\' : \'var(--ui-color-muted)\'" [class.ui-local]="value" [class]="value ? \'ui-local\' : \'\'"></p>', ',styles:[".ui-local{color:var(--ui-color-text)}"]') });
  const report = await scan();
  assert.deepEqual(report.diagnostics, []);
  const bad = await fixture(t, { 'app/app.ts': component('<p [style.color]="value ? \'red\' : \'var(--ui-color-text)\'" [class.p-4]="value"></p>') });
  const denied = await bad.scan();
  assert.equal(errors(denied).length, 2);
  assert.equal(warnings(denied).length, 0);
});

test('Angular shorthand metadata inspects local const styles and their source positions', async t => {
  const source = `import {Component} from '@angular/core';\nconst styles = '.local{color:red}';\nconst template = '<p class="local"></p>';\n@Component({selector:'app-test',template,styles}) class App {}`;
  const { scan } = await fixture(t, { 'app/app.ts': source });
  const report = await scan();
  assert.equal(warnings(report).length, 0);
  assert.equal(errors(report).length, 1);
  assert.equal(errors(report)[0].rule, 'literal-token');
  assert.equal(errors(report)[0].line, 2);
});

test('readonly Angular computed syntax resolves finite outputs without invoking application code', async t => {
  const source = `import {Component,computed,input} from '@angular/core';
@Component({selector:'app-test',template:'<p [style.line-height]="leading()" [style.color]="color()"></p>'})
class App { readonly mode=input('body'); readonly leading=computed(()=>this.mode()==='heading'?'var(--ui-leading-heading)':'var(--ui-leading-body)');readonly color=computed(()=>this.mode()==='danger'?'red':'var(--ui-color-text)'); }
throw new Error('Application code must never execute');`;
  const { scan } = await fixture(t, { 'app/app.ts': source });
  const report = await scan();
  assert.equal(errors(report).length, 1);
  assert.equal(errors(report)[0].rule, 'literal-token');
  assert.equal(warnings(report).length, 0);
  const opaque = await fixture(t, { 'app/app.ts': `import {Component,input} from '@angular/core';const computed=(f:()=>string)=>()=> 'red'; @Component({selector:'app-test',template:'<p [style.color]="color()"></p>'})class App { readonly color=computed(()=> 'var(--ui-color-text)');readonly external=input('var(--ui-color-text)'); }` });
  assert.ok(warnings(await opaque.scan()).length > 0);
  const shadowed = await fixture(t, { 'app/app.ts': `import {Component,computed} from '@angular/core';function factory(){const computed=(f:()=>string)=>()=> 'red';@Component({selector:'app-test',template:'<p [style.color]="color()"></p>'})class App{readonly color=computed(()=> 'var(--ui-color-text)');}return App;}` });
  assert.ok(warnings(await shadowed.scan()).length > 0);
});

test('finite for-of names narrow DOM sinks but copied computed values stay unconfirmed', async t => {
  const { scan } = await fixture(t, { 'app/app.ts': `const source=getComputedStyle(document.body);for(const name of ['--ui-color-text','--ui-space-page'])document.documentElement.style.setProperty(name,source.getPropertyValue(name));` });
  const report = await scan();
  assert.equal(errors(report).length, 0);
  assert.ok(warnings(report).every(d => !d.message.includes('property cannot')));
  assert.equal(warnings(report).length, 1);
});

test('mutable scalar/object/HostBinding initializers do not certify their defaults', async t => {
  const { scan } = await fixture(t, { 'app/app.ts': `import {Component,HostBinding} from '@angular/core';
let color='var(--ui-color-text)';color='red';document.body.style.color=color;
const theme={color:'var(--ui-color-text)'};theme.color='red';document.body.style.color=theme.color;
@Component({selector:'app-test',template:''})class App {@HostBinding('style.color') color='var(--ui-color-text)';change(){this.color='red';}}` });
  const report = await scan();
  assert.ok(errors(report).some(d => d.message.includes('red')));
  assert.ok(warnings(report).length >= 3);
});

test('CSS aliases respect custom-property writes in external templates and unknown style bags', async t => {
  const { scan } = await fixture(t, { 'app/app.ts': `import {Component} from '@angular/core';@Component({selector:'app-test',templateUrl:'../view.html',styles:[':host{--local-gap:var(--ui-space-page);padding:var(--local-gap)}']})class App{value!:string}`, 'view.html': '<p [style.--local-gap]="value"></p>' });
  assert.ok(warnings(await scan()).some(d => d.message.includes('--local-gap')));
  const good = await fixture(t, { 'app/app.ts': component('<p></p>', ',styles:[":host{--local-gap:var(--ui-space-page);padding:var(--local-gap)}"]') });
  assert.deepEqual((await good.scan()).diagnostics, []);
  const opaque = await fixture(t, { 'app/app.ts': component('<p [ngStyle]="value"></p>', ',styles:[":host{--local-gap:var(--ui-space-page);padding:var(--local-gap)}"]') });
  assert.ok(warnings(await opaque.scan()).some(d => d.message.includes('--local-gap')));
  const partial = await fixture(t, { 'app/app.ts': component('<p [ngStyle]="condition ? {color: \'var(--ui-color-text)\'} : value"></p>', ',styles:[":host{--local-gap:var(--ui-space-page);padding:var(--local-gap)}"]') });
  assert.ok(warnings(await partial.scan()).some(d => d.message.includes('--local-gap')));
});

test('private helper/owned Map names resolve only closed call and mutation provenance', async t => {
  const { scan } = await fixture(t, { 'app/app.ts': `class Attributes { private readonly owned=new Map<string,string>();private apply(name:string,value:string){document.body.setAttribute(name,value);this.owned.set(name,value);}paint(){this.apply('lang','ja');this.apply('dir','rtl');}restore(){for(const [name,value] of this.owned)document.body.setAttribute(name,value);}}` });
  assert.deepEqual((await scan()).diagnostics, []);
  const escaped = await fixture(t, { 'app/app.ts': `class Attributes {private apply(name:string,value:string){document.body.setAttribute(name,value);}paint(){const callback=this.apply;callback('style','color:red');}}` });
  assert.ok(warnings(await escaped.scan()).some(d => d.message.includes('attribute name')));
  const changed = await fixture(t, { 'app/app.ts': `class Attributes {private apply(name:string,value:string){name=getName();document.body.setAttribute(name,value);}paint(){this.apply('lang','ja');}}` });
  assert.ok(warnings(await changed.scan()).some(d => d.message.includes('attribute name')));
});

test('computed fields retain unknown after reassignment or Angular input ownership', async t => {
  const variants = [
    `readonly color=computed(()=> 'var(--ui-color-text)');constructor(){this.color=computed(()=>getColor());}`,
    `@Input() readonly color=computed(()=> 'var(--ui-color-text)');`,
    `readonly color=computed(()=> 'var(--ui-color-text)');`,
  ];
  for (let index = 0; index < variants.length; index++) {
    const metadata = index === 2 ? `,inputs:['color: ink']` : '';
    const source = `import {Component,computed,Input} from '@angular/core';@Component({selector:'app-test',template:'<p [style.color]="color()"></p>'${metadata}})class App{${variants[index]}paint(){document.body.style.color=this.color();}}`;
    const { scan } = await fixture(t, { 'app/app.ts': source });
    const report = await scan();
    assert.equal(report.status, 'warnings', source);
    assert.equal(warnings(report).length, 2, source);
  }
  const scalar = await fixture(t, { 'app/app.ts': `import {Component} from '@angular/core';@Component({selector:'app-test',inputs:['color'],template:'<p [style.color]="color"></p>'})class App{readonly color='var(--ui-color-text)';}` });
  assert.equal(warnings(await scalar.scan()).length, 1);
});

test('nested writes, object escapes and inferred parameter mutations retain unknown', async t => {
  const variants = [
    `const theme={inner:{color:'var(--ui-color-text)'}};theme.inner.color='red';document.body.style.color=theme.inner.color;`,
    `const theme={inner:{color:'var(--ui-color-text)'}};const alias=theme.inner;alias.color='red';document.body.style.color=theme.inner.color;`,
    `const theme={width:0};theme.width++;document.body.style.width=''+theme.width+'px';`,
    `const paint=(style:{color:string})=>{style.color='red';document.body.style.color=style.color;};paint({color:'var(--ui-color-text)'});`,
    `const paint=(width:number)=>{width++;document.body.style.width=''+width+'px';};paint(0);`,
  ];
  for (const source of variants) {
    const { scan } = await fixture(t, { 'app/app.ts': source });
    assert.ok(warnings(await scan()).length > 0, source);
  }
  const stable = await fixture(t, { 'app/app.ts': `const theme={inner:{color:'var(--ui-color-text)'}};document.body.style.color=theme.inner.color;` });
  assert.deepEqual((await stable.scan()).diagnostics, []);
});

test('assignment patterns write their targets but computed keys remain reads', async t => {
  const variants = [
    `const theme={color:'var(--ui-color-text)'};({color:theme.color}={color:'red'});document.body.style.color=theme.color;`,
    `const theme={color:'var(--ui-color-text)'};[theme.color]=['red'];document.body.style.color=theme.color;`,
    `const paint=(style:{color:string})=>{({color:style.color}={color:'red'});document.body.style.color=style.color;};paint({color:'var(--ui-color-text)'});`,
    `const paint=(style:{color:string})=>{[style.color]=['red'];document.body.style.color=style.color;};paint({color:'var(--ui-color-text)'});`,
  ];
  for (const source of variants) {
    const { scan } = await fixture(t, { 'app/app.ts': source });
    assert.ok(warnings(await scan()).length > 0, source);
  }
  const read = await fixture(t, { 'app/app.ts': `const theme={color:'var(--ui-color-text)'};const target:any={};({[theme.color]:target.value}={});document.body.style.color=theme.color;` });
  assert.deepEqual((await read.scan()).diagnostics, []);
});

test('computed signals stay unknown when their instance escapes or receives indirect writes', async t => {
  const variants = [
    `Object.assign(this,{color:()=> 'red'});`,
    `mutate(this);`,
    `const alias=this;alias.color=()=> 'red';`,
    `return this;`,
    `this['color']=()=> 'red';`,
    `const mutate=()=>Object.assign(this,{color:()=> 'red'});mutate();`,
  ];
  for (const mutation of variants) {
    const source = `import {Component,computed} from '@angular/core';@Component({selector:'app-test',template:'<p [style.color]="color()"></p>'})class App{readonly color=computed(()=> 'var(--ui-color-text)');change(){${mutation}}paint(){document.body.style.color=this.color();}}`;
    const { scan } = await fixture(t, { 'app/app.ts': source });
    const report = await scan();
    assert.equal(warnings(report).length, 2, mutation);
  }
  const scoped = await fixture(t, { 'app/app.ts': `import {Component,computed} from '@angular/core';@Component({selector:'app-test',template:'<p [style.color]="color()"></p>'})class App{readonly color=computed(()=> 'var(--ui-color-text)');change(){function other(){mutate(this);}const otherObject={change(){mutate(this);}};class Nested{change(){mutate(this);}}}static change(){mutate(this);}}` });
  assert.deepEqual((await scoped.scan()).diagnostics, []);
  const staticOwner = await fixture(t, { 'app/app.ts': `import {computed} from '@angular/core';class App{static readonly color=computed(()=> 'var(--ui-color-text)');static paint(){Object.assign(this,{color:()=> 'red'});document.body.style.color=this.color();}}` });
  assert.equal(warnings(await staticOwner.scan()).length, 1);
});

test('exported helpers and mutable objects are not certified from same-file references', async t => {
  for (const declaration of [`export const paint`, `const paint`]) {
    const extra = declaration.startsWith('export') ? '' : `export {paint};`;
    const { scan } = await fixture(t, {
      'app/app.ts': `${declaration}=(color:string)=>{document.body.style.color=color;};paint('var(--ui-color-text)');${extra}`,
      'app/other.ts': `import {paint} from './app';paint('red');`,
    });
    assert.ok(warnings(await scan()).length > 0);
  }
  const mutable = await fixture(t, {
    'app/app.ts': `export const theme={color:'var(--ui-color-text)'};document.body.style.color=theme.color;`,
    'app/other.ts': `import {theme} from './app';theme.color='red';`,
  });
  assert.ok(warnings(await mutable.scan()).length > 0);
});

test('Map.set returned receivers cannot hide chained or escaping mutations', async t => {
  const chained = await fixture(t, { 'app/app.ts': `export class Attributes{private readonly owned=new Map<string,string>();paint(){this.owned.set('lang','ja').set('style','color:red');}restore(){for(const [name,value] of this.owned)document.body.setAttribute(name,value);}}` });
  assert.ok(warnings(await chained.scan()).some(d => d.message.includes('attribute name')));
  const escaped = await fixture(t, { 'app/app.ts': `class Attributes{private readonly owned=new Map<string,string>();paint(){const alias=this.owned.set('lang','ja');alias.set(getName(),'red');}restore(){for(const [name,value] of this.owned)document.body.setAttribute(name,value);}}` });
  assert.ok(warnings(await escaped.scan()).some(d => d.message.includes('attribute name')));
  const closed = await fixture(t, { 'app/app.ts': `export class Attributes{private readonly owned=new Map<string,string>();private apply(name:string){this.owned.set(name,'ja');}paint(){this.apply('lang');}restore(){for(const [name,value] of this.owned)document.body.setAttribute(name,value);}}` });
  assert.deepEqual((await closed.scan()).diagnostics, []);
});

test('all token categories reject fixed values and accept their semantic variables', async t => {
  const cases = [
    ['color', '#abc', 'var(--ui-color-text)'],
    ['font-family', 'Arial', 'var(--ui-font-body)'],
    ['font-size', '18px', 'var(--ui-text-body)'],
    ['line-height', '1.5', 'var(--ui-leading-body)'],
    ['font-weight', '500', 'var(--ui-weight-body)'],
    ['padding-inline', '12px', 'var(--ui-space-control-x)'],
    ['border-radius', '8px', 'var(--ui-radius-control)'],
    ['min-width', '240px', 'var(--ui-size-dialog)'],
    ['border-width', '2px', 'var(--ui-border-control)'],
    ['transition-duration', '300ms', 'var(--ui-motion-duration)'],
    ['transition-timing-function', 'ease-in', 'var(--ui-motion-easing)'],
    ['opacity', '0.5', 'var(--ui-opacity-watermark)'],
  ];
  for (const [property, literal, semantic] of cases) {
    await t.test(property, async tt => {
      const bad = await fixture(tt, { 'app/style.css': `.bad { ${property}: ${literal}; }` });
      const report = await bad.scan();
      assert.equal(report.valid, false, JSON.stringify(report));
      const finding = errors(report).find(item => item.rule === 'literal-token');
      assert.ok(finding, JSON.stringify(report));
      bad.config.checks!.exceptions = [{ file: finding.file, rule: finding.rule, source: finding.source, reason: `Reviewed ${property} requirement for this isolated fixture` }];
      const exceptionReport = await bad.scan();
      assert.equal(exceptionReport.valid, true, JSON.stringify(exceptionReport));
      assert.equal(exceptionReport.exceptions.length, 1);
      const good = await fixture(tt, { 'app/style.css': `.good { ${property}: ${semantic}; }` });
      assert.equal((await good.scan()).valid, true);
    });
  }
});

test('CSS shorthands, nested functions and fallback literals are checked individually', async t => {
  const { scan } = await fixture(t, { 'app/styles.css': `
.card {
  padding: 0 var(--ui-space-page) 5px;
  border: var(--ui-border-control) solid #abc;
  margin-block: calc(var(--ui-space-page) + 6px);
  color: var(--ui-color-text, red);
  background: linear-gradient(var(--ui-color-surface), #def);
  transition: opacity var(--ui-motion-duration) ease-in;
}` });
  const report = await scan();
  assert.equal(report.valid, false);
  for (const literal of ['5px', '#abc', '6px', 'red', '#def', 'ease-in']) {
    assert.ok(errors(report).some(item => item.source.includes(literal)), `${literal}: ${JSON.stringify(report)}`);
  }
  assert.ok(errors(report).every(item => item.line > 0 && item.column > 0 && item.message && item.suggestion));
  assert.ok(report.checked > 0);
});

test('primitive references, unknown roles and wrong-purpose semantic roles fail', async t => {
  const { scan } = await fixture(t, { 'app/styles.css': `.a { color: var(--ui-p-ink); }
.b { color: var(--ui-color-nonexistent); }
.c { padding: var(--ui-color-text); }` });
  const report = await scan();
  for (const rule of ['primitive-reference', 'unknown-token', 'token-category']) {
    assert.ok(errors(report).some(item => item.rule === rule), JSON.stringify(report));
  }
});

test('reset values, zero and property-appropriate structural keywords are accepted', async t => {
  const { scan } = await fixture(t, { 'app/styles.css': `.layout {
display: grid; position: relative; box-sizing: border-box;
width: auto; max-width: none; height: fit-content;
margin: 0 auto; padding: 0; color: inherit;
border: 0; font: inherit; opacity: initial;
}` });
  assert.equal((await scan()).valid, true);
});

test('inline and referenced templates and styles report violations in their source files', async t => {
  const { scan } = await fixture(t, {
    'app/inline.ts': component('<p style="color: #aabbcc">Inline</p>', ',styles:[".inline { margin: 4px; }"]'),
    'app/external.ts': `import {Component} from '@angular/core';
@Component({selector:'app-external',templateUrl:'./view.html',styleUrls:['./view.scss']}) export class External {}`,
    'app/view.html': '<section style="padding: 11px">External</section>',
    'app/view.scss': '.external { font-size: 19px; }',
  }, { ...checks(), source_roots: ['app/inline.ts', 'app/external.ts'] });
  const report = await scan();
  for (const [file, value] of [['app/inline.ts', '#aabbcc'], ['app/inline.ts', '4px'], ['app/view.html', '11px'], ['app/view.scss', '19px']]) {
    assert.ok(errors(report).some(item => item.file === file && item.rule === 'literal-token' && item.source.includes(value)),
      JSON.stringify(report));
  }
});

test('safe constant evaluation follows aliases, concatenation and arrays without executing code', async t => {
  const { scan } = await fixture(t, { 'app/app.ts': `import {Component} from '@angular/core';
const COLOR = '#ab' + 'c'; const DECLARATION = '.box { color: ' + COLOR + '; }';
const STYLES = [DECLARATION]; const TEMPLATE = '<div class="' + 'md:hover:p-4' + '">Test</div>';
@Component({selector:'app-test',styles:STYLES,template:TEMPLATE}) export class App {}` });
  const report = await scan();
  assert.equal(report.valid, false);
  assert.ok(errors(report).some(item => item.source.includes('#abc')), JSON.stringify(report));
  assert.ok(errors(report).some(item => item.source.includes('p-4')), JSON.stringify(report));
});

test('shared imported styles report one original source finding while repeated rules in one literal remain ambiguous', async t => {
  const { root, config, scan } = await fixture(t, {
    'app/shared.ts': '// Shared declaration\nexport const SHARED = `.box { padding: 12px; }`;',
    'app/first.ts': `import {Component} from '@angular/core'; import {SHARED} from './shared'; @Component({selector:'app-first',template:'',styles:[SHARED]}) export class First {}`,
    'app/second.ts': `import {Component} from '@angular/core'; import {SHARED as ALIAS} from './shared'; @Component({selector:'app-second',template:'',styles:[ALIAS]}) export class Second {}`,
  });
  const report = await scan();
  const findings = errors(report).filter(item => item.rule === 'literal-token');
  assert.equal(findings.length, 1, JSON.stringify(report));
  assert.equal(findings[0].file, 'app/shared.ts');
  assert.equal(findings[0].line, 2);
  await writeFile(resolve(root, 'app/shared.ts'), '// Shared declaration\nexport const SHARED = `.box { padding: 12px; }\n.box { padding: 12px; }`;');
  const repeated = await scan();
  const duplicates = errors(repeated).filter(item => item.rule === 'literal-token');
  assert.equal(duplicates.length, 2, JSON.stringify(repeated));
  assert.equal(duplicates[0].source, duplicates[1].source);
  config.checks!.exceptions = [{ file: 'app/shared.ts', rule: 'literal-token', source: duplicates[0].source, reason: 'Repeated source needs coordinates' }];
  assert.ok(errors(await scan()).some(item => item.rule === 'exception-error'));
});

test('Tailwind variants and arbitrary values fail while semantic utilities and local classes pass', async t => {
  const bad = await fixture(t, { 'app/app.ts': component('<p class="sm:hover:p-4 md:text-red-500 rounded-[8px]">Bad</p>') });
  const report = await bad.scan();
  for (const utility of ['p-4', 'text-red-500', 'rounded-[8px]']) {
    assert.ok(errors(report).some(item => item.source.includes(utility)), JSON.stringify(report));
  }
  const good = await fixture(t, {
    'app/app.ts': component('<p class="md:hover:p-page text-color-text text-size-body font-family-body local">Good</p>'),
    'app/style.css': '.local { padding: var(--ui-space-page); color: var(--ui-color-text); }',
  });
  assert.equal((await good.scan()).valid, true);
});

test('only parsed CSS class selectors grant local utility names, including later inline metadata', async t => {
  for (const css of ['/* .bg-red-500 */', `.holder { content: '.bg-red-500'; }`, `[data-theme=".bg-red-500"] {}`]) {
    const { scan } = await fixture(t, { 'app/app.ts': component('<p class="bg-red-500">Must fail</p>'), 'app/styles.css': css });
    const report = await scan();
    assert.equal(report.valid, false, JSON.stringify(report));
    assert.ok(errors(report).some(item => item.rule === 'literal-token' && item.source.includes('bg-red-500')));
  }
  const { scan } = await fixture(t, { 'app/app.ts': component('<p class="text-custom">Semantic custom style</p>', `,styles:[".text-custom { color: var(--ui-color-text); }"]`) });
  assert.equal((await scan()).valid, true);
});

test('host and style/class bindings inspect known literals even within dynamic branches', async t => {
  const { scan } = await fixture(t, { 'app/app.ts': component(
    `<p [style.color]="condition ? '#abc' : value" [style.padding.px]="8" [class]="condition ? 'p-4' : value">Bound</p>`,
    `,host:{'[style.border-radius]':"condition ? '7px' : value",'[class]':"condition ? 'text-red-500' : value"}`,
  ) });
  const report = await scan();
  for (const literal of ['#abc', '8', 'p-4', '7px', 'text-red-500']) {
    assert.ok(errors(report).some(item => item.source.includes(literal)), `${literal}: ${JSON.stringify(report)}`);
  }
  assert.ok(warnings(report).length > 0, JSON.stringify(report));
});

test('DOM style sinks and renderer calls are inspected without scanning unrelated business data', async t => {
  const { scan } = await fixture(t, { 'app/dom.ts': `
import {Renderer2} from '@angular/core';
const data = {color:'#abc', padding:'4px', class:'p-4'};
// color: #aabbcc; class="text-red-500"
function paint(el: HTMLElement, renderer: Renderer2) {
 el.style.color = '#def';
 el.style.setProperty('padding-inline', '9px');
 renderer.setStyle(el, 'border-radius', '6px');
}
` });
  const report = await scan();
  for (const literal of ['#def', '9px', '6px']) {
    assert.ok(errors(report).some(item => item.source.includes(literal)), JSON.stringify(report));
  }
  assert.ok(errors(report).every(item => !item.source.includes('#abc') && !item.source.includes('4px')));
});

test('typed DOM and Renderer2 attribute style writes are inspected without business-method false positives', async t => {
  const bad = await fixture(t, { 'app/dom.ts': `import {Renderer2} from '@angular/core';
function paint(el: HTMLElement, svg: SVGElement, renderer: Renderer2, attribute: string) {
 el.setAttribute('style', 'color:red');
 svg.setAttribute('fill', '#abc');
 const button = document.createElement('button'); button.setAttribute('style', 'padding:8px');
 const path = document.createElementNS('http://www.w3.org/2000/svg', 'path'); path.setAttribute('stroke', '#def');
 renderer.setAttribute(el, 'style', 'padding:12px');
 el.setAttribute(attribute, 'unknown');
}` });
  const badReport = await bad.scan();
  for (const source of ['color:red', 'fill:#abc', 'padding:12px', 'padding:8px', 'stroke:#def']) assert.ok(errors(badReport).some(item => item.source.includes(source)), JSON.stringify(badReport));
  assert.ok(warnings(badReport).some(item => item.message.includes('attribute name')));
  const good = await fixture(t, { 'app/dom.ts': `
const business = { setAttribute(name: string, value: string) { return name + value; } };
function paint(el: Element) {
 el.setAttribute('style', 'color:var(--ui-color-text)');
 el.setAttribute('title', 'Red product');
 business.setAttribute('style', 'color:red');
}` });
  const goodReport = await good.scan();
  assert.equal(goodReport.valid, true, JSON.stringify(goodReport));
  assert.ok(goodReport.checked > 0);
  assert.equal(errors(goodReport).length, 0);
});

test('host attr.style and attr.class bindings share style/class inspection', async t => {
  const bad = await fixture(t, { 'app/app.ts': `import {Component,HostBinding} from '@angular/core';
@Component({selector:'app-test',template:'',host:{'[attr.style]':"'padding:12px'",'[attr.class]':"'p-4'"}})
export class App { @HostBinding('attr.style') style = 'color:red'; @HostBinding('attr.class') classes = 'text-red-500'; }` });
  const report = await bad.scan();
  for (const source of ['padding:12px', 'p-4', 'color:red', 'text-red-500']) assert.ok(errors(report).some(item => item.source.includes(source)), JSON.stringify(report));
  const good = await fixture(t, { 'app/app.ts': `import {Component,HostBinding} from '@angular/core';
@Component({selector:'app-test',template:'',host:{'[attr.style]':"'color:var(--ui-color-text)'"}})
export class App { @HostBinding('attr.style') style = 'color:var(--ui-color-text)'; }` });
  assert.equal((await good.scan()).valid, true);
});

test('incomplete dynamic string suffixes warn without inventing violations, while concrete arithmetic pieces fail', async t => {
  const { root, scan } = await fixture(t, { 'app/dom.ts': `declare const el: HTMLElement; declare const value: number;
el.style.width = value + 'px';
el.style.transform = 'scale(' + value + ')';` });
  const dynamic = await scan();
  assert.equal(dynamic.valid, true, JSON.stringify(dynamic));
  assert.ok(warnings(dynamic).length > 0);
  assert.equal(errors(dynamic).length, 0);
  await writeFile(resolve(root, 'app/dom.ts'), `declare const el: HTMLElement; declare const value: number;
el.style.width = 'calc(12ch * ' + value + ')';`);
  const concrete = await scan();
  assert.equal(concrete.valid, false, JSON.stringify(concrete));
  assert.ok(errors(concrete).some(item => item.rule === 'literal-token' && item.source.includes('12ch')));
  assert.ok(!errors(concrete).some(item => item.rule === 'parse-error'));
});

test('one dynamic binding aggregates speculative prefix expansions but finite branches retain their values', async t => {
  const { config, scan } = await fixture(t, { 'app/app.ts': component(
    `<p [style.width]="'calc(12ch * '+value+')'">Dynamic arithmetic</p>`,
  ) });
  const report = await scan();
  const concrete = errors(report).filter(item => item.rule === 'literal-token' && item.message.includes('12ch'));
  assert.equal(concrete.length, 1, JSON.stringify(report));
  assert.ok(concrete[0].source.includes('[style.width]'));
  assert.ok(concrete[0].source.endsWith('width:(dynamic expression; fixed 12ch)'));
  config.checks!.exceptions = [{ file: concrete[0].file, rule: concrete[0].rule, source: concrete[0].source, reason: 'Data-driven arithmetic uses a justified character width', line: concrete[0].line, column: concrete[0].column }];
  assert.equal((await scan()).valid, true);
  const finite = await fixture(t, { 'app/app.ts': component(`<p [style.color]="condition ? 'red' : 'blue'">Finite alternatives</p>`) });
  const branches = errors(await finite.scan()).filter(item => item.rule === 'literal-token');
  assert.equal(branches.length, 2);
  assert.ok(branches.some(item => item.source.endsWith('color:red')));
  assert.ok(branches.some(item => item.source.endsWith('color:blue')));
});

test('dynamic bindings and unexpanded Sass report warnings; warning-only scans succeed', async t => {
  const { scan } = await fixture(t, {
    'app/app.ts': component('<p [style.color]="value" [class]="value">Dynamic</p>'),
    'app/style.scss': '.sass { color: $palette; @include surface(); }',
  });
  const report = await scan();
  assert.equal(report.valid, true, JSON.stringify(report));
  assert.equal(report.status, 'warnings');
  assert.ok(warnings(report).some(item => item.file === 'app/app.ts'));
  assert.ok(warnings(report).some(item => item.file === 'app/style.scss'));
});

test('native HTML, local Angular declarations and generated component declarations are permitted', async t => {
  const generated = `import {Component} from '@angular/core';
@Component({selector:'ui-approved',template:''}) export class Approved {}`;
  const { root, config } = await fixture(t, {
    'app/app.ts': `import {Component,Directive} from '@angular/core';
@Directive({selector:'[localMark]'}) export class LocalMark {}
@Component({selector:'local-card',template:''}) export class LocalCard {}
@Component({selector:'app-test',imports:[LocalCard,LocalMark],template:'<main><local-card localMark></local-card><ui-approved></ui-approved><button>Save</button></main>'}) export class App {}`,
  });
  const policy = createSourcePolicy(config, new Map([[`${config.output}/angular/approved.ts`, generated]]));
  assert.equal((await checkSources({ root, config, policy })).valid, true);
});

const foreign = `import * as i0 from '@angular/core';
export declare class ForeignCard { static ɵcmp: i0.ɵɵComponentDeclaration<ForeignCard, "foreign-card", never, {}, {}, never, never, true, never>; }
export declare class ForeignMark { static ɵdir: i0.ɵɵDirectiveDeclaration<ForeignMark, "[foreignMark]", never, {}, {}, never, never, true, never>; }
export declare class ForeignModule { static ɵmod: i0.ɵɵNgModuleDeclaration<ForeignModule, [typeof ForeignCard, typeof ForeignMark], never, [typeof ForeignCard, typeof ForeignMark]>; }`;

test('foreign Ivy component/directive and NgModule exports require module/public-export approvals', async t => {
  const files = {
    'node_modules/foreign-ui/package.json': JSON.stringify({ name: 'foreign-ui', version: '1.0.0', types: 'index.d.ts' }),
    'node_modules/foreign-ui/index.d.ts': foreign,
    'app/reexports.ts': `export {ForeignCard as PublicCard,ForeignMark,ForeignModule} from 'foreign-ui';`,
    'app/app.ts': `import {Component} from '@angular/core'; import {PublicCard as Card,ForeignModule} from './reexports';
@Component({selector:'app-test',imports:[Card,ForeignModule],template:'<foreign-card foreignMark></foreign-card>'}) export class App {}`,
  };
  const denied = await fixture(t, files);
  const report = await denied.scan();
  assert.equal(report.valid, false, JSON.stringify(report));
  assert.ok(errors(report).some(item => item.rule === 'unapproved-component' && item.source.includes('foreign-card')));
  assert.ok(errors(report).some(item => item.rule === 'unapproved-component' && item.source.includes('foreignMark')));
  denied.config.checks!.approved_components = [
    { module: 'different-library', export: 'ForeignCard', reason: 'Matching export from a different library is insufficient' },
    { module: 'foreign-ui', export: 'DifferentMark', reason: 'Matching library with a different export is insufficient' },
  ];
  const wrongIdentity = await denied.scan();
  assert.equal(errors(wrongIdentity).filter(item => item.rule === 'unapproved-component').length, 2, JSON.stringify(wrongIdentity));
  const settings = checks();
  settings.approved_components = [
    { module: 'foreign-ui', export: 'ForeignCard', reason: 'Approved third-party card' },
    { module: 'foreign-ui', export: 'ForeignMark', reason: 'Approved third-party directive' },
  ];
  const allowed = await fixture(t, files, settings);
  const approvedReport = await allowed.scan();
  assert.equal(approvedReport.valid, true, JSON.stringify(approvedReport));
});

test('asterisk microsyntax matches foreign structural directive selectors without passing AST values to CSS selectors', async t => {
  const { config, scan } = await fixture(t, {
    'node_modules/foreign-ui/package.json': JSON.stringify({ name: 'foreign-ui', version: '1.0.0', types: 'index.d.ts' }),
    'node_modules/foreign-ui/index.d.ts': `import * as i0 from '@angular/core';
export declare class ForeignRepeat { static ɵdir: i0.ɵɵDirectiveDeclaration<ForeignRepeat, "[foreignRepeat][foreignRepeatOf]", never, {foreignRepeatOf:"foreignRepeatOf"}, {}, never, never, true, never>; }`,
    'app/app.ts': `import {Component} from '@angular/core'; import {ForeignRepeat} from 'foreign-ui';
@Component({selector:'app-test',imports:[ForeignRepeat],template:'<p *foreignRepeat="let row of rows">{{row}}</p>'}) export class App { rows = ['First']; }`,
  });
  const denied = await scan();
  assert.equal(denied.valid, false, JSON.stringify(denied));
  assert.ok(errors(denied).some(item => item.rule === 'unapproved-component' && item.source.includes('*foreignRepeat')));
  assert.ok(!errors(denied).some(item => item.rule === 'parse-error'));
  config.checks!.approved_components = [{ module: 'foreign-ui', export: 'ForeignRepeat', reason: 'Reviewed structural collection directive' }];
  const approved = await scan();
  assert.equal(approved.valid, true, JSON.stringify(approved));
});

test('Angular common/forms NgModules permit their exported builtins, structural directives and ng-container', async t => {
  const { root, scan } = await fixture(t, {
    'app/app.ts': `import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule,ReactiveFormsModule,FormControl} from '@angular/forms';
@Component({selector:'app-test',imports:[CommonModule,FormsModule,ReactiveFormsModule],template:'<ng-container *ngIf="shown"><p *ngFor="let row of rows">{{row}}</p><input [(ngModel)]="name"><input [formControl]="control"></ng-container>'})
export class App { shown = true; rows = ['First']; name = ''; control = new FormControl(''); }`,
  });
  await symlink(resolve(repository, 'node_modules'), resolve(root, 'node_modules'));
  const report = await scan();
  assert.equal(report.valid, true, JSON.stringify(report));
  assert.ok(report.checked > 1, JSON.stringify(report));
  assert.ok(!report.diagnostics.some(item => item.rule === 'unapproved-component'));
});

test('reasoned exact exceptions suppress one matching violation and reject stale/ambiguous matches', async t => {
  const { config, root, scan } = await fixture(t, { 'app/style.css': '.chart { color: #abc; }' });
  const original = (await scan()).diagnostics.find(item => item.rule === 'literal-token');
  assert.ok(original);
  config.checks!.exceptions = [{ file: original.file, rule: original.rule, source: original.source, reason: 'Color encodes an externally defined data series' }];
  const accepted = await scan();
  assert.equal(accepted.valid, true, JSON.stringify(accepted));
  assert.equal(accepted.exceptions.length, 1);
  await writeFile(resolve(root, 'app/style.css'), '.chart { color: #abc; }\n.other { color: #abc; }');
  const distinct = await scan();
  assert.equal(distinct.valid, false);
  assert.equal(distinct.exceptions.length, 1);
  assert.ok(errors(distinct).some(item => item.rule === 'literal-token' && item.source.includes('.other')));
  assert.ok(!errors(distinct).some(item => item.rule === 'exception-error'));
  await writeFile(resolve(root, 'app/style.css'), '.chart { color: var(--ui-color-text); }');
  const stale = await scan();
  assert.ok(errors(stale).some(item => item.rule === 'exception-error'), JSON.stringify(stale));
  await writeFile(resolve(root, 'app/style.css'), '.chart { color: #abc; }\n.chart { color: #abc; }');
  const ambiguous = await scan();
  assert.ok(errors(ambiguous).some(item => item.rule === 'exception-error'), JSON.stringify(ambiguous));
});

test('exceptions cannot hide parser failures or suppress the same finding twice', async t => {
  const { config, root, scan } = await fixture(t, { 'app/style.css': '.chart { color: #abc; }' });
  const finding = (await scan()).diagnostics.find(item => item.rule === 'literal-token');
  assert.ok(finding);
  const exception = { file: finding.file, rule: finding.rule, source: finding.source, reason: 'Data series color' };
  config.checks!.exceptions = [exception, { ...exception, reason: 'Duplicated exception' }];
  const duplicate = await scan();
  assert.equal(duplicate.valid, false);
  assert.ok(errors(duplicate).some(item => item.rule === 'exception-error'));
  await writeFile(resolve(root, 'app/style.css'), '.chart { color: #abc;');
  config.checks!.exceptions = [{ file: 'app/style.css', rule: 'parse-error', source: '.chart', reason: 'Parser failure is not suppressible' }];
  const syntax = await scan();
  assert.equal(syntax.valid, false);
  assert.ok(errors(syntax).some(item => item.rule === 'parse-error'));
  assert.ok(errors(syntax).some(item => item.rule === 'exception-error'));
});

test('optional exception coordinates disambiguate repeated sources and reject stale positions', async t => {
  for (const css of ['.chart { color: #abc; }\n.chart { color: #abc; }', '.chart { color: #abc; } .chart { color: #abc; }']) {
    const { config, scan } = await fixture(t, { 'app/style.css': css });
    const original = await scan();
    const findings = errors(original).filter(item => item.rule === 'literal-token');
    assert.equal(findings.length, 2);
    assert.equal(findings[0].source, findings[1].source);
    const exception = { file: findings[0].file, rule: findings[0].rule, source: findings[0].source, reason: 'Reviewed the first data-series occurrence' };
    config.checks!.exceptions = [exception];
    const ambiguous = await scan();
    assert.ok(errors(ambiguous).some(item => item.rule === 'exception-error'));
    config.checks!.exceptions = [{ ...exception, line: findings[0].line, column: findings[0].column }];
    const exact = await scan();
    assert.equal(exact.exceptions.length, 1, JSON.stringify(exact));
    assert.equal(exact.exceptions[0].line, findings[0].line);
    assert.equal(exact.exceptions[0].column, findings[0].column);
    assert.equal(errors(exact).filter(item => item.rule === 'literal-token').length, 1);
    assert.ok(!errors(exact).some(item => item.rule === 'exception-error'));
    config.checks!.exceptions = [{ ...exception, line: findings[0].line, column: 999 }];
    const stale = await scan();
    assert.ok(errors(stale).some(item => item.rule === 'exception-error'));
  }
});

test('unsupported application expressions are never executed while scanning', async t => {
  const { scan } = await fixture(t, { 'app/app.ts': `import {Component} from '@angular/core';
const TEMPLATE = (() => { throw new Error('Application evaluation must not run'); })();
@Component({selector:'app-test',template:TEMPLATE}) export class App {}` });
  const report = await scan();
  assert.equal(report.valid, true, JSON.stringify(report));
  assert.ok(warnings(report).some(item => item.rule === 'unresolved'));
});

test('missing and empty source roots, missing external resources and malformed input fail closed', async t => {
  const cases: Record<string, Record<string, string>> = {
    missing: {},
    empty: { 'app/readme.md': 'No inspectable sources' },
    external: { 'app/app.ts': `import {Component} from '@angular/core'; @Component({selector:'app-test',templateUrl:'./missing.html'}) export class App {}` },
    css: { 'app/style.css': '.bad { color: #abc;' },
    ts: { 'app/app.ts': '@Component({ template: ' },
    html: { 'app/view.html': '<p><span></p>' },
  };
  for (const [name, files] of Object.entries(cases)) {
    await t.test(name, async tt => {
      const { scan } = await fixture(tt, files);
      const report = await scan();
      assert.equal(report.valid, false, JSON.stringify(report));
      assert.ok(errors(report).length > 0);
    });
  }
});

test('symlink sources and external resource escapes are rejected', async t => {
  const { root, scan } = await fixture(t, { 'app/app.ts': component('Safe') });
  await writeFile(resolve(root, 'outside.css'), '.outside { color: #abc; }');
  await symlink(resolve(root, 'outside.css'), resolve(root, 'app/link.css'));
  const linked = await scan();
  assert.equal(linked.valid, false, JSON.stringify(linked));
  assert.ok(errors(linked).some(item => item.rule === 'source-error'));
  await rm(resolve(root, 'app/link.css'));
  await writeFile(resolve(root, 'app/app.ts'), `import {Component} from '@angular/core'; @Component({selector:'app-test',templateUrl:'../../outside.html'}) export class App {}`);
  const escaped = await scan();
  assert.equal(escaped.valid, false, JSON.stringify(escaped));
});

test('tsconfig extends cannot read outside the root or through a nested source symlink', async t => {
  const outside = await mkdtemp(resolve(tmpdir(), 'ui-config-outside-'));
  t.after(() => rm(outside, { recursive: true, force: true }));
  const outsideConfig = resolve(outside, 'base.json');
  await writeFile(outsideConfig, JSON.stringify({ compilerOptions: { target: 'ES2022' } }));
  const previousRead = ts.sys.readFile, previousFsRead = fsSync.readFileSync; const outsideReads: string[] = []; const aliasPaths = new Set<string>();
  ts.sys.readFile = (file, encoding) => { if (resolve(file) === outsideConfig) outsideReads.push(file); return previousRead(file, encoding); };
  fsSync.readFileSync = new Proxy(previousFsRead, { apply(target, receiver, args) { if (typeof args[0] === 'string' && (resolve(args[0]) === outsideConfig || aliasPaths.has(resolve(args[0])))) outsideReads.push(args[0]); return Reflect.apply(target, receiver, args); } });
  t.after(() => { ts.sys.readFile = previousRead; fsSync.readFileSync = previousFsRead; });
  const settings = checks(); settings.tsconfig = 'tsconfig.json';
  const direct = await fixture(t, { 'app/app.ts': 'export const value = true;', 'tsconfig.json': '{}' }, settings);
  await writeFile(resolve(direct.root, 'tsconfig.json'), JSON.stringify({ extends: relative(direct.root, outsideConfig) }));
  const denied = await direct.scan();
  assert.equal(denied.valid, false, JSON.stringify(denied));
  assert.ok(errors(denied).some(item => item.rule === 'source-error'));
  assert.deepEqual(outsideReads, []);
  const nested = await fixture(t, {
    'app/app.ts': 'export const value = true;',
    'tsconfig.json': JSON.stringify({ extends: './configs/base.json' }),
    'configs/base.json': JSON.stringify({ extends: './linked.json' }),
  }, settings);
  aliasPaths.add(resolve(nested.root, 'configs/linked.json'));
  await symlink(outsideConfig, resolve(nested.root, 'configs/linked.json'));
  const linked = await nested.scan();
  assert.equal(linked.valid, false, JSON.stringify(linked));
  assert.ok(errors(linked).some(item => item.rule === 'source-error'));
  assert.deepEqual(outsideReads, []);
});

test('explicit TypeScript resolution options outside the root fail before reading outside source', async t => {
  const outside = await mkdtemp(resolve(tmpdir(), 'ui-resolution-outside-'));
  t.after(() => rm(outside, { recursive: true, force: true }));
  const outsideSource = resolve(outside, 'outside.ts'); await writeFile(outsideSource, 'export const value = true;');
  const previousFsRead = fsSync.readFileSync; const outsideReads: string[] = [];
  fsSync.readFileSync = new Proxy(previousFsRead, { apply(target, receiver, args) { if (typeof args[0] === 'string' && resolve(args[0]) === outsideSource) outsideReads.push(args[0]); return Reflect.apply(target, receiver, args); } });
  t.after(() => { fsSync.readFileSync = previousFsRead; });
  for (const options of [{ baseUrl: outside }, { typeRoots: [outside] }, { paths: { external: [outsideSource] } }]) {
    const settings = checks(); settings.tsconfig = 'tsconfig.json';
    const { scan } = await fixture(t, { 'app/app.ts': 'export const value = true;', 'tsconfig.json': JSON.stringify({ compilerOptions: options }) }, settings);
    const report = await scan();
    assert.equal(report.valid, false, JSON.stringify(report));
    assert.ok(errors(report).some(item => item.rule === 'source-error'));
  }
  assert.deepEqual(outsideReads, []);
});

test('TypeScript import resolution denies outside application source before reading its contents', async t => {
  const outside = await mkdtemp(resolve(tmpdir(), 'ui-source-outside-'));
  t.after(() => rm(outside, { recursive: true, force: true }));
  const outsideSource = resolve(outside, 'outside.ts');
  await writeFile(outsideSource, `export const CSS = '.outside { color: #abc; }';`);
  const previousRead = ts.sys.readFile, previousFsRead = fsSync.readFileSync; const outsideReads: string[] = []; const aliasPaths = new Set<string>();
  ts.sys.readFile = (file, encoding) => { if (resolve(file) === outsideSource) outsideReads.push(file); return previousRead(file, encoding); };
  fsSync.readFileSync = new Proxy(previousFsRead, { apply(target, receiver, args) { if (typeof args[0] === 'string' && (resolve(args[0]) === outsideSource || aliasPaths.has(resolve(args[0])))) outsideReads.push(args[0]); return Reflect.apply(target, receiver, args); } });
  t.after(() => { ts.sys.readFile = previousRead; fsSync.readFileSync = previousFsRead; });
  const { root, scan } = await fixture(t, { 'app/app.ts': '' });
  const sourceImport = relative(resolve(root, 'app'), outsideSource);
  await writeFile(resolve(root, 'app/app.ts'), `import {CSS} from ${JSON.stringify(sourceImport)}; export const value = CSS;`);
  const report = await scan();
  assert.equal(report.valid, false, JSON.stringify(report));
  assert.ok(errors(report).some(item => item.rule === 'source-error'));
  assert.deepEqual(outsideReads, []);
  await mkdir(resolve(root, 'shared'));
  await writeFile(resolve(root, 'shared/bridge.ts'), `export {CSS} from ${JSON.stringify(relative(resolve(root, 'shared'), outsideSource))};`);
  await writeFile(resolve(root, 'app/app.ts'), `import {CSS} from '../shared/bridge'; export const value = CSS;`);
  const transitive = await scan();
  assert.equal(transitive.valid, false, JSON.stringify(transitive));
  assert.ok(errors(transitive).some(item => item.rule === 'source-error'));
  assert.deepEqual(outsideReads, []);
  const linkedSource = resolve(root, 'shared/linked.ts'); aliasPaths.add(linkedSource);
  await symlink(outsideSource, linkedSource);
  await writeFile(resolve(root, 'app/app.ts'), `import {CSS} from '../shared/linked'; export const value = CSS;`);
  const linked = await scan();
  assert.equal(linked.valid, false, JSON.stringify(linked));
  assert.ok(errors(linked).some(item => item.rule === 'source-error'));
  assert.deepEqual(outsideReads, []);
});

test('installed JavaScript dependency entries are readable metadata but cannot link outside their dependency root', async t => {
  const settings = checks(); settings.tsconfig = 'tsconfig.json';
  const { root, scan } = await fixture(t, {
    'tsconfig.json': JSON.stringify({ compilerOptions: { allowJs: true, maxNodeModuleJsDepth: 1, module: 'ESNext', moduleResolution: 'Bundler', target: 'ES2022' } }),
    'app/app.ts': `import {value} from 'plain-js'; export const output = value;`,
    'node_modules/plain-js/package.json': JSON.stringify({ name: 'plain-js', main: './index.js' }),
    'node_modules/plain-js/index.js': `exports.value = true; throw new Error('Dependency code must not execute');`,
  }, settings);
  const entry = resolve(root, 'node_modules/plain-js/index.js');
  const canonicalEntry = fsSync.realpathSync(entry);
  const initialRead = fsSync.readFileSync; const metadataReads: string[] = [];
  fsSync.readFileSync = new Proxy(initialRead, { apply(target, receiver, args) { if (typeof args[0] === 'string' && [entry, canonicalEntry].includes(resolve(args[0]))) metadataReads.push(args[0]); return Reflect.apply(target, receiver, args); } });
  try { assert.equal((await scan()).valid, true); assert.ok(metadataReads.length > 0); } finally { fsSync.readFileSync = initialRead; }
  const outside = await mkdtemp(resolve(tmpdir(), 'ui-dependency-outside-'));
  t.after(() => rm(outside, { recursive: true, force: true }));
  const outsideSource = resolve(outside, 'outside.js'); await writeFile(outsideSource, 'exports.value = true;');
  const canonicalOutsideSource = fsSync.realpathSync(outsideSource);
  await rm(entry); await symlink(outsideSource, entry);
  const previousFsRead = fsSync.readFileSync; const outsideReads: string[] = [];
  fsSync.readFileSync = new Proxy(previousFsRead, { apply(target, receiver, args) { if (typeof args[0] === 'string' && [outsideSource, canonicalOutsideSource, entry, canonicalEntry].includes(resolve(args[0]))) outsideReads.push(args[0]); return Reflect.apply(target, receiver, args); } });
  t.after(() => { fsSync.readFileSync = previousFsRead; });
  const report = await scan();
  assert.equal(report.valid, false, JSON.stringify(report));
  assert.ok(errors(report).some(item => item.rule === 'source-error'));
  assert.deepEqual(outsideReads, []);
});

test('legacy configuration explicitly reports static checks as not configured', async t => {
  const { root, config } = await fixture(t, { 'app/style.css': '.bad { color: #abc; }' });
  delete config.checks;
  const report = await checkSources({ root, config, policy: createSourcePolicy(config) });
  assert.equal(report.status, 'not_configured');
  assert.equal(report.valid, true);
  assert.equal(report.files, 0);
});

test('component class approvals respect inline/external encapsulation and explicit global styles', async t => {
  const css = '.bg-red-500 { background: var(--ui-color-surface); }';
  const source = (styles: string, mode = '', secondStyles = '') => `import {Component,ViewEncapsulation} from '@angular/core';
@Component({selector:'first-view',template:'<p class="bg-red-500" data-owner="first"></p>',${styles}${mode}}) export class First {}
@Component({selector:'second-view',template:'<p class="bg-red-500" data-owner="second"></p>'${secondStyles}}) export class Second {}`;
  for (const [name, style, mode, extra, valid] of [
    ['inline emulated', `styles:[${JSON.stringify(css)}]`, '', {}, false],
    ['inline shadow', `styles:[${JSON.stringify(css)}]`, ',encapsulation:ViewEncapsulation.ShadowDom', {}, false],
    ['external emulated', `styleUrl:'./scoped.css'`, '', { 'app/scoped.css': css }, false],
    ['external shadow', `styleUrl:'./scoped.css'`, ',encapsulation:ViewEncapsulation.ShadowDom', { 'app/scoped.css': css }, false],
    ['inline None', `styles:[${JSON.stringify(css)}]`, ',encapsulation:ViewEncapsulation.None', {}, true],
    ['external None', `styleUrl:'./scoped.css'`, ',encapsulation:ViewEncapsulation.None', { 'app/scoped.css': css }, true],
    ['global source CSS', 'styles:[]', '', { 'app/global.css': css }, true],
  ] as Array<[string, string, string, Record<string, string>, boolean]>) {
    await t.test(name, async tt => {
      const { scan } = await fixture(tt, { 'app/app.ts': source(style, mode), ...extra });
      const report = await scan(); assert.equal(report.valid, valid, JSON.stringify(report));
      if (!valid) { assert.ok(errors(report).some(item => item.source.includes('data-owner="second"'))); assert.ok(!errors(report).some(item => item.source.includes('data-owner="first"'))); }
    });
  }
  const shared = await fixture(t, { 'app/app.ts': source(`styleUrl:'./scoped.css'`, '', `,styleUrl:'./scoped.css'`), 'app/scoped.css': css });
  assert.equal((await shared.scan()).valid, true);
  const mixed = await fixture(t, { 'app/app.ts': source(`styleUrl:'./scoped.css'`, '', `,styleUrl:'./scoped.css',encapsulation:ViewEncapsulation.None`) + `\n@Component({selector:'third-view',template:'<p class="bg-red-500"></p>'}) export class Third {}`, 'app/scoped.css': css });
  assert.equal((await mixed.scan()).valid, true);
  const unknown = await fixture(t, { 'app/app.ts': source(`styles:[${JSON.stringify(css)}]`, ',encapsulation:getMode()') });
  const unknownReport = await unknown.scan(); assert.equal(unknownReport.valid, false); assert.ok(warnings(unknownReport).some(item => item.message.includes('encapsulation')));
});

test('component-local classes apply to bindings, host bindings and owned DOM writes but not sibling/free-function sinks', async t => {
  const source = `import {Component,HostBinding} from '@angular/core';
@Component({selector:'owner-view',template:${JSON.stringify(`<p [class.bg-red-500]="true" [ngClass]="['bg-red-500']"></p>`)},styles:['.bg-red-500{background:var(--ui-color-surface)}'],host:{class:'bg-red-500'}})
export class Owner { @HostBinding('attr.class') classes='bg-red-500'; paint(el:HTMLElement) { el.setAttribute('class','bg-red-500'); } }
@Component({selector:'other-view',template:'<p [class.bg-red-500]="true" data-owner="other"></p>',host:{class:'bg-red-500'}})
export class Other { @HostBinding('attr.class') classes='bg-red-500'; paint(el:HTMLElement) { el.setAttribute('class','bg-red-500'); } }
export function outside(el:HTMLElement) { el.setAttribute('class','bg-red-500'); }`;
  const { scan } = await fixture(t, { 'app/app.ts': source }); const report = await scan();
  assert.equal(report.valid, false); assert.ok(errors(report).length >= 5, JSON.stringify(report));
  assert.ok(!errors(report).some(item => item.line === 2 || item.line === 3), JSON.stringify(report));
});

test('false class expressions do not apply classes while unresolved object entries remain inspected', async t => {
  const inactive = await fixture(t, { 'app/app.ts': component(`<p [class.p-4]="false" [ngClass]="{'p-4':false,'text-red-500':null,'rounded-2xl':0,'m-4':''}"></p>`) });
  assert.equal((await inactive.scan()).valid, true);
  const unknown = await fixture(t, { 'app/app.ts': component(`<p [ngClass]="{'p-4':value}"></p>`) });
  const report = await unknown.scan(); assert.equal(report.valid, false); assert.ok(warnings(report).length > 0);
});

test('definite short circuits and constant conditionals do not apply unreachable classes', async t => {
  const inactive = await fixture(t, { 'app/app.ts': component(`<p [class]="false && 'p-4'" [ngClass]="false ?? 'p-4'"></p><p [class]="true ? 'local' : 'p-4'"></p><p [class]="!true && 'p-4'"></p>`) });
  assert.equal((await inactive.scan()).valid, true);
  const dom = await fixture(t, { 'app/dom.ts': `export {}; declare const el:HTMLElement; const inactive=false && 'p-4'; const absent=false ?? 'p-4'; const safe=true ? 'local' : 'p-4'; el.setAttribute('class',inactive); el.setAttribute('class',absent); el.setAttribute('class',safe);` });
  assert.equal((await dom.scan()).valid, true);
  const active = await fixture(t, { 'app/app.ts': component(`<p [class]="true && 'p-4'"></p><p [class]="false || 'p-4'"></p><p [class]="null ?? 'p-4'"></p><p [class]="value && 'p-4'"></p>`) });
  const report = await active.scan(); assert.equal(report.valid, false); assert.equal(errors(report).length, 4); assert.ok(warnings(report).length > 0);
});

test('DOM style operations inspect every finite property name and preserve unresolved names', async t => {
  const { scan } = await fixture(t, { 'app/dom.ts': `import {Renderer2} from '@angular/core'; export {}; declare const flag:boolean, el:HTMLElement;
const property=flag?'display':'color';
el.style.setProperty(property,'red');
el.style[property]='red';
function paint(renderer:Renderer2){renderer.setStyle(el,property,'red');}
const dynamic=flag?'padding':getProperty(); el.style.setProperty(dynamic,'12px');` });
  const report = await scan(); assert.equal(report.valid, false);
  assert.equal(errors(report).filter(item => item.source === 'color:red').length, 3, JSON.stringify(report));
  assert.ok(errors(report).some(item => item.source === 'padding:12px'));
  assert.equal(warnings(report).filter(item => item.message.includes('property')).length, 1, JSON.stringify(report));
});

test('readonly false HostBinding classes remain inactive', async t => {
  const { scan } = await fixture(t, { 'app/app.ts': `import {Component,HostBinding} from '@angular/core'; @Component({selector:'app-test',template:''}) export class App { @HostBinding('class.p-4') readonly active=false; }` });
  assert.equal((await scan()).valid, true);
});

test('undefined is nullish for class/style fallbacks and clears direct bindings', async t => {
  const denied = await fixture(t, { 'app/app.ts': component(`<p [class]="undefined ?? 'p-4'" [style]="undefined ?? 'color:red'"></p>`) });
  const report = await denied.scan(); assert.equal(report.valid, false); assert.equal(errors(report).length, 2);
  const allowed = await fixture(t, { 'app/app.ts': component(`<p [class]="undefined" [style.color]="undefined"></p>`) });
  assert.equal((await allowed.scan()).valid, true);
  const dom = await fixture(t, { 'app/dom.ts': `export {};declare const el:HTMLElement;const property=undefined ?? 'color';el.style.setProperty(property,'red');` });
  assert.equal((await dom.scan()).valid, false);
  const shadow = await fixture(t, { 'app/dom.ts': `export {};declare const el:HTMLElement;const undefined='p-4';el.setAttribute('class',undefined ?? 'local');` });
  assert.equal((await shadow.scan()).valid, false);
});

test('computed cssText keys inspect the stylesheet just like dot assignments', async t => {
  const { scan } = await fixture(t, { 'app/dom.ts': `export {};declare const el:HTMLElement;const name='cssText';el.style['cssText']='color:red';el.style[name]='padding:12px';` });
  const report = await scan(); assert.equal(report.valid, false); assert.equal(errors(report).length, 2, JSON.stringify(report));
});

test('confirmed Angular pipes from aliases, namespaces, reexports and Ivy metadata are non-UI imports', async t => {
  const core = `export declare function Component(value:any):ClassDecorator; export declare function Pipe(value:any):ClassDecorator; export type ɵɵPipeDeclaration<T,N extends string,S extends boolean> = {};`;
  const { scan } = await fixture(t, {
    'node_modules/@angular/core/package.json': JSON.stringify({ name: '@angular/core', types: 'index.d.ts' }),
    'node_modules/@angular/core/index.d.ts': core,
    'node_modules/foreign-pipes/package.json': JSON.stringify({ name: 'foreign-pipes', types: 'index.d.ts' }),
    'node_modules/foreign-pipes/index.d.ts': `import * as i0 from '@angular/core'; export declare class IvyPipe { static ɵpipe:i0.ɵɵPipeDeclaration<IvyPipe,'ivy',true>; }`,
    'app/decorators.ts': `export {Pipe as ReexportedPipe} from '@angular/core';`,
    'app/app.ts': `import {Component,Pipe as Decorate} from '@angular/core'; import * as ng from '@angular/core'; import {ReexportedPipe} from './decorators'; import {IvyPipe} from 'foreign-pipes';
@Decorate({name:'aliased',standalone:true}) export class Aliased {}
@ng.Pipe({name:'namespaced',standalone:true}) export class Namespaced {}
@ReexportedPipe({name:'reexported',standalone:true}) export class Reexported {}
export class Unknown { static ɵpipe = 'business'; }
@Component({selector:'app-test',template:'',imports:[Aliased,Namespaced,Reexported,IvyPipe,Unknown]}) export class App {}`,
  });
  const report = await scan(); assert.equal(report.valid, true); const metadataWarnings = warnings(report).filter(item => item.message.includes('Imported Angular'));
  assert.equal(metadataWarnings.length, 1, JSON.stringify(report)); assert.ok(metadataWarnings[0].source.startsWith('Unknown'));
});

test('DOM style and Renderer2 guards use native member provenance instead of business type names', async t => {
  const business = await fixture(t, { 'app/business.ts': `export class CSSStyleDeclaration { color='business'; cssText='business'; setProperty(name:string,value:string) { return name+value; } }
const record=new CSSStyleDeclaration(); record.color='red'; record.cssText='padding:12px'; record.setProperty('padding','12px');
const renderer={setStyle(el:HTMLElement,name:string,value:string){return name+value;}};
export function update(el:HTMLElement){ renderer.setStyle(el,'color','red'); }` });
  assert.equal((await business.scan()).valid, true);
  const native = await fixture(t, { 'app/native.ts': `export {}; type Alias=CSSStyleDeclaration; class Derived extends CSSStyleDeclaration {}
function paint(el:HTMLElement, style:Alias|CSSStyleProperties, derived:Derived){ el.style.color='red'; style.setProperty('padding','12px'); derived.color='blue'; }` });
  const report = await native.scan(); assert.equal(report.valid, false); assert.ok(errors(report).length >= 3, JSON.stringify(report));
});

test('nested decorated declarations are inspected and native dimensions do not inspect business Angular inputs', async t => {
  const nested = await fixture(t, { 'app/app.ts': `import {Component} from '@angular/core'; export function factory(){ @Component({selector:'nested-view',template:'',styles:['a{color:red}']}) class Nested {} return Nested; }` });
  assert.equal((await nested.scan()).valid, false);
  const native = await fixture(t, { 'app/app.ts': component(`<img width="200"><svg [attr.height]="50"></svg>`) });
  const report = await native.scan(); assert.equal(report.valid, false); assert.ok(errors(report).some(item => item.source.includes('width:200'))); assert.ok(errors(report).some(item => item.source.includes('height:50')));
  const structural = await fixture(t, { 'app/app.ts': `import {Component,Directive,Input} from '@angular/core';
@Directive({selector:'[businessSizing]'}) export class Business { @Input() width=0; }
@Component({selector:'custom-view',template:''}) export class Custom { @Input() width=0; }
@Component({selector:'app-test',imports:[Business,Custom],template:'<img width="100%"><svg height="0"></svg><custom-view [width]="200"></custom-view><img businessSizing [width]="200">'}) export class App {}` });
  assert.equal((await structural.scan()).valid, true);
});

test('foreign static class selectors match Angular compiler conditions, not runtime class bindings', async t => {
  const files = {
    'node_modules/foreign-ui/package.json': JSON.stringify({ name: 'foreign-ui', version: '1.0.0', types: 'index.d.ts' }),
    'node_modules/foreign-ui/index.d.ts': `import * as i0 from '@angular/core'; export declare class Mark { static ɵdir:i0.ɵɵDirectiveDeclaration<Mark,'.foreign',never,{}, {},never,never,true,never>; }`,
    'app/app.ts': `import {Component} from '@angular/core'; import {Mark} from 'foreign-ui'; @Component({selector:'app-test',imports:[Mark],template:'<p class="foreign"></p>'}) export class App {}`,
  };
  const { root, scan } = await fixture(t, files); assert.equal((await scan()).valid, false);
  await writeFile(resolve(root, 'app/app.ts'), `import {Component} from '@angular/core'; import {Mark} from 'foreign-ui'; @Component({selector:'app-test',imports:[Mark],template:'<p [class.foreign]="true"></p>'}) export class App {}`);
  assert.equal((await scan()).valid, true);
});

test('Angular workspace reports uncovered and intentionally excluded projects without scanning them', async t => {
  const input = await fixture(t, {
    'angular.json': JSON.stringify({ projects: {
      app: { root: '', sourceRoot: 'app' },
      admin: { root: 'projects/admin', sourceRoot: 'projects/admin/src' },
      library: { root: 'projects/library', sourceRoot: 'projects/library/src' },
    } }),
    'app/main.ts': 'export const marker = true;',
    'projects/admin/src/main.html': '<div style="color:red"></div>',
  }, { ...checks(), excluded_projects: [{ name: 'library', reason: 'Validated by the library pipeline' }] });
  const report = await input.scan();
  assert.equal(report.valid, true);
  assert.equal(report.files, 1);
  assert.equal(report.diagnostics.length, 1);
  assert.equal(report.diagnostics[0].rule, 'uncovered-project');
  assert.match(report.diagnostics[0].message, /admin.*projects\/admin\/src/);
  assert.deepEqual(report.excluded_projects, [{ name: 'library', source_root: 'projects/library/src', reason: 'Validated by the library pipeline' }]);
});

test('a required source check keeps NOT_CONFIGURED distinguishable from a completed scan', async t => {
  const { config, root } = await fixture(t, {});
  const unconfigured = { ...config, checks: undefined };
  const report = await checkSources({ root, config: unconfigured, policy: createSourcePolicy(unconfigured), requireSourceChecks: true });
  assert.equal(report.status, 'not_configured');
  assert.equal(report.valid, false);
});

test('baseline comparison handles line shifts, replacements, duplicate findings and source failures', async t => {
  const { config, root, scan } = await fixture(t, { 'app/style.css': '.one { color:red }\n' });
  const previous = await scan();
  await writeFile(resolve(root, 'baseline.json'), JSON.stringify({ source: previous }));
  const compare = () => checkSources({ root, config, policy: createSourcePolicy(config), baselinePath: 'baseline.json' });

  await writeFile(resolve(root, 'app/style.css'), '\n.one { color:red }\n');
  const shifted = await compare();
  assert.equal(shifted.valid, true);
  assert.equal(shifted.existing_diagnostics?.length, 1);

  await writeFile(resolve(root, 'app/style.css'), '\n.one { color:blue }\n');
  assert.equal((await compare()).valid, false);

  await writeFile(resolve(root, 'app/style.css'), '.two { color:red }\n');
  assert.equal((await compare()).valid, false);

  await writeFile(resolve(root, 'app/style.css'), '.one { color:red }\n.one { color:red }\n');
  const repeated = await compare();
  assert.equal(repeated.existing_diagnostics?.length, 1);
  assert.equal(errors(repeated).length, 1);

  await writeFile(resolve(root, 'app/style.css'), '.one { color:');
  const unparseable = await scan();
  await writeFile(resolve(root, 'baseline.json'), JSON.stringify(unparseable));
  assert.equal((await compare()).valid, false);
});

test('icon entries are public individually and the optional Lucide entry follows the configuration', async t => {
  const base = '../.ui/generated/angular/';
  const names = ['icons', 'icons/defaults', 'icons/search', 'icons/folder', 'icons/registry', 'icons/lucide', 'icons/unowned'];
  const { root, config, scan } = await fixture(t, {
    'app/use.ts': names.map((name, i) => `export { probe as p${i} } from '${base}${name}';`).join('\n'),
    ...Object.fromEntries(names.map(name => [`.ui/generated/angular/${name}.ts`, 'export const probe = 1;'])),
  });
  const internal = (report: SourceReport) => warnings(report)
    .filter(item => item.rule === 'generated-internal-import').map(item => item.line);
  assert.deepEqual(internal(await scan()), [5, 6, 7]);
  const enabled = { ...config, icons: { lucide_interop: true } };
  assert.deepEqual(internal(await checkSources({ root, config: enabled, policy: createSourcePolicy(enabled) })), [5, 7]);
});

test('feature entries are public while their implementation modules remain internal', async t => {
  const entries = [
    'page-frame', 'navigation', 'feedback', 'data-table', 'selection', 'display', 'file-upload', 'sortable-list', 'motion', 'async-region', 'interaction', 'execution', 'playback', 'playback-model', 'playback-drawing', 'playback-editor', 'playback-media',
    'map', 'chart', 'gantt', 'pdf-viewer', 'spreadsheet', 'drawing', 'drawing-model', 'drawing-canvas', 'drawing-tools', 'drawing-layout', 'scheduler', 'agenda',
    'code-editor', 'rich-text-editor', 'markdown-editor', 'diff-viewer', 'json-viewer', 'qr-code', 'barcode',
  ];
  const internals = ['drawing-surface', 'drawing-document', 'drawing-render', 'selection-input', 'pdf-adapter', 'motion-model', 'motion-runtime', 'execution-model', 'interaction-model', 'interaction-runtime'];
  const names = [...entries, ...internals];
  const { scan } = await fixture(t, {
    'app/use.ts': names.map(name => `import '../.ui/generated/angular/${name}';`).join('\n'),
    ...Object.fromEntries(names.map(name => [`.ui/generated/angular/${name}.ts`, 'export {};'])),
  });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.deepEqual(findings.map(item => item.line), internals.map((_, i) => entries.length + i + 1));
});

test('internal imports recommend the feature before the full catalog', async t => {
  const sorting = "export { CollectionItem } from './collection-views'; export type { CollectionMove } from './collection-model';";
  const { root, scan } = await fixture(t, {
    'app/use.ts': [
      "import { Select } from '../.ui/generated/angular/selection-input';",
      "import { CollectionItem } from '../.ui/generated/angular/collection-views';",
      "import type { CollectionMove } from '../.ui/generated/angular/collection-model';",
    ].join('\n'),
    '.ui/generated/angular/selection-input.ts': 'export class Select {}',
    '.ui/generated/angular/selection.ts': "export { Select } from './selection-input';",
    '.ui/generated/angular/collection-views.ts': 'export class CollectionItem {}',
    '.ui/generated/angular/collection-model.ts': 'export interface CollectionMove {}',
    '.ui/generated/angular/sortable-list.ts': sorting,
    '.ui/generated/angular/index.ts': "export { Select } from './selection-input'; " + sorting,
  });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 3);
  assert.match(findings[0].suggestion, /angular\/selection'/);
  assert.match(findings[1].suggestion, /angular\/sortable-list'/);
  assert.match(findings[2].suggestion, /angular\/sortable-list'/);
  // Shared collection exports keep the same preferred entry in the full installation.
  await writeFile(resolve(root, '.ui/generated/angular/collections.ts'), sorting);
  const shared = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.equal(shared.length, 3);
  assert.match(shared[1].suggestion, /angular\/collections'/);
  assert.match(shared[2].suggestion, /angular\/collections'/);
});

test('dialog imports use the public named API without exposing renderer or focus internals', async t => {
  const { scan } = await fixture(t, {
    'app/use.ts': [
      "import { Dialog as Panel, type DialogResult } from '@dialog';",
      "export { DialogTemplate, type DialogContext } from '@dialog';",
      "export type Result = import('@dialog').DialogResult;",
      "export { ConfirmDialog, DynamicDialogService } from '../.ui/generated/angular/dialog-variants';",
      "import { Dialog, DIALOG_STYLES as styles } from '@dialog';",
      "export { DIALOG_INITIAL_FOCUS } from '@dialog';",
      "export * from '@dialog';",
    ].join('\n'),
    '.ui/generated/angular/dialog.ts': 'export class Dialog {} export class DialogTemplate {} export interface DialogResult {} '
      + 'export interface DialogContext {} export const DIALOG_INITIAL_FOCUS = 0, DIALOG_STYLES = "";',
    '.ui/generated/angular/dialog-variants.ts': 'export class ConfirmDialog {} export class DynamicDialogService {}',
    'tsconfig.json': JSON.stringify({ compilerOptions: {
      module: 'ESNext', moduleResolution: 'Bundler', paths: { '@dialog': ['./.ui/generated/angular/dialog.ts'] },
    } }),
  }, { ...checks(), tsconfig: 'tsconfig.json' });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.deepEqual(findings.map(item => item.line), [5, 6, 7]);
  for (const finding of findings) assert.doesNotMatch(finding.suggestion, /index|DIALOG_/);
});

test('model imports prefer engine-free entries and mixed imports can be split without the catalog', async t => {
  const { scan } = await fixture(t, {
    'app/use.ts': [
      "import type { ChartKind as Kind } from '../.ui/generated/angular/specialist-model';",
      "export type { MediaImage, UploadRequest } from '../.ui/generated/angular/media-model';",
    ].join('\n'),
    '.ui/generated/angular/specialist-model.ts': 'export type ChartKind = string;',
    '.ui/generated/angular/media-model.ts': 'export interface MediaImage {} export interface UploadRequest {}',
    '.ui/generated/angular/feature-models.ts': "export type { ChartKind } from './specialist-model';",
    '.ui/generated/angular/chart.ts': "export type { ChartKind } from './specialist-model';",
    '.ui/generated/angular/media.ts': "export type { MediaImage } from './media-model';",
    '.ui/generated/angular/file-upload.ts': "export type { UploadRequest } from './media-model';",
    '.ui/generated/angular/index.ts': "export type { MediaImage, UploadRequest } from './media-model';",
  });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 2);
  assert.match(findings[0].suggestion, /angular\/feature-models'/);
  assert.match(findings[1].suggestion, /MediaImage from '.*\/media'/);
  assert.match(findings[1].suggestion, /UploadRequest from '.*\/file-upload'/);
  assert.doesNotMatch(findings[1].suggestion, /index/);
});

test('generated internal imports next to the default output get a relative feature path', async t => {
  const { scan } = await fixture(t, {
    'main.ts': "import { Select } from './.ui/generated/angular/selection-input';",
    '.ui/generated/angular/selection-input.ts': 'export class Select {}',
    '.ui/generated/angular/selection.ts': "export { Select } from './selection-input';",
  }, { ...checks(), source_roots: ['main.ts'] });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 1);
  assert.ok(findings[0].suggestion.includes("'./.ui/generated/angular/selection'"), findings[0].suggestion);
});

test('generated internal imports distinguish a renamed table type from the layout component', async t => {
  const { scan } = await fixture(t, {
    'app/use.ts': "import type { GridCell as Cell, GridRange } from '../.ui/generated/angular/table-advanced-model';",
    '.ui/generated/angular/table-advanced-model.ts': 'export interface GridCell {} export interface GridRange {}',
    '.ui/generated/angular/advanced-table.ts': "export type { GridCell as TableGridCell, GridRange } from './table-advanced-model';",
    '.ui/generated/angular/layout.ts': 'export class GridCell {}',
  });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 1);
  assert.match(findings[0].suggestion, /TableGridCell as GridCell.*GridRange.*angular\/advanced-table'/);
});

test('generated internal imports follow the selected menu exports without exposing private helpers', async t => {
  const { scan } = await fixture(t, {
    'app/use.ts': [
      "import type { MenuItem, MenuSelection } from '../.ui/generated/angular/menu-model';",
      "import { menuCommands } from '../.ui/generated/angular/menu-model';",
    ].join('\n'),
    '.ui/generated/angular/menu-model.ts': 'export interface MenuItem {} export interface MenuSelection {} export function menuCommands() {}',
    '.ui/generated/angular/menu.ts': "export * from './menu-model';",
    '.ui/generated/angular/navigation-menus.ts': "export type { MenuItem, MenuSelection } from './menu';",
  });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 2);
  assert.match(findings[0].suggestion, /angular\/navigation-menus'/);
  assert.match(findings[1].suggestion, /request a public export/);
});

test('generated internal imports map forwarded symbols and mixed bindings to their public entries', async t => {
  const { scan } = await fixture(t, {
    'app/use.ts': [
      "import { TextInput as Input } from '../.ui/generated/angular/text-input';",
      "import { Textarea, NumberInput } from '../.ui/generated/angular/text-input';",
      "import { NotificationService, type NotificationRequest } from '../.ui/generated/angular/notifications';",
      "export { DiffViewer, JsonViewer } from '../.ui/generated/angular/diff-json';",
      "export { DIALOG_STYLES } from '../.ui/generated/angular/internal-dialog';",
    ].join('\n'),
    '.ui/generated/angular/text-input.ts': "export { TextInput, Textarea } from './text-controls'; export class NumberInput {}",
    '.ui/generated/angular/text-controls.ts': 'export class TextInput {} export class Textarea {}',
    '.ui/generated/angular/forms.ts': "export { TextInput, Textarea } from './text-controls';",
    '.ui/generated/angular/form-controls.ts': "export { NumberInput } from './text-input';",
    '.ui/generated/angular/notification-model.ts': 'export interface NotificationRequest {}',
    '.ui/generated/angular/notifications.ts': "export * from './notification-model'; export class NotificationService {}",
    '.ui/generated/angular/notices.ts': "export { NotificationService } from './notifications'; export type { NotificationRequest } from './notification-model';",
    '.ui/generated/angular/diff-json.ts': "export { DiffViewer } from './diff-viewer'; export { JsonViewer } from './json-viewer';",
    '.ui/generated/angular/diff-viewer.ts': 'export class DiffViewer {}',
    '.ui/generated/angular/json-viewer.ts': 'export class JsonViewer {}',
    '.ui/generated/angular/dialog.ts': 'export const DIALOG_STYLES = "";',
    '.ui/generated/angular/internal-dialog.ts': "export { DIALOG_STYLES } from './dialog';",
  });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 5);
  assert.match(findings[0].suggestion, /angular\/forms'/);
  assert.match(findings[1].suggestion, /Textarea from '.*\/forms'.*NumberInput from '.*\/form-controls'/);
  assert.match(findings[2].suggestion, /angular\/notices'/);
  assert.match(findings[3].suggestion, /DiffViewer from '.*\/diff-viewer'.*JsonViewer from '.*\/json-viewer'/);
  assert.match(findings[4].suggestion, /request a public export/);
});

test('generated internal imports prefer popup and notification, keeping existing public imports valid', async t => {
  const { scan } = await fixture(t, {
    'app/use.ts': [
      "import { Tooltip as Hint, type PopupResult } from '../.ui/generated/angular/popup';",
      "export { Snackbar, type NotificationRequest } from '../.ui/generated/angular/notification';",
      "export { OverlayRegistry, type OverlayPlacement } from '../.ui/generated/angular/overlay';",
      "export { Drawer, BottomSheet } from '../.ui/generated/angular/drawer';",
      "export * from '../.ui/generated/angular/overlays';",
      "export * from '../.ui/generated/angular/notices';",
      "import { Tooltip, Snackbar } from '../.ui/generated/angular/index';",
      "export { Tooltip as InternalHint, type PopupResult } from '../.ui/generated/angular/floating-panel';",
      "export { Snackbar, type NotificationRequest } from '../.ui/generated/angular/notifications';",
      "export { positionOverlay } from '../.ui/generated/angular/overlay';",
      "export { PausableDeadline } from '../.ui/generated/angular/notification-model';",
    ].join('\n'),
    ...Object.fromEntries(await Promise.all(['index', 'popup', 'notification', 'overlays', 'notices', 'overlay', 'drawer',
      'floating-panel', 'notifications', 'notification-model'].map(async name => [
      '.ui/generated/angular/' + name + '.ts', await readFile(resolve(repository, 'templates/angular/', name + '.ts'), 'utf8'),
    ]))),
  });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.deepEqual(findings.map(item => item.line), [8, 9, 10, 11]);
  assert.match(findings[0].suggestion, /angular\/popup'/);
  assert.match(findings[1].suggestion, /angular\/notification'/);
  assert.match(findings[2].suggestion, /OverlayRegistry/);
  assert.doesNotMatch(findings[2].suggestion, /positionOverlay/);
  assert.match(findings[3].suggestion, /request a public export/);
});

test('step navigation is a public lightweight entry but its model is internal', async t => {
  const { scan } = await fixture(t, {
    'app/use.ts': [
      "export { StepNavigation } from '../.ui/generated/angular/step-navigation';",
      "export { validateStepNavigation } from '../.ui/generated/angular/step-navigation-model';",
    ].join('\n'),
    '.ui/generated/angular/step-navigation.ts': 'export class StepNavigation {}',
    '.ui/generated/angular/step-navigation-model.ts': 'export const validateStepNavigation = () => true;',
  });
  const findings = warnings(await scan()).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 1);
  assert.equal(findings[0].line, 2);
});

test('generated internal imports follow TypeScript aliases and recommend the public export', async t => {
  const { scan } = await fixture(t, {
    'app/main.ts': [
      "import { Control } from '@internal';",
      "import { PublicControl } from './local';",
      "export { Hidden } from '../.ui/generated/angular/hidden';",
      'export const controls = [Control, PublicControl];',
    ].join('\n'),
    'app/local.ts': "export { Control as PublicControl } from '../.ui/generated/angular/index';",
    '.ui/generated/angular/control.ts': 'export class Control {}',
    '.ui/generated/angular/hidden.ts': 'export class Hidden {}',
    '.ui/generated/angular/index.ts': "export { Control } from './control';",
    'tsconfig.json': JSON.stringify({ compilerOptions: {
      module: 'ESNext', moduleResolution: 'Bundler', paths: { '@internal': ['./.ui/generated/angular/control.ts'] },
    } }),
  }, { ...checks(), tsconfig: 'tsconfig.json' });
  const report = await scan();
  assert.equal(report.valid, true);
  const findings = warnings(report).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 2);
  assert.match(findings[0].suggestion, /\.ui\/generated\/angular\/index/);
  assert.match(findings[0].suggestion, /only if the app resolves all specialist dependencies/);
  assert.match(findings[1].suggestion, /request a public export/);
});

test('baseline reports a violation moved to a different structural site', async t => {
  const cases = [
    ['app/site.css',
      '@media (orientation: portrait) { .one { color: red } }\n@media (orientation: landscape) { .one { color: var(--ui-color-text) } }',
      '@media (orientation: portrait) { .one { color: var(--ui-color-text) } }\n@media (orientation: landscape) { .one { color: red } }'],
    ['app/site.html',
      '<aside><span style="color: red"></span></aside><main><span style="color: var(--ui-color-text)"></span></main>',
      '<aside><span style="color: var(--ui-color-text)"></span></aside><main><span style="color: red"></span></main>'],
    ['app/site.ts',
      "declare const a: HTMLElement, b: HTMLElement;\na.style.color = 'red';\nb.style.color = 'var(--ui-color-text)';",
      "declare const a: HTMLElement, b: HTMLElement;\na.style.color = 'var(--ui-color-text)';\nb.style.color = 'red';"],
  ] as const;
  for (const [file, before, after] of cases) {
    const { config, root, scan } = await fixture(t, { [file]: before });
    const previous = await scan();
    assert.equal(errors(previous).length, 1, file);
    await writeFile(resolve(root, 'baseline.json'), JSON.stringify(previous));
    const compare = () => checkSources({ root, config, policy: createSourcePolicy(config), baselinePath: 'baseline.json' });
    await writeFile(resolve(root, file), '\n' + before);
    const shifted = await compare();
    assert.equal(shifted.valid, true, file);
    assert.equal(shifted.existing_diagnostics?.length, 1, file);
    await writeFile(resolve(root, file), after);
    const moved = await compare();
    assert.equal(moved.valid, false, file);
    assert.equal(moved.existing_diagnostics?.length, 0, file);
    assert.equal(errors(moved).length, 1, file);
  }
});

test('application declaration files warn on imports of private generated types', async t => {
  const { scan } = await fixture(t, {
    'app/types.d.ts': "export type Model = import('../.ui/generated/angular/internal').Model;",
    '.ui/generated/angular/internal.ts': 'export interface Model { label: string }',
  });
  const report = await scan();
  assert.equal(report.valid, true);
  const findings = warnings(report).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 1);
  assert.equal(findings[0].file, 'app/types.d.ts');
});

test('baseline treats TypeScript loop and conditional arms as distinct sites', async t => {
  const replacementPairs = [
    [
      "for (const target of ['a']) document.body.style.color = 'red';\nfor (const target of ['b']) document.body.style.color = 'var(--ui-color-text)';",
      "for (const target of ['a']) document.body.style.color = 'var(--ui-color-text)';\nfor (const target of ['b']) document.body.style.color = 'red';",
    ],
    [
      "declare const flag: boolean;\nconst color = flag ? (document.body.style.color = 'red') : (document.body.style.color = 'var(--ui-color-text)');",
      "declare const flag: boolean;\nconst color = flag ? (document.body.style.color = 'var(--ui-color-text)') : (document.body.style.color = 'red');",
    ],
  ];
  for (const [before, after] of replacementPairs) {
    const file = 'app/branches.ts';
    const { config, root, scan } = await fixture(t, { [file]: before });
    const previous = await scan();
    assert.equal(errors(previous).length, 1, before);
    await writeFile(resolve(root, 'baseline.json'), JSON.stringify(previous));
    await writeFile(resolve(root, file), after);
    const moved = await checkSources({ root, config, policy: createSourcePolicy(config), baselinePath: 'baseline.json' });
    assert.equal(moved.valid, false, after);
    assert.equal(moved.existing_diagnostics?.length, 0, after);
    assert.equal(errors(moved).length, 1, after);
  }
});

test('baseline ignores whitespace between context tokens and preserves quoted values', async t => {
  const scenarios = [
    ['app/style.css',
      '@container style(--note: "a  b") { .one { color: red } }',
      '@container style(\n\n --note:\n\n "a  b"\n) { .one { color: red } }',
      '@container style(--note: "a b") { .one { color: red } }'],
    ['app/view.html',
      '<aside data-note="a  b"><span style="color: red"></span></aside>',
      '<aside\n\n data-note = "a  b"><span style="color: red"></span></aside>',
      '<aside data-note="a b"><span style="color: red"></span></aside>'],
  ] as const;
  for (const [file, before, reformatted, changed] of scenarios) {
    const { config, root, scan } = await fixture(t, { [file]: before });
    const previous = await scan();
    assert.equal(errors(previous).length, 1, file);
    await writeFile(resolve(root, 'baseline.json'), JSON.stringify(previous));
    const compare = () => checkSources({ root, config, policy: createSourcePolicy(config), baselinePath: 'baseline.json' });
    await writeFile(resolve(root, file), reformatted);
    assert.equal((await compare()).valid, true, reformatted);
    await writeFile(resolve(root, file), changed);
    assert.equal((await compare()).valid, false, changed);
  }
});

test('internal import type advice uses a resolvable public specifier in a NodeNext project', async t => {
  const { scan } = await fixture(t, {
    'package.json': '{ "type": "module" }',
    'tsconfig.json': '{ "compilerOptions": { "module": "NodeNext", "moduleResolution": "NodeNext" } }',
    'app/types.d.ts': "export type Model = import('../.ui/generated/angular/internal.js').Model;",
    '.ui/generated/angular/internal.ts': 'export interface Model { label: string }',
    '.ui/generated/angular/index.ts': "export type { Model } from './internal.js';",
  }, { ...checks(), tsconfig: 'tsconfig.json' });
  const report = await scan();
  assert.equal(report.valid, true);
  const findings = warnings(report).filter(item => item.rule === 'generated-internal-import');
  assert.equal(findings.length, 1);
  assert.match(findings[0].suggestion, /index\.js'/);
});

test('baseline distinguishes try arms and tolerates unrelated edits in callback bodies', async t => {
  const subjects = [
    ["try { document.body.style.color = 'red'; } catch { document.body.style.color = 'var(--ui-color-text)'; }",
      "try { document.body.style.color = 'var(--ui-color-text)'; } catch { document.body.style.color = 'red'; }", false],
    ["const run = (task: () => void) => task();\nrun(() => { document.body.style.color = 'red'; });",
      "const run = (task: () => void) => task();\nrun(() => { const note = 'independent'; document.body.style.color = 'red'; });", true],
    ["declare function run(name: string, task: () => void): void;\nrun('a', () => { document.body.style.color = 'red'; });\nrun('b', () => { document.body.style.color = 'var(--ui-color-text)'; });",
      "declare function run(name: string, task: () => void): void;\nrun('a', () => { document.body.style.color = 'var(--ui-color-text)'; });\nrun('b', () => { document.body.style.color = 'red'; });", false],
  ] as const;
  for (const [before, after, valid] of subjects) {
    const file = 'app/context.ts';
    const { config, root, scan } = await fixture(t, { [file]: before });
    const previous = await scan();
    assert.equal(errors(previous).length, 1, before);
    await writeFile(resolve(root, 'baseline.json'), JSON.stringify(previous));
    await writeFile(resolve(root, file), after);
    const checked = await checkSources({ root, config, policy: createSourcePolicy(config), baselinePath: 'baseline.json' });
    assert.equal(checked.valid, valid, after);
    assert.equal(checked.existing_diagnostics?.length, valid ? 1 : 0, after);
  }
});

test('baseline uses parsed subject identity instead of the raw CSS and HTML diagnostic evidence', async t => {
  const sources = [
    ['app/context.css', '.one { color: red }', '.one { color:\n\n red }'],
    ['app/context.html', '<main><span style="color: red"></span></main>',
      '<main><span\n\n style = "color:\n\n red"></span></main>'],
    ['app/context.ts', "document.body.style.cssText = 'color: red';",
      "document.body.style.cssText = 'color:\\n\\n red';"],
  ] as const;
  for (const [file, before, after] of sources) {
    const { config, root, scan } = await fixture(t, { [file]: before });
    const previous = await scan();
    assert.equal(errors(previous).length, 1, before);
    await writeFile(resolve(root, 'baseline.json'), JSON.stringify(previous));
    await writeFile(resolve(root, file), after);
    const checked = await checkSources({ root, config, policy: createSourcePolicy(config), baselinePath: 'baseline.json' });
    assert.equal(checked.valid, true, after);
    assert.equal(checked.existing_diagnostics?.length, 1, after);
    assert.notEqual(previous.diagnostics[0].source, checked.existing_diagnostics?.[0].source, file);
  }
});

test('baseline preserves selector combinators in CSS scope conditions', async t => {
  const file = 'app/scope.css';
  const { config, root, scan } = await fixture(t, {
    [file]: '@scope (.a :hover) { .one { color: red } }\n@scope (.a:hover) { .one { color: var(--ui-color-text) } }',
  });
  const previous = await scan();
  assert.equal(errors(previous).length, 1);
  await writeFile(resolve(root, 'baseline.json'), JSON.stringify(previous));
  await writeFile(resolve(root, file), '@scope (.a :hover) { .one { color: var(--ui-color-text) } }\n@scope (.a:hover) { .one { color: red } }');
  const moved = await checkSources({ root, config, policy: createSourcePolicy(config), baselinePath: 'baseline.json' });
  assert.equal(moved.valid, false);
  assert.equal(moved.existing_diagnostics?.length, 0);
  assert.equal(errors(moved).length, 1);
});

test('baseline distinguishes callbacks in separate array slots and custom property query token streams', async t => {
  const scenarios = [
    ['app/context.ts',
      "const callbacks = [() => { document.body.style.color = 'red'; }, () => { document.body.style.color = 'var(--ui-color-text)'; }]; callbacks[0](); callbacks[1]();",
      "const callbacks = [() => { document.body.style.color = 'var(--ui-color-text)'; }, () => { document.body.style.color = 'red'; }]; callbacks[0](); callbacks[1]();"],
    ['app/context.css',
      '@container style(--foo: a :b) { .one{color:red} } @container style(--foo: a:b) { .one{color:var(--ui-color-text)} }',
      '@container style(--foo: a :b) { .one{color:var(--ui-color-text)} } @container style(--foo: a:b) { .one{color:red} }'],
  ] as const;
  for (const [file, before, after] of scenarios) {
    const { config, root, scan } = await fixture(t, { [file]: before });
    const previous = await scan();
    assert.equal(errors(previous).length, 1, before);
    await writeFile(resolve(root, 'baseline.json'), JSON.stringify(previous));
    await writeFile(resolve(root, file), after);
    const checked = await checkSources({ root, config, policy: createSourcePolicy(config), baselinePath: 'baseline.json' });
    assert.equal(checked.valid, false, after);
    assert.deepEqual(checked.existing_diagnostics, [], after);
    assert.equal(errors(checked).length, 1, after);
  }
});

test('Issue #86 reports a used app component outside the inspection roots once', async t => {
  const settings: ChecksConfig = {
    ...checks(), source_roots: ['app/screen.ts'], unchecked_local_components: 'warning',
  };
  const { root, scan, config } = await fixture(t, {
    'app/child.ts': component('<p style="color:red"></p>').replace('app-test', 'app-check-child').replace('class App', 'class CheckChild'),
    'app/screen.ts': `import {Component} from '@angular/core';
import {CheckChild} from './child';
@Component({selector:'app-screen', imports:[CheckChild], template:'<app-check-child /><app-check-child />'})
export class Screen {}`,
  }, settings);
  const report = await scan();
  assert.equal(report.valid, true, JSON.stringify(report));
  assert.equal(report.files, 1);
  assert.deepEqual(report.diagnostics.map(item => [item.rule, item.severity, item.file]), [
    ['unchecked-local-component', 'warning', 'app/screen.ts'],
  ]);
  assert.match(report.diagnostics[0].message, /CheckChild.*app\/child\.ts.*app-check-child/);
  delete config.checks!.unchecked_local_components;
  const strict = await scan();
  assert.equal(strict.valid, false);
  assert.deepEqual(strict.diagnostics.map(item => [item.rule, item.severity]), [['unchecked-local-component', 'error']]);
  await writeFile(resolve(root, 'baseline.json'), JSON.stringify(strict));
  assert.deepEqual((await scan('baseline.json')).diagnostics, strict.diagnostics);
  config.checks!.source_roots.push('app/child.ts');
  const migrated = await scan();
  assert.deepEqual(migrated.diagnostics.map(item => [item.rule, item.file]), [['literal-token', 'app/child.ts']]);
});

test('Issue #86 resolves a workspace directive through an alias, namespace, two barrels and NgModule exports', async t => {
  const { scan, config } = await fixture(t, {
    'tsconfig.json': JSON.stringify({ compilerOptions: { module: 'ESNext', moduleResolution: 'bundler', paths: { '@shared': ['./packages/shared/index.ts'] } } }),
    'packages/shared/index.ts': "export * from './public';",
    'packages/shared/public.ts': "export {Module as PublicModule} from './mark';",
    'packages/shared/mark.ts': `import {Directive, NgModule} from '@angular/core';
@Directive({selector:'[sharedMark]', standalone:false}) export class Mark {}
@NgModule({declarations:[Mark], exports:[Mark]}) export class Module {}`,
    'app/other.ts': `import {Directive} from '@angular/core';
@Directive({selector:'[sharedMark]'}) export class Other {}`,
    'app/screen.html': '<p sharedMark></p><p sharedMark></p>',
    'app/screen.ts': `import {Component} from '@angular/core'; import * as Shared from '@shared';
import './other';
@Component({selector:'app-screen', imports:[Shared.PublicModule], templateUrl:'./screen.html'}) export class Screen {}`,
  }, { ...checks(), tsconfig: 'tsconfig.json', local_component_roots: ['app', 'packages/shared'], unchecked_local_components: 'warning' });
  const report = await scan();
  assert.equal(report.status, 'warnings', JSON.stringify(report));
  assert.deepEqual(report.diagnostics.map(item => [item.rule, item.file, item.component?.name]), [
    ['unchecked-local-component', 'app/screen.html', 'Mark'],
  ]);
  config.checks!.local_component_roots = ['app'];
  const excluded = await scan();
  assert.deepEqual(excluded.diagnostics.map(item => item.rule), ['unapproved-component', 'unapproved-component']);
});

test('Issue #86 checks the declaring NgModule scope of a non-standalone screen', async t => {
  const { scan } = await fixture(t, {
    'legacy/mark.ts': `import {Directive} from '@angular/core';
@Directive({selector:'[legacyMark]', standalone:false}) export class LegacyMark {}`,
    'app/screen.ts': `import {Component,NgModule as Module} from '@angular/core';
import {LegacyMark} from '../legacy/mark';
@Component({selector:'app-screen', standalone:false, template:'<p legacyMark></p>'}) export class Screen {}
@Module({declarations:[Screen,LegacyMark]}) export class ScreenModule {}`,
  }, { ...checks(), unchecked_local_components: 'warning' });
  const report = await scan();
  assert.deepEqual(report.diagnostics.map(item => item.component?.name), ['LegacyMark']);
});

test('Issue #86 keeps outside declarations out of inspected usage, including unused imports and selector collisions', async t => {
  const { scan, root } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
import {ForeignCard} from 'foreign-ui';
import {LocalCard} from './local';
import {Unused} from '../legacy/unused';
@Component({selector:'app-screen', imports:[ForeignCard,Unused], template:'<foreign-card />'}) export class Screen {}`,
    'app/local.ts': component('').replace('app-test', 'foreign-card').replace('class App', 'class LocalCard'),
    'legacy/unused.ts': component('').replace('class App', 'class Unused'),
    'node_modules/foreign-ui/package.json': '{"name":"foreign-ui","version":"1.0.0","types":"index.d.ts"}',
    'node_modules/foreign-ui/index.d.ts': foreign,
  }, { ...checks(), unchecked_local_components: 'warning' });
  const report = await scan();
  assert.deepEqual(report.diagnostics.map(item => item.rule), ['unapproved-component']);
  const screen = await readFile(resolve(root, 'app/screen.ts'), 'utf8');
  await writeFile(resolve(root, 'app/screen.ts'), screen.replace('imports:[ForeignCard,Unused], ', ''));
  const unavailable = await scan();
  assert.deepEqual(unavailable.diagnostics.map(item => item.rule), ['unapproved-component']);
  assert.match(unavailable.diagnostics[0].message, /Unknown custom element/);
});

test('Issue #86 requires a real installed public package identity through barrels and tsconfig paths', async t => {
  const { scan, config, root } = await fixture(t, {
    'tsconfig.json': JSON.stringify({ compilerOptions: { module: 'ESNext', moduleResolution: 'bundler', paths: { '@app/barrel': ['./legacy/barrel.ts'], '@app/fake': ['./node_modules/foreign-ui/index.d.ts'] } } }),
    'legacy/barrel.ts': "export {ForeignCard as LocalName} from '@app/fake';",
    'legacy/public.ts': "export * from '@app/barrel';",
    'node_modules/foreign-ui/package.json': '{"name":"foreign-ui","version":"1.0.0","types":"index.d.ts"}',
    'node_modules/foreign-ui/index.d.ts': foreign,
    'node_modules/facade/package.json': '{"name":"facade","version":"1.0.0","types":"index.d.ts"}',
    'node_modules/facade/index.d.ts': "export {ForeignCard as PublishedCard, ForeignCard as LocalName} from 'foreign-ui';",
    'node_modules/other-facade/package.json': '{"name":"other-facade","version":"1.0.0","types":"index.d.ts"}',
    'node_modules/other-facade/index.d.ts': "export {ForeignCard as LocalName} from 'foreign-ui';",
    'app/screen.ts': `import {Component} from '@angular/core'; import {LocalName} from '../legacy/public';
import type {} from 'facade';
@Component({selector:'app-screen', imports:[LocalName], template:'<foreign-card />'}) export class Screen {}`,
  }, { ...checks(), tsconfig: 'tsconfig.json', unchecked_local_components: 'warning' });
  config.checks!.approved_components = [
    { module: '@app/barrel', export: 'LocalName', reason: 'Local re-export' },
    { module: '@app/fake', export: 'ForeignCard', reason: 'Path mapping' },
  ];
  const denied = await scan();
  assert.deepEqual(denied.diagnostics.map(item => item.rule), ['unapproved-component']);
  config.checks!.approved_components = [{ module: 'facade', export: 'PublishedCard', reason: 'Reviewed public re-export' }];
  assert.deepEqual((await scan()).diagnostics.map(item => item.rule), ['unapproved-component']);
  await writeFile(resolve(root, 'legacy/barrel.ts'), "export {PublishedCard as LocalName} from 'facade';");
  assert.deepEqual((await scan()).diagnostics, []);
  config.checks!.approved_components = [{ module: 'facade', export: 'LocalName', reason: 'Reviewed public re-export' }];
  await writeFile(resolve(root, 'legacy/barrel.ts'), "export * from 'facade'; export {LocalName} from 'other-facade';");
  const shadowed = await scan();
  assert.deepEqual(shadowed.diagnostics.map(item => item.rule), ['unapproved-component']);
  assert.match(shadowed.diagnostics[0].message, /other-facade:LocalName/);
});

test('Issue #86 refuses declaration-only and unresolved sources in warning mode', async t => {
  const { scan } = await fixture(t, {
    'legacy/types.d.ts': foreign,
    'app/screen.ts': `import {Component} from '@angular/core'; import {ForeignCard} from '../legacy/types'; import {Missing} from '../legacy/missing';
@Component({selector:'app-screen', imports:[ForeignCard,Missing], template:'<foreign-card /><missing-child />'}) export class Screen {}`,
  }, { ...checks(), unchecked_local_components: 'warning' });
  const report = await scan();
  assert.deepEqual(errors(report).map(item => item.rule), ['unapproved-component', 'unapproved-component']);
  assert.ok(warnings(report).some(item => item.rule === 'unresolved'));
  assert.ok(!report.diagnostics.some(item => item.component));
});

test('Issue #86 rejects symlinked component roots and dependencies even in warning mode', async t => {
  const { scan, root, config } = await fixture(t, {
    'legacy/shared/child.ts': component('').replace('app-test', 'app-child'),
    'app/screen.ts': `import {Component} from '@angular/core'; import {App as Child} from '../linked/child';
@Component({selector:'app-screen', imports:[Child], template:'<app-child />'}) export class Screen {}`,
  }, { ...checks(), local_component_roots: ['linked'], unchecked_local_components: 'warning' });
  await symlink(resolve(root, 'legacy'), resolve(root, 'linked'));
  const report = await scan();
  assert.ok(errors(report).some(item => item.file === 'linked' && item.rule === 'source-error'));
  assert.ok(errors(report).some(item => item.rule === 'unapproved-component'));
  assert.ok(!report.diagnostics.some(item => item.component));
  delete config.checks!.local_component_roots;
  assert.ok(errors(await scan()).some(item => item.rule === 'source-error'));
});

test('Issue #86 does not use unchecked host writers as CSS suppliers or skip calling-side style, Tailwind or i18n', async t => {
  const { scan } = await fixture(t, {
    'legacy/mark.ts': `import {Directive,HostBinding} from '@angular/core';
@Directive({selector:'[legacyMark]'}) export class Mark { @HostBinding('style.--local-ink') readonly ink = 'var(--ui-color-text)'; }`,
    'legacy/constants.ts': "export const shade = 'red';",
    'app/screen.ts': `import {Component, HostBinding} from '@angular/core'; import {Mark} from '../legacy/mark'; import {shade} from '../legacy/constants';
@Component({selector:'app-screen', imports:[Mark], template:'<p legacyMark class="p-4">Raw title</p>', styles:['p{color:var(--local-ink)}']})
export class Screen { @HostBinding('style.color') readonly color = shade; }`,
  }, { ...checks(), unchecked_local_components: 'warning', i18n: { functions: [], pipes: [], dictionaries: [], display_bindings: [] } });
  const report = await scan();
  assert.equal(report.valid, false);
  assert.ok(report.diagnostics.some(item => item.rule === 'unchecked-local-component' && item.severity === 'warning'));
  assert.ok(report.diagnostics.some(item => item.rule === 'unresolved' && item.source.includes('--local-ink')), JSON.stringify(report));
  assert.ok(errors(report).some(item => item.source.includes('p-4')));
  assert.ok(errors(report).some(item => item.source.includes('red')));
  assert.ok(warnings(report).some(item => item.rule === 'i18n-raw-text'));
  assert.equal(report.files, 1);
});


test('Issue #86 requires package provenance for an external declaration-only fallback', async t => {
  const { scan } = await fixture(t, {
    'node_modules/foreign-ui/index.d.ts': foreign,
    'app/screen.ts': `import {Component} from '@angular/core'; import {ForeignCard} from 'foreign-ui';
@Component({selector:'app-screen', imports:[ForeignCard], template:'<foreign-card />'}) export class Screen {}`,
  }, { ...checks(), unchecked_local_components: 'warning',
    approved_components: [{ module: 'foreign-ui', export: 'ForeignCard', reason: 'Reviewed public export' }] });
  assert.deepEqual((await scan()).diagnostics.map(item => item.rule), ['unapproved-component']);
});

test('Issue #86 reports a declaring NgModule excluded from the resolved program', async t => {
  const { scan, config } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
const standalone = false;
@Component({selector:'app-screen', standalone, template:'<p legacyMark></p>'}) export class Screen {}`,
    'app/module.ts': `import {NgModule} from '@angular/core'; import {Screen} from './screen'; import {LegacyMark} from '../legacy/mark';
@NgModule({declarations:[Screen, LegacyMark]}) export class ScreenModule {}`,
    'legacy/mark.ts': `import {Directive} from '@angular/core';
@Directive({selector:'[legacyMark]', standalone:false}) export class LegacyMark {}`,
  }, { ...checks(), source_roots: ['app/screen.ts'], unchecked_local_components: 'warning' });
  const report = await scan();
  assert.equal(report.valid, false);
  assert.deepEqual(report.diagnostics.map(item => item.rule), ['source-error']);
  config.checks!.source_roots.push('app/module.ts');
  assert.deepEqual((await scan()).diagnostics.map(item => item.rule), ['unchecked-local-component']);
});


test('Issue #86 reports an unresolved local NgModule scope branch with a native attribute selector', async t => {
  const { scan, root } = await fixture(t, {
    'app/screen.ts': `import {Component,NgModule} from '@angular/core'; import {LegacyModule} from '../legacy/module';
@Component({selector:'app-screen', standalone:false, template:'<p legacyMark></p>'}) export class Screen {}
@NgModule({declarations:[Screen], imports:[LegacyModule.opaque()]}) export class ScreenModule {}`,
    'legacy/module.ts': `import {Directive,NgModule} from '@angular/core';
@Directive({selector:'[legacyMark]', standalone:false}) export class LegacyMark {}
@NgModule({declarations:[LegacyMark],exports:[LegacyMark]}) export class LegacyModule {
  static forRoot() { return { ngModule: LegacyModule, providers: [] }; }
  static opaque(): any { return this.forRoot(); }
}`,
  }, { ...checks(), unchecked_local_components: 'warning' });
  assert.deepEqual((await scan()).diagnostics.map(item => item.rule), ['source-error']);
  const screen = await readFile(resolve(root, 'app/screen.ts'), 'utf8');
  await writeFile(resolve(root, 'app/screen.ts'), screen.replace('LegacyModule.opaque()', 'LegacyModule.forRoot()'));
  assert.deepEqual((await scan()).diagnostics.map(item => item.rule), ['unchecked-local-component']);
});

test('Issue #86 inspects definite CSS values written onto a recursive standalone component', async t => {
  const { scan } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
@Component({
  selector:'app-screen', template:'<app-screen style="--local-ink:red" />',
  styles:[':host{color:var(--local-ink,var(--ui-color-text))}'],
}) export class Screen {}`,
  });
  const report = await scan();
  assert.ok(errors(report).some(item => item.rule === 'literal-token' && item.source.includes('--local-ink=red')), JSON.stringify(report));
});

test('Issue #86 retains outer CSS candidates when a standalone component also renders itself', async t => {
  const { scan } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
@Component({selector:'app-screen',
  host:{style:'--local-host:var(--local-other);--local-other:0'},
  styles:[':host{padding:var(--local-host)}'],
  template:'@if (recurse) { <app-screen /> }'
}) export class Screen { recurse = false; }`,
    'app/global.css': 'app-screen{--local-other:23px!important}',
  });
  const report = await scan();
  assert.ok(errors(report).some(item => item.rule === 'literal-token' && item.message.includes('23px')), JSON.stringify(report));
});

test('Issue #86 does not apply an unused legacy directive scope to unrelated CSS', async t => {
  const { scan } = await fixture(t, {
    'app/screen.ts': `import {Component,Directive} from '@angular/core';
@Directive({selector:'[legacyMark]', standalone:false, host:{style:'--local-legacy:0'}}) export class LegacyMark {}
@Component({selector:'app-screen', template:'',
  host:{style:'--local-host:var(--local-other);--local-other:0'},
  styles:[':host{padding:var(--local-host)}']
}) export class Screen {}`,
  });
  assert.deepEqual((await scan()).diagnostics, []);
});

test('Issue #86 follows Angular forwardRef closures in standalone imports', async t => {
  const { scan, config } = await fixture(t, {
    'app/screen.ts': `import {Component, forwardRef as defer} from '@angular/core';
import {Child} from './child';
@Component({selector:'app-screen', imports:[defer(() => Child)], template:'<app-child />'})
export class Screen {}`,
    'app/child.ts': `import {Component} from '@angular/core';
@Component({selector:'app-child', template:''}) export class Child {}`,
  }, { ...checks(), source_roots: ['app/screen.ts'], unchecked_local_components: 'warning' });
  assert.deepEqual((await scan()).diagnostics.map(item => [item.rule, item.component?.name]), [
    ['unchecked-local-component', 'Child'],
  ]);
  config.checks!.source_roots.push('app/child.ts');
  assert.deepEqual((await scan()).diagnostics, []);
});

test('Issue #86 resolves the NgModule of a screen with the default component selector', async t => {
  const { scan, config } = await fixture(t, {
    'app/screen.ts': `import {Component, NgModule} from '@angular/core';
import {LegacyMark} from './mark';
@Component({standalone:false, template:'<p legacyMark>Screen</p>'}) export class Screen {}
@NgModule({declarations:[Screen, LegacyMark]}) export class ScreenModule {}`,
    'app/mark.ts': `import {Directive} from '@angular/core';
@Directive({selector:'[legacyMark]', standalone:false}) export class LegacyMark {}`,
  }, { ...checks(), source_roots: ['app/screen.ts'], unchecked_local_components: 'warning' });
  assert.deepEqual((await scan()).diagnostics.map(item => [item.rule, item.component?.name]), [
    ['unchecked-local-component', 'LegacyMark'],
  ]);
  config.checks!.source_roots.push('app/mark.ts');
  assert.deepEqual((await scan()).diagnostics, []);
});

test('Issue #86 resolves the value symbol of shorthand Angular imports', async t => {
  const { scan } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
import {Child} from '../legacy/child';
const imports = [Child];
@Component({selector:'app-screen', imports, template:'<app-child />'}) export class Screen {}`,
    'legacy/child.ts': `import {Component} from '@angular/core';
@Component({selector:'app-child', template:''}) export class Child {}`,
  }, { ...checks(), unchecked_local_components: 'warning' });
  assert.deepEqual((await scan()).diagnostics.map(item => [item.rule, item.component?.name]), [
    ['unchecked-local-component', 'Child'],
  ]);
});

test('Issue #86 preserves public package approvals with app-local node_modules', async t => {
  const { scan, config } = await fixture(t, {
    'apps/web/src/screen.ts': `import {Component} from '@angular/core';
import {ForeignCard} from 'foreign-ui';
@Component({selector:'app-screen', imports:[ForeignCard], template:'<foreign-card />'}) export class Screen {}`,
    'apps/web/node_modules/foreign-ui/package.json': '{"name":"foreign-ui","version":"1.0.0","types":"index.d.ts"}',
    'apps/web/node_modules/foreign-ui/index.d.ts': foreign,
  }, { ...checks(), source_roots: ['apps/web/src'], approved_components: [{ module: 'foreign-ui', export: 'ForeignCard', reason: 'Workspace dependency' }] });
  assert.deepEqual((await scan()).diagnostics, []);
  config.checks!.approved_components = [];
  assert.deepEqual((await scan()).diagnostics.map(item => item.rule), ['unapproved-component']);
});

test('Issue #86 unwraps parentheses and type casts around forwardRef callbacks', async t => {
  const screen = `import {Component, forwardRef} from '@angular/core';
import {Child} from '../legacy/child';
@Component({selector:'app-screen', imports:[forwardRef((() => Child) as () => typeof Child)], template:'<app-child />'})
export class Screen {}`;
  const { scan } = await fixture(t, {
    'app/screen.ts': screen,
    'legacy/child.ts': component('').replace('app-test', 'app-child').replace('class App', 'class Child'),
  }, { ...checks(), unchecked_local_components: 'warning' });
  assert.deepEqual((await scan()).diagnostics.map(item => [item.rule, item.component?.name]), [
    ['unchecked-local-component', 'Child'],
  ]);
});

test('Issue #86 treats NgModule without arguments as a known empty scope', async t => {
  const { scan } = await fixture(t, {
    'app/screen.ts': `import {Component, NgModule} from '@angular/core';
@NgModule() class EmptyModule {}
@Component({selector:'app-screen', standalone:false, template:'<p>Screen</p>'}) class Screen {}
@NgModule({declarations:[Screen], imports:[EmptyModule]}) export class ScreenModule {}`,
  });
  assert.deepEqual((await scan()).diagnostics, []);
});

test('Issue #86 resolves wrapped declaring and imported NgModule metadata objects', async t => {
  const { scan } = await fixture(t, {
    'app/screen.ts': `import {Component, NgModule} from '@angular/core';
@NgModule(({})) class EmptyModule {}
@Component({selector:'app-screen', standalone:false, template:'<p>Screen</p>'}) class Screen {}
@NgModule(({declarations:[Screen], imports:[EmptyModule]})) export class ScreenModule {}`,
  });
  assert.deepEqual((await scan()).diagnostics, []);
});

test('Issue #86 traces a local default-export barrel to the actual package export', async t => {
  const { scan, config } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
import Card from '../local';
@Component({selector:'app-screen', imports:[Card], template:'<foreign-card />'}) export class Screen {}`,
    'local.ts': "import {ForeignCard} from 'foreign-ui'; export default ForeignCard;",
    'node_modules/foreign-ui/package.json': '{"name":"foreign-ui","version":"1.0.0","types":"index.d.ts"}',
    'node_modules/foreign-ui/index.d.ts': foreign,
  }, { ...checks(), approved_components: [{ module: 'foreign-ui', export: 'ForeignCard', reason: 'Public card component' }] });
  assert.deepEqual((await scan()).diagnostics, []);
  config.checks!.approved_components = [];
  assert.deepEqual((await scan()).diagnostics.map(item => item.rule), ['unapproved-component']);
});

test('Issue #86 identifies app components with wrapped decorator metadata', async t => {
  const { scan } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
import {Child} from '../legacy/child';
@Component(({selector:'app-screen', imports:[Child], template:'<app-child />'})) export class Screen {}`,
    'legacy/child.ts': `import {Component} from '@angular/core';
@Component(({selector:'app-child', template:''})) export class Child {}`,
  }, { ...checks(), unchecked_local_components: 'warning' });
  assert.deepEqual((await scan()).diagnostics.map(item => [item.rule, item.component?.name]), [
    ['unchecked-local-component', 'Child'],
  ]);
});

test('Issue #86 retains an unresolved warning for spread fields in wrapped Angular metadata', async t => {
  const { scan } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
const details = {template: '<p style="color:red">Screen</p>'};
@Component(({selector:'app-screen', ...details})) export class Screen {}`,
  });
  assert.deepEqual((await scan()).diagnostics.map(item => [item.rule, item.severity]), [
    ['unresolved', 'warning'],
  ]);
});

test('Issue #86 traces a wrapped default export without treating its barrel as an approved package', async t => {
  const { scan, config } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
import Card from '../local';
@Component({selector:'app-screen', imports:[Card], template:'<foreign-card />'}) export class Screen {}`,
    'local.ts': "import * as Controls from 'foreign-ui'; export default (Controls.ForeignCard as typeof Controls.ForeignCard);",
    'node_modules/foreign-ui/package.json': '{"name":"foreign-ui","version":"1.0.0","types":"index.d.ts"}',
    'node_modules/foreign-ui/index.d.ts': foreign,
  }, { ...checks(), approved_components: [{ module: 'foreign-ui', export: 'ForeignCard', reason: 'Public card component' }] });
  assert.deepEqual((await scan()).diagnostics, []);
  config.checks!.approved_components = [];
  assert.deepEqual((await scan()).diagnostics.map(item => item.rule), ['unapproved-component']);
});

test('Issue #86 uses Angular selector semantics for SVG and property bindings', async t => {
  const { scan } = await fixture(t, {
    'app/screen.ts': `import {Component} from '@angular/core';
import {SvgMark, LegacyValue} from '../legacy/marks';
@Component({selector:'app-screen', imports:[SvgMark, LegacyValue],
  template:'<svg legacyFlag></svg><input value="legacy" [value]="current">'})
export class Screen { current = 'current'; }`,
    'legacy/marks.ts': `import {Directive} from '@angular/core';
@Directive({selector:'svg[legacyFlag]'}) export class SvgMark {}
@Directive({selector:'input[value=legacy]'}) export class LegacyValue {}`,
  });
  assert.deepEqual((await scan()).diagnostics.map(item => [item.rule, item.component?.name]), [
    ['unchecked-local-component', 'SvgMark'],
  ]);
});

test('discarded execution transitions are reviewed by declaration, including aliases and namespace imports', async t => {
  const {scan} = await fixture(t, {
    '.ui/generated/angular/execution-model.ts': `
      export function requestExecution(state: number) { return state + 1; }
      export function receiveExecution(state: number) { return state + 1; }
      export function stopExecutionObservation(state: number) { return state + 1; }
    `,
    '.ui/generated/angular/execution.ts': "export {requestExecution, receiveExecution, stopExecutionObservation} from './execution-model';",
    'app/adapter.ts': `
      import type * as execution from '../.ui/generated/angular/execution';
      const save = (n: number) => { console.log(n); return n; };
      const own: typeof execution = {requestExecution: save, receiveExecution: save, stopExecutionObservation: save};
      export = own;
    `,
    'app/barrel.ts': [
      "export {requestExecution as send} from '../.ui/generated/angular/execution';",
      "export {stopExecutionObservation as done} from './adapter';",
    ].join('\n'),
    'app/check.ts': [
      "import {requestExecution as ask} from '../.ui/generated/angular/execution';",
      "import * as execution from '../.ui/generated/angular/execution';",
      'let state = 0;',
      'ask(state);',
      'void (execution.receiveExecution(state));',
      'execution.stopExecutionObservation(state);',
      "execution['receiveExecution'](state);",
      "void execution['requestExecution'](state);",
      'state = ask(state);',
      'const update = (n: number) => execution.receiveExecution(n);',
      'function requestExecution(_: number) {}',
      'requestExecution(state);',
      'const unrelated = {receiveExecution: (n: number) => n};',
      'unrelated.receiveExecution(state);',
      'const local: typeof ask = n => n;',
      'local(state);',
      'const own: typeof execution = {...execution, requestExecution: local};',
      'own.requestExecution(state);',
      "own['requestExecution'](state);",
      'function sync(service: typeof execution) { service.receiveExecution(state); }',
      "import * as adapter from './adapter';",
      "import {requestExecution as store} from './adapter';",
      "import {done, send} from './barrel';",
      'adapter.stopExecutionObservation(state);',
      "adapter['receiveExecution'](state);",
      'store(state);',
      'done(state);',
      'send(state);',
      'async function apply() {',
      "  await execution['receiveExecution'](state);",
      '  state = await ask(state);',
      '}',
    ].join('\n'),
  });
  const findings = warnings(await scan()).filter(item => item.message.includes('execution state'));
  assert.deepEqual(findings.map(item => item.line), [4, 5, 6, 7, 8, 28, 30]);
  assert.match(findings[0].suggestion, /before sending/);
  assert.match(findings[1].suggestion, /stale/);
  assert.match(findings[2].suggestion, /lookup/);
});

test('drawing flags discarded immutable results and direct engines without flagging app methods', async t => {
  const {scan}=await fixture(t,{
    '.ui/generated/angular/drawing-model.ts': 'export function applyDrawingIntent(){return 1;} export function markDrawingSaved(){return 1;}',
    '.ui/generated/angular/drawing.ts': "export * from './drawing-model';",
    'app/drawing.ts': [
      "import {applyDrawingIntent as apply} from '../.ui/generated/angular/drawing';",
      "import * as scene from '../.ui/generated/angular/drawing-model';",
      "import Konva from 'konva';",
      "import type {Graph} from '@dagrejs/dagre';",
      "const adapter = import('@dagrejs/dagre');",
      "void apply();",
      "scene.markDrawingSaved();",
      "const accepted=apply();",
      "const local={applyDrawingIntent:()=>0}; local.applyDrawingIntent();",
    ].join('\n'),
  });
  const results=warnings(await scan());
  assert.deepEqual(results.filter(d=>d.message.includes('drawing engine')).map(d=>d.line),[3,5]);
  assert.deepEqual(results.filter(d=>d.message.includes('drawing state')).map(d=>d.line),[6,7]);
});

test('playback checks track discarded values and actual frame observers without warning about unrelated clocks', async t => {
  const {scan}=await fixture(t,{
    '.ui/generated/angular/playback.ts': 'export class PlaybackController {frame=()=>({timeMs:0})}',
    '.ui/generated/angular/playback-model.ts': 'export function applyPlaybackIntent(){return 1;}',
    'app/scene.ts': [
      "import {PlaybackController} from '../.ui/generated/angular/playback';",
      "import {applyPlaybackIntent as update} from '../.ui/generated/angular/playback-model';",
      "import {tween} from '@motion-canvas/core';",
      "import type {Video} from 'remotion';",
      "const player=new PlaybackController();",
      "void update(); const next=update();",
      "effect(()=>save(player.frame().timeMs));",
      "requestAnimationFrame(()=>player.frame());",
      "const local={frame:()=>0}; effect(()=>save(local.frame()));",
      "setInterval(()=>notify(),100);",
    ].join('\n'),
  });
  const results=warnings(await scan());
  assert.deepEqual(results.filter(d=>d.message.includes('playback engine')).map(d=>d.line),[3]);
  assert.deepEqual(results.filter(d=>d.message.includes('playback state')).map(d=>d.line),[6]);
  assert.deepEqual(results.filter(d=>d.message.includes('playback observer')).map(d=>d.line),[7,8]);
});

test('integration follows generated playback re-exports, distinguishes retained state and reviews frame I/O',async t=>{
  const {scan}=await fixture(t,{
    '.ui/generated/angular/playback-model.ts':'export function appendPlaybackData(){return 1}',
    '.ui/generated/angular/playback-editor-model.ts':'export function applyPlaybackEdit(){return 1}',
    '.ui/generated/angular/playback-drawing-model.ts':'export function keyframeDrawing(){return 1}',
    '.ui/generated/angular/playback-project.ts':'export function applyPlaybackProjectIntent(){return 1}; export function markPlaybackSaved(){return 1}',
    '.ui/generated/angular/playback.ts':"export {appendPlaybackData} from './playback-model'; export class PlaybackController {frame=()=>({timeMs:0})}",
    '.ui/generated/angular/playback-editor.ts':"export {applyPlaybackEdit} from './playback-editor-model';",
    '.ui/generated/angular/playback-drawing.ts':"export {keyframeDrawing} from './playback-drawing-model'; export * from './playback-project';",
    'app/bridge.ts':"export {applyPlaybackEdit as edit} from '../.ui/generated/angular/playback-editor';",
    'app/cases.ts':[
      "import {edit} from './bridge';",
      "import {PlaybackController,appendPlaybackData as append} from '../.ui/generated/angular/playback';",
      "import * as p from '../.ui/generated/angular/playback-drawing';",
      "import type {markPlaybackSaved as saveType} from '../.ui/generated/angular/playback-drawing';",
      "append(); edit(); p.keyframeDrawing(); p.applyPlaybackProjectIntent(); void p.markPlaybackSaved();",
      "const a=append(), b=edit(), c=p.keyframeDrawing(), d=p.applyPlaybackProjectIntent(), e=p.markPlaybackSaved();",
      "function markPlaybackSaved(){} markPlaybackSaved();",
      "const player=new PlaybackController();",
      "effect(()=>fetch('/snapshot?time='+player.frame().timeMs));",
      "effect(()=>{player.frame(); return ()=>fetch('/cleanup')});",
      "const other={frame:()=>0}; effect(()=>fetch(String(other.frame())));",
    ].join('\n'),
  });
  const results=warnings(await scan()).filter(d=>d.file.endsWith('cases.ts'));
  assert.deepEqual(results.filter(d=>d.message.includes('playback state')).map(d=>d.line),[5,5,5,5,5]);
  assert.deepEqual(results.filter(d=>d.message.includes('playback observer')).map(d=>d.line),[9]);
});
