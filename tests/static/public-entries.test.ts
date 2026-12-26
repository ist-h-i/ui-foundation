import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import entries from '../../src/angular-entries.json' with { type: 'json' };
import { publicAngularEntries } from '../../src/angular-entries.ts';

const repository = fileURLToPath(new URL('../../', import.meta.url));
const angular = resolve(repository, 'templates/angular');
const features = [...entries.basic, ...entries.specialist];
const modules = publicAngularEntries({ icons: { lucide_interop: true } }).map(file => file.slice(0, -3));
const named = new Map<string, string[]>(Object.entries(entries.named));

test('every catalog export has a feature entry for the same declaration and dependency tier', async () => {
  const program = ts.createProgram({
    rootNames: modules.map(name => resolve(angular, name + '.ts')),
    options: { module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
      target: ts.ScriptTarget.ES2022, types: [], skipLibCheck: true },
  });
  const checker = program.getTypeChecker();
  function source(name: string) {
    const file = program.getSourceFile(resolve(angular, name + '.ts'));
    assert.ok(file, name);
    return file;
  }
  function api(name: string) {
    const module = checker.getSymbolAtLocation(source(name));
    assert.ok(module, name);
    const members = new Map<string, ts.Symbol>();
    const allowed = named.get(name);
    for (const symbol of checker.getExportsOfModule(module)) {
      if (allowed && !allowed.includes(symbol.name)) continue;
      const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
      assert.ok(target.declarations?.length, name + '/' + symbol.name);
      // Do not count a type-only re-export as a route to a runtime component.
      if (target.flags & ts.SymbolFlags.Value && symbol.declarations?.some(node =>
        ts.isExportSpecifier(node) && (node.isTypeOnly || node.parent.parent.isTypeOnly))) continue;
      members.set(symbol.name, target);
    }
    if (allowed) assert.deepEqual([...members.keys()].sort(), [...allowed].sort(), name);
    return members;
  }

  // Check the shipped inventory independently of catalog generation. A path
  // for a different icon shape or a same-named provider is not interchangeable.
  const catalog = JSON.parse(await readFile(resolve(repository, 'docs/ui-library-api.json'), 'utf8'));
  const surfaces = new Map(modules.map(entry => [entry, api(entry)]));
  const covered = new Set<string>();
  for (const { name, kind, tier, entry, also_from } of catalog.public_exports) {
    const target = surfaces.get(entry)?.get(name);
    assert.ok(target, entry + '/' + name);
    assert.ok(!['index', 'notices', 'overlays'].includes(entry), name);
    assert.equal(kind, target.flags & ts.SymbolFlags.Value ? 'value' : 'type', name);
    assert.equal(tier, entries.specialist.includes(entry) ? 'specialist' : entry === 'icons/lucide' ? 'optional' : 'basic', name);
    if (catalog.public_components[name]) assert.equal(catalog.public_components[name].entry, entry, name);
    for (const path of [entry, ...also_from]) {
      const key = path + '/' + name;
      assert.equal(surfaces.get(path)?.get(name), target, key);
      assert.ok(!covered.has(key), key);
      covered.add(key);
    }
  }
  for (const [path, members] of surfaces) {
    for (const name of members.keys()) assert.ok(covered.has(path + '/' + name), path + '/' + name);
  }

  // Include type-only, re-export and lazy edges. A bundled engine is still an
  // engine. Walk each root independently so cycles cannot hide an outgoing edge.
  const edges = new Map<ts.SourceFile, string[]>();
  function needsEngine(file: ts.SourceFile, seen = new Set<ts.SourceFile>()): boolean {
    if (seen.has(file)) return false;
    seen.add(file);
    if (!edges.has(file)) {
      const imports: string[] = [];
      function visit(node: ts.Node): void {
        if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
          if (node.moduleSpecifier && ts.isStringLiteralLike(node.moduleSpecifier)) imports.push(node.moduleSpecifier.text);
        } else if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument) && ts.isStringLiteralLike(node.argument.literal)) {
          imports.push(node.argument.literal.text);
        } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
          const specifier = node.arguments[0];
          assert.ok(specifier && ts.isStringLiteralLike(specifier), file.fileName);
          imports.push(specifier.text);
        }
        ts.forEachChild(node, visit);
      }
      visit(file);
      edges.set(file, imports);
    }
    return edges.get(file)!.some(specifier => {
      if (!specifier.startsWith('.')) return !/^(@angular\/(core|common|forms|cdk|platform-browser)|rxjs)(\/|$)/.test(specifier);
      if (specifier.startsWith('./engines/')) return true;
      const target = program.getSourceFile(resolve(dirname(file.fileName), specifier + '.ts'));
      assert.ok(target, file.fileName + ' -> ' + specifier);
      return needsEngine(target, seen);
    });
  }
  const basic = entries.basic.map(name => {
    assert.equal(needsEngine(source(name)), false, name + ' pulls in a specialist dependency');
    return surfaces.get(name)!;
  });
  const all = [...basic, ...entries.specialist.map(name => surfaces.get(name)!)];
  const missing: string[] = [];
  for (const [name, target] of surfaces.get('index')!) {
    const requiresEngine = target.declarations!.some(node => needsEngine(node.getSourceFile()));
    const candidates = requiresEngine ? all : basic;
    if (!candidates.some(members => members.get(name) === target)) {
      missing.push(name + (requiresEngine ? ' (feature)' : ' (basic)'));
    }
  }
  assert.deepEqual(missing, []);
});

