import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'esbuild';

test('generated canvas and worker graphs use separate self-contained ESM engines', async () => {
  const { metafile, warnings } = await build({
    entryPoints: ['.ui/generated/angular/barcode.ts', '.ui/generated/angular/sheet-formula.worker.ts'],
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
