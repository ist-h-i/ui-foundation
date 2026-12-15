import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import entries from '../../src/angular-entries.json' with { type: 'json' };
import { publicAngularEntries } from '../../src/check/application.ts';

const repository = fileURLToPath(new URL('../../', import.meta.url));
const angular = resolve(repository, 'templates/angular');
const features = [...entries.basic, ...entries.specialist];
const named = new Map<string, string[]>(Object.entries(entries.named));

test('every catalog export has a feature entry for the same declaration and dependency tier', () => {
  const program = ts.createProgram({
    rootNames: [...features, 'index'].map(name => resolve(angular, name + '.ts')),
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
    return api(name);
  });
  const all = [...basic, ...entries.specialist.map(api)];
  const missing: string[] = [];
  for (const [name, target] of api('index')) {
    const requiresEngine = target.declarations!.some(node => needsEngine(node.getSourceFile()));
    const candidates = requiresEngine ? all : basic;
    if (!candidates.some(members => members.get(name) === target)) {
      missing.push(name + (requiresEngine ? ' (feature)' : ' (basic)'));
    }
  }
  assert.deepEqual(missing, []);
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
