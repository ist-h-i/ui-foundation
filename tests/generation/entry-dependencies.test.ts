import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';
import entries from '../../src/angular-entries.json' with { type: 'json' };

const root = new URL('../../.ui/generated/angular/', import.meta.url);
const imports = new Map<string, string[]>();
function read(path: string): string[] {
  if (!imports.has(path)) {
    const source = readFileSync(new URL(path, root), 'utf8');
    // Include type-only references, re-exports and lazy imports before tree shaking.
    const info = ts.preProcessFile(source, true, true);
    imports.set(path, info.importedFiles.map(file => file.fileName));
  }
  return imports.get(path)!;
}

function dependencies(entry: string): string[] {
  const seen = new Set<string>();
  const packages = new Set<string>();
  function visit(path: string) {
    assert.notEqual(path, 'index.ts', entry + ' depends on the full catalog');
    if (seen.has(path)) return;
    seen.add(path);
    for (const specifier of read(path)) {
      if (specifier.startsWith('.')) {
        const relative = new URL(specifier, new URL(path, root)).href.slice(root.href.length);
        if (relative.endsWith('.mjs')) {
          packages.add(relative);
          visit(relative.replace(/\.mjs$/, '.d.mts'));
        } else visit(relative + '.ts');
      } else if (!/^(@angular\/|rxjs(?:\/|$))/.test(specifier)) {
        packages.add(specifier.split('/').slice(0, specifier.startsWith('@') ? 2 : 1).join('/'));
      }
    }
  }
  visit(entry + '.ts');
  return [...packages].sort();
}

// @trace {"kind":"architecture_constraint","artifact_id":"angular__public-imports--architecture-constraint","observed_revision":1,"check_kind":"integration"}
test('public Angular entries reach only their own specialist dependencies', () => {
  const code = ['autocomplete', 'commands', 'lang-javascript', 'lang-json', 'lang-markdown', 'state', 'view']
    .map(name => '@codemirror/' + name);
  const allowed: Record<string, string[]> = {
    map: ['geojson', 'maplibre-gl'], chart: ['echarts'], gantt: ['echarts'],
    scheduler: ['temporal-polyfill'], agenda: ['temporal-polyfill'],
    'pdf-viewer': ['pdfjs-dist'],
    'code-editor': code, 'markdown-editor': [...code, 'marked'],
    'rich-text-editor': ['commands', 'history', 'keymap', 'model', 'schema-basic', 'state', 'view']
      .map(name => 'prosemirror-' + name),
    'diff-viewer': ['@codemirror/merge', '@codemirror/state', '@codemirror/view'],
    'json-viewer': ['jsonc-parser'],
    'qr-code': ['engines/qrcode.mjs'], barcode: ['engines/jsbarcode.mjs'],
    spreadsheet: ['engines/fast-formula-parser.mjs'],
    'sheet-formula.worker': ['engines/fast-formula-parser.mjs'],
  };
  Object.assign(allowed, {
    'scheduler-template': allowed.scheduler, 'scheduler-model': allowed.scheduler, 'pdf-adapter': allowed['pdf-viewer'],
    'sheet-formula': allowed.spreadsheet, 'json-model': allowed['json-viewer'],
  });
  const roots = new Set([...entries.basic, ...entries.specialist, ...Object.keys(allowed)]);
  for (const specifier of read('index.ts')) roots.add(specifier.slice(2));
  for (const entry of roots) assert.deepEqual(dependencies(entry), allowed[entry] ?? [], entry);
});
