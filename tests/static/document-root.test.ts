import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { test } from 'node:test';
import { parseConfig, resolveConfig } from '../../src/config.ts';
import { createSourcePolicy } from '../../src/check/policy.ts';
import { checkSources } from '../../src/check/scanner.ts';

const example = await readFile(new URL('../../examples/ui.config.example.yaml', import.meta.url), 'utf8');
const project = (sourceRoot: string, styles: unknown[]) => ({
  projectType: 'application', root: '', sourceRoot,
  architect: { build: { builder: '@angular/build:application', options: { styles } } },
});

async function scan(globalCSS: string, componentCSS = '.label{color:var(--brand)}', options: {
  template?: string;
  entry?: string;
  styles?: unknown[];
  secondProject?: boolean;
  missingSheet?: boolean;
} = {}) {
  const root = await mkdtemp(resolve(tmpdir(), 'ui-document-root-'));
  try {
    const entry = options.entry ?? 'src/styles.css';
    const projects = {
      app: project('src', options.styles ?? [entry]),
      ...(options.secondProject ? { other: project('src/other', [entry]) } : {}),
    };
    const app = `import {Component} from '@angular/core';
      @Component({selector:'app-root',template:${JSON.stringify(options.template ?? '<p class="label"></p>')},
        ${options.missingSheet ? "styleUrl:'./missing.css'," : ''}styles:[${JSON.stringify(componentCSS)}]})class App{value!:Record<string,string>}`;
    for (const [file, text] of Object.entries({
      'angular.json': JSON.stringify({ version: 1, projects }), 'src/app.ts': app, [entry]: globalCSS,
    })) {
      await mkdir(dirname(resolve(root, file)), { recursive: true });
      await writeFile(resolve(root, file), text);
    }
    const input = parseConfig(example);
    input.checks = { source_roots: ['src'], approved_components: [], exceptions: [] };
    const config = resolveConfig(input);
    const report = await checkSources({ root, config, policy: createSourcePolicy(config) });
    assert.equal(report.diagnostics.some(d => d.rule === 'source-error'), !!options.missingSheet, JSON.stringify(report.diagnostics));
    assert.ok(!report.diagnostics.some(d => d.rule === 'parse-error'), JSON.stringify(report.diagnostics));
    return report.diagnostics.filter(d => d.file === 'src/app.ts');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

test('injected document root supplies direct and transitive semantic values to component styles', async () => {
  const root = ':root{--brand:var(--ui-color-action);--theme:var(--brand)}';
  assert.deepEqual(await scan(root, '.label{color:var(--brand);background-color:var(--theme)}'), []);
});

test('global alias values are inspected in the consuming property category', async () => {
  const findings = await scan(':root{--accent:#123456;--brand:var(--accent);--wrong:var(--ui-size-control)}',
    '.label{color:var(--brand);background-color:var(--wrong)}');
  assert.ok(findings.some(d => d.rule === 'literal-token' && d.message.includes('#123456')), JSON.stringify(findings));
  assert.ok(findings.some(d => d.rule === 'token-category' && d.message.includes('--ui-size-control')), JSON.stringify(findings));
});

test('document root aliases compute before inheritance and cannot borrow a descendant value', async () => {
  const findings = await scan(':root{--brand:var(--missing)}', '.label{--missing:#123456;color:var(--brand)}');
  assert.ok(findings.some(d => d.rule === 'unresolved'));
  assert.ok(!findings.some(d => d.message.includes('#123456')), JSON.stringify(findings));
});

test('registration, cycles, imports and opaque style bags preserve uncertainty at the consumer', async () => {
  const root = ':root{--brand:var(--ui-color-action)}';
  for (const css of [
    '@property --brand{syntax:"<color>";inherits:false;initial-value:transparent}' + root,
    ':root{--brand:var(--loop);--loop:var(--brand)}',
    '@import url("https://example.invalid/theme.css");' + root,
    '@media screen{' + root + '}',
  ]) {
    const findings = await scan(css);
    assert.ok(findings.some(d => d.rule === 'unresolved' && d.source.includes('var(--brand)')), css);
  }
  const opaque = await scan(root, undefined, { template: '<p class="label" [ngStyle]="value"></p>' });
  assert.ok(opaque.some(d => d.rule === 'unresolved' && d.message.includes('--brand')), JSON.stringify(opaque));
});

test('unchecked, non-injected and foreign application sheets cannot supply root values', async () => {
  for (const options of [
    { entry: 'outside.css' },
    { styles: [{ input: 'src/styles.css', inject: false }] },
    { entry: 'src/other/styles.css', styles: [], secondProject: true },
  ]) {
    const findings = await scan(':root{--brand:#123456}', undefined, options);
    assert.ok(findings.some(d => d.rule === 'unresolved' && d.message.includes('--brand')), JSON.stringify(options));
    assert.ok(!findings.some(d => d.message.includes('#123456')), JSON.stringify(findings));
  }
});

test('a direct Sass partial keeps the uncertainty and reports the actual declaration behind an alias', async t => {
  const root = await mkdtemp(resolve(tmpdir(), 'ui-document-partial-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(resolve(root,'src'));
  await writeFile(resolve(root,'angular.json'), JSON.stringify({projects:{app:project('src',['src/styles.scss'])}}));
  await writeFile(resolve(root,'src/styles.scss'), "@use './layout';\n:root{--gap:13px;--g:var(--gap)}");
  await writeFile(resolve(root,'src/_layout.scss'), '.a{gap:var(--g)}.b{padding:var(--gap)}');
  await writeFile(resolve(root,'src/_other.scss'), '.c{gap:var(--gap)}');
  const input = parseConfig(example);
  input.checks = { source_roots:['src'], approved_components:[], exceptions:[] };
  const config = resolveConfig(input);
  const report = await checkSources({root, config, policy:createSourcePolicy(config)});
  assert.equal(report.document_root_properties?.length, 1);
  const group = report.document_root_properties![0];
  assert.deepEqual([group.name,group.file,group.line,group.column], ['--gap','src/styles.scss',2,7]);
  assert.equal(group.diagnostic_indexes.length,2);
  for (const index of group.diagnostic_indexes) {
    const item = report.diagnostics[index];
    assert.equal(item.file,'src/_layout.scss');
    assert.equal(item.rule,'literal-token');
    assert.match(item.message,/13px/);
  }
  assert.ok(report.diagnostics.some(d => d.file === 'src/_layout.scss' && d.rule === 'unresolved'));
  assert.ok(!report.diagnostics.some(d => d.file === 'src/_other.scss' && d.rule === 'literal-token'));
});

test('a known root candidate does not discard local overrides or resolve an ambiguous root', async () => {
  for (const css of [':root{--brand:red;--brand:blue}', ':root{--brand:unset}', ':root{--brand:red}.label{--brand:blue}']) {
    const diagnostics = await scan(css);
    assert.ok(diagnostics.some(d => d.rule === 'unresolved'), css);
    assert.ok(!diagnostics.some(d => d.document_root), css);
  }
  const imported = await scan('@import "theme.css";:root{--brand:#123456}');
  assert.ok(imported.some(d => d.rule === 'unresolved'));
  assert.ok(imported.some(d => d.document_root?.name === '--brand' && d.message.includes('#123456')));
});

test('template sheets and case-insensitive property registrations cannot certify inheritance', async () => {
  const css = ':root{--brand:var(--ui-color-action)}';
  for (const template of ['<style>.label{--brand:red}</style>', '<link rel="stylesheet" href="other.css">']) {
    const diagnostics = await scan(css, undefined, { template: template + '<p class="label"></p>' });
    assert.ok(diagnostics.some(d => d.rule === 'unresolved' && d.message.includes('--brand')), template);
  }
  const registered = await scan('@PROPERTY --brand{syntax:"<color>";inherits:false;initial-value:red}' + css);
  assert.ok(registered.some(d => d.rule === 'unresolved' && d.message.includes('--brand')));
});

test('a missing external stylesheet does not certify the inline style through a root variable', async () => {
  const diagnostics = await scan(':root{--brand:var(--ui-color-action)}', undefined, { missingSheet: true });
  assert.ok(diagnostics.some(d => d.rule === 'unresolved' && d.message.includes('--brand')));
});
