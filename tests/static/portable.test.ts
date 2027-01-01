import { compilerWorkspace } from './compiler-workspace.ts';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { access, cp, mkdir, mkdtemp, readFile, rename, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, type TestContext } from 'node:test';
import { stringify } from 'yaml';
import { parseConfig } from '../../src/config.ts';
import { checkProject, syncProject } from '../../src/sync.ts';

const repository = fileURLToPath(new URL('../../', import.meta.url));
const example = await readFile(resolve(repository, 'examples/ui.config.example.yaml'), 'utf8');

async function consumer(t: TestContext, source: string) {
  const root = await compilerWorkspace(t);
  const producer = await mkdtemp(resolve(tmpdir(), 'ui-static-producer-'));
  t.after(() => rm(producer, { recursive: true, force: true }));
  const config = parseConfig(example);
  config.output = 'foundation';
  config.checks = { source_roots: ['app'], approved_components: [], exceptions: [] };
  await mkdir(resolve(root, 'app'));
  await writeFile(resolve(root, 'app/app.ts'), source);
  await writeFile(resolve(root, 'ui.config.yaml'), stringify(config));
  await writeFile(resolve(producer, 'ui.config.yaml'), stringify(config));
  await syncProject({ root: producer });
  await cp(resolve(producer, 'foundation'), resolve(root, 'foundation'), { recursive: true });
  const run = (...args: string[]) => spawnSync(process.execPath, ['foundation/check-ui.cjs', '--config', 'ui.config.yaml', '--format', 'json', ...args], { cwd: root, encoding: 'utf8', timeout: 60_000, env: { ...process.env, NODE_PATH: '' } });
  return { root, config, run, producer };
}

test('copied checker rejects missing, incompatible and broken compilers instead of falling back', async t => {
  const { root, run } = await consumer(t, 'export {};');
  await assert.rejects(access(resolve(root, 'foundation/checker-lib')));
  const checkFailure = (expected: RegExp) => {
    const result = run();
    assert.equal(result.status, 1, result.stderr + result.stdout);
    const report = JSON.parse(result.stdout);
    assert.equal(report.valid, false);
    assert.equal(report.status, 'failed');
    assert.match(report.error, expected);
  };
  for (const [name, version] of [['typescript', '5.9.3'], ['@angular/compiler', '21.1.4'], ['@angular/compiler', '20.0.0']] as const) {
    const local = resolve(root, 'node_modules', name);
    await mkdir(local, { recursive: true });
    await writeFile(resolve(local, 'package.json'), JSON.stringify({ name, version, main: 'index.js' }));
    await writeFile(resolve(local, 'index.js'), `exports.version = '${version}'; exports.VERSION = {full: '${version}'};`);
    checkFailure(new RegExp(version.replaceAll('.', '[.]')));
    await rm(local, { recursive: true });
  }
  for (const name of ['typescript', '@angular/compiler']) {
    const local = resolve(root, 'node_modules', name);
    await mkdir(local, { recursive: true });
    const installed = JSON.parse(await readFile(resolve(repository, 'node_modules', name, 'package.json'), 'utf8'));
    await writeFile(resolve(local, 'package.json'), JSON.stringify({ name, version: installed.version, main: 'index.js' }));
    await writeFile(resolve(local, 'index.js'), "throw new Error('broken fixture');");
    checkFailure(new RegExp(name, 'i'));
    await rm(resolve(local, 'index.js'));
    await writeFile(resolve(local, 'package.json'), JSON.stringify({ name, version: installed.version }));
    checkFailure(/outside selected package|Cannot find module/);
    await rm(local, { recursive: true });
    await symlink(resolve(root, 'missing-compiler'), local, 'junction');
    checkFailure(new RegExp(name, 'i'));
    await rm(local);
  }
  const angular = resolve(root, '../node_modules/@angular/compiler');
  await rename(angular, angular + '.missing');
  checkFailure(/@angular\/compiler/i);
  await rename(angular + '.missing', angular);
  await rm(resolve(root, '../node_modules/typescript'));
  checkFailure(/typescript/i);
});

