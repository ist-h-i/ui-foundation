import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { parseTemplate, tmplAstVisitAll, TmplAstRecursiveVisitor, type ParseTemplateOptions, type TmplAstElement } from '@angular/compiler';
import ts from 'typescript';

const selectTag = /<select[\s/>]/i;
const hasClass = (element: TmplAstElement | undefined, name: string) =>
  element?.attributes.some(a => a.name === 'class' && a.value.split(/\s+/).includes(name));

class SelectVisitor extends TmplAstRecursiveVisitor {
  readonly violations: string[] = [];
  private parent?: TmplAstElement;

  override visitElement(element: TmplAstElement) {
    const parent = this.parent;
    if (element.name.toLowerCase() === 'select') {
      const listbox = element.attributes.some(a => a.name === 'multiple' || (a.name === 'size' && Number(a.value) > 1));
      const field = hasClass(element, 'ui-field-control') || element.attributes.some(a => a.name === 'uiFieldControl');
      if (!listbox && !(field && hasClass(parent, 'ui-select-control'))) {
        const { file, line, col } = element.startSourceSpan.start;
        this.violations.push(`${file.url}:${line + 1}:${col + 1}`);
      }
    }
    if (element.name !== 'ng-container') this.parent = element;
    super.visitElement(element);
    this.parent = parent;
  }
}

function checkSelects(file: string, text: string) {
  const visitor = new SelectVisitor();
  function inspect(options?: ParseTemplateOptions) {
    const { nodes, errors } = parseTemplate(text, file, options);
    if (errors?.length) assert.fail(errors.join('\n'));
    tmplAstVisitAll(visitor, nodes);
  }
  if (file.endsWith('.html')) inspect();
  else {
    // Shared template constants (e.g. the cell and row editors) also own markup.
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest);
    function visit(node: ts.Node) {
      if (ts.isStringLiteralLike(node) && selectTag.test(node.text)) {
        const startPos = node.getStart(source) + 1;
        const { line, character } = source.getLineAndCharacterOfPosition(startPos);
        inspect({ escapedString: true, range: { startPos, startLine: line, startCol: character, endPos: node.end - 1 } });
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  return visitor.violations;
}

test('report unwrapped and incomplete dropdowns at their source, excluding native listboxes', () => {
  const inline = 'const template = `@if (shown) {\n  <select class="ui-field-control"></select>\n}`;';
  assert.deepEqual(checkSelects('shared.ts', inline), ['shared.ts:2:3']);
  assert.deepEqual(checkSelects('view.html', `<span class="ui-select-control">
    <select size="1"></select>
    <div><select uiFieldControl></select></div>
    <select uiFieldControl></select>
  </span>
  <select multiple></select><select size="3"></select>`), ['view.html:2:5', 'view.html:3:10']);
});

test('single-select dropdowns use the shared indicator and text padding', async () => {
  const violations: string[] = [];
  for (const root of ['templates/angular', 'tests/fixture-app', 'examples/gallery']) {
    const directory = new URL(`../../${root}/`, import.meta.url);
    for (const file of await readdir(directory, { recursive: true })) {
      if (!/\.(ts|html)$/.test(file)) continue;
      const text = await readFile(new URL(file, directory), 'utf8');
      if (selectTag.test(text)) violations.push(...checkSelects(`${root}/${file}`, text));
    }
  }
  assert.equal(violations.length, 0,
    'Use ui-select or wrap select.ui-field-control or select[uiFieldControl] directly in .ui-select-control\n' + violations.join('\n'));
});
