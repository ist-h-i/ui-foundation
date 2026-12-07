import { mkdir, mkdtemp, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import type { TestContext } from 'node:test';
import { fileURLToPath } from 'node:url';

// Hoist only the two check-time packages. Application imports such as @angular/core
// must remain unresolved unless the fixture itself supplies declarations.
export async function compilerWorkspace(t: TestContext) {
  const workspace = await mkdtemp(resolve(tmpdir(), 'ui-static-workspace-'));
  t.after(() => rm(workspace, { recursive: true, force: true }));
  await mkdir(resolve(workspace, 'node_modules/@angular'), { recursive: true });
  for (const name of ['typescript', '@angular/compiler']) {
    const source = fileURLToPath(new URL('../../node_modules/' + name, import.meta.url));
    await symlink(source, resolve(workspace, 'node_modules', name), 'junction');
  }
  const root = resolve(workspace, 'consumer');
  await mkdir(root);
  return root;
}
