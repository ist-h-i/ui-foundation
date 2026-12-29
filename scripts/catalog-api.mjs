import ts from 'typescript';
import entries from '../src/angular-entries.json' with { type: 'json' };
import { publicAngularEntries } from '../src/angular-entries.ts';
import { relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';

// An API inventory, not an application-source policy or accessibility audit.
const directory = 'templates/angular';
const digest = value => createHash('sha256').update(value).digest('hex');
const records = [];
const paths = (await readdir(directory, { recursive: true })).filter(name => name.endsWith('.ts'))
  .map(name => directory + '/' + name.split(sep).join('/')).sort();
for (const path of paths) {
  const text = await readFile(path, 'utf8');
  const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
  const declarations = [];
  for (const node of source.statements) {
    if (ts.isExportDeclaration(node)) {
      declarations.push({ kind: 'export', declaration: node.getText(source) });
      continue;
    }
    if (!node.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
    if (ts.isClassDeclaration(node)) {
      const members = [];
      for (const member of node.members) {
        if (!member.name || member.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.PrivateKeyword || modifier.kind === ts.SyntaxKind.ProtectedKeyword)) continue;
        const initializer = ts.isPropertyDeclaration(member) ? member.initializer : undefined;
        const call = initializer && ts.isCallExpression(initializer) ? initializer : undefined;
        const callee = call?.expression.getText(source);
        const kind = /^(input|model)(\.required)?$/.test(callee ?? '') ? 'input' : callee === 'output' ? 'output' : ts.isMethodDeclaration(member) ? 'method' : ts.isGetAccessorDeclaration(member) ? 'getter' : 'property';
        const declaration = member.body ? text.slice(member.getStart(source), member.body.getStart(source)).trim() : member.getText(source);
        members.push({ name: member.name.getText(source), kind, declaration, ...(initializer ? { initializer: initializer.getText(source) } : {}) });
      }
      const decorators = (ts.getDecorators(node) ?? []).map(value => {
        const call = ts.isCallExpression(value.expression) ? value.expression : undefined;
        const options = call?.arguments[0];
        const selector = options && ts.isObjectLiteralExpression(options) ? options.properties.find(property => ts.isPropertyAssignment(property) && property.name.getText(source) === 'selector') : undefined;
        return { name: call?.expression.getText(source) ?? value.expression.getText(source), ...(selector ? { selector: selector.initializer.getText(source) } : {}) };
      });
      declarations.push({ name: node.name?.text, kind: 'class', decorators, extends: node.heritageClauses?.map(value => value.getText(source)) ?? [], members });
    } else if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node) || ts.isFunctionDeclaration(node) || ts.isVariableStatement(node)) {
      const names = ts.isVariableStatement(node) ? node.declarationList.declarations.map(value => value.name.getText(source)) : [node.name?.text];
      declarations.push({ names, kind: ts.isInterfaceDeclaration(node) ? 'interface' : ts.isTypeAliasDeclaration(node) ? 'type' : ts.isFunctionDeclaration(node) ? 'function' : 'variable', declaration: node.body ? text.slice(node.getStart(source), node.body.getStart(source)).trim() : node.getText(source) });
    }
  }
  records.push({ path, sha256: digest(text), declarations });
}
// Use the checker's actual public surface, including optional icon registrations.
// Keep distinct declarations with the same export name (shape, provideUiIcons)
// separate, and keep aliases such as Lightbox under their own public names.
const modules = publicAngularEntries({ icons: { lucide_interop: true } }).map(path => path.slice(0, -3));
const program = ts.createProgram({
  rootNames: modules.map(name => directory + '/' + name + '.ts'),
  options: { module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022, types: [], skipLibCheck: true },
});
const checker = program.getTypeChecker();
const routes = new Map();
const components = new Map();
for (const entry of modules) {
  const file = program.getSourceFile(directory + '/' + entry + '.ts');
  const allowed = entries.named[entry];
  for (const symbol of checker.getExportsOfModule(checker.getSymbolAtLocation(file))) {
    const name = symbol.name;
    if (allowed && !allowed.includes(name)) continue;
    const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    if (!target.declarations?.length) throw new Error(`Unresolved export ${entry}/${name}`);
    const typeOnly = !(target.flags & ts.SymbolFlags.Value) || symbol.declarations.some(node =>
      ts.isExportSpecifier(node) && (node.isTypeOnly || node.parent.parent.isTypeOnly));
    if (!routes.has(name)) routes.set(name, new Map());
    const declarations = routes.get(name);
    if (!declarations.has(target)) declarations.set(target, { kind: typeOnly ? 'type' : 'value', entries: [] });
    const route = declarations.get(target);
    if ((route.kind === 'type') !== typeOnly) throw new Error(`Mismatched type-only export ${entry}/${name}`);
    // Prefer a direct basic entry (e.g. SortableList), then checker order.
    if (entries.basic.includes(entry) && target.valueDeclaration?.getSourceFile() === file) {
      route.entries.unshift(entry);
    } else {
      route.entries.push(entry);
    }
  }
}

const public_exports = [];
for (const name of [...routes.keys()].sort()) {
  for (const [target, { kind, entries: [entry, ...also_from] }] of routes.get(name)) {
    if (['index', 'overlays', 'notices'].includes(entry)) throw new Error(`Missing feature entry for ${name}`);
    const tier = entries.specialist.includes(entry) ? 'specialist' : entry === 'icons/lucide' ? 'optional' : 'basic';
    public_exports.push({ name, entry, kind, tier, also_from });
    const node = target.valueDeclaration;
    if (kind !== 'value' || !node || !ts.isClassDeclaration(node) || !node.name) continue;
    const decorator = ts.getDecorators(node)?.find(d => ts.isCallExpression(d.expression)
      && ['Component', 'Directive'].includes(d.expression.expression.getText()));
    if (!decorator) continue;
    components.set(name, { entry, tier,
      path: relative('.', node.getSourceFile().fileName).split(sep).join('/'), declaration: node.name.text });
  }
}
// Retain the component index order for existing catalog readers.
const index = program.getSourceFile(directory + '/index.ts');
const public_components = Object.fromEntries(checker.getExportsOfModule(checker.getSymbolAtLocation(index))
  .filter(symbol => components.has(symbol.name)).map(symbol => [symbol.name, components.get(symbol.name)]));
const output = 'docs/ui-library-api.json';
const catalog = JSON.stringify({ schema_version: 1, source: directory,
  purpose: 'Import public_exports from angular/<entry>. also_from lists other supported paths. The files array includes internal declarations. Check inferred types and inherited bindings in the consumer.',
  source_count: records.length, public_exports, public_components, files: records }, null, 2) + '\n';
const checking = process.argv.includes('--check');
if (checking) {
  if (await readFile(output, 'utf8') !== catalog) {
    throw new Error(`Stale ${output}. Run node scripts/catalog-api.mjs to refresh the API catalog before packing.`);
  }
} else {
  await writeFile(output, catalog);
}
console.log(`${checking ? 'Verified' : 'Recorded'} ${public_exports.length} public exports in ${records.length} source files in ${output}`);