test('[windows] distributed checker distinguishes inspected and external local declarations on native paths', async t => {
  const { root, run } = await consumer(t, '');
  const app = resolve(root, 'app');
  await mkdir(resolve(app, 'shared'));
  const child = `import {Component} from '@angular/core';
@Component({selector:'app-child',template:'<p>Child</p>'}) export class Child {}`;
  await writeFile(resolve(root, 'app/shared/child.ts'), child);
  await writeFile(resolve(root, 'outside.ts'), child);
  const screen = async (target: string) => {
    await writeFile(resolve(app, 'app.ts'), `import {Component} from '@angular/core';
import {Child} from '${target}';
@Component({selector:'app-screen',imports:[Child],template:'<app-child />'}) export class Screen {}`);
  };
  function check(status: number) {
    const result = run();
    assert.equal(result.status, status, result.stdout + result.stderr);
    return JSON.parse(result.stdout);
  }
  await screen('./shared/child');
  const inside = check(0);
  assert.equal(inside.files, 2);
  assert.deepEqual(inside.diagnostics, []);
  await screen('../outside');
  const outside = check(1);
  assert.deepEqual(outside.diagnostics.map((item: { rule: string }) => item.rule), ['unchecked-local-component']);
  assert.equal(outside.diagnostics[0].component.declaration, 'outside.ts');
  await writeFile(resolve(app, 'app.ts'), 'const broken = ;');
  assert.equal(check(1).diagnostics[0].rule, 'parse-error');
});

