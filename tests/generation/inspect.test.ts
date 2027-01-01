import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { link, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { test, type TestContext } from 'node:test';
import { promisify } from 'node:util';
import { parse, stringify } from 'yaml';
import { diffProject, explainRule, inspectProject } from '../../src/inspect.ts';
import { checkProject, readProjectSettings, syncProject } from '../../src/sync.ts';

const run = promisify(execFile);
async function fixture(t: TestContext) {
  const root = await mkdtemp(resolve(tmpdir(), 'ui-config-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const options = { root, configPath: 'config/main.yaml' };
  await mkdir(resolve(root, 'config/ui'), { recursive: true });
  const save = (name: string, data: unknown) => writeFile(resolve(root, 'config', name),
    typeof data === 'string' ? data : stringify(data));
  const config = parse(await readFile(new URL('../../examples/ui.config.example.yaml', import.meta.url), 'utf8'));
  delete config.checks;
  await save('main.yaml', config);
  return { options, root, config, save };
}

test('v2 whole sections and a v1 project yield identical config, generated files, manifest and standalone policy', async t => {
  const { options, root, config, save } = await fixture(t);
  const original = (await readProjectSettings(options)).config;
  await syncProject(options);
  const { profiles, primitives, context, semantic, ...settings } = config;
  await save('ui/primitives.yaml', primitives);
  await save('ui/context.yaml', context);
  await save('ui/semantic.yaml', semantic);
  await save('ui/dense.yaml', profiles.dense);
  await save('main.yaml', { ...settings, schema_version: 2, profiles: { guided: profiles.guided },
    sources: { context: 'ui/context.yaml', primitives: 'ui/primitives.yaml', semantic: 'ui/semantic.yaml',
      profiles: { dense: 'ui/dense.yaml' } } });
  assert.deepEqual((await readProjectSettings(options)).config, original);
  assert.deepEqual(await syncProject(options), { written: false, changes: [] });
  assert.equal((await checkProject(options)).valid, true);
  assert.equal((await diffProject(options)).changed, false);
  const check = () => run(process.execPath, ['.ui/generated/check-ui.cjs', '--config', options.configPath, '--format', 'json'], { cwd: root });
  assert.equal(JSON.parse((await check()).stdout).valid, true);
  const token = await inspectProject(options, 'token', 'color.action');
  assert.ok('role' in token && token.role !== undefined);
  assert.deepEqual(token.profiles.map(row => [row.id, row.reference, row.source.file, row.primitive?.file]), [
    ['dense', 'green', 'config/ui/dense.yaml', 'config/ui/primitives.yaml'],
    ['guided', 'blue', 'config/ui/semantic.yaml', 'config/ui/primitives.yaml'],
  ]);
  profiles.dense.semantic['color.action'] = 'blue';
  await save('ui/dense.yaml', profiles.dense);
  await assert.rejects(check(), (error: { stdout: string }) => /out of sync/.test(JSON.parse(error.stdout).error));
  const diff = await diffProject(options);
  assert.deepEqual(diff.tokens.map(change => [change.profile, change.name]), [['dense', 'color.action']]);
  profiles.dense.semantic['color.action'] = 'missing';
  await save('ui/dense.yaml', profiles.dense);
  await assert.rejects(readProjectSettings(options), /config\/ui\/dense.yaml:\d+:\d+ profiles.dense.semantic.color.action: Unknown primitive/);
});

test('separate profile guidance and overrides preserve behavior, source positions and compact CLI output', async t => {
  const { options, root, config, save } = await fixture(t);
  const before = await readProjectSettings(options);
  await syncProject(options);
  const { semantic, ...context } = config.profiles.dense;
  const files = { context: 'ui/guidance.yaml', semantic: 'ui/overrides.yaml' };
  await save(files.context, context);
  await save(files.semantic, semantic);
  delete config.profiles.dense;
  await save('main.yaml', { ...config, schema_version: 2, sources: { profiles: { dense: files } } });
  assert.deepEqual((await readProjectSettings(options)).input, before.input);
  assert.deepEqual((await syncProject(options)).changes, []);
  const ai = JSON.parse((await readFile(resolve(root, '.agents/skills/project-ui/project-context.md'), 'utf8')).split('```json')[1].split('```')[0]);
  assert.equal(ai.config_path, options.configPath);
  assert.deepEqual(ai.profiles.dense, context);
  assert.deepEqual(Object.keys(ai).sort(), ['config_path', 'context', 'default_language', 'default_profile', 'output', 'profiles']);
  const cli = (...args: string[]) => run(process.execPath, ['--import', import.meta.resolve('tsx'), resolve('src/cli.ts'),
    'inspect', ...args, '--config', options.configPath, '--format', 'json'], { cwd: root });
  const compact = JSON.parse((await cli('profile', 'dense', '--context-only')).stdout);
  const { overrides, ...full } = JSON.parse((await cli('profile', 'dense')).stdout);
  assert.deepEqual(compact, full);
  assert.deepEqual(compact, { ...context, default: false, id: 'dense', source: { file: 'config/ui/guidance.yaml', line: 1, column: 1 } });
  assert.equal(overrides.find((item: { role: string }) => item.role === 'color.action').source.file, 'config/ui/overrides.yaml');
  await assert.rejects(cli('overview', '--context-only'), (error: { stdout: string }) => /Unknown option/.test(JSON.parse(error.stdout).error));
  await assert.rejects(cli('profile', 'missing', '--context-only'), (error: { stdout: string }) => /Unknown profile/.test(JSON.parse(error.stdout).error));
  const check = () => run(process.execPath, ['.ui/generated/check-ui.cjs', '--config', options.configPath, '--format', 'json'], { cwd: root });
  assert.equal(JSON.parse((await check()).stdout).valid, true);
  await save(files.semantic, 'color.action: missing\n');
  const location = /config\/ui\/overrides.yaml:1:1 profiles.dense.semantic.color.action: Unknown primitive/;
  await assert.rejects(readProjectSettings(options), location);
  await assert.rejects(check(), (error: { stdout: string }) => location.test(JSON.parse(error.stdout).error));
  await save(files.semantic, {});
  await save(files.context, { ...context, guidance: '' });
  await assert.rejects(readProjectSettings(options), /config\/ui\/guidance.yaml:\d+:1 profiles.dense.guidance/);
});

test('profile-only variable collisions point to the override in both CLI and standalone diagnostics', async t => {
  const { options, root, config, save } = await fixture(t);
  await syncProject(options);
  const { profiles, ...settings } = config;
  const sources = { profiles: {
    dense: { context: 'ui/dense.yaml', semantic: 'ui/dense-tokens.yaml' },
    guided: { context: 'ui/guided.yaml', semantic: 'ui/guided-tokens.yaml' },
  } };
  for (const [id, files] of Object.entries(sources.profiles)) {
    const { semantic, ...context } = profiles[id];
    await save(files.context, context);
    await save(files.semantic, '# Additional spacing\n' + stringify({ 'space.size-control': 'space-8', ...semantic }));
  }
  await save('main.yaml', { ...settings, schema_version: 2, sources });
  const location = /config\/ui\/(dense|guided)-tokens\.yaml:2:1 profiles\.\1\.semantic\.space\.size-control: Variable name collision/;
  for (const args of [
    ['--import', import.meta.resolve('tsx'), resolve('src/cli.ts'), 'inspect', 'overview'],
    ['.ui/generated/check-ui.cjs'],
  ]) {
    await assert.rejects(run(process.execPath, [...args, '--config', options.configPath, '--format', 'json'], { cwd: root }),
      (error: { stdout: string }) => {
        assert.match(JSON.parse(error.stdout).error, location);
        return true;
      });
  }
});

test('profile source mappings require distinct, complete files and reject duplicate definitions', async t => {
  const { options, config, save } = await fixture(t);
  const { semantic, ...context } = config.profiles.dense;
  const files = { context: 'ui/guidance.yaml', semantic: 'ui/overrides.yaml' };
  const read = async (dense: object) => {
    await save('main.yaml', { ...config, schema_version: 2, sources: { profiles: { dense } } });
    return readProjectSettings(options);
  };
  await save(files.context, context);
  await save(files.semantic, semantic);
  await assert.rejects(read(files), /Duplicate definition/);
  delete config.profiles.dense;
  await assert.rejects(read({ context: files.context }), /semantic/);
  await assert.rejects(read({ semantic: files.semantic }), /context/);
  await assert.rejects(read({ ...files, extra: 'unknown.yaml' }), /extra/);
  await assert.rejects(read({ ...files, semantic: files.context }), /Duplicate configuration source/);
  await assert.rejects(read({ ...files, context: '../other.yaml' }), /normalized YAML path/);
  await save(files.context, { ...context, semantic });
  await assert.rejects(read(files), /guidance.yaml:.*semantic/);
});

test('check policy, approvals and exceptions retain their boundaries and diagnostics', async t => {
  const { options, config, save } = await fixture(t);
  const checks = { source_roots: ['src'], approved_components: [], exceptions: [] };
  await save('main.yaml', { ...config, checks });
  const before = await readProjectSettings(options);
  await save('ui/policy.yaml', { source_roots: ['src'] });
  await save('ui/approvals.yaml', []);
  await save('ui/exceptions.yaml', []);
  const sources = { checks: { policy: 'ui/policy.yaml', approved_components: 'ui/approvals.yaml', exceptions: 'ui/exceptions.yaml' } };
  await save('main.yaml', { ...config, schema_version: 2, sources });
  assert.deepEqual((await readProjectSettings(options)).config, before.config);
  await save('ui/exceptions.yaml', '- rule: unknown\n');
  await assert.rejects(readProjectSettings(options), /config\/ui\/exceptions.yaml:1:\d+ checks.exceptions.0/);
  await save('ui/policy.yaml', { ...checks });
  await assert.rejects(readProjectSettings(options), /separate from checks.policy/);
});

test('invalid sources never silently replace settings or read outside the config directory', async t => {
  const { options, root, config, save } = await fixture(t);
  const { semantic, ...rest } = config;
  const read = () => readProjectSettings(options);
  await save('ui/roles.yaml', semantic);
  const split = { ...rest, schema_version: 2, sources: { semantic: 'ui/roles.yaml' } };
  await save('main.yaml', { ...split, semantic });
  await assert.rejects(read(), /Duplicate definition/);
  await save('main.yaml', { ...split, sources: { unknown: 'ui/roles.yaml' } });
  await assert.rejects(read(), /Unknown configuration source/);
  await save('main.yaml', { ...split, sources: { ...split.sources, context: 'ui/roles.yaml' } });
  await assert.rejects(read(), /Duplicate configuration source/);
  await save('main.yaml', { ...split, output: 'config/ui' });
  await assert.rejects(read(), /outside generated/);
  await symlink(resolve(root, 'config/ui'), resolve(root, 'config/link'), 'dir');
  await symlink(resolve(root, 'config/ui/roles.yaml'), resolve(root, 'config/link.yaml'));
  for (const path of ['../roles.yaml', '/outside.yaml', 'C:\\outside.yaml', '.git/a.yml', 'node_modules/m/a.yaml', 'a.txt',
    'main.yaml', 'link/roles.yaml', 'link.yaml', 'missing.yaml']) {
    await save('main.yaml', { ...split, sources: { semantic: path } });
    await assert.rejects(read(), /normalized YAML path|Duplicate configuration source|symlinks|Cannot read/, path);
  }
  await save('main.yaml', split);
  for (const yaml of ['a: a\na: b', 'a: &x ink\nb: *x', 'a: !!str ink', 'sources: {semantic: other.yaml}']) {
    await save('ui/roles.yaml', yaml);
    await assert.rejects(read(), /config\/ui\/roles.yaml/);
  }
  assert.deepEqual(await readdir(root), ['config']);
});

test('[windows] split lists report the offending key in the original file in both checkers', async t => {
  const { options, root, config, save } = await fixture(t);
  await save('main.yaml', { ...config, schema_version: 2, checks: { source_roots: ['src'] },
    sources: { checks: { exceptions: 'ui/exceptions.yaml' } } });
  const entry = { file: 'src/main.ts', rule: 'literal-token', source: 'red', reason: 'Chart annotation' };
  await save('ui/exceptions.yaml', [entry, { ...entry, rule: 'unknown' }]);
  const location = /config\/ui\/exceptions\.yaml:6:3 checks\.exceptions\.1\.rule/;
  await assert.rejects(readProjectSettings(options), location);
  await assert.rejects(run(process.execPath, [resolve('.ui/generated/check-ui.cjs'), '--config', options.configPath,
    '--format', 'json'], { cwd: root }), (error: { stdout: string }) => location.test(JSON.parse(error.stdout).error));
});

test('separate paths cannot reuse the same profile file', async t => {
  const { options, root, config, save } = await fixture(t);
  const { profiles, ...settings } = config;
  await save('ui/guided.yaml', profiles.guided);
  await link(resolve(root, 'config/ui/guided.yaml'), resolve(root, 'config/ui/dense.yaml'));
  await save('main.yaml', { ...settings, schema_version: 2,
    sources: { profiles: { guided: 'ui/guided.yaml', dense: 'ui/dense.yaml' } } });
  await assert.rejects(readProjectSettings(options), /Duplicate configuration source/);
});

test('generated directories remain excluded with canonically equivalent Unicode spelling', async t => {
  const { options, root, config, save } = await fixture(t);
  const { semantic, ...settings } = config;
  const name = '出力が';
  await mkdir(resolve(root, 'config', name.normalize('NFD')));
  await save(name.normalize('NFD') + '/roles.yaml', semantic);
  await save('main.yaml', { ...settings, schema_version: 2, output: 'config/' + name,
    sources: { semantic: name.normalize('NFD') + '/roles.yaml' } });
  await assert.rejects(readProjectSettings(options), /outside generated/);
});

test('file diagnostics explain both supported schema versions', async t => {
  const { options, config, save } = await fixture(t);
  await save('main.yaml', { ...config, schema_version: 3 });
  await assert.rejects(readProjectSettings(options), /schema_version.*1.*2/);
});

test('read-only inspection distinguishes base, override, fallback and effective primitive usage', async t => {
  const { options, root } = await fixture(t);
  const overview = await inspectProject(options, 'overview');
  assert.ok('default_profile' in overview && !JSON.stringify(overview).includes('color.action'));
  const fallback = await inspectProject(options, 'token', 'color.card-surface');
  assert.ok('role' in fallback && fallback.role !== undefined);
  assert.ok(fallback.profiles.every(item => item.source.fallback === 'color.surface'));
  const usage = await inspectProject(options, 'primitive', 'blue');
  assert.ok('profiles' in usage && 'value' in usage);
  assert.deepEqual(usage.profiles.filter(item => item.roles.includes('color.action')).map(item => item.id), ['guided']);
  const profile = await inspectProject(options, 'profile', 'dense');
  assert.ok('overrides' in profile && profile.overrides.some(item => item.role === 'color.action'));
  for (const kind of ['profile', 'token', 'primitive', 'component']) await assert.rejects(inspectProject(options, kind, 'constructor'), /Unknown/);
  await assert.rejects(diffProject(options), /No synced configuration/);
  assert.deepEqual(await readdir(root), ['config']);
});

// @trace {"kind":"specification","artifact_id":"generation__inspect--specification","item_id":"inspect","observed_revision":1,"check_kind":"integration"}
test('component metadata follows public entries, keeping private exports out', async t => {
  const { options } = await fixture(t);
  for (const [name, entry, tier] of [['Dialog', 'dialog', 'basic'], ['ConfirmDialog', 'dialog-variants', 'basic'],
    ['Tooltip', 'popup', 'basic'], ['PopupTemplate', 'popup', 'basic'], ['Snackbar', 'notification', 'basic'],
    ['NotificationHost', 'notification', 'basic'], ['NotificationScope', 'notification', 'basic'],
    ['OverlayHost', 'overlay', 'basic'], ['Drawer', 'drawer', 'basic'], ['BottomSheet', 'drawer', 'basic'],
    ['NotificationCenter', 'notification-center', 'basic'], ['ActionFeedback', 'action-feedback', 'basic'],
    ['Tour', 'tour', 'basic'], ['Menu', 'navigation-menus', 'basic'],
    ['SortableList', 'sortable-list', 'basic'], ['CollectionItem', 'collections', 'basic'],
    ['ExecutionStatus', 'execution', 'basic'], ['AsyncRegion', 'async-region', 'basic'],
    ['MoveHandle', 'interaction', 'basic'], ['ResizeHandle', 'interaction', 'basic'], ['Splitter', 'interaction', 'basic'],
    ['DisclosureMotion', 'motion', 'basic'], ['SortableListMotion', 'motion', 'basic'],
    ['FormField', 'core', 'basic'], ['Icon', 'icons', 'basic'], ['Chart', 'chart', 'specialist']]) {
    const item = await inspectProject(options, 'component', name);
    assert.ok('entry' in item);
    assert.equal(item.entry, '.ui/generated/angular/' + entry);
    assert.equal(item.tier, tier);
    if (name === 'Dialog') {
      assert.equal(item.selector, 'dialog[uiDialog]');
      assert.ok(item.declared_bindings?.some(binding => binding.name === 'label' && binding.kind === 'input'));
    }
  }
  const template = await inspectProject(options, 'component', 'DialogTemplate');
  assert.ok('kind' in template && template.kind === 'Directive');
  await assert.rejects(inspectProject(options, 'component', 'DIALOG_TEMPLATE'), /Unknown public component/);
  assert.ok(explainRule('generated-internal-import').dialog_exports.includes('Dialog'));
  assert.match(explainRule('generated-internal-import').action, /suggestion from check.*only for components and directives/);
  assert.throws(() => explainRule('other'), /Unknown rule/);
});

test('diff preserves reference-only changes, unused primitives and the last owned output, rejecting edited snapshots', async t => {
  const { options, config, root, save } = await fixture(t);
  await syncProject(options);
  const snapshot = resolve(root, '.ui/generated/resolved.json');
  const saved = await readFile(snapshot, 'utf8');
  config.primitives.copy = { ...config.primitives.blue };
  config.primitives.unused = { type: 'length', value: '2rem' };
  config.semantic['color.action'] = 'copy';
  config.output = 'relocated';
  config.default_profile = 'dense';
  await save('main.yaml', config);
  const result = await diffProject(options);
  assert.ok(result.changed);
  assert.deepEqual(result.settings.map(change => change.name), ['default_profile', 'output']);
  assert.deepEqual(result.primitives.map(change => change.name), ['copy', 'unused']);
  assert.equal(result.tokens.length, 1);
  assert.equal(result.tokens[0].before?.value, result.tokens[0].after?.value);
  assert.equal(result.tokens[0].after?.reference, 'copy');
  assert.equal(await readFile(snapshot, 'utf8'), saved);
  await writeFile(snapshot, saved + '\n');
  await assert.rejects(diffProject(options), /does not match/);
});