test('catalog examples use supported feature imports, reserving the full index for runtime discovery', async () => {
  const directory = resolve(repository, 'tests/fixture-app');
  const catalog = JSON.parse(await readFile(resolve(repository, 'docs/ui-library-api.json'), 'utf8'));
  const allowed = new Set<string>();
  for (const { name, entry, also_from } of catalog.public_exports) {
    for (const path of [entry, ...also_from]) {
      if (!['index', 'overlays', 'notices'].includes(path)) allowed.add(path + '/' + name);
    }
  }
  for (const file of await readdir(directory)) {
    if (!file.endsWith('.ts')) continue;
    const source = ts.createSourceFile(file, await readFile(resolve(directory, file), 'utf8'), ts.ScriptTarget.Latest);
    for (const node of source.statements) {
      if (!ts.isImportDeclaration(node) || !ts.isStringLiteral(node.moduleSpecifier)) continue;
      const path = node.moduleSpecifier.text.split('/generated/angular')[1];
      if (path === undefined) continue;
      const names = node.importClause?.namedBindings;
      if (file === 'static-runtime-catalog.ts' && path === '/index' && names && ts.isNamespaceImport(names)) continue;
      assert.ok(names && ts.isNamedImports(names), file);
      for (const spec of names.elements) {
        const key = path.slice(1) + '/' + (spec.propertyName ?? spec.name).text;
        assert.ok(allowed.has(key), file + ': ' + key);
      }
    }
  }
});

test('the checker, consumer guides and AI instructions use the same public feature names', async () => {
  const declared = publicAngularEntries({});
  assert.equal(new Set(declared).size, declared.length);
  assert.deepEqual(declared.filter(file => !file.startsWith('icons/') && file !== 'icons.ts'),
    [...features, 'index'].map(name => name + '.ts'));
  for (const name of named.keys()) assert.ok(entries.basic.includes(name), name);
  for (const path of ['docs/ui-library-consumer-guide.en.md', 'docs/ui-library-consumer-guide.ja.md',
    'skills/ui-development/SKILL.md']) {
    const guide = await readFile(resolve(repository, path), 'utf8');
    if (path.startsWith('docs/')) {
      // The basic table uses .ts, the dependency table lists module paths.
      const rows = guide.split('\n').filter(line => line.startsWith('| `angular/')).map(line => line.split('|')[1]);
      for (const name of [...entries.basic, 'index']) {
        assert.ok(rows.includes(' `angular/' + name + '.ts` '), path + ': missing basic/catalog row for ' + name);
      }
      for (const name of entries.specialist) {
        assert.ok(rows.some(cell => cell.includes('`angular/' + name + '`')), path + ': missing dependency row for ' + name);
      }
    } else {
      for (const name of [...features, 'index']) {
        assert.ok(guide.includes('`angular/' + name + '`') || guide.includes('`angular/' + name + '.ts`'), path + ': ' + name);
      }
    }
  }
});
