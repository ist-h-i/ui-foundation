import { readdir, readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'esbuild';
import { browserEngines } from '../../src/browser-engines.ts';

test('consumer engine adapters only import the matching optional package', async () => {
  const adapters = await browserEngines();
  for (const [name, entry] of [['qrcode', 'qr-code'], ['jsbarcode', 'barcode'], ['fast-formula-parser', 'spreadsheet']]) {
    const source = adapters['engines/' + name + '.mjs'];
    assert.ok(source.length < 200, name + ' still embedded');
    assert.ok(source.startsWith("export { default } from '@hiroshi.inoue/ui-foundation-" + entry + "/"), source);
  }
});

test('generated canvas and worker graphs use separate self-contained ESM engines', async () => {
  const { metafile, warnings } = await build({
    entryPoints: ['.ui/generated/angular/qr-code.ts', '.ui/generated/angular/barcode.ts', '.ui/generated/angular/sheet-formula.worker.ts'],
    platform: 'browser', format: 'esm', splitting: true, bundle: true, metafile: true,
    external: ['@angular/*', 'rxjs'], outdir: 'out', write: false,
  });
  assert.deepEqual(warnings, []);
  const entries = Object.values(metafile.outputs).map(output => output.entryPoint);
  for (const name of ['qrcode', 'jsbarcode', 'fast-formula-parser']) {
    const path = `.ui/generated/angular/engines/${name}.mjs`;
    assert.equal(metafile.inputs[path].format, 'esm');
    assert.deepEqual(metafile.inputs[path].imports, []);
    assert.equal(entries.includes(path), name !== 'fast-formula-parser');
  }
  for (const [path, input] of Object.entries(metafile.inputs)) assert.notEqual(input.format, 'cjs', path);
});

test('all generated Angular entry points and their browser dependencies stay free of CommonJS inputs', async () => {
  const root = '.ui/generated/angular';
  const entryPoints = (await readdir(root, { recursive: true }))
    .filter(path => path.endsWith('.ts') && !path.endsWith('.d.ts'))
    .map(path => `${root}/${path}`);
  assert.ok(entryPoints.includes(`${root}/index.ts`));
  const { metafile, warnings } = await build({
    entryPoints, platform: 'browser', target: 'es2022', format: 'esm',
    splitting: true, bundle: true, metafile: true, outdir: 'out', write: false,
  });
  assert.deepEqual(warnings, []);
  assert.deepEqual(Object.entries(metafile.inputs)
    .filter(([, input]) => input.format === 'cjs').map(([path]) => path), []);
});

test('the distributed formula engine identifies the Chevrotain modification', async () => {
  const source = await readFile('.ui/generated/angular/engines/fast-formula-parser.mjs', 'utf8');
  assert.match(source, /^\/\*! UI Foundation modified Chevrotain .*removing the unreachable eval/);
});

test('each canvas entry reaches only its own engine, including lazy chunks', async () => {
  for (const [entry, engine] of [['qr-code', 'qrcode'], ['barcode', 'jsbarcode']]) {
    const { metafile } = await build({
      entryPoints: [`.ui/generated/angular/${entry}.ts`],
      platform: 'browser', format: 'esm', splitting: true, bundle: true, metafile: true,
      external: ['@angular/*', 'rxjs'], outdir: 'out', write: false,
    });
    assert.deepEqual(Object.keys(metafile.inputs).filter(path => path.includes('/engines/')),
      [`.ui/generated/angular/engines/${engine}.mjs`]);
  }
});
