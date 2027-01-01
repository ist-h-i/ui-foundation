import assert from 'node:assert/strict';
import fs, { mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { syncBuiltinESMExports } from 'node:module';
import { tmpdir } from 'node:os';
import { basename, resolve } from 'node:path';
import { test, type TestContext } from 'node:test';
import { Document, parse } from 'yaml';
import { diffProject } from '../../src/inspect.ts';
import { migrateProject } from '../../src/migrate.ts';
import { readProjectSettings, syncProject } from '../../src/sync.ts';
import { acquireSyncLock } from '../../src/sync-lock.ts';

async function fixture(t: TestContext) {
  const root = await mkdtemp(resolve(tmpdir(), 'ui-migration-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const name = 'ui.config.yml';
  const original = (await readFile(new URL('../../examples/ui.config.example.yaml', import.meta.url), 'utf8'))
    .replace('primitives:', '# Palette notes\nprimitives:').replace('color.action: blue', 'color.action: blue # primary role');
  await writeFile(resolve(root, name), original);
  const read = (path = name) => readFile(resolve(root, path), 'utf8');
  return { root, name, original, read, options: { root, configPath: name } };
}

// @trace {"kind":"specification","artifact_id":"generation__split--specification","item_id":"split","observed_revision":1,"check_kind":"integration"}
test('split separates profile intent from overrides and preserves settings, comments and the last sync', async t => {
  const { root, options, read, original, name } = await fixture(t);
  const before = await readProjectSettings(options);
  const split = { ...options, mode: 'split' as const };
  const dry = await migrateProject({ ...split, dryRun: true });
  assert.deepEqual(await readdir(root), [name]);
  assert.equal(await read(), original);
  await syncProject(options);
  assert.deepEqual(await migrateProject(split), dry);
  assert.deepEqual(await migrateProject(split), []);
  const rootSettings = parse(await read());
  assert.equal(rootSettings.schema_version, 2);
  const { sources } = rootSettings;
  assert.equal(sources.context, 'ui/context/project.yml');
  assert.equal(sources.semantic, 'ui/tokens/semantic.yml');
  assert.equal(sources.primitives, 'ui/tokens/primitives.yml');
  assert.match(await read(), /# Palette notes/);
  assert.match(await read(sources.semantic), /# primary role/);
  for (const [id, { semantic, ...context }] of Object.entries(before.input.profiles)) {
    const paths = sources.profiles[id];
    assert.deepEqual(paths, { context: `ui/context/profiles/${id}.yml`, semantic: `ui/tokens/profiles/${id}.yml` });
    assert.deepEqual(parse(await read(paths.context)), context);
    assert.deepEqual(parse(await read(paths.semantic)), semantic);
  }
  assert.deepEqual((await readProjectSettings(options)).input, before.input);
  assert.equal((await diffProject(options)).changed, false);
  assert.deepEqual((await syncProject(options)).changes, []);
  // Restoring the v1 root from Git may leave identical split files in place.
  await writeFile(resolve(root, name), original);
  assert.deepEqual(await migrateProject(split), dry.filter(change => change.path === name));
});

test('profile comments, approvals and exception reasons survive the split', async t => {
  const { root, options, name, read, original } = await fixture(t);
  const text = original
    .replace('color.action: green', 'color.action: green # dense action')
    .replace('approved_components: []', 'approved_components: [{ module: example, export: Chart, reason: Chart rendering }]')
    .replace('exceptions: []', 'exceptions: [{ file: src/chart.ts, rule: literal-token, source: red, reason: Chart annotation }]');
  await writeFile(resolve(root, name), text);
  const { checks: expected } = parse(text);
  assert.equal(expected.approved_components[0].reason, 'Chart rendering');
  assert.equal(expected.exceptions[0].reason, 'Chart annotation');
  await migrateProject({ ...options, mode: 'split' });
  assert.match(await read('ui/tokens/profiles/dense.yml'), /# dense action/);
  const { checks } = parse(await read()).sources;
  assert.deepEqual(parse(await read(checks.approved_components)), expected.approved_components);
  assert.deepEqual(parse(await read(checks.exceptions)), expected.exceptions);
  assert.deepEqual(parse(await read(checks.policy)), { source_roots: ['src'] });
});

test('[windows] split fills omitted check lists and keeps nested roots distinct from fragment paths', async t => {
  const { root, read, original, options } = await fixture(t);
  const configPath = 'ui/context/project.yml';
  await mkdir(resolve(root, 'ui/context'), { recursive: true });
  const sparse = original.replace('  approved_components: []', '').replace('  exceptions: []', '');
  await writeFile(resolve(root, configPath), sparse);
  await migrateProject({ root, configPath, mode: 'split' });
  const { sources } = parse(await read(configPath));
  assert.equal(sources.context, 'ui/context/project.yml');
  assert.equal(parse(await read('ui/context/' + sources.context)).product, parse(original).context.product);
  for (const key of ['approved_components', 'exceptions']) {
    assert.deepEqual(parse(await read('ui/context/' + sources.checks[key])), []);
  }
  // The nested project's root also occupies a would-be source path of the outer project.
  const nested = await read(configPath);
  await assert.rejects(migrateProject({ ...options, mode: 'split' }), /overwrite/);
  assert.equal(await read(configPath), nested);
});

test('split keeps source checks disabled if the original has no checks', async t => {
  const { root, name, options, read, original } = await fixture(t);
  await writeFile(resolve(root, name), original.replace(/\nchecks:\n[\s\S]*$/, '\n'));
  await migrateProject({ ...options, mode: 'split' });
  assert.equal(parse(await read()).sources.checks, undefined);
});

test('init creates a nested split starter and refuses to replace it', async t => {
  const { root } = await fixture(t);
  const options = { root, configPath: 'config/app.yaml', mode: 'init', language: 'ja' } as const;
  await migrateProject(options);
  const settings = await readProjectSettings(options);
  assert.equal(settings.input.default_language, 'ja');
  assert.deepEqual(settings.config.checks?.source_roots, ['src']);
  const path = resolve(root, options.configPath);
  const original = await readFile(path);
  await assert.rejects(migrateProject(options), /already exists/);
  assert.deepEqual(await readFile(path), original);
});

test('split preserves the exact YAML extension used by the application', async t => {
  const { root, original, read } = await fixture(t);
  const configPath = 'project.YML';
  await writeFile(resolve(root, configPath), original);
  await migrateProject({ root, configPath, mode: 'split' });
  const { sources } = parse(await read(configPath));
  assert.equal(sources.context, 'ui/context/project.YML');
  assert.equal(sources.profiles.dense.semantic, 'ui/tokens/profiles/dense.YML');
});

test('migration keeps the same literal schema as the project loader across YAML directives', async t => {
  const { root, name, original, options } = await fixture(t);
  const text = '%YAML 1.1\n---\n' + original.replace('product: 申請管理', 'product: yes');
  await writeFile(resolve(root, name), text);
  const before = await readProjectSettings(options);
  assert.equal(before.config.context.product, 'yes');
  await migrateProject({ ...options, mode: 'split' });
  assert.deepEqual((await readProjectSettings(options)).input, before.input);
});

test('split preserves an editor save during the last source verification', async t => {
  const { root, name, read, options } = await fixture(t);
  const edited = (await read()).replace('default_profile: guided', 'default_profile: dense');
  const files = await readdir(root);
  const readOriginal = fs.readFile;
  let saved = false;
  t.mock.method(fs, 'readFile', async (...args: Parameters<typeof readFile>) => {
    const bytes = await readOriginal(...args);
    if (!saved && String(args[0]).endsWith('project.yml')
        && (await readdir(root)).some(file => file.startsWith('.ui-migrate-'))) {
      await writeFile(resolve(root, name), edited);
      saved = true;
    }
    return bytes;
  });
  syncBuiltinESMExports();
  t.after(() => { t.mock.restoreAll(); syncBuiltinESMExports(); });
  await assert.rejects(migrateProject({ ...options, mode: 'split' }), /Configuration changed during migration/);
  assert.ok(saved);
  assert.equal(await read(), edited);
  assert.deepEqual(await readdir(root), files);
  assert.equal((await readProjectSettings(options)).config.default_profile, 'dense');
});

test('conflicting files, unsafe paths, a held lock and invalid settings fail before publication', async t => {
  const { root, options, name, original, read } = await fixture(t);
  const split = { ...options, mode: 'split' as const };
  const lock = await acquireSyncLock(root);
  try { await assert.rejects(migrateProject(split), /Sync lock/); } finally { await lock.release(); }
  await assert.rejects(migrateProject({ ...split, configPath: '../app.yml' }), /Unsafe/);
  await symlink(root, resolve(root, 'ui'), 'dir');
  await assert.rejects(migrateProject(split), /symlink/);
  await rm(resolve(root, 'ui'));
  await mkdir(resolve(root, 'ui/context'), { recursive: true });
  await writeFile(resolve(root, 'ui/context/project.yml'), 'manual: edit\n');
  for (const dryRun of [true, false]) await assert.rejects(migrateProject({ ...split, dryRun }), /overwrite/);
  assert.equal(await read('ui/context/project.yml'), 'manual: edit\n');
  assert.equal(await read(), original);
  await writeFile(resolve(root, name), original.replace('color.action: blue', 'color.action: missing'));
  await assert.rejects(migrateProject(split), /Unknown primitive/);
  assert.deepEqual(await readdir(resolve(root, 'ui/context')), ['project.yml']);
});

test('split and init refuse to reuse linked copies of identical check lists', async t => {
  const { root, options, read, original, name } = await fixture(t);
  await mkdir(resolve(root, 'ui/checks'), { recursive: true });
  await writeFile(resolve(root, 'ui/checks/approved-components.yml'), '[]\n');
  await fs.link(resolve(root, 'ui/checks/approved-components.yml'), resolve(root, 'ui/checks/exceptions.yml'));
  for (const mode of ['split', 'init'] as const) {
    const configPath = mode === 'split' ? name : 'new.yml';
    for (const dryRun of [true, false]) {
      await assert.rejects(migrateProject({ ...options, mode, configPath, dryRun }), /Duplicate configuration source/);
    }
  }
  assert.equal(await read(), original);
  assert.deepEqual((await readdir(root)).sort(), ['ui', name]);
  assert.deepEqual(await readdir(resolve(root, 'ui')), ['checks']);
});

test('split init checks the actual output directory before creating any settings', async t => {
  const { root, name } = await fixture(t);
  await symlink(root, resolve(root, '.ui'), 'dir');
  await assert.rejects(migrateProject({ root, configPath: 'new.yml', mode: 'init' }), /Symlink/);
  assert.deepEqual((await readdir(root)).sort(), ['.ui', name]);
});

test('split restores a save that reaches disk just before the root is moved', async t => {
  const { root, name, read, options } = await fixture(t);
  const edited = (await read()).replace('default_profile: guided', 'default_profile: dense');
  const files = await readdir(root);
  const move = fs.rename;
  t.mock.method(fs, 'rename', async (...args: Parameters<typeof move>) => {
    if (basename(String(args[0])) === name) {
      await writeFile(resolve(root, 'editor.tmp'), edited);
      await move(resolve(root, 'editor.tmp'), resolve(root, name));
    }
    await move(...args);
  });
  await assert.rejects(migrateProject({ ...options, mode: 'split' }), /Configuration changed during migration/);
  assert.equal(await read(), edited);
  assert.deepEqual(await readdir(root), files);
});

test('a save after the root moves keeps both versions and the recovery marker', async t => {
  const { root, name, read, original, options } = await fixture(t);
  const edited = original.replace('default_profile: guided', 'default_profile: dense');
  const move = fs.rename;
  t.mock.method(fs, 'rename', async (...args: Parameters<typeof move>) => {
    await move(...args);
    await writeFile(resolve(root, name), edited, { flag: 'wx' });
  });
  await assert.rejects(migrateProject({ ...options, mode: 'split' }), /recovery|rollback incomplete/);
  assert.equal(await read(), edited);
  const backup = (await readdir(root)).find(file => file.endsWith('.previous'));
  assert.ok(backup);
  assert.equal(await read(backup), original);
  assert.equal(JSON.parse(await read('.ui-foundation-sync.lock')).phase, 'rollback_failed');
  await assert.rejects(migrateProject({ ...options, mode: 'split', dryRun: true }), /Sync lock/);
});

test('a failed final rename rolls back all newly created sections and directories', async t => {
  const { root, options, name, original, read } = await fixture(t);
  const move = fs.rename;
  t.mock.method(fs, 'rename', async (...args: Parameters<typeof move>) => {
    if (basename(String(args[0])) === name) throw new Error('simulated rename failure');
    return move(...args);
  });
  await assert.rejects(migrateProject({ ...options, mode: 'split' }), /simulated rename failure/);
  assert.deepEqual(await readdir(root), [name]);
  assert.equal(await read(), original);
});

test('an editor writing through an open handle during publication leaves a recoverable copy', async t => {
  const { root, options, name, original, read } = await fixture(t);
  const edited = original.replace('default_profile: guided', 'default_profile: dense');
  const writer = await fs.open(resolve(root, name), 'r+');
  t.after(() => writer.close());
  const publish = fs.link;
  t.mock.method(fs, 'link', async (...args: Parameters<typeof publish>) => {
    if (basename(String(args[1])) === name) {
      await writer.truncate();
      await writer.writeFile(edited);
      await writer.sync();
    }
    await publish(...args);
  });
  syncBuiltinESMExports();
  t.after(() => { t.mock.restoreAll(); syncBuiltinESMExports(); });
  await assert.rejects(migrateProject({ ...options, mode: 'split' }), /recovery/);
  const backup = (await readdir(root)).find(file => file.endsWith('.previous'));
  assert.ok(backup);
  assert.equal(await read(backup), edited);
  assert.equal(JSON.parse(await read('.ui-foundation-sync.lock')).phase, 'rollback_failed');
});

test('rollback preserves a file replaced just before removal', async t => {
  const { root, options, name, read, original } = await fixture(t);
  const move = fs.rename, remove = fs.unlink;
  const save = async (file: string) => {
    if (basename(file) !== 'project.yml') return;
    await writeFile(resolve(root, 'editor.tmp'), '# edited\n');
    await move(resolve(root, 'editor.tmp'), file);
  };
  t.mock.method(fs, 'rename', async (...args: Parameters<typeof move>) => {
    if (basename(String(args[0])) === name) throw new Error('simulated rename failure');
    await save(String(args[0]));
    await move(...args);
  });
  t.mock.method(fs, 'unlink', async (file: Parameters<typeof remove>[0]) => {
    await save(String(file));
    await remove(file);
  });
  syncBuiltinESMExports();
  t.after(() => { t.mock.restoreAll(); syncBuiltinESMExports(); });
  await assert.rejects(migrateProject({ ...options, mode: 'split' }), /rollback incomplete/);
  assert.equal(await read(), original);
  assert.equal(await read('ui/context/project.yml'), '# edited\n');
  assert.equal(JSON.parse(await read('.ui-foundation-sync.lock')).phase, 'rollback_failed');
});

for (const persistent of [false, true]) {
  test(`failed temporary file cleanup ${persistent ? 'retains the recovery marker' : 'is retried on rollback'}`, async t => {
    const { root, name, options, read, original } = await fixture(t);
    const remove = fs.rm;
    let failures = 0;
    t.mock.method(fs, 'rm', async (...args: Parameters<typeof remove>) => {
      if (basename(String(args[0])).startsWith('.ui-migrate-') && (persistent || !failures)) {
        failures++;
        throw new Error('temporary file busy');
      }
      await remove(...args);
    });
    syncBuiltinESMExports();
    t.after(() => { t.mock.restoreAll(); syncBuiltinESMExports(); });
    await assert.rejects(migrateProject({ ...options, mode: 'split' }),
      persistent ? /rollback incomplete.*\.ui-migrate-/ : /temporary file busy/);
    assert.equal(await read(), original);
    if (persistent) assert.equal(JSON.parse(await read('.ui-foundation-sync.lock')).phase, 'rollback_failed');
    else assert.deepEqual(await readdir(root), [name]);
  });
}

test('a valid but different reference generated during conversion is rejected before writes', async t => {
  const { options, root, name, original, read } = await fixture(t);
  const render = Document.prototype.toString;
  t.mock.method(Document.prototype, 'toString', function(this: Document) {
    return render.call(this).replace('color.action: blue', 'color.action: green');
  });
  await assert.rejects(migrateProject({ ...options, mode: 'split' }), /Migration would change/);
  assert.deepEqual(await readdir(root), [name]);
  assert.equal(await read(), original);
});
