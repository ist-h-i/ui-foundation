import { sourceFiles } from '../src/sync.ts';
import { angularDeclarations } from '../src/check/scanner.ts';
import { browserEngines } from '../src/browser-engines.ts';
import { build } from 'esbuild';
import { chmod, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isBuiltin } from 'node:module';
import { createHash } from 'node:crypto';
import { renderCheckerFiles } from '../src/check/bundle.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(root, 'dist');
await mkdir(output, { recursive: true });
// Do not remove dist/fixture-app or any other build's output.
await rm(resolve(output, 'checker-lib'), { recursive: true, force: true });
await rm(resolve(output, 'checker'), { recursive: true, force: true });
const checkerFiles = await renderCheckerFiles();
for (const [name, content] of checkerFiles) {
  const file = resolve(output, name);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

// The source CLI builds its checker from the checkout. The installed CLI reads
// these exact build-time assets instead, without esbuild or node_modules paths.
const declarations = angularDeclarations(await sourceFiles(resolve(root, 'templates/angular')));
const result = await build({
  // Keep bundled dependencies under node_modules/ in the license inventory even when it is a link.
  absWorkingDir: root, preserveSymlinks: true, entryPoints: ['src/cli.ts'], outfile: resolve(output, 'cli.js'),
  bundle: true, external: ['./check-ui.cjs'], platform: 'node', target: 'node22', format: 'esm', minify: true,
  legalComments: 'none', metafile: true, logLevel: 'silent',
  banner: { js: '#!/usr/bin/env node\nimport {createRequire as packageRequire} from "node:module";\nimport {fileURLToPath as packageFilePath} from "node:url";\nimport {dirname as packageDirname} from "node:path";\nconst require=packageRequire(import.meta.url); const __filename=packageFilePath(import.meta.url); const __dirname=packageDirname(__filename);' },
  plugins: [{ name: 'packaged-checker-assets', setup(builder) {
    // Reuse the packaged checker and precompute template metadata so sync
    // and init never need compilers in the consumer workspace.
    builder.onLoad({ filter: /[/\\]check[/\\]scanner\.ts$/ }, () => ({
      contents: `export const checkSources = options => require('./check-ui.cjs').checkSources(options);`,
    }));
    builder.onLoad({ filter: /[/\\]check[/\\]declarations\.ts$/ }, () => ({
      contents: `export function angularDeclarations(files) {
        const first = files.keys().next().value;
        if (!first) return [];
        const prefix = first.slice(0, first.lastIndexOf('/angular/') + 9);
        return ${JSON.stringify(declarations)}.filter(item => files.has(prefix + item.file))
          .map(item => ({ ...item, file: prefix + item.file }));
      }`,
    }));
    builder.onLoad({ filter: /[/\\]src[/\\]browser-engines\.ts$/ }, async () => ({
      loader: 'js', contents: `export const browserEngines = async () => (${JSON.stringify(await browserEngines())});`,
    }));
    builder.onLoad({ filter: /[/\\]src[/\\]check[/\\]bundle\.ts$/ }, () => ({ loader: 'js', contents: `
      import {readFile} from 'node:fs/promises';
      const paths = ${JSON.stringify([...checkerFiles.keys()])};
      export const renderCheckerFiles = async () => new Map(await Promise.all(
        paths.map(async name => [name, await readFile(new URL(name, import.meta.url), 'utf8')])
      ));
    ` }));
  } }],
});
if (result.warnings.length) throw new Error(result.warnings.map(warning => warning.text).join('\n'));
const external = Object.values(result.metafile!.outputs).flatMap(file => file.imports)
  .filter(item => item.external && !isBuiltin(item.path) && item.path !== './check-ui.cjs');
if (external.length) throw new Error(`Unexpected runtime dependencies: ${external.map(item => item.path).join(', ')}`);
const packages = [...new Set(Object.keys(result.metafile!.inputs).filter(path => path.startsWith('node_modules/'))
  .map(path => path.startsWith('node_modules/@') ? path.split('/').slice(1, 3).join('/') : path.split('/')[1]))].sort();
const notices: string[] = [];
const dependencies: { name: string; version: string; licenseFiles: { path: string; sha256: string }[] }[] = [];
for (const name of packages) {
  const directory = resolve(root, 'node_modules', name);
  const metadata = JSON.parse(await readFile(resolve(directory, 'package.json'), 'utf8'));
  const licenses = (await readdir(directory)).filter(file => /^(?:(?:licen[cs]e|copying)(?:[.-]|$)|notice|third[-_]?party)/i.test(file)).sort();
  if (!licenses.length) throw new Error(`Missing license text for bundled CLI dependency: ${name}`);
  dependencies.push({ name, version: metadata.version, licenseFiles: await Promise.all(licenses.map(async path => ({ path,
    sha256: createHash('sha256').update(await readFile(resolve(directory, path))).digest('hex') }))) });
  notices.push(`${name}@${metadata.version}\n${licenses.join('\n')}\n\n` + (await Promise.all(licenses.map(file => readFile(resolve(directory, file), 'utf8')))).join('\n'));
}
await writeFile(resolve(output, 'CLI-NOTICE.txt'), 'Third-party notices for the bundled ui-foundation CLI only.\n\n' + notices.join('\n\n---\n\n') + '\n');
await writeFile(resolve(output, 'CLI-DEPENDENCIES.json'), JSON.stringify({ schema_version: 1, dependencies }, null, 2) + '\n');
await chmod(resolve(output, 'cli.js'), 0o755);
console.log(`Built npm CLI, checker and notices (${packages.length} bundled CLI dependencies).`);
