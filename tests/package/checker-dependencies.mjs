import { cp } from 'node:fs/promises';
import { resolve } from 'node:path';

// Use real, independent copies so an isolated consumer never has to read the checkout.
export async function copyCheckerDependencies(repository, workspace) {
  for (const name of ['typescript', '@angular/compiler', 'tslib']) {
    const path = 'node_modules/' + name;
    await cp(resolve(repository, path), resolve(workspace, path), { recursive: true });
  }
}
