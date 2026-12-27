import { isAlias, isMap, isScalar, isSeq, LineCounter, parseDocument } from 'yaml';
import { lstat, readFile } from 'node:fs/promises';
import { dirname, relative, resolve, sep } from 'node:path';
import { isProjectChild } from './project-path.ts';

export interface ConfigIssue { path: string; message: string; file?: string; line: number; column: number }
export class ConfigValidationError extends Error {
  constructor(public readonly issues: readonly ConfigIssue[]) {
    super(issues.map((issue) => `${issue.file ? issue.file + ':' : ''}${issue.line}:${issue.column} ${issue.path}: ${issue.message}`).join('\n'));
    this.name = 'ConfigValidationError';
  }
}

export type SourceLocations = Map<string, { file?: string; line: number; column: number }>;
export const literalYamlOptions = {
  prettyErrors: false, strict: true, uniqueKeys: true,
  version: '1.2', schema: 'core', merge: false, resolveKnownTags: false,
} as const;

/** Parse only literal YAML values; diagnostics retain the original key/value locations. */
export function parseLiteral(source: string, file?: string) {
  const lineCounter = new LineCounter();
  const document = parseDocument(source, { ...literalYamlOptions, lineCounter });
  const sourceLocations: SourceLocations = new Map();
  const at = (offset: number) => {
    const { line, col } = lineCounter.linePos(offset);
    return { ...(file ? { file } : {}), line, column: col };
  };
  if (document.errors.length || document.warnings.length) {
    throw new ConfigValidationError([...document.errors, ...document.warnings].map((error) => ({
      path: '$', message: error.message, ...at(error.pos[0]),
    })));
  }
  const issues: ConfigIssue[] = [];
  const issue = (path: string, message: string) => issues.push({ path, message, ...sourceLocations.get(path)! });
  function read(node: unknown, path: string): unknown {
    const range = node && typeof node === 'object' && 'range' in node ? node.range as number[] | undefined : undefined;
    if (!sourceLocations.has(path)) sourceLocations.set(path, at(range?.[0] ?? 0));
    if (isAlias(node)) { issue(path, 'YAML aliases are unsupported; use direct literal values'); return null; }
    if (node && typeof node === 'object' && 'tag' in node && node.tag) {
      issue(path, 'Explicit YAML tags are unsupported; use literal values');
    }
    if (isScalar(node)) return node.value;
    if (isSeq(node)) return node.items.map((item, index) => read(item, path === '$' ? String(index) : `${path}.${index}`));
    if (isMap(node)) {
      const result: Record<string, unknown> = Object.create(null);
      for (const pair of node.items) {
        if (!isScalar(pair.key) || typeof pair.key.value !== 'string') {
          issue(path, 'Mapping keys must be strings');
          continue;
        }
        const key = pair.key.value;
        const childPath = path === '$' ? key : `${path}.${key}`;
        sourceLocations.set(childPath, at(pair.key.range?.[0] ?? range?.[0] ?? 0));
        result[key] = read(pair.value, childPath);
      }
      return result;
    }
    return null;
  }
  const input = read(document.contents, '$');
  if (issues.length) throw new ConfigValidationError(issues);
  return { input, sourceLocations };
}

type Mapping = Record<string, unknown>;
const mapping = (value: unknown): value is Mapping => !!value && typeof value === 'object' && !Array.isArray(value);

