import { createRequire } from 'node:module';
import { dirname, join, sep } from 'node:path';
import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import type { CheckSourcesOptions, SourceReport } from './types.ts';

// A checker process handles one project. Resolve only explicit ancestor
// node_modules directories, never NODE_PATH or the CLI installation.
const loaded = new Map<string, unknown>();
export function compiler(name: string) { return loaded.get(name); }

function load(root: string, name: string, range: string, pattern: RegExp) {
  let version = 'missing / 未導入';
  try {
    let directory = root;
    while (!lstatSync(join(directory, 'node_modules', name), { throwIfNoEntry: false })) {
      if (dirname(directory) === directory) throw new Error('Package not found');
      directory = dirname(directory);
    }
    const local = createRequire(join(directory, 'package.json'));
    const selected = realpathSync(join(directory, 'node_modules', name));
    version = JSON.parse(readFileSync(join(selected, 'package.json'), 'utf8')).version;
    if (!pattern.test(version)) throw new Error('Unsupported version');
    const entry = realpathSync(local.resolve(name));
    if (!entry.startsWith(selected + sep)) throw new Error('Entry point outside selected package');
    const api = local(entry);
    if ((name === 'typescript' ? api.version : api.VERSION?.full) !== version) throw new Error('Compiler version mismatch');
    return api;
  } catch (error) {
    throw new Error(`${name}: ${version}. Install ${name}@${range} in the project. プロジェクトに ${name}@${range} を導入してください。(${String(error)})`);
  }
}

export async function checkSources(options: CheckSourcesOptions): Promise<SourceReport> {
  if (!options.policy.checks) return { status: 'not_configured', valid: !options.requireSourceChecks && options.baselinePath === undefined, files: 0, checked: 0, diagnostics: [], exceptions: [] };
  const ts = load(options.root, 'typescript', '5.9.x || 6.0.x', /^(5\.9|6\.0)\.\d+$/);
  const angular = load(options.root, '@angular/compiler', '21.x || 22.x', /^(21|22)\.\d+\.\d+$/);
  const expected = angular.VERSION.full.startsWith('21.') ? '5.9' : '6.0';
  if (!ts.version.startsWith(expected + '.')) {
    throw new Error(`@angular/compiler ${angular.VERSION.full}, typescript ${ts.version}. Install typescript@${expected}.x. TypeScript ${expected} 系を導入してください。`);
  }
  loaded.set('typescript', ts);
  loaded.set('@angular/compiler', angular);
  return (await import('./scanner.ts')).checkSources(options);
}
