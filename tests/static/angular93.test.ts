import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { test, type TestContext } from 'node:test';
import { parseConfig, resolveConfig } from '../../src/config.ts';
import { createSourcePolicy } from '../../src/check/policy.ts';
import { checkSources } from '../../src/check/scanner.ts';

const example = await readFile(new URL('../../examples/ui.config.example.yaml', import.meta.url), 'utf8');
const router = `import * as i0 from '@angular/core';
export declare class RouterOutlet { static ɵdir: i0.ɵɵDirectiveDeclaration<RouterOutlet, "router-outlet", never, {}, {}, never, never, true, never>; }
export declare class RouterLink { static ɵdir: i0.ɵɵDirectiveDeclaration<RouterLink, "[routerLink]", never, {}, {}, never, never, true, never>; }
export declare class RouterModule { static ɵmod: i0.ɵɵNgModuleDeclaration<RouterModule, never, never, [typeof RouterOutlet]>; }`;

async function scan(t: TestContext, source: string, extra: Record<string, string> = {}) {
  const root = await mkdtemp(resolve(tmpdir(), 'ui-angular-elements-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const input = parseConfig(example);
  input.checks = { source_roots: ['src'], approved_components: [], exceptions: [] };
  const config = resolveConfig(input);
  const files: Record<string, string> = { 'src/app.ts': `import {Component} from '@angular/core';\n${source}`, ...extra };
  for (const name of ['@angular/router', 'foreign-router']) {
    files[`node_modules/${name}/package.json`] = JSON.stringify({ name, version: '21.2.10', types: 'index.d.ts' });
    files[`node_modules/${name}/index.d.ts`] = router;
  }
  for (const [file, content] of Object.entries(files)) {
    await mkdir(dirname(resolve(root, file)), { recursive: true });
    await writeFile(resolve(root, file), content);
  }
  return (await checkSources({ root, config, policy: createSourcePolicy(config) })).diagnostics;
}

test('an Angular element directive must match through the template scope and a public framework identity', async t => {
  const diagnostics = await scan(t, `
    import {RouterOutlet as Outlet, RouterModule, RouterLink} from '@angular/router';
    @Component({selector:'app-a',imports:[Outlet],template:'<router-outlet />'}) class Direct {}
    @Component({selector:'app-b',imports:[RouterModule],template:'<router-outlet />'}) class ViaModule {}
    @Component({selector:'app-c',template:'<router-outlet name="missing" />'}) class Missing {}
    @Component({selector:'app-d',imports:[RouterLink],template:'<unknown-tag routerLink />'}) class AttributeOnly {}
  `, { 'src/detached.html': '<router-outlet name="detached" />' });
  assert.deepEqual(diagnostics.map(d => d.source).sort(), [
    '<router-outlet name="detached" />', '<router-outlet name="missing" />', '<unknown-tag routerLink />',
  ]);
  assert.ok(diagnostics.every(d => d.rule === 'unapproved-component' && d.suggestion.includes('checks.tsconfig')));
});

test('a same-name external directive cannot legitimize a framework tag', async t => {
  const diagnostics = await scan(t, `
    import {RouterOutlet} from 'foreign-router';
    @Component({selector:'app-a',imports:[RouterOutlet],template:'<router-outlet />'}) class App {}
  `);
  assert.ok(diagnostics.some(d => d.message.includes('foreign-router:RouterOutlet')));
  assert.ok(diagnostics.some(d => d.message.includes('Unknown custom element')));
});

test('missing alias metadata directs users to the app tsconfig and paths', async t => {
  const diagnostics = await scan(t, `
    import {Card} from '@shared/card';
    @Component({selector:'app-a',imports:[Card],template:'<shared-card />'}) class App {}
  `);
  assert.deepEqual(diagnostics.map(d => d.rule).sort(), ['unapproved-component', 'unresolved']);
  assert.ok(diagnostics.every(d => d.suggestion.includes('checks.tsconfig') && d.suggestion.includes('paths')));
});

test('a bootstrap root declared in inspected sources resolves in index.html while an unknown tag does not', async t => {
  const diagnostics = await scan(t, `
    import {bootstrapApplication} from '@angular/platform-browser';
    @Component({selector:'custom-root',template:'<main></main>'}) class Root {}
    bootstrapApplication(Root);
  `, { 'src/index.html': '<custom-root></custom-root><unrelated-root></unrelated-root>' });
  assert.deepEqual(diagnostics.map(d => d.source), ['<unrelated-root></unrelated-root>']);
});

test('local declaration metadata without an approvable export directs users to scope resolution', async t => {
  const diagnostics = await scan(t, `
    import {Card} from './card';
    @Component({selector:'app-a',imports:[Card],template:'<shared-card />'}) class App {}
  `, { 'src/card.d.ts': `import * as i0 from '@angular/core';
    export declare class Card { static ɵcmp: i0.ɵɵComponentDeclaration<Card, "shared-card", never, {}, {}, never, never, true, never>; }` });
  assert.ok(diagnostics.some(d => d.rule === 'unapproved-component' && d.suggestion.includes('checks.tsconfig')));
  assert.ok(diagnostics.every(d => !d.suggestion.includes('Approve the exported')));
});
