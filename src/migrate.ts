import { createHash, randomUUID } from 'node:crypto';
import fs, { link, lstat, mkdir, mkdtemp, readFile, rm, rmdir, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, posix, resolve } from 'node:path';
import { Document, isMap, isNode, isScalar, parseDocument, visit, YAMLMap, type Node } from 'yaml';
import { literalYamlOptions } from './config-sources.ts';
import { acquireSyncLock, syncLockName } from './sync-lock.ts';
import { initProject, readProjectSettings, stableJSON, validateOutput, type InitOptions } from './sync.ts';

type Options = InitOptions & { mode: 'split' | 'flatten' | 'init'; dryRun?: boolean };
type Files = Map<string, string>;
const hash = (text: string) => createHash('sha256').update(text).digest('hex');
const render = (doc: Document) => doc.toString({ lineWidth: 0 });

function comments(doc: Document) {
  const lines: string[] = [];
  const add = (text?: string | null) => { if (text) lines.push(...text.split('\n')); };
  add(doc.commentBefore);
  visit(doc, (_, node) => { if (isNode(node)) { add(node.commentBefore); add(node.comment); } });
  add(doc.comment);
  return lines;
}

// Keep comments on their original YAML nodes. A removed wrapper (e.g. sources)
// can also carry comments of its own. Retain those in the root document.
function preserveComments(inputs: Files, outputs: Files, name: string) {
  const count = new Map<string, number>();
  for (const text of outputs.values()) for (const line of comments(parseDocument(text, literalYamlOptions))) {
    count.set(line, (count.get(line) ?? 0) + 1);
  }
  const missing: string[] = [];
  for (const text of inputs.values()) for (const line of comments(parseDocument(text, literalYamlOptions))) {
    const total = count.get(line) ?? 0;
    if (total) count.set(line, total - 1);
    else missing.push('#' + line);
  }
  if (missing.length) outputs.set(name, outputs.get(name)! + missing.join('\n') + '\n');
}

function split(doc: Document, outputs: Files, name: string) {
  const sources = new YAMLMap();
  const ext = posix.extname(name);
  function emit(path: string, node: Node) {
    const file = `ui/${path}${ext}`;
    const part = new Document();
    part.contents = node;
    outputs.set(posix.join(posix.dirname(name), file), render(part));
    return file;
  }
  for (const key of ['context', 'primitives', 'semantic']) {
    const value = doc.get(key, true) as Node;
    const pair = (doc.contents as YAMLMap).items.find(item => String(item.key) === key)!;
    sources.add({ key: pair.key, value: emit(key === 'context' ? key : 'tokens/' + key, value) });
    doc.delete(key);
  }
  const profiles = doc.get('profiles', true) as YAMLMap;
  for (const pair of profiles.items) {
    const id = String(pair.key);
    profiles.set(id, emit('profiles/' + id, pair.value as Node));
  }
  sources.set('profiles', profiles);
  doc.delete('profiles');
  const checks = doc.get('checks', true);
  if (isMap(checks)) {
    const refs = new YAMLMap();
    for (const key of ['approved_components', 'exceptions']) {
      if (!checks.has(key)) continue;
      refs.set(key, emit('checks/' + key.replace('_', '-'), checks.get(key, true) as Node));
      checks.delete(key);
    }
    refs.set('policy', emit('checks/policy', checks));
    sources.set('checks', refs);
    doc.delete('checks');
  }
  doc.set('schema_version', 2);
  doc.set('sources', sources);
}

async function flatten(doc: Document, inputs: Files, root: string, name: string) {
  // The shared v2 reader has already validated paths, keys and uniqueness.
  async function load(value: unknown) {
    if (!isScalar(value) || typeof value.value !== 'string') throw new Error('Invalid source path');
    const path = posix.join(posix.dirname(name), value.value);
    const text = await readRegular(root, path);
    if (text === undefined) throw new Error(`Missing source: ${path}`);
    inputs.set(path, text);
    return parseDocument(text, literalYamlOptions).contents!;
  }
  const sources = doc.get('sources', true) as YAMLMap;
  for (const { key, value } of sources.items) {
    const section = String(key);
    if (!isMap(value)) {
      (doc.contents as YAMLMap).add({ key, value: await load(value) });
      continue;
    }
    const target = doc.get(section, true) as YAMLMap | undefined ?? new YAMLMap();
    for (const pair of value.items) {
      const part = await load(pair.value);
      if (section === 'checks' && String(pair.key) === 'policy' && isMap(part)) {
        for (const entry of part.items) target.add(entry);
      } else target.add({ key: pair.key, value: part });
    }
    doc.set(section, target);
  }
  doc.delete('sources');
  doc.set('schema_version', 1);
}