test('[windows] distributed checker distinguishes public imports and suggests portable workspace paths', async t => {
  const { root, run } = await consumer(t, [
    "import { Card } from '../foundation/angular/core';",
    "import { Card as InternalCard } from '../foundation/angular/card';",
    "import { Dialog, type DialogResult } from '../foundation/angular/dialog';",
    "export { DIALOG_TEMPLATE } from '../foundation/angular/dialog';",
    "import type { ChartSeries } from '../foundation/angular/specialist-model';",
  ].join('\n'));
  await writeFile(resolve(root, 'angular.json'), JSON.stringify({
    projects: { admin: { sourceRoot: 'projects/admin/src' } },
  }));
  const result = run();
  assert.equal(result.status, 0, result.stdout + result.stderr);
  const report = JSON.parse(result.stdout);
  const imports = report.diagnostics.filter((item: { rule: string }) => item.rule === 'generated-internal-import');
  assert.deepEqual(imports.map((item: { line: number }) => item.line), [2, 4, 5]);
  assert.ok(imports[0].suggestion.includes("'../foundation/angular/core'"));
  assert.match(imports[1].suggestion, /\bDialog\b/);
  assert.match(imports[2].suggestion, /angular\/feature-models'/);
  const uncovered = report.diagnostics.find((item: { rule: string }) => item.rule === 'uncovered-project');
  assert.ok(uncovered.suggestion.includes('"projects/admin/src"'));
});

test('generated checker has a readable entry and bounded modules across syncs', async t => {
  const { producer: root } = await consumer(t, 'export {};');
  const output = resolve(root, 'foundation');
  const entry = await readFile(resolve(output, 'check-ui.cjs'), 'utf8');
  assert.ok(Buffer.byteLength(entry) <= 10_000, 'keep the overview and launcher small');
  assert.match(entry.slice(0, 1100), /checker\/vendor\//);
  const manifest = await readFile(resolve(output, 'manifest.json'), 'utf8');
  const modules = Object.keys(JSON.parse(manifest).files).filter(path => path.startsWith('foundation/checker/'));
  for (const name of ['scanner', 'styles', 'i18n', 'runtime', 'report', 'vendor/tailwindcss']) {
    assert.ok(modules.includes('foundation/checker/' + name + '.cjs'), name);
  }
  let total = 0;
  for (const path of ['foundation/check-ui.cjs', ...modules]) {
    const code = await readFile(resolve(root, path), 'utf8');
    const size = Buffer.byteLength(code);
    assert.ok(size > 0 && size <= 300_000, path);
    assert.ok(code.split('\n').every(line => line.length <= 1000), path);
    total += size;
  }
  assert.ok(total <= 1_380_000);
  assert.deepEqual((await syncProject({ root })).changes, []);
  assert.equal(await readFile(resolve(output, 'manifest.json'), 'utf8'), manifest);
  const scanner = resolve(output, 'checker/scanner.cjs');
  await writeFile(scanner, '// edited');
  await assert.rejects(syncProject({ root }), /Generated file was edited: foundation\/checker\/scanner.cjs/);
  assert.equal(await readFile(scanner, 'utf8'), '// edited');
});

// Exercise the compiler adapters and bundled CSS parsers together. The source
// scanner tests own the matrices of selectors, mutation paths and token families.
test('copied checker uses hoisted compilers for Angular, DOM, Tailwind and inherited SCSS values', async t => {
  const app = (color: string, utility: string, padding: string) => `import {Component} from '@angular/core';
@Component({selector:'app-child',template:'<p class="leaf" style="--end:17px"></p>',styleUrls:['./leaf.scss']})
class Child {}
@Component({selector:'app-root',imports:[Child],template:${JSON.stringify(`<ui-card></ui-card><app-child style="--end:${padding}" [style.color]="'${color}'" [class.p-4]="false" class="${utility}"></app-child>`)}})
class App {}
declare const el: HTMLElement;
el.style['cssText']='color:${color}';
throw new Error('Application code must never execute');`;
  const { root, run } = await consumer(t, app('var(--ui-color-text)', 'text-(length:--ui-text-body)', '0'));
  await writeFile(resolve(root, 'app/leaf.scss'), ':host{--gap:var(--end)}.leaf{padding:var(--gap)}');
  await assert.rejects(access(resolve(root, 'node_modules')));
  const allowed = run();
  assert.equal(allowed.status, 0, allowed.stderr + allowed.stdout);
  const approved = JSON.parse(allowed.stdout);
  assert.equal(approved.valid, true);
  assert.ok(approved.checked > 0);

  await writeFile(resolve(root, 'app/app.ts'), app('red', 'text-(length:--ui-color-text)', '19px'));
  const denied = run();
  assert.equal(denied.status, 1, denied.stderr + denied.stdout);
  const report = JSON.parse(denied.stdout);
  assert.equal(report.valid, false);
  const source = (await checkProject({ root })).source;
  assert.deepEqual(report.diagnostics, source.diagnostics);
  const errors = source.diagnostics.filter(item => item.severity === 'error');
  for (const [file, line, rule, value] of [
    ['app/app.ts', 4, 'literal-token', 'red'],
    ['app/app.ts', 4, 'token-category', '--ui-color-text'],
    ['app/app.ts', 7, 'literal-token', 'red'],
    ['app/leaf.scss', 1, 'literal-token', '19px'],
  ] as const) {
    assert.ok(errors.some(item => item.file === file && item.line === line && item.rule === rule
      && item.message.includes(value) && item.column > 0 && item.suggestion), denied.stdout);
  }
  assert.equal(errors.length, 4, denied.stdout);
});

test('copied checker rejects stale policy and applies a reasoned exception after sync', async t => {
  const utility = 'not-@min-[40rem]/sidebar:p-[var(--ui-space-page)]';
  const { root, config, run } = await consumer(t, `import {Component} from '@angular/core';
@Component({selector:'app-test',template:'<p class="${utility}"></p>'})class App{}`);
  const denied = run();
  assert.equal(denied.status, 1, denied.stderr + denied.stdout);
  const [finding] = JSON.parse(denied.stdout).diagnostics;
  assert.equal(finding.rule, 'literal-token');
  assert.ok(finding.source.includes(utility));
  // A context-only edit changes the configuration hash while the rule list stays identical.
  config.context.product = 'Changed after generation';
  await writeFile(resolve(root, 'ui.config.yaml'), stringify(config));
  const stale = run();
  assert.equal(stale.status, 1, stale.stderr + stale.stdout);
  assert.match(JSON.parse(stale.stdout).error, /policy.*out of sync/i);
  const reason = 'Fixed container threshold for the layout fixture.';
  config.checks!.exceptions = [{ file: 'app/app.ts', rule: finding.rule, source: finding.source, reason }];
  await writeFile(resolve(root, 'ui.config.yaml'), stringify(config));
  await syncProject({ root });
  const excepted = run();
  assert.equal(excepted.status, 0, excepted.stdout + excepted.stderr);
  const report = JSON.parse(excepted.stdout);
  assert.deepEqual(report.diagnostics, []);
  assert.deepEqual(report.exceptions.map((item: { exception: string }) => item.exception), [reason]);
});

// @trace {"kind":"contract","artifact_id":"checks__source-scope--contract","observed_revision":1,"check_kind":"integration"}
test('standalone and full CLI share workspace, baseline and required-check results', async t => {
  const source = `import { ActionControl } from '../foundation/angular/action-control';
import { actionControlMessages } from '../foundation/angular/action-control-messages';
export { ActionControl, actionControlMessages };`;
  const { root, config, run } = await consumer(t, source);
  await writeFile(resolve(root, 'angular.json'), JSON.stringify({
    projects: { app: { sourceRoot: 'app' }, admin: { sourceRoot: 'projects/admin/src' } },
  }));
  await writeFile(resolve(root, 'app/style.css'), '.app{color:red}');
  await syncProject({ root });

  const baseline = await checkProject({ root });
  assert.equal(baseline.valid, false);
  assert.ok(baseline.source.diagnostics.some(item => item.rule === 'uncovered-project'));
  const internalImports = baseline.source.diagnostics.filter(item => item.rule === 'generated-internal-import');
  assert.deepEqual(internalImports.map(item => item.source), ["'../foundation/angular/action-control-messages'"]);
  await writeFile(resolve(root, 'baseline.json'), JSON.stringify(baseline));

  const cli = (...args: string[]) => spawnSync(process.execPath, [
    '--import', import.meta.resolve('tsx'), resolve(repository, 'src/cli.ts'), 'check',
    '--format', 'json', ...args,
  ], { cwd: root, encoding: 'utf8', timeout: 60_000 });
  const flags = ['--baseline', 'baseline.json', '--require-source-checks'];
  const full = cli(...flags);
  assert.equal(full.status, 0, full.stdout + full.stderr);
  const fullReport = JSON.parse(full.stdout);
  assert.equal(fullReport.source.existing_diagnostics.length, 1);
  const standalone = run(...flags);
  assert.equal(standalone.status, 0, standalone.stdout + standalone.stderr);
  assert.deepEqual(JSON.parse(standalone.stdout), fullReport.source);

  delete config.checks;
  await writeFile(resolve(root, 'ui.config.yaml'), stringify(config));
  await syncProject({ root });
  const required = cli('--require-source-checks');
  assert.equal(required.status, 1, required.stdout + required.stderr);
  const requiredStandalone = run('--require-source-checks');
  assert.equal(requiredStandalone.status, 1, requiredStandalone.stdout + requiredStandalone.stderr);
  assert.deepEqual(JSON.parse(requiredStandalone.stdout), JSON.parse(required.stdout).source);
});

test('integrated playback approval and state diagnostics survive distribution at the same locations', async t => {
  // Labels are assigned before scanning. Each line represents one opportunity.
  const header = [
    "import {PlaybackController,applyPlaybackIntent as step,appendPlaybackData as append} from '../foundation/angular/playback';",
    "import {applyPlaybackEdit as edit} from '../foundation/angular/playback-editor';",
    "import * as p from '../foundation/angular/playback-drawing';",
    "declare const player:PlaybackController, args:never;",
    "declare function effect(fn:()=>unknown):void;",
  ];
  const violations = [
    'void step(args,args,1);', 'append(args,args);', 'edit(args,args);',
    'p.keyframeDrawing(args,args,args);', 'p.applyPlaybackProjectIntent(args,args);',
    'p.markPlaybackSaved(args,0);', "effect(()=>fetch('/save?t='+player.frame().timeMs));",
    "import Konva from 'konva';", "import {animate} from 'animejs';",
  ];
  const allowed = [
    'const position=step(args,args,1);', 'const data=append(args,args);', 'const result=edit(args,args);',
    'const key=p.keyframeDrawing(args,args,args);', 'const project=p.applyPlaybackProjectIntent(args,args);',
    'const saved=p.markPlaybackSaved(args,0);', 'effect(()=>player.frame().timeMs);',
    "import type {Stage} from 'konva';", "function applyPlaybackEdit(){return 1} applyPlaybackEdit();",
  ];
  const {root,run}=await consumer(t,[...header,...violations,...allowed].join('\n'));
  const source=(await checkProject({root})).source;
  const result=run();
  assert.equal(result.status,0,result.stderr + result.stdout.slice(0,500));
  const portable=JSON.parse(result.stdout);
  assert.equal(portable.valid, true);
  assert.equal(portable.status, 'warnings');
  assert.deepEqual(portable.diagnostics,source.diagnostics);
  assert.deepEqual(source.diagnostics.map(d=>[d.line,d.severity]),
    violations.map((_,index)=>[header.length+index+1,'warning']));
});
