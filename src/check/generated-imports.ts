import path from 'node:path';
import ts from 'typescript';
import { namedAngularEntries, publicAngularEntries } from '../angular-entries.ts';
import type { FoundationConfig } from '../config.ts';

interface ImportCheckContext {
  angularOutput: string;
  config: Pick<FoundationConfig, 'icons'>;
  compilerHost: ts.CompilerHost;
  compilerOptions: ts.CompilerOptions;
  resolutionCache: ts.ModuleResolutionCache;
  fileKey(file: string): string;
  within(root: string, file: string): boolean;
  projectPath(file: string): string;
  resolveModule(specifier: string, source: ts.SourceFile, original: ts.StringLiteralLike): ts.ResolvedModuleFull | undefined;
  warn(source: ts.SourceFile, module: ts.StringLiteralLike, message: string, suggestion: string): void;
}

// Keep the scanner's IO restrictions, resolution mode and diagnostic identity.
// Entry and export caches belong to this compilation, never to the process.
export function createGeneratedImportCheck(context: ImportCheckContext) {
  const { angularOutput, config, compilerHost, compilerOptions, resolutionCache,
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
  let publicExports: Map<string, Map<string, Set<string>>> | undefined;
  function exportsByEntry() {
    if (publicExports) return publicExports;
    publicExports = new Map();
    for (const entry of entryFiles) {
      if (!compilerHost.fileExists(entry)) continue;
      const text = compilerHost.readFile(entry);
      if (text === undefined) continue;
      const source = ts.createSourceFile(entry, text, {
        languageVersion: ts.ScriptTarget.Latest,
        impliedNodeFormat: ts.getImpliedNodeFormatForFile(entry, resolutionCache.getPackageJsonInfoCache(), compilerHost, compilerOptions),
      }, true);
      const exportsForFile = new Map<string, Set<string>>();
      for (const statement of source.statements) {
        if (!ts.isExportDeclaration(statement) || !statement.moduleSpecifier || !ts.isStringLiteralLike(statement.moduleSpecifier)
          || !statement.exportClause || !ts.isNamedExports(statement.exportClause)) continue;
        const target = resolveImport(statement.moduleSpecifier, source);
        if (!target) continue;
        const targetKey = fileKey(target);
        let names = exportsForFile.get(targetKey);
        if (!names) { names = new Set(); exportsForFile.set(targetKey, names); }
        for (const element of statement.exportClause.elements) {
          if (!element.propertyName || element.propertyName.text === element.name.text) names.add(element.name.text);
        }
      }
      publicExports.set(entry, exportsForFile);
    }
    return publicExports;
  }
  return function inspectGeneratedReferences(source: ts.SourceFile) {
    function inspectReference(module: ts.StringLiteralLike, names: readonly string[] = []) {
      const resolved = resolveImport(module, source);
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
        const choices = new Map<string, Set<string>>();
        let catalog: string | undefined;
        for (const [entry, files] of exportsByEntry()) {
          const available = files.get(resolvedKey);
          if (!available || !names.some(name => available.has(name))) continue;
          const candidate = path.relative(path.dirname(source.fileName), entry).split(path.sep).join('/').replace(/\.ts$/, '');
          const relativeEntry = candidate.startsWith('.') ? candidate : './' + candidate;
          const specifiers = module.text.endsWith('.js') ? [relativeEntry + '.js', relativeEntry] : [relativeEntry, relativeEntry + '.js'];
          const entryKey = fileKey(entry);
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
        const parts = names.map(name => [...choices].find(([, available]) => available.has(name))?.[0]);
        if (single) suggestion = `Import the same names from '${single[0]}' instead.`;
        else if (parts.every(Boolean)) {
          suggestion = 'Split the import by feature: ' + names.map((name, i) => `${name} from '${parts[i]}'`).join(', ') + '.';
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
        inspectReference(node.moduleSpecifier, bindings && ts.isNamedImports(bindings) && !node.importClause?.name
          ? bindings.elements.map(element => (element.propertyName ?? element.name).text) : []);
      }
      if (ts.isExportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteralLike(node.moduleSpecifier)) {
        const clause = node.exportClause;
        inspectReference(node.moduleSpecifier, clause && ts.isNamedExports(clause) ? clause.elements.map(element => (element.propertyName ?? element.name).text) : []);
      }
      if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument) && ts.isStringLiteralLike(node.argument.literal)) {
        let exported = node.qualifier;
        while (exported && ts.isQualifiedName(exported)) exported = exported.left;
        inspectReference(node.argument.literal, exported ? [exported.text] : []);
      }
      if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteralLike(node.arguments[0])) {
        inspectReference(node.arguments[0]);
      }
      if (ts.isImportEqualsDeclaration(node) && ts.isExternalModuleReference(node.moduleReference)
          && node.moduleReference.expression && ts.isStringLiteralLike(node.moduleReference.expression)) {
        inspectReference(node.moduleReference.expression);
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  };
}