async function readRegular(root: string, name: string, seen?: Set<string>): Promise<string | undefined> {
  const parts = name.split('/');
  if (!/\.ya?ml$/i.test(name) || /[\\:\u0000-\u001f]/.test(name)
      || parts.some(p => !p || p === '.' || p === '..' || ['.git', 'node_modules', syncLockName].includes(p.toLowerCase()))) {
    throw new Error(`Unsafe YAML path: ${name}`);
  }
  let path = root;
  try {
    for (const [index, part] of parts.entries()) {
      path = resolve(path, part);
      const stat = await lstat(path, { bigint: true });
      if (index === parts.length - 1 ? !stat.isFile() : !stat.isDirectory()) throw new Error(`Unsafe file or symlink: ${name}`);
      if (seen && stat.isFile()) {
        const id = `${stat.dev}:${stat.ino}`;
        if (seen.has(id)) throw new Error(`Duplicate configuration source: ${name}`);
        seen.add(id);
      }
    }
    return await readFile(path, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw error;
  }
}

async function verifyInputs(root: string, inputs: Files, last?: string) {
  // Staging copies hide hard links between otherwise identical sections.
  const seen = new Set<string>();
  const verify = async (file: string, text: string) => {
    if (await readRegular(root, file, seen) !== text) throw new Error(`Configuration changed during migration: ${file}`);
  };
  for (const [file, text] of inputs) if (file !== last) await verify(file, text);
  if (last && inputs.has(last)) await verify(last, inputs.get(last)!);
}

export async function migrateProject(options: Options) {
  const lock = await acquireSyncLock(options.root);
  const root = lock.root;
  const name = options.configPath ?? 'ui.config.yaml';
  try {
    const scratch = await mkdtemp(resolve(tmpdir(), 'ui-migrate-'));
    try {
      const original = await readRegular(root, name);
      const init = options.mode === 'init';
      if (init && original !== undefined) throw new Error(`Configuration already exists: ${name}`);
      if (!init && original === undefined) throw new Error(`Missing configuration: ${name}`);
      const staged = { root: scratch, configPath: name };
      if (init) await initProject({ ...staged, language: options.language });
      const text = original ?? await readFile(resolve(scratch, name), 'utf8');
      const before = await readProjectSettings(init ? staged : { root, configPath: name });
      const doc: Document = parseDocument(text, literalYamlOptions);
      const version = doc.get('schema_version');
      if (version === (options.mode === 'flatten' ? 1 : 2)) return [];
      const inputs: Files = new Map([[name, text]]);
      const outputs: Files = new Map();
      if (options.mode === 'flatten') await flatten(doc, inputs, root, name);
      else split(doc, outputs, name);
      outputs.set(name, render(doc));
      preserveComments(inputs, outputs, name);
      const changes = [];
      for (const [file, value] of outputs) {
        const path = resolve(scratch, file);
        await mkdir(dirname(path), { recursive: true });
        await writeFile(path, value);
        const existing = await readRegular(root, file);
        if (file !== name && existing !== undefined) {
          if (existing !== value) throw new Error(`Refusing to overwrite existing source: ${file}`);
          inputs.set(file, existing);
          continue;
        }
        changes.push({ path: file, kind: file === name && !init ? 'update' as const : 'create' as const,
          before_sha256: file === name && !init ? hash(text) : null, after_sha256: hash(value) });
      }
      const after = await readProjectSettings(staged);
      if (init) await validateOutput(root, after.config.output);
      if (stableJSON(before.input) !== stableJSON(after.input) || stableJSON(before.config) !== stableJSON(after.config)) {
        throw new Error('Migration would change configuration or effective profile values.');
      }
      if (init) inputs.delete(name);
      await verifyInputs(root, inputs);
      if (!options.dryRun) {
        await lock.recordWriting(changes);
        await publish(root, name, changes.map(c => c.path), outputs, inputs, lock);
      }
      return changes;
    } finally { await rm(scratch, { recursive: true, force: true }); }
  } finally { await lock.release(); }
}

async function verifyBackup(path: string, file: string, expected: string) {
  if (!(await lstat(path)).isFile() || await readFile(path, 'utf8') !== expected) {
    throw new Error(`Configuration changed during migration: ${file}`);
  }
}

// Publish sources exclusively, then commit the root last. Flatten never deletes
// source files, which may be maintained by another application.
async function publish(root: string, name: string, paths: string[], outputs: Files, inputs: Files,
  lock: Awaited<ReturnType<typeof acquireSyncLock>>) {
  const created: Files = new Map();
  const dirs: string[] = [];
  const mode = inputs.has(name) ? (await lstat(resolve(root, name))).mode & 0o777 : 0o600;
  let previous: string | undefined;
  let temporary: string | undefined;
  let committed = false;
  try {
    for (const file of paths) {
      const path = resolve(root, file);
      const value = outputs.get(file)!;
      const first = await mkdir(dirname(path), { recursive: true });
      if (first) {
        const added: string[] = [];
        for (let dir = dirname(path); ; dir = dirname(dir)) {
          added.unshift(dir);
          if (dir === first || dir === dirname(dir)) break;
        }
        dirs.push(...added);
      }
      await readRegular(root, file);
      const tmp = resolve(dirname(path), '.ui-migrate-' + randomUUID());
      const handle = await fs.open(tmp, 'wx', mode);
      temporary = tmp;
      try { await handle.writeFile(value); } finally { await handle.close(); }
      if (file === name) await verifyInputs(root, new Map([...inputs, ...created]), name);
      if (file === name && inputs.has(name)) {
        // Capture the actual file at publication time. An editor can save
        // between the last read and rename, or recreate the path afterward.
        const backup = tmp + '.previous';
        await fs.rename(path, backup);
        previous = backup;
        await verifyBackup(backup, name, inputs.get(name)!);
      }
      await link(tmp, path);
      if (file === name) committed = true;
      else created.set(file, value);
      await rm(tmp, { force: true });
      temporary = undefined;
    }
    // Recheck the published set and the old file: an editor that already
    // had it open could still write through its handle during publication.
    await verifyInputs(root, new Map([...inputs, ...outputs]), name);
    if (previous) {
      await verifyBackup(previous, name, inputs.get(name)!);
      await unlink(previous);
    }
  } catch (error) {
    const failed: string[] = [];
    if (temporary) {
      try { await rm(temporary, { force: true }); }
      catch { failed.push(temporary); }
    }
    // After the root is visible, its sources must remain available even if
    // cleanup fails. Never replace a concurrent save during recovery.
    if (committed) {
      await lock.retainForRecovery();
      const inspect = [name, previous, ...failed].filter(Boolean).join(', ');
      throw new Error(`Migration requires recovery. Inspect ${inspect}, the source files and the sync lock. ${String(error)}`, { cause: error });
    }
    if (previous) {
      try {
        await link(previous, resolve(root, name));
        await unlink(previous);
      } catch (restoreError) {
        await lock.retainForRecovery();
        throw new Error(`Migration rollback incomplete. Inspect ${[name, previous, ...failed].join(', ')} and the sync lock.`, { cause: restoreError });
      }
    }
    for (const [file, text] of [...created].reverse()) {
      const path = resolve(root, file);
      const backup = resolve(dirname(path), '.ui-migrate-' + randomUUID() + '.previous');
      let captured = false;
      try {
        if (await readRegular(root, file) !== text) throw new Error('Modified during migration');
        // Remove the exact bytes we captured, never a newer save at path.
        await fs.rename(path, backup);
        captured = true;
        await verifyBackup(backup, file, text);
        await unlink(backup);
      } catch {
        failed.push(file);
        if (captured) {
          try { await link(backup, path); await unlink(backup); }
          catch { failed.push(backup); }
        }
      }
    }
    for (const dir of dirs.reverse()) {
      try { await rmdir(dir); } catch { /* Never remove nonempty directories. */ }
    }
    if (failed.length) {
      await lock.retainForRecovery();
      throw new Error(`Migration rollback incomplete. Inspect ${failed.join(', ')} and the sync lock.`, { cause: error });
    }
    throw error;
  }
}
