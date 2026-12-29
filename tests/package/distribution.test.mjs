import { copyCheckerDependencies } from './checker-dependencies.mjs';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, readdir, writeFile, rm, cp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { parse, stringify } from 'yaml';
import { prepareCandidate, assertFrozenCandidate } from '../../scripts/package-verification/candidate.mjs';
import { verifyEnglishDocumentation, verifyReleaseVersionDocumentation } from '../../scripts/package-verification/documentation.mjs';
import { verifyInstalledApiCatalog } from '../../scripts/package-verification/registry.mjs';

const repository = fileURLToPath(new URL('../../', import.meta.url));
const run = (file, args, cwd) => execFileSync(file, args, { cwd, encoding: 'utf8', timeout: 120_000, maxBuffer: 16 * 1024 * 1024,
  env: { ...process.env, NODE_PATH: '', NODE_OPTIONS: '' } });
const yaml = async path => parse(await readFile(path, 'utf8'));

async function splitTokens(path) {
  const { schema_version, sources, default_profile } = await yaml(path);
  assert.equal(schema_version, 2);
  const read = file => yaml(resolve(dirname(path), file));
  const profiles = {};
  for (const [id, profile] of Object.entries(sources.profiles)) profiles[id] = await read(profile.semantic);
  return { primitives: await read(sources.primitives), semantic: await read(sources.semantic), profiles, default_profile };
}

