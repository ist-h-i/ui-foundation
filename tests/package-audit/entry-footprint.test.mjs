import test from 'node:test';
import assert from 'node:assert/strict';
import { inputOwner, contributions } from '../../scripts/package-verification/entry-footprint.mjs';

test('attribute third-party output once to the innermost package or embedded engine', () => {
  assert.equal(inputOwner('node_modules/echarts/node_modules/tslib/tslib.es6.js'), 'tslib');
  assert.equal(inputOwner('node_modules\\@codemirror\\state\\index.d.ts'), '@codemirror/state');
  assert.equal(inputOwner('.ui/generated/angular/engines/qrcode.d.mts'), 'embedded:qrcode');
  assert.equal(inputOwner('compiled/.ui/generated/angular/playback.js'), undefined);
  assert.deepEqual(contributions([{ inputs: {
    'main.js': { bytesInOutput: 50 },
    'node_modules/echarts/core.js': { bytesInOutput: 7 },
    'node_modules/echarts/removed.js': { bytesInOutput: 0 },
    'compiled/.ui/generated/angular/engines/qrcode.mjs': { bytesInOutput: 24 },
  } }, { inputs: { 'node_modules/echarts/extra.js': { bytesInOutput: 3 } } }]),
  { echarts: 10, 'embedded:qrcode': 24 });
});

test('a type-only package under a linked temp root is measured without any JavaScript bytes', async t => {
  const { mkdir, mkdtemp, realpath, rm, symlink, writeFile } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const { resolve } = await import('node:path');
  const { measureEntry } = await import('../../scripts/package-verification/entry-footprint.mjs');
  const root = await mkdtemp(resolve(await realpath(tmpdir()), 'entry-types-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const app = resolve(root, 'app');
  const link = resolve(root, 'link');
  await mkdir(resolve(app, 'node_modules/shape'), { recursive: true });
  await symlink(app, link, 'junction');
  const save = (file, content) => writeFile(resolve(app, file), typeof content === 'string' ? content : JSON.stringify(content));
  await save('tsconfig.json', { compilerOptions: { module: 'esnext', moduleResolution: 'bundler' }, files: ['main.ts'] });
  await save('package-lock.json', { packages: { 'node_modules/shape': { version: '1.0.0' } } });
  await save('node_modules/shape/package.json', { name: 'shape', version: '1.0.0', types: 'index.d.ts' });
  await save('node_modules/shape/index.d.ts', 'export type Shape = string;');
  await save('main.ts', "export type { Shape } from 'shape';");
  const report = await measureEntry(link, { shape: '1.0.0' }, [], []);
  assert.deepEqual(report.typeInputs, ['shape']);
  assert.deepEqual(report.initial, {});
  assert.deepEqual(report.lazy, {});
  const { rename } = await import('node:fs/promises');
  await rename(resolve(app, 'node_modules'), resolve(root, 'node_modules'));
  await save('package-lock.json', { packages: {} });
  await assert.rejects(measureEntry(link, {}, [], []), /outside the isolated app/);
});
