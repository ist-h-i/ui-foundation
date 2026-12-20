import assert from 'node:assert/strict';
import { readFile, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute, sep } from 'node:path';
import ts from 'typescript';

export function inputOwner(source) {
  const path = source.replaceAll('\\', '/');
  const nested = path.split('node_modules/');
  if (nested.length > 1) return nested.at(-1).match(/^(?:@[^/]+\/)?[^/]+/)?.[0];
  const engine = path.match(/\/angular\/engines\/([^/]+?)(?:\.d\.mts|\.mjs)$/);
  if (engine) return 'embedded:' + engine[1];
}

// esbuild attributes uncompressed bytes to inputs. Per-library gzip savings
// cannot be inferred from a shared compressed chunk.
export function contributions(chunks) {
  const result = new Map();
  for (const chunk of chunks) {
    for (const [source, { bytesInOutput }] of Object.entries(chunk.inputs)) {
      const owner = inputOwner(source);
      if (owner && bytesInOutput) result.set(owner, (result.get(owner) ?? 0) + bytesInOutput);
    }
  }
  return Object.fromEntries([...result].sort(([a], [b]) => a.localeCompare(b)));
}

export async function measureEntry(directory, dependencies, initial, lazy) {
  // TypeScript follows package realpaths. Use the same root for temp paths
  // such as macOS /var and /private/var, even for type-only imports.
  const app = await realpath(directory);
  const lock = JSON.parse(await readFile(resolve(app, 'package-lock.json'), 'utf8'));
  const installed = [];
  for (const [path, item] of Object.entries(lock.packages)) {
    if (!path) continue;
    let actual;
    try {
      actual = JSON.parse(await readFile(resolve(app, path, 'package.json'), 'utf8'));
    } catch (error) {
      if (item.optional && error.code === 'ENOENT') continue;
      throw error;
    }
    assert.equal(actual.version, item.version, path);
    installed.push(path);
  }
  // A separate TS program reads the same roots as ngc, including type-only
  // references. Exclude the compiler's own default libraries outside the app.
  const config = JSON.parse(await readFile(resolve(app, 'tsconfig.json'), 'utf8'));
  const { fileNames, options, errors } = ts.parseJsonConfigFileContent(config, ts.sys, app);
  assert.equal(errors.length, 0);
  const program = ts.createProgram(fileNames, options);
  const missing = program.getSemanticDiagnostics().filter(d => d.code === 2307 || d.code === 7016);
  assert.equal(missing.length, 0, missing.map(d => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'));
  const sources = program.getSourceFiles().filter(file => !program.isSourceFileDefaultLibrary(file));
  const paths = await Promise.all(sources.map(async file => {
    const path = relative(app, await realpath(file.fileName));
    assert.ok(!isAbsolute(path) && path !== '..' && !path.startsWith('..' + sep),
      'type input outside the isolated app: ' + path);
    return path;
  }));
  const typeInputs = paths.map(inputOwner).filter(Boolean);
  return {
    direct: Object.keys(dependencies), installed: installed.sort(),
    typeInputs: [...new Set(typeInputs)].sort(),
    initial: contributions(initial), lazy: contributions(lazy),
  };
}
