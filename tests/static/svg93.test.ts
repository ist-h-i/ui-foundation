import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { parseConfig, resolveConfig } from '../../src/config.ts';
import { createSourcePolicy } from '../../src/check/policy.ts';
import { checkSources } from '../../src/check/scanner.ts';

test('only the static select chevron treats its stroke width as SVG drawing data', async () => {
  const glyph = '<svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>';
  const negatives = [
    glyph.replace('m6 9 6 6 6-6', 'M0 0H24'),
    glyph.replace('0 0 24 24', '0 0 12 12'),
    glyph.replace('stroke-width="2"', 'stroke-width="3"'),
    glyph.replace('stroke-width="2"', 'stroke-width="2px"'),
    glyph.replace('currentColor', 'red'),
    glyph.replace('<path ', '<path [attr.d]="shape" '),
    glyph.replace('</svg>', '<circle r="8" /></svg>'),
    glyph.replace('<path ', '<path vector-effect="non-scaling-stroke" '),
    glyph.replace('<svg ', '<svg [attr.viewBox]="box" '),
    '<svg viewBox="0 0 24 24" stroke-width="2"><path d="M0 0H24"/></svg>',
  ];
  const root = await mkdtemp(resolve(tmpdir(), 'ui-svg-glyph-'));
  try {
    const input = parseConfig(await readFile(new URL('../../examples/ui.config.example.yaml', import.meta.url), 'utf8'));
    input.checks = { source_roots: ['glyph.html'], approved_components: [], exceptions: [] };
    const config = resolveConfig(input);
    await writeFile(resolve(root, 'glyph.html'), [glyph, ...negatives].join('\n'));
    const { diagnostics } = await checkSources({ root, config, policy: createSourcePolicy(config) });
    const strokes = diagnostics.filter(d => d.rule === 'literal-token' && d.message.includes('in stroke-width'));
    assert.deepEqual(strokes.map(d => d.line), negatives.map((_, i) => i + 2));
    assert.ok(diagnostics.some(d => d.rule === 'literal-token' && d.message.includes('in stroke ')));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
