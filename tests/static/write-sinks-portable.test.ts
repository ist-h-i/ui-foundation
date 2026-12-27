import { compilerWorkspace } from './compiler-workspace.ts';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { access, cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { stringify } from 'yaml';
import { parseConfig } from '../../src/config.ts';
import type { SourceDiagnostic } from '../../src/check/types.ts';
import { syncProject } from '../../src/sync.ts';

test('copied CLI checks reexported HostBinding and compound writes without application dependencies', async t => {
  const root = await compilerWorkspace(t);
  const producer = await mkdtemp(resolve(tmpdir(), 'ui-producer-writes-'));
  t.after(() => rm(producer, { recursive: true, force: true }));
  const config = parseConfig(await readFile(new URL('../../examples/ui.config.example.yaml', import.meta.url), 'utf8'));
  config.output = 'foundation';
  config.checks = { source_roots: ['app'], approved_components: [], exceptions: [] };
  for (const folder of [root, producer]) await writeFile(resolve(folder, 'ui.config.yaml'), stringify(config));
  await syncProject({ root: producer });
  await cp(resolve(producer, 'foundation'), resolve(root, 'foundation'), { recursive: true });
  await mkdir(resolve(root, 'app'));
  await writeFile(resolve(root, 'app/barrel.ts'), "export {HostBinding as Bind} from '@angular/core';");
  await writeFile(resolve(root, 'app/star.ts'), "export * from '@angular/core';");
  await writeFile(resolve(root, 'app/local.ts'), 'export const Bind=(_name:string)=>()=>{};');
  await writeFile(resolve(root, 'app/local-barrel.ts'), "export {Bind} from './local';");
  await assert.rejects(access(resolve(root, 'node_modules')));
  // Without @angular/core, a named re-export still identifies HostBinding.
  // A wildcard may not export it, and the same local name is unrelated.
  const owner = (path: string, symbol: string) => `import {Component} from '@angular/core';
import {${symbol} as Decorate} from './${path}';
@Component({selector:'app-${path}',template:''})class App{@Decorate('style.color')readonly ink='red';}
throw new Error('Never execute application source');`;
  await writeFile(resolve(root, 'app/named.ts'), owner('barrel', 'Bind'));
  await writeFile(resolve(root, 'app/namespace.ts'), `import {Component} from '@angular/core';
import * as hooks from './barrel';
@Component({selector:'app-namespace',template:''})class App{@hooks.Bind('style.color')readonly ink='red';}`);
  await writeFile(resolve(root, 'app/wildcard.ts'), owner('star', 'HostBinding'));
  await writeFile(resolve(root, 'app/business.ts'), owner('local-barrel', 'Bind'));
  await writeFile(resolve(root, 'app/dom.ts'), "document.body.style.cssText+=';color:red';");
  const run = spawnSync(process.execPath, ['foundation/check-ui.cjs', '--config', 'ui.config.yaml', '--format', 'json'], {
    cwd: root, encoding: 'utf8', timeout: 60_000, env: { ...process.env, NODE_PATH: '' },
  });
  assert.equal(run.status, 1, run.stdout + run.stderr);
  const diagnostics: SourceDiagnostic[] = JSON.parse(run.stdout).diagnostics;
  assert.deepEqual(diagnostics.map(item => [item.file, item.rule, item.severity]).sort(), [
    ['app/dom.ts', 'literal-token', 'error'],
    ['app/dom.ts', 'unresolved', 'warning'],
    ['app/named.ts', 'literal-token', 'error'],
    ['app/namespace.ts', 'literal-token', 'error'],
    ['app/wildcard.ts', 'unresolved', 'warning'],
  ]);
});
