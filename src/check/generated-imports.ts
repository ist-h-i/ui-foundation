import path from 'node:path';
import ts from 'typescript';
import { namedAngularEntries, publicAngularEntries } from '../angular-entries.ts';
import type { FoundationConfig } from '../config.ts';

interface ImportCheckContext {
  angularOutput: string;
  config: Pick<FoundationConfig, 'icons'>;
  compilerHost: ts.CompilerHost;
  compilerOptions: ts.CompilerOptions;
  checker: ts.TypeChecker;
  resolutionCache: ts.ModuleResolutionCache;
  fileKey(file: string): string;
  within(root: string, file: string): boolean;
  projectPath(file: string): string;
  resolveModule(specifier: string, source: ts.SourceFile, original: ts.StringLiteralLike): ts.ResolvedModuleFull | undefined;
  reviewValueImport(source: ts.SourceFile, module: ts.StringLiteralLike, target: ts.ResolvedModuleFull | undefined): void;
  warn(source: ts.SourceFile, module: ts.StringLiteralLike, message: string, suggestion: string): void;
}

// Keep the scanner's IO restrictions, resolution mode and diagnostic identity.
// Entry and export caches belong to this compilation, never to the process.
export function createGeneratedImportCheck(context: ImportCheckContext) {
  const { angularOutput, config, compilerHost, compilerOptions, resolutionCache, checker,
    fileKey, within, projectPath, resolveModule, warn } = context;
  const entryFiles = publicAngularEntries(config).map(name => path.join(angularOutput, name));
  const entryKeys = new Set(entryFiles.map(fileKey));
  const catalogKey = fileKey(path.join(angularOutput, 'index.ts'));
  const namedEntries = new Map(Object.entries(namedAngularEntries).map(([name, names]) =>
    [fileKey(path.join(angularOutput, name + '.ts')), new Set(names)] as const));

  function resolveImport(module: ts.StringLiteralLike, source: ts.SourceFile) {
    return resolveSpecifier(module.text, source, module);
  }
  function resolveSpecifier(specifier: string, source: ts.SourceFile, original: ts.StringLiteralLike) {
    return resolveModule(specifier, source, original)?.resolvedFileName;
  }

  // Parse entry declarations only after the first internal named import. Adding
  // the entire catalog to the compiler program would resolve unused engines.
  type ExportNames = Map<string, string>;
  type Reexport = { target: string; names?: ExportNames };
  let publicExports: Map<string, Map<string, ExportNames>> | undefined;
  function exportsByEntry() {
    if (publicExports) return publicExports;
    publicExports = new Map();
    const cache = new Map<string, Reexport[]>();
    function reexports(file: string) {
      const key = fileKey(file);
      const cached = cache.get(key);
      if (cached) return cached;
      const links: Reexport[] = [];
      cache.set(key, links);
      if (!compilerHost.fileExists(file)) return links;
      const text = compilerHost.readFile(file);
      if (text === undefined) return links;
      const source = ts.createSourceFile(file, text, {
        languageVersion: ts.ScriptTarget.Latest,
        impliedNodeFormat: ts.getImpliedNodeFormatForFile(file, resolutionCache.getPackageJsonInfoCache(), compilerHost, compilerOptions),
      }, true);
      for (const statement of source.statements) {
        if (!ts.isExportDeclaration(statement) || !statement.moduleSpecifier || !ts.isStringLiteralLike(statement.moduleSpecifier)
          || (statement.exportClause && !ts.isNamedExports(statement.exportClause))) continue;
        const target = resolveImport(statement.moduleSpecifier, source);
        if (!target || !within(angularOutput, target)) continue;
        links.push({ target, names: statement.exportClause && new Map(statement.exportClause.elements.map(element =>
          [element.name.text, (element.propertyName ?? element.name).text])) });
      }
      return links;
    }
    for (const entry of entryFiles) {
      const exportsForFile = new Map<string, ExportNames>();
      const allowed = namedEntries.get(fileKey(entry));
      function record(target: string, original: string, exposed: string) {
        const key = fileKey(target);
        let names = exportsForFile.get(key);
        if (!names) { names = new Map(); exportsForFile.set(key, names); }
        if (original === exposed || !names.has(original)) names.set(original, exposed);
      }
      for (const { target, names } of reexports(entry)) {
        if (!names) continue;
        for (const [exposed, original] of names) {
          if (allowed && !allowed.has(exposed)) continue;
          record(target, original, exposed);
          // A feature can select names from a component that forwards its model.
          // Never widen that selection to all names in the model.
          for (const model of reexports(target)) {
            const upstream = model.names ? model.names.get(original) : original;
            if (upstream) record(model.target, upstream, exposed);
          }
        }
      }
      publicExports.set(entry, exportsForFile);
    }
    return publicExports;
  }

  // The imported module can itself be a barrel. Its exports are already in
  // the application's program, so follow aliases without loading extra engines.
  function forwardedNames(module: ts.StringLiteralLike, names: readonly string[], resolvedKey: string) {
    const symbol = checker.getSymbolAtLocation(module);
    const forwarded = [];
    if (symbol && symbol.flags & ts.SymbolFlags.Module) {
      for (const member of checker.getExportsOfModule(symbol)) {
        if (!names.includes(member.name)) continue;
        const target = member.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(member) : member;
        const file = target.declarations?.[0]?.getSourceFile().fileName;
        if (file && within(angularOutput, file) && fileKey(file) !== resolvedKey) {
          forwarded.push({ imported: member.name, original: target.name, key: fileKey(file) });
        }
      }
    }
    return forwarded;
  }

  return function inspectGeneratedReferences(source: ts.SourceFile) {
    function inspectReference(module: ts.StringLiteralLike, names: readonly string[] = [], typeOnly = false) {
      const target = resolveModule(module.text, source, module);
      if (!typeOnly) context.reviewValueImport(source, module, target);
      const resolved = target?.resolvedFileName;
      if (!resolved || !within(angularOutput, resolved)) return;
      const resolvedKey = fileKey(resolved);
      if (entryKeys.has(resolvedKey)) {
        const allowed = namedEntries.get(resolvedKey);
        if (!allowed || (names.length && names.every(name => allowed.has(name)))) return;
        warn(source, module,
          `Only named public exports are supported from ${projectPath(resolved)}.`,
          `Use named imports or re-exports of: ${[...allowed].join(', ')}.`);
        return;
      }
      let suggestion = 'Use a public API where available, or request a public export for this dependency.';
      if (names.length) {
        const choices = new Map<string, ExportNames>();
        const forwarded = forwardedNames(module, names, resolvedKey);
        let catalog: string | undefined;
        for (const [entry, files] of exportsByEntry()) {
          const entryKey = fileKey(entry);
          const allowed = namedEntries.get(entryKey);
          const available = new Map(files.get(resolvedKey));
          for (const { imported, original, key } of forwarded) {
            const exposed = key === entryKey ? original : files.get(key)?.get(original);
            if (exposed && (!allowed || allowed.has(exposed)) && !available.has(imported)) available.set(imported, exposed);
          }
          if (!names.some(name => available.has(name))) continue;
          const candidate = path.relative(path.dirname(source.fileName), entry).split(path.sep).join('/').replace(/\.ts$/, '');
          const relativeEntry = candidate.startsWith('../') ? candidate : './' + candidate;
          const specifiers = module.text.endsWith('.js') ? [relativeEntry + '.js', relativeEntry] : [relativeEntry, relativeEntry + '.js'];
          const specifier = specifiers.find(value => {
            const target = resolveSpecifier(value, source, module);
            return target !== undefined && fileKey(target) === entryKey;
          });
          if (!specifier) continue;
          if (entryKey !== catalogKey) choices.set(specifier, available);
          else if (names.every(name => available.has(name))) catalog = specifier;
        }
        // A mixed import can span multiple feature entries (e.g. upload and image types).
        const single = [...choices].find(([, available]) => names.every(name => available.has(name)));
        const parts = names.map(name => [...choices].find(([, available]) => available.has(name)));
        if (single) {
          const [entry, available] = single;
          const published = names.map(name => available.get(name) === name ? name : `${available.get(name)} as ${name}`);
          suggestion = names.every(name => available.get(name) === name)
            ? `Import the same names from '${entry}' instead.`
            : `Use the public exports { ${published.join(', ')} } from '${entry}'. Keep your local aliases.`;
        } else if (parts.every(part => part !== undefined)) {
          suggestion = 'Split the import by feature: ' + parts.map(([entry, available], i) =>
            `${available.get(names[i])} from '${entry}'`).join(', ') + '.';
        } else if (catalog) {
          suggestion = `Use '${catalog}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`;
        }
      }
      warn(source, module,
        `Import resolves to internal generated file ${projectPath(resolved)}.`, suggestion);
    }
    function visit(node: ts.Node): void {
      if (ts.isImportDeclaration(node) && ts.isStringLiteralLike(node.moduleSpecifier)) {
        const bindings = node.importClause?.namedBindings;
        const named = bindings && ts.isNamedImports(bindings) && !node.importClause?.name ? bindings.elements : undefined;
        const typeOnly = node.importClause?.isTypeOnly || !!named?.length && named.every(e => e.isTypeOnly);
        inspectReference(node.moduleSpecifier, named?.map(element => (element.propertyName ?? element.name).text), typeOnly);
      }
      if (ts.isExportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteralLike(node.moduleSpecifier)) {
        const clause = node.exportClause;
        const named = clause && ts.isNamedExports(clause) ? clause.elements : undefined;
        const typeOnly = node.isTypeOnly || !!named?.length && named.every(e => e.isTypeOnly);
        inspectReference(node.moduleSpecifier, named?.map(element => (element.propertyName ?? element.name).text), typeOnly);
      }
      if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument) && ts.isStringLiteralLike(node.argument.literal)) {
        let exported = node.qualifier;
        while (exported && ts.isQualifiedName(exported)) exported = exported.left;
        inspectReference(node.argument.literal, exported ? [exported.text] : [], true);
      }
      if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteralLike(node.arguments[0])) {
        inspectReference(node.arguments[0]);
      }
      if (ts.isImportEqualsDeclaration(node) && ts.isExternalModuleReference(node.moduleReference)
          && node.moduleReference.expression && ts.isStringLiteralLike(node.moduleReference.expression)) {
        inspectReference(node.moduleReference.expression, [], node.isTypeOnly);
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  };
}
