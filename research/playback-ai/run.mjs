// Run from the repository root: node --import tsx research/playback-ai/run.mjs
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {cp, mkdir, mkdtemp, readFile, readdir, writeFile} from 'node:fs/promises';
import {relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {transformAsync} from '@babel/core';
import linkerPlugin from '@angular/compiler-cli/linker/babel';
import {needsLinking} from '@angular/compiler-cli/linker';
import {build} from 'esbuild';
import {parseConfig, resolveConfig} from '../../src/config.ts';
import {createSourcePolicy} from '../../src/check/policy.ts';
import {checkSources} from '../../src/check/scanner.ts';
import {runBrowser} from './browser.mjs';

const here = fileURLToPath(new URL('.', import.meta.url));
const repository = resolve(here, '../..');
const relativePath = path => relative(repository, path).split(sep).join('/');
const tasks = ['lesson', 'oscillator', 'workflow', 'series', 'product'];
const cases = tasks.flatMap(task => ['first', 'second'].map(round => ({
  task, round, name: task + '-' + round, source: task + '/' + round + '.ts',
})));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const json = (path, data) => writeFile(path, JSON.stringify(data, null, 2) + '\n');

// Preserve the original ../../.ui/generated imports without modifying a draft.
async function stage(root) {
  const sources = {};
  const sums = (await readFile(resolve(here, 'SHA256SUMS'), 'utf8')).trimEnd().split('\n');
  assert.equal(sums.length, cases.length);
  for (const entry of cases) {
    const bytes = await readFile(resolve(here, entry.source));
    sources[entry.source] = hash(bytes);
    assert.ok(sums.includes(sources[entry.source] + '  ' + entry.source), 'Changed draft: ' + entry.source);
    await mkdir(resolve(root, 'src', entry.task), {recursive: true});
    await writeFile(resolve(root, 'src', entry.source), bytes);
  }
  const generated = resolve(root, '.ui/generated');
  await mkdir(generated, {recursive: true});
  for (const path of ['angular', 'tokens.css']) {
    await cp(resolve(repository, '.ui/generated', path), resolve(generated, path), {recursive: true});
  }
  for (const name of ['tokens.css', 'angular/styles.css', ...(await readdir(resolve(generated, 'angular')))
    .filter(file => /^(playback|drawing).*\.ts$/.test(file)).sort().map(file => 'angular/' + file)]) {
    sources['.ui/generated/' + name] = hash(await readFile(resolve(generated, name)));
  }
  await json(resolve(root, 'inputs.json'), {node: process.version, sources});
}

async function inspect(root) {
  const config = parseConfig(await readFile(resolve(repository, 'examples/ui.config.example.yaml'), 'utf8'));
  config.output = relativePath(resolve(root, '.ui/generated'));
  config.checks = {
    source_roots: tasks.map(task => relativePath(resolve(root, 'src', task))),
    approved_components: [], exceptions: [],
  };
  const resolved = resolveConfig(config);
  const report = await checkSources({root: repository, config: resolved, policy: createSourcePolicy(resolved)});
  await json(resolve(root, 'static.json'), report);
  console.log('Static', report.status, report.files, 'files,', report.checked, 'checks,', report.diagnostics.length, 'diagnostics');
  for (const d of report.diagnostics) console.log(d.file, d.line, d.severity, d.rule);
  assert.equal(report.files, cases.length, 'Incomplete source coverage');
  return report.status;
}

const linker = {
  name: 'angular-linker',
  setup(builder) {
    builder.onLoad({filter: /[\\/]node_modules[\\/]@angular[\\/].*\.mjs$/}, async ({path}) => {
      const source = await readFile(path, 'utf8');
      if (!needsLinking(path, source)) return;
      const linked = await transformAsync(source, {
        filename: path, babelrc: false, configFile: false, plugins: [linkerPlugin],
      });
      return {contents: linked.code, loader: 'js'};
    });
  },
};

async function compile(root) {
  await json(resolve(root, 'tsconfig.json'), {
    extends: relative(root, resolve(repository, 'tsconfig.json')),
    compilerOptions: {rootDir: '.', outDir: 'compiled', strict: true},
    angularCompilerOptions: {strictTemplates: true, strictInjectionParameters: true, compilationMode: 'full'},
    files: cases.map(entry => 'src/' + entry.source), include: [],
  });
  const ngc = resolve(repository, 'node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js');
  execFileSync(process.execPath, [ngc, '-p', 'tsconfig.json'], {cwd: root, stdio: 'inherit'});
  const entryPoints = {};
  for (const entry of cases) {
    const name = entry.name + '.js';
    await writeFile(resolve(root, name), [
      "import {bootstrapApplication} from '@angular/platform-browser';",
      "import {AppComponent} from './compiled/src/" + entry.task + "/" + entry.round + ".js';",
      'bootstrapApplication(AppComponent);',
    ].join('\n'));
    entryPoints[entry.name] = name;
  }
  const bundle = await build({
    absWorkingDir: root, entryPoints, bundle: true, splitting: true, write: false, outdir: 'dist',
    format: 'esm', target: 'es2022', define: {ngDevMode: 'false'}, plugins: [linker],
  });
  console.log('AOT and bundle completed for', cases.length, 'drafts');
  return bundle.outputFiles;
}

async function main() {
  await mkdir(resolve(here, '.local'), {recursive: true});
  const root = await mkdtemp(resolve(here, '.local/run-'));
  console.log('Output', relativePath(root));
  await stage(root);
  const sourceStatus = await inspect(root);
  // A CSS error must remain a failure, while still allowing the independent operations to run.
  const bundle = await compile(root);
  const browser = await runBrowser(root, cases, bundle);
  await json(resolve(root, 'summary.json'), {sourceStatus, aot: 'passed', ...browser});
  if (sourceStatus !== 'passed' || browser.results.some(result => result.findings.length || result.errors.length)) {
    process.exitCode = 1;
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 2;
});
