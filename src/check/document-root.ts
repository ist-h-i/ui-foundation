import path from 'node:path';
import postcss from 'postcss';
import scss from 'postcss-scss';
import type { CustomPropertyResolver, RootDeclaration } from './types.ts';

export interface DocumentStyles {
  sourceRoot: string;
  entries: string[];
}

// A workspace path is a lookup key in the already inspected set, never an IO request.
type Build = { builder?: string; options?: { styles?: unknown }; configurations?: Record<string, unknown> };
interface Project { projectType?: string; architect?: { build?: Build }; targets?: { build?: Build } }

export function documentStyles(project: Project, sourceRoot: string): DocumentStyles | undefined {
  const build = (project?.architect ?? project?.targets)?.build;
  if (project?.projectType !== 'application' || !['@angular/build:application', '@angular-devkit/build-angular:application',
    '@angular-devkit/build-angular:browser', '@angular-devkit/build-angular:browser-esbuild'].includes(build?.builder ?? '')
    || !Array.isArray(build?.options?.styles) || Object.values(build.configurations ?? {}).some(config =>
      config && typeof config === 'object' && 'styles' in config)) return;
  const entries: string[] = [];
  for (const item of build.options.styles) {
    if (item?.inject === false) continue;
    const file = typeof item === 'string' ? item : item?.input;
    if (typeof file !== 'string' || path.isAbsolute(file) || file.includes('\\') || file.split('/').includes('..')) return;
    entries.push(path.posix.normalize(file));
  }
  return entries.length ? { sourceRoot, entries } : undefined;
}

export function documentProperties(
  project: DocumentStyles, files: Map<string, string>, componentSheets: readonly string[],
  writes: ReadonlySet<string> | 'unknown', registered: ReadonlySet<string>, fullScope: boolean
): { lookup: CustomPropertyResolver; partials: Set<string> } | undefined {
  const entries = new Set(project.entries);
  if (![...entries].some(file => files.has(file))) return;
  const partials = new Set<string>();
  const roots = new Map<string, { value: string; root: RootDeclaration }>();
  const repeated = new Set<string>(), other = new Set<string>(), registrations = new Set(registered);
  let closed = fullScope && writes !== 'unknown' && project.entries.every(file => files.has(file));
  function collect(text: string, file: string, sass: boolean) {
    try {
      const sheet = sass ? scss.parse(text) : postcss.parse(text);
      if (/\$|#\{|\\/.test(text)) closed = false;
      sheet.walkAtRules(at => {
        if (at.name.toLowerCase() === 'property') registrations.add(at.params.trim());
        // Record only a direct relative Sass edge to an inspected partial.
        // Never load Sass modules or use a dependency for coverage.
        if (entries.has(file) && sass && at.parent === sheet && at.name === 'use') {
          const match = /^(['"])(\.\/[\w/-]+)\1$/.exec(at.params);
          if (match) {
            const base = path.posix.join(path.posix.dirname(file), match[2]);
            const partial = path.posix.join(path.posix.dirname(base), '_' + path.posix.basename(base) + '.scss');
            if (files.has(partial) && !files.has(base + '.scss')) partials.add(partial);
          }
        }
        if (/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(at.name)) closed = false;
      });
      sheet.walkDecls(decl => {
        const name = decl.prop;
        if (!name.startsWith('--')) return;
        const rule = decl.parent;
        if (!entries.has(file) || rule?.type !== 'rule' || rule.parent !== sheet || rule.selector !== ':root') {
          other.add(name);
          return;
        }
        if (roots.has(name)) repeated.add(name);
        const start = decl.source!.start!;
        roots.set(name, {value: decl.value.trim(), root: {name, file, line: start.line, column: start.column}});
      });
    } catch { closed = false; }
  }
  for (const [file, text] of files) collect(text, file, file.endsWith('.scss'));
  for (const css of componentSheets) collect(css, '', true);
  // Dependencies compute on the document element, never on a consuming child.
  // Keep one resolver identity so the existing cycle and visit budgets still apply.
  const resolve: CustomPropertyResolver = name => {
    const declaration = roots.get(name);
    const value = declaration?.value;
    if (!declaration || !value || repeated.has(name) || registrations.has(name) || /^(?:initial|inherit|unset|revert|revert-layer)$/i.test(value)
        || /\$|#\{|\\/.test(value)) return { complete: false, candidates: [] };
    return { complete: closed && !other.has(name) && writes !== 'unknown' && !writes.has(name),
      candidates: [{ value, resolve, root: declaration.root }] };
  };
  const lookup: CustomPropertyResolver = name => other.has(name) || writes !== 'unknown' && writes.has(name)
    ? { complete: false, candidates: [] } : resolve(name);
  return { lookup, partials };
}