/** A v2 document selects sections, optionally separating profile guidance and overrides. The validated, resolved contract stays v1. */
export async function loadConfigSources(root: string, path: string) {
  const display = (absolute: string) => relative(root, absolute).split(sep).join('/');
  const document = parseLiteral(await readFile(path, 'utf8'), display(path));
  const { input, sourceLocations } = document;
  if (!mapping(input) || input.schema_version === 1) return document;
  const fail = (key: string, message: string): never => {
    throw new ConfigValidationError([{ path: key, message, ...(sourceLocations.get(key) ?? sourceLocations.get('$')!) }]);
  };
  if (input.schema_version !== 2) return fail('schema_version', 'Expected schema_version: 1 (single file) or 2 (with sources)');
  const pathKey = (file: string) => file.normalize('NFC').toLowerCase();
  const used = new Set([pathKey(path)]);
  const identity = (stat: { dev: bigint; ino: bigint }) => `${stat.dev}:${stat.ino}`;
  const usedFiles = new Set([identity(await lstat(path, { bigint: true }))]);
  const outputs = ['.agents/skills/project-ui', '.ui/generated', ...(typeof input.output === 'string' ? [input.output] : [])]
    .map(name => pathKey(resolve(root, name)));
  async function section(key: string, value: unknown, target: string) {
    if (typeof value !== 'string' || value.trim() !== value || !/\.ya?ml$/i.test(value) || /[\\\u0000-\u001f<>:"|?*]/.test(value)
      || value.split('/').some(p => !p || p === '.' || p === '..' || ['.git', 'node_modules'].includes(p.toLowerCase()))) {
      return fail(key, 'Expected a normalized YAML path relative to the config directory');
    }
    const absolute = resolve(dirname(path), value);
    const id = pathKey(absolute);
    if (!isProjectChild(root, absolute) || outputs.some(output => id === output || isProjectChild(output, id))) {
      return fail(key, 'Source must be in the project and outside generated directories');
    }
    if (used.has(id)) return fail(key, 'Duplicate configuration source');
    used.add(id);
    const file = display(absolute);
    let text: string;
    try {
      let current = dirname(path);
      for (const part of value.split('/')) {
        current = resolve(current, part);
        const stat = await lstat(current, { bigint: true });
        if (stat.isSymbolicLink() || (current === absolute ? !stat.isFile() : !stat.isDirectory())) {
          return fail(key, `Expected a regular file without symlinks: ${file}`);
        }
        if (current === absolute) {
          const fileId = identity(stat);
          if (usedFiles.has(fileId)) return fail(key, 'Duplicate configuration source');
          usedFiles.add(fileId);
        }
      }
      text = await readFile(absolute, 'utf8');
    } catch (error) {
      if (error instanceof ConfigValidationError) throw error;
      return fail(key, `Cannot read ${file} (${(error as NodeJS.ErrnoException).code})`);
    }
    const part = parseLiteral(text, file);
    for (const [name, location] of part.sourceLocations) {
      const destination = name === '$' ? target : `${target}.${name}`;
      sourceLocations.set(destination, location);
    }
    return part.input;
  }

  const sources = input.sources;
  if (!mapping(sources) || !Object.keys(sources).length) return fail('sources', 'Version 2 requires one or more sources');
  function attach(object: Mapping, name: string, value: unknown, key: string) {
    if (Object.hasOwn(object, name)) fail(key, `Duplicate definition of ${name}. Choose one source.`);
    object[name] = value;
  }
  for (const [name, value] of Object.entries(sources)) {
    const key = `sources.${name}`;
    if (['context', 'primitives', 'semantic'].includes(name)) {
      attach(input, name, await section(key, value, name), key);
      continue;
    }
    if (name !== 'profiles' && name !== 'checks') return fail(key, 'Unknown configuration source');
    if (!mapping(value) || !Object.keys(value).length) return fail(key, 'Expected a nonempty mapping of source names to YAML paths');
    const group = input[name] ?? (Object.hasOwn(input, name) ? undefined : Object.create(null));
    if (!mapping(group)) return fail(name, 'Expected a mapping');
    input[name] = group;
    for (const [item, file] of Object.entries(value)) {
      const at = `${key}.${item}`;
      if (name === 'profiles') {
        if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(item)) return fail(at, 'Expected a profile ID');
        if (mapping(file)) {
          for (const field of Object.keys(file)) {
            if (field !== 'context' && field !== 'semantic') return fail(`${at}.${field}`, `Unknown profile source "${field}"`);
          }
          for (const field of ['context', 'semantic']) {
            if (!Object.hasOwn(file, field)) return fail(at, `Missing profile source "${field}"`);
          }
          const target = `profiles.${item}`;
          // Guidance owns the profile's label, context and guidance. Keep its locations
          // separate from the role definitions in the override file.
          const profile = await section(`${at}.context`, file.context, target);
          if (!mapping(profile)) return fail(target, 'Expected profile information');
          if (Object.hasOwn(profile, 'semantic')) return fail(`${target}.semantic`, 'Define semantic only in the separate profile source');
          profile.semantic = await section(`${at}.semantic`, file.semantic, `${target}.semantic`);
          attach(group, item, profile, at);
          continue;
        }
      } else if (item === 'policy') {
        const policy = await section(at, file, name);
        if (!mapping(policy)) return fail(at, 'Expected a mapping of check settings');
        for (const [field, setting] of Object.entries(policy)) {
          if (['approved_components', 'exceptions'].includes(field)) return fail(at, `Keep ${field} separate from checks.policy`);
          attach(group, field, setting, at);
        }
        continue;
      } else if (item !== 'exceptions' && item !== 'approved_components') return fail(at, 'Unknown checks source');
      attach(group, item, await section(at, file, `${name}.${item}`), at);
    }
  }
  delete input.sources;
  input.schema_version = 1;
  return document;
}
