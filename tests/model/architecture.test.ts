import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import ts from 'typescript';

// The model layer uses these framework-independent JSON and date libraries. Review other external imports explicitly.
const modelDependencies = new Set(['jsonc-parser', 'temporal-polyfill']);

async function checkModels(directory: string, models: string[]): Promise<void> {
  const visited = new Set<string>();
  async function visit(path: string, chain: string[]): Promise<void> {
    if (visited.has(path)) return;
    visited.add(path);
    const source = await readFile(path, 'utf8');
    for (const { fileName } of ts.preProcessFile(source, true, true).importedFiles) {
      const next = [...chain, fileName];
      if (fileName.startsWith('.')) {
        const relative = fileName.endsWith('.ts') ? fileName : fileName + '.ts';
        await visit(resolve(dirname(path), relative), next);
      } else assert.ok(modelDependencies.has(fileName), next.join(' → '));
    }
  }
  for (const model of models) await visit(resolve(directory, model), [model]);
}

// @trace {"kind":"architecture_constraint","artifact_id":"angular__pure-models--architecture-constraint","observed_revision":1,"check_kind":"unit"}
test('generated domain models depend only on other pure modules and the reviewed libraries', async () => {
  const directory = fileURLToPath(new URL('../../.ui/generated/angular/', import.meta.url));
  const models = (await readdir(directory)).filter(name => name.endsWith('-model.ts'));
  assert.ok(models.includes('collection-model.ts') && models.includes('table-model.ts'));
  await checkModels(directory, models);
});
