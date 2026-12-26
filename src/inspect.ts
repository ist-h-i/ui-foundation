import { readFile } from 'node:fs/promises';
import { configLocation, type FoundationConfig, type ResolvedConfig } from './config.ts';
import { OPTIONAL_ROLE_FALLBACKS, semanticVariable, tailwindVariable } from './roles.ts';
import { lastSyncedConfig, readProjectSettings, stableJSON, type ProjectOptions } from './sync.ts';
import entries from './angular-entries.json' with { type: 'json' };

interface Catalog {
  public_components: Record<string, { entry: string; tier: string; path: string; declaration: string }>;
  files: { path: string; declarations: {
    name?: string; kind: string; decorators?: { name: string; selector?: string }[];
    extends?: string[]; members?: { name: string; kind: string; declaration: string }[];
  }[] }[];
}

async function component(name: string, output: string) {
  const catalog: Catalog = JSON.parse(await readFile(new URL('../docs/ui-library-api.json', import.meta.url), 'utf8'));
  if (!Object.hasOwn(catalog.public_components, name)) throw new Error(`Unknown public component or directive: ${name}`);
  const route = catalog.public_components[name];
  const declaration = catalog.files.find(file => file.path === route.path)?.declarations
    .find(item => item.kind === 'class' && item.name === route.declaration);
  const decorator = declaration?.decorators?.find(item => ['Component', 'Directive'].includes(item.name));
  if (!declaration || !decorator) throw new Error(`Incomplete component catalog: ${name}`);
  return {
    name, kind: decorator.name, selector: decorator.selector?.replace(/^(['"`])([\s\S]*)\1$/, '$2'),
    entry: `${output}/angular/${route.entry}`, tier: route.tier, declaration: route.declaration,
    extends: declaration.extends, declared_bindings: declaration.members?.filter(m => ['input', 'output'].includes(m.kind))
      .map(({ name, kind, declaration }) => ({ name, kind, declaration })),
    scope: 'Installed template. Check inherited bindings, aliases, dependencies and the app build separately.',
  };
}

function origin(input: FoundationConfig, id: string, role: string) {
  const fallback = !Object.hasOwn(input.profiles[id].semantic, role) && !Object.hasOwn(input.semantic, role)
    ? OPTIONAL_ROLE_FALLBACKS[role] : undefined;
  const key = fallback ?? role;
  const path = Object.hasOwn(input.profiles[id].semantic, key) ? `profiles.${id}.semantic.${key}` : `semantic.${key}`;
  return { ...(fallback ? { fallback } : {}), path, ...configLocation(input, path) };
}

export async function inspectProject(options: ProjectOptions, kind: string, name?: string, contextOnly = false) {
  if (!['overview', 'token', 'primitive', 'profile', 'component'].includes(kind)
      || (kind === 'overview' ? name !== undefined : !name)) {
    throw new Error('Usage: ui-foundation inspect overview | inspect <token|primitive|profile|component> <name>');
  }
  const { input, config } = await readProjectSettings(options);
  const key = name ?? '';
  const profiles = Object.entries(config.profiles);
  if (kind === 'component') return component(key, config.output);
  if (kind === 'overview') {
    return { context: config.context, output: config.output, default_profile: config.default_profile,
      default_language: config.default_language ?? 'ja',
      profiles: profiles.map(([id, profile]) => ({ id, label: profile.label, usage: profile.context.usage })),
      checks: input.checks ? { source_roots: input.checks.source_roots,
        approvals: input.checks.approved_components.length, exceptions: input.checks.exceptions.length } : null };
  }
  if (kind === 'token') {
    if (!Object.hasOwn(config.profiles[config.default_profile].semantic, key)) throw new Error(`Unknown semantic role: ${key}`);
    return { role: key, css: semanticVariable(key), tailwind: tailwindVariable(key) ?? null,
      profiles: profiles.map(([id, profile]) => {
        const token = profile.semantic[key];
        return { id, ...token, source: origin(input, id, key), primitive: configLocation(input, `primitives.${token.reference}`) };
      }) };
  }
  if (kind === 'primitive') {
    if (!Object.hasOwn(config.primitives, key)) throw new Error(`Unknown primitive: ${key}`);
    return { name: key, ...config.primitives[key], source: configLocation(input, `primitives.${key}`),
      profiles: profiles.map(([id, profile]) => ({ id, roles: Object.entries(profile.semantic)
        .filter(([, token]) => token.reference === key).map(([role]) => role) })) };
  }
  if (!Object.hasOwn(input.profiles, key)) throw new Error(`Unknown profile: ${key}`);
  const { semantic, ...detail } = input.profiles[key];
  const summary = { id: key, ...detail, default: key === config.default_profile, source: configLocation(input, `profiles.${key}`) };
  if (contextOnly) return summary;
  return { ...summary,
    overrides: Object.keys(semantic).map(role => ({ role, ...config.profiles[key].semantic[role], source: origin(input, key, role) })) };
}

function changes<T>(before: Record<string, T>, after: Record<string, T>) {
  return [...new Set([...Object.keys(before), ...Object.keys(after)])].sort().flatMap(name => {
    const left = Object.hasOwn(before, name) ? before[name] : null;
    const right = Object.hasOwn(after, name) ? after[name] : null;
    return stableJSON(left) === stableJSON(right) ? [] : [{ name, before: left, after: right }];
  });
}

export async function diffProject(options: ProjectOptions) {
  const { root, config: after } = await readProjectSettings(options);
  const before = await lastSyncedConfig(root, after.output);
  const summary = ({ primitives, profiles, checks, ...settings }: ResolvedConfig) => settings;
  const profileSummary = (config: ResolvedConfig) => Object.fromEntries(Object.entries(config.profiles)
    .map(([id, { semantic, ...rest }]) => [id, rest]));
  const profiles = [...new Set([...Object.keys(before.profiles), ...Object.keys(after.profiles)])].sort();
  return {
    scope: 'Resolved configuration since the last sync. Excludes source-only edits and generated file drift.',
    changed: stableJSON(before) !== stableJSON(after),
    settings: changes<unknown>(summary(before), summary(after)),
    checks: changes<unknown>({ ...before.checks }, { ...after.checks }).map(item => item.name),
    primitives: changes(before.primitives, after.primitives),
    profiles: changes(profileSummary(before), profileSummary(after)),
    tokens: profiles.flatMap(profile => changes(before.profiles[profile]?.semantic ?? {}, after.profiles[profile]?.semantic ?? {})
      .map(item => ({ profile, ...item }))),
  };
}

export function explainRule(rule: string) {
  if (rule !== 'generated-internal-import') throw new Error(`Unknown rule explanation: ${rule}`);
  return { rule, cause: 'The import uses an internal generated module or a non-public export.',
    action: 'Follow the suggestion from check for this import, including renamed types and imports split across features. Use ui-foundation inspect component <name> only for components and directives.',
    dialog_exports: entries.named.dialog,
    caution: 'The aggregate index also resolves specialist engines. Keep generated files and check rules intact.' };
}