test('packed CLI works offline without checkout dependencies and preserves generation/check boundaries', async t => {
  const root = await mkdtemp(resolve(tmpdir(), 'ui-foundation-package-'));
  let candidate;
  t.after(async () => { try { if (candidate) await assertFrozenCandidate(candidate); } finally { await rm(root, { recursive: true, force: true }); } });
  candidate = await prepareCandidate({ repository, root, execute: run });
  const { paths, manifest } = candidate;
  assert.equal(manifest.private, false, 'the authorized public release candidate must explicitly enable publication');
  assert.equal(manifest.name, '@hiroshi.inoue/ui-foundation');
  assert.equal(manifest.license, 'MIT');
  assert.equal(manifest.publishConfig.registry, 'https://registry.npmjs.org/');
  assert.equal(manifest.publishConfig.access, 'public');
  assert.ok(manifest.publishConfig.tag && manifest.publishConfig.tag !== 'latest', 'A separate candidate tag is required');
  assert.equal(manifest.bin['ui-foundation'], 'dist/cli.js');
  for (const name of ['README.md', 'README.ja.md', 'LICENSE', 'dist/cli.js', 'dist/check-ui.cjs', 'dist/CLI-NOTICE.txt', 'dist/CHECKER-NOTICE.txt', 'dist/CLI-DEPENDENCIES.json',
    'templates/angular/index.ts', 'templates/angular/composition.css', 'templates/angular/reading-plot.ts',
    'templates/angular/reading-plot-model.ts', 'templates/angular/reading-plot.css', 'templates/angular/stable-messages.ts', 'skills/ui-development/SKILL.md', 'skills/ui-development/references/examples/locale-adapter.ts', 'docs/commands.en.md', 'docs/components.en.md', 'docs/ui-library-consumer-guide.en.md',
    'examples/ui.config.example.yaml', 'examples/ui.config.example.en.yaml', 'examples/ui.config.showcase.yaml',
    'examples/gallery/overview.jpg', 'examples/gallery/overview-en.jpg',
    'assets/pdf-source/FONT-MAPPING.json', 'assets/third-party/THIRD-PARTY-NOTICES.txt',
    'assets/third-party/FOUNDATION-NOTICES.txt', 'docs/ui-library-api.json', 'docs/components.ja.md', 'docs/ui-library-consumer-guide.ja.md', 'docs/npm-beta-readiness.ja.md', 'docs/npm-beta-release-notes.ja.md', 'docs/commands.ja.md']) {
    assert.ok(paths.includes(name), `missing package resource: ${name}`);
  }
  assert.ok(!paths.some(path => /^templates\/.*\.md$/.test(path)), 'template authoring documentation must not be published');
  const allowedDocs = manifest.files.filter(path => path.startsWith('docs/')).sort();
  assert.ok(allowedDocs.every(path => /^docs\/[a-z0-9-]+(?:\.(?:ja|en))?\.(?:md|json)$/.test(path)), 'package documentation must use explicit filenames');
  assert.deepEqual(paths.filter(path => path.startsWith('docs/')).sort(), allowedDocs, 'the tarball documentation must exactly match the explicit allowlist');
  assert.ok(!allowedDocs.some(path => /(?:adr|verification|development|implementation-plan|release-plan|matrix)/.test(path)), 'developer documentation must not be distributed');
  const checkerModules = paths.filter(path => /^dist\/checker\/(?:vendor\/)?[a-z0-9-]+\.cjs$/.test(path));
  assert.ok(checkerModules.includes('dist/checker/scanner.cjs'));
  assert.ok(checkerModules.includes('dist/checker/vendor/tailwindcss.cjs'));
  for (const path of paths) assert.ok(allowedDocs.includes(path) || checkerModules.includes(path) || /^(?:package\.json|README(?:\.ja)?\.md|LICENSE|dist\/(?:cli\.js|check-ui\.cjs|CLI-NOTICE\.txt|CHECKER-NOTICE\.txt|CLI-DEPENDENCIES\.json)|templates\/angular\/.*|skills\/ui-development\/.*|examples\/gallery\/overview(?:-en)?\.jpg|examples\/ui\.config\.(?:example(?:\.en)?|showcase)\.yaml|assets\/(?:pdf-source|third-party)\/.*)$/.test(path), `unexpected packed file: ${path}`);
  const consumer = resolve(root, 'consumer'); await mkdir(consumer);
  await writeFile(resolve(consumer, 'package.json'), '{"private":true,"type":"module"}');
  run('npm', ['install', '--offline', '--ignore-scripts', '--omit=dev', '--no-audit', '--no-fund', '--package-lock=false', candidate.tarball], consumer);
  const installed = resolve(consumer, 'node_modules', manifest.name);
  await verifyReleaseVersionDocumentation(installed);
  const installedMetadata = JSON.parse(await readFile(resolve(installed, 'package.json'), 'utf8'));
  assert.equal(installedMetadata.license, manifest.license);
  assert.equal(installedMetadata.version, manifest.version);
  for (const path of ['README.md', 'README.ja.md', ...allowedDocs, 'skills/ui-development/SKILL.md']) {
    assert.deepEqual(await readFile(resolve(installed, path)), await readFile(resolve(repository, path)), `consumer documentation must be current: ${path}`);
  }
  const ownLicense = await readFile(resolve(repository, 'LICENSE'));
  assert.deepEqual(await readFile(resolve(installed, 'LICENSE')), ownLicense);
  assert.ok(!installedMetadata.dependencies || Object.keys(installedMetadata.dependencies).length === 0);
  for (const name of ['CLI-NOTICE.txt', 'CHECKER-NOTICE.txt']) {
    assert.doesNotMatch(await readFile(resolve(installed, 'dist', name), 'utf8'), /^(?:typescript|@angular\/compiler)@/m);
  }
  const entry = await readFile(resolve(installed, 'dist/check-ui.cjs'));
  assert.ok(entry.length <= 10_000);
  let checkerBytes = entry.length;
  for (const path of checkerModules) {
    const code = await readFile(resolve(installed, path));
    assert.ok(code.length <= 300_000, path);
    assert.ok(code.toString().split('\n').every(line => line.length <= 1000), path);
    checkerBytes += code.length;
  }
  assert.ok(checkerBytes <= 1_380_000);
  // The parser embeds an adaptation whose notice is absent from its root LICENSE.
  const embedded = await readFile(resolve(repository, 'node_modules/postcss-selector-parser/dist/util/cssesc.js'), 'utf8');
  const notice = embedded.match(/\/\*![^]*?\*\//)?.[0];
  assert.ok(notice?.includes('Adapted from cssesc'));
  const parser = await readFile(resolve(installed, 'dist/checker/vendor/postcss-selector-parser.cjs'), 'utf8');
  assert.ok(parser.includes(notice), 'The shipped selector parser must retain the full cssesc notice');
  const bin = resolve(consumer, 'node_modules/.bin/ui-foundation');
  const cli = (...args) => run(bin, args, consumer);
  assert.match(cli('--help'), /Usage: ui-foundation/);
  assert.match(await readFile(resolve(installed, 'README.md'), 'utf8'), /Angular UI components/);
  assert.match(await readFile(resolve(installed, 'README.md'), 'utf8'), /日本語の概要/);
  assert.doesNotMatch(await readFile(resolve(installed, 'README.md'), 'utf8'), /has not been published/);
  assert.match(installedMetadata.description, /English and Japanese/);
  for (const [command, flag] of [['init', '--split'], ['init', '--single'], ['migrate', '--flatten']]) {
    assert.throws(() => cli(command, flag), /Unknown option/);
  }
  assert.throws(() => cli('migrate'), /requires --split/);
  // Install the downloadable single-file settings in a fresh consumer.
  // They must reproduce all three designs without changing init's defaults.
  const samples = resolve(root, 'sample-consumer');
  await mkdir(resolve(samples,'src'), { recursive: true });
  await cp(resolve(installed, 'examples/ui.config.showcase.yaml'), resolve(samples, 'ui.config.yaml'));
  run(bin, ['sync'], samples);
  const sampleTokens = await readFile(resolve(samples, '.ui/generated/tokens.css'), 'utf8');
  for (const id of ['coast','flow','print']) assert.ok(sampleTokens.includes(`[data-ui-profile="${id}"]`), id);
  for (const file of ['composition.css', 'reading-plot.ts', 'reading-plot.css', 'reading-plot-model.ts']) {
    assert.deepEqual(await readFile(resolve(samples, '.ui/generated/angular', file)),
      await readFile(resolve(installed, 'templates/angular', file)), file);
  }
  cli('init');
  cli('init', '--language', 'ja', '--config', 'japanese/app.yml');
  await assert.rejects(async () => cli('init'), /already exists/i);
  await mkdir(resolve(consumer, 'src'));
  await writeFile(resolve(consumer, 'src/app.ts'), 'export const title: string = "Example";\n');
  cli('sync', '--dry-run');
  await assert.rejects(readFile(resolve(consumer, '.ui/generated/manifest.json')), { code: 'ENOENT' });

  const tokenSettings = ({ primitives, semantic, profiles, default_profile }) => ({
    primitives,
    semantic,
    profiles: Object.fromEntries(Object.entries(profiles).map(([id, profile]) => [id, profile.semantic])),
    default_profile,
  });
  const expectedTokens = await splitTokens(resolve(repository, 'examples/ui.config.repository.yaml'));
  const expectedChecks = { source_roots: ['src'], approved_components: [], exceptions: [] };
  for (const [language, filename, examplePath, product] of [
    ['ja', 'japanese/app.yml', 'examples/ui.config.example.yaml', '申請管理'],
    ['en', 'ui.config.yaml', 'examples/ui.config.example.en.yaml', 'Application management'],
  ]) {
    const path = resolve(consumer, filename);
    const initialized = await yaml(path);
    const { sources } = initialized;
    const read = file => yaml(resolve(dirname(path), file));
    const packedExample = await readFile(resolve(installed, examplePath), 'utf8');
    const example = parse(packedExample);
    assert.deepEqual(example.checks, expectedChecks);
    assert.deepEqual(await read(sources.checks.policy), { source_roots: ['src'] });
    assert.deepEqual(await read(sources.checks.approved_components), []);
    assert.deepEqual(await read(sources.checks.exceptions), []);
    assert.deepEqual(tokenSettings(example), expectedTokens);
    assert.deepEqual(await splitTokens(path), expectedTokens);
    assert.deepEqual(await read(sources.context), example.context);
    assert.equal(example.context.product, product);
    assert.equal(initialized.default_language, language);
    cli('sync', '--config', filename);
    const contextText = await readFile(resolve(consumer, '.agents/skills/project-ui/project-context.md'), 'utf8');
    const context = JSON.parse(contextText.split('```json')[1].split('```')[0]);
    assert.equal(context.config_path, filename);
    assert.deepEqual(context.context, example.context);
    for (const [id, { label, context: profileContext, guidance }] of Object.entries(example.profiles)) {
      const expected = { label, context: profileContext, guidance };
      assert.deepEqual(await read(sources.profiles[id].context), expected);
      assert.deepEqual(context.profiles[id], expected);
    }
    assert.deepEqual(await readFile(resolve(consumer, '.agents/skills/project-ui/references', examplePath), 'utf8'), packedExample);
    const defaults = await readFile(resolve(consumer, '.ui/generated/angular/locale-defaults.ts'), 'utf8');
    assert.ok(defaults.includes(`= "${language}";`));
  }
  assert.match(cli('sync'), /current/);
  const documentation = await verifyEnglishDocumentation(installed, resolve(consumer, '.agents/skills/project-ui'));
  const api = await verifyInstalledApiCatalog(installed, consumer);
  t.diagnostic(`Installed and synced API catalog: ${JSON.stringify(api)}`);
  t.diagnostic(`Installed and synced English documentation closure: ${JSON.stringify(documentation)}`);
  const newGuide = '.agents/skills/project-ui/references/screen-design.md';
  const guide = await readFile(resolve(consumer, newGuide), 'utf8');
  const ownershipManifest = await readFile(resolve(consumer, '.ui/generated/manifest.json'), 'utf8');
  assert.ok(JSON.parse(ownershipManifest).files[newGuide], 'the generated guide must be managed');
  const manualGuide = guide + '\nLocal decisions recorded by the consumer.\n';
  await writeFile(resolve(consumer, newGuide), manualGuide);
  assert.throws(() => cli('sync', '--dry-run'), /screen-design\.md/);
  assert.throws(() => cli('sync'), /screen-design\.md/);
  assert.equal(await readFile(resolve(consumer, newGuide), 'utf8'), manualGuide);
  assert.equal(await readFile(resolve(consumer, '.ui/generated/manifest.json'), 'utf8'), ownershipManifest);
  await writeFile(resolve(consumer, newGuide), guide);
  assert.match(cli('sync'), /current/);

  assert.match(await readFile(resolve(consumer, '.ui/generated/angular/locale-defaults.ts'), 'utf8'), /"en"/);
  const skillDocs = resolve(consumer, '.agents/skills/project-ui/references/docs');
  const generatedDocs = [];
  async function visitSkillDocs(directory, prefix = 'docs') {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = `${prefix}/${entry.name}`;
      assert.equal(entry.isSymbolicLink(), false, path);
      if (entry.isDirectory()) await visitSkillDocs(resolve(directory, entry.name), path);
      else generatedDocs.push(path);
    }
  }
  await visitSkillDocs(skillDocs);
  assert.deepEqual(generatedDocs.sort(), allowedDocs.filter(path => !path.startsWith('docs/npm-beta-release-notes.')), 'generated Skill omits release history');
  // Generation works before installing compilers. Both check commands use the
  // app's hoisted dependencies, even when the CLI is installed in a child.
  await assert.rejects(readdir(resolve(consumer, '.ui/generated/checker-lib')), { code: 'ENOENT' });
  const expectDependencyError = pattern => {
    for (const args of [[bin, 'check'], ['.ui/generated/check-ui.cjs']]) {
      const result = spawnSync(process.execPath, [...args, '--format', 'json'], {
        cwd: consumer, encoding: 'utf8', timeout: 60_000,
        env: { ...process.env, NODE_OPTIONS: '', NODE_PATH: resolve(repository, 'node_modules') },
      });
      assert.equal(result.status, 1, result.stderr);
      const report = JSON.parse(result.stdout);
      assert.equal(report.valid, false);
      assert.match(report.error, pattern);
    }
  };
  expectDependencyError(/typescript|@angular\/compiler/i);
  await copyCheckerDependencies(repository, root);
  // A nearer incompatible version must not silently fall back to the workspace.
  const local = resolve(consumer, 'node_modules/typescript');
  await mkdir(local);
  await writeFile(resolve(local, 'package.json'), JSON.stringify({ name: 'typescript', version: '5.9.3', main: 'index.js' }));
  await writeFile(resolve(local, 'index.js'), 'module.exports = { version: "5.9.3" };');
  expectDependencyError(/5\.9\.3/);
  await rm(local, { recursive: true });
  const valid = JSON.parse(cli('check', '--format', 'json'));
  assert.equal(valid.valid, true);
  const inspect = (...args) => JSON.parse(cli('inspect', ...args, '--format', 'json'));
  assert.equal(inspect('component', 'Dialog').entry, '.ui/generated/angular/dialog');
  assert.equal(inspect('component', 'Chart').tier, 'specialist');
  assert.equal(inspect('overview').default_profile, 'guided');
  assert.equal(inspect('token', 'color.action').profiles.find(item => item.id === 'dense').reference, 'green');
  assert.ok(inspect('primitive', 'blue').profiles.find(item => item.id === 'guided').roles.includes('color.action'));
  const { overrides, ...detail } = inspect('profile', 'dense');
  assert.equal(detail.id, 'dense');
  assert.ok(overrides.some(item => item.role === 'color.action'));
  assert.deepEqual(inspect('profile', 'dense', '--context-only'), detail);
  assert.equal(JSON.parse(cli('explain', 'generated-internal-import', '--format', 'json')).rule, 'generated-internal-import');
  // Migrate a pre-existing single-file app without resyncing afterward. Both
  // installed and generated checkers must accept its original generation.
  const legacy = resolve(consumer, 'settings/app.yml');
  await mkdir(dirname(legacy));
  await cp(resolve(installed, 'examples/ui.config.example.en.yaml'), legacy);
  const settings = ['--config', 'settings/app.yml'];
  const reportArgs = [...settings, '--format', 'json'];
  cli('sync', ...settings);
  assert.deepEqual(JSON.parse(cli('check', ...reportArgs)), valid);
  const originalYaml = await readFile(legacy);
  assert.equal(parse(originalYaml.toString()).schema_version, 1);
  assert.match(cli('migrate', '--split', '--dry-run', ...settings), /Dry run/);
  assert.deepEqual(await readFile(legacy), originalYaml);
  assert.deepEqual(await readdir(dirname(legacy)), ['app.yml']);
  cli('migrate', '--split', ...settings);
  assert.deepEqual(await splitTokens(legacy), expectedTokens);
  assert.equal(JSON.parse(cli('diff', ...reportArgs)).changed, false);
  assert.deepEqual(JSON.parse(cli('check', ...reportArgs)), valid);
  assert.deepEqual(JSON.parse(run(process.execPath, ['.ui/generated/check-ui.cjs', ...reportArgs], consumer)), valid.source);
  cli('sync');

  assert.ok(!valid.source.diagnostics.some(item => /standard libraries are unavailable/.test(item.message)));
  const generated = resolve(consumer, '.ui/generated');
  const owned = JSON.parse(await readFile(resolve(generated, 'manifest.json'), 'utf8')).files;
  assert.deepEqual(Object.keys(owned).filter(name => name.startsWith('.ui/generated/checker/')).sort(),
    checkerModules.map(name => name.replace('dist/', '.ui/generated/')).sort());
  for (const name of ['check-ui.cjs', ...checkerModules.map(path => path.slice('dist/'.length))]) {
    assert.deepEqual(await readFile(resolve(installed, 'dist', name)), await readFile(resolve(generated, name)), name);
  }
  assert.match(await readFile(resolve(consumer, '.agents/skills/project-ui/SKILL.md'), 'utf8'), /English consumer guide/);
  assert.deepEqual(await readFile(resolve(generated, 'angular/stable-messages.ts')), await readFile(resolve(installed, 'templates/angular/stable-messages.ts')));
  assert.equal(await readFile(resolve(generated, 'CHECKER-NOTICE.txt'), 'utf8'), await readFile(resolve(installed, 'dist/CHECKER-NOTICE.txt'), 'utf8'));
  const sourceConsumer = resolve(root, 'source-consumer'); await mkdir(sourceConsumer);
  const copySettings = async destination => {
    await cp(resolve(consumer, 'ui.config.yaml'), resolve(destination, 'ui.config.yaml'));
    await cp(resolve(consumer, 'ui'), resolve(destination, 'ui'), { recursive: true });
  };
  await copySettings(sourceConsumer);
  run(process.execPath, ['--import', resolve(repository, 'node_modules/tsx/dist/loader.mjs'), resolve(repository, 'src/cli.ts'), 'sync'], sourceConsumer);
  assert.equal(await readFile(resolve(generated, 'manifest.json'), 'utf8'), await readFile(resolve(sourceConsumer, '.ui/generated/manifest.json'), 'utf8'), 'packaged generation must match source generation byte for byte');
  const { sources } = await yaml(resolve(consumer, 'ui.config.yaml'));
  const contextFile = resolve(consumer, sources.context);
  const original = await readFile(contextFile, 'utf8');
  const changed = parse(original); changed.product = 'Changed application';
  await writeFile(contextFile, stringify(changed));
  assert.throws(() => cli('check', '--format', 'json'));
  cli('sync');
  assert.equal(JSON.parse(cli('check', '--format', 'json')).valid, true);
  await writeFile(contextFile, original);
  cli('sync');
  const tokens = await readFile(resolve(generated, 'tokens.css'), 'utf8');
  await writeFile(resolve(generated, 'tokens.css'), tokens + '\n/* manual edit */\n');
  assert.throws(() => cli('check'));
  assert.throws(() => cli('sync'));
  await writeFile(resolve(generated, 'tokens.css'), tokens);
  // Copy generated output and settings to a sibling with shared compilers but no UI Foundation installation.
  const standalone = resolve(root, 'standalone'); await mkdir(standalone);
  await cp(generated, resolve(standalone, '.ui/generated'), { recursive: true });
  await copySettings(standalone);
  await mkdir(resolve(standalone, 'src'));
  await writeFile(resolve(standalone, 'src/app.ts'), 'document.body.style.color = "#123456";\n');
  const checker = resolve(standalone, '.ui/generated/check-ui.cjs');
  assert.throws(() => run(process.execPath, [checker, '--format', 'json'], standalone));
  await writeFile(resolve(standalone, 'src/app.ts'), 'document.body.style.color = window.location.hash;\n');
  const warning = JSON.parse(run(process.execPath, [checker, '--format', 'json'], standalone));
  assert.ok(warning.diagnostics.some(item => item.severity === 'warning'));
  assert.equal(warning.diagnostics.filter(item => item.severity === 'error').length, 0);
  // Exercise Issue #86 through the installed tarball and its generated checker.
  const policy = resolve(consumer, sources.checks.policy);
  const adoption = await yaml(policy);
  adoption.source_roots = ['src/app.ts'];
  await writeFile(resolve(consumer, 'src/child.ts'), `import {Component} from '@angular/core';
@Component({selector:'app-check-child',template:'Child'}) export class CheckChild {}`);
  await writeFile(resolve(consumer, 'src/app.ts'), `import {Component} from '@angular/core';
import {CheckChild} from './child';
@Component({selector:'app-check-screen',imports:[CheckChild],template:'<app-check-child />'}) export class CheckScreen {}`);
  for (const [mode, status] of [['warning', 0], ['error', 1]]) {
    adoption.unchecked_local_components = mode;
    await writeFile(policy, stringify(adoption));
    cli('sync');
    const compare = args => spawnSync(process.execPath, args, { cwd: consumer, encoding: 'utf8', timeout: 60_000 });
    const full = compare([resolve(installed, 'dist/cli.js'), 'check', '--format', 'json']);
    const standalone = compare([resolve(generated, 'check-ui.cjs'), '--format', 'json']);
    assert.equal(full.status, status, full.stdout + full.stderr);
    assert.equal(standalone.status, status, standalone.stdout + standalone.stderr);
    const source = JSON.parse(full.stdout).source;
    assert.deepEqual(source, JSON.parse(standalone.stdout));
    assert.deepEqual(source.diagnostics.map(item => [item.rule, item.severity, item.component.declaration]),
      [['unchecked-local-component', mode, 'src/child.ts']]);
  }
  // Only the three files a team checks in reach the second checkout.
  const project = resolve(root, 'team-project');
  const checkout = resolve(root, 'new-checkout');
  const archive = `vendor/${manifest.name.slice(1).replace('/', '-')}-${manifest.version}.tgz`;
  await mkdir(resolve(project, 'vendor'), { recursive: true });
  await writeFile(resolve(project, 'package.json'), JSON.stringify({ private: true }));
  await cp(candidate.tarball, resolve(project, archive));
  run('npm', ['install', '--offline', '--save-dev', '--save-exact', '--ignore-scripts', '--no-audit', '--no-fund', './' + archive], project);
  assert.equal(JSON.parse(await readFile(resolve(project, 'package.json'), 'utf8')).devDependencies[manifest.name], 'file:' + archive);
  await mkdir(resolve(checkout, 'vendor'), { recursive: true });
  for (const name of [archive, 'package.json', 'package-lock.json']) await cp(resolve(project, name), resolve(checkout, name));
  run('npm', ['ci', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--cache', resolve(root, 'new-cache')], checkout);
  assert.equal(JSON.parse(await readFile(resolve(checkout, 'node_modules', manifest.name, 'package.json'), 'utf8')).version, manifest.version);
  t.diagnostic(`tarball ${candidate.origin} sha256=${candidate.sha256}: ${paths.length} files, ${candidate.size} bytes; offline clean install and standalone checker verified`);
});
