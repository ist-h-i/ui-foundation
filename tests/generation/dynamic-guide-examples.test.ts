import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';
import { chromium, expect } from '@playwright/test';
import { syncProject } from '../../src/sync.ts';
import { parseConfig, resolveConfig } from '../../src/config.ts';
import { createSourcePolicy } from '../../src/check/policy.ts';
import { checkSources } from '../../src/check/scanner.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));

function example(markdown: string, heading: string, language: 'ts' | 'html' | 'css') {
  const section = markdown.split('\n### ' + heading + '\n')[1]?.split(/\n##+ /)[0];
  const code = section?.split('```' + language + '\n')[1]?.split('\n```')[0];
  assert.ok(code, `Missing generated example: ${heading} (${language})`);
  return code;
}

test('generated guidance keeps size and text roles separate in the consumer checker', async t => {
  const app = await mkdtemp(resolve(root, '.local-guide-'));
  t.after(() => rm(app, { recursive: true, force: true }));
  const source = await readFile(resolve(root, 'examples/ui.config.example.yaml'), 'utf8');
  await writeFile(resolve(app, 'ui.config.yaml'), source.replace(/\nchecks:\n[\s\S]*$/, '\n'));
  await syncProject({ root: app });
  const guide = await readFile(resolve(app, '.agents/skills/project-ui/references/component-checks.md'), 'utf8');
  const css = example(guide, 'Text and box size', 'css');
  const input = parseConfig(source);
  input.checks = { source_roots: ['app'], approved_components: [], exceptions: [] };
  const config = resolveConfig(input);
  await mkdir(resolve(app, 'app'));
  await writeFile(resolve(app, 'app/valid.css'), css);
  await writeFile(resolve(app, 'app/invalid.css'), css.replace('--ui-size-control', '--ui-text-body'));
  const report = await checkSources({ root: app, config, policy: createSourcePolicy(config) });
  assert.equal(report.files, 2);
  assert.deepEqual(report.diagnostics.map(d => [d.file.split('/').pop(), d.rule, d.severity]),
    [['invalid.css', 'token-category', 'error']]);
});

test('generated focus and series examples run with strict Angular templates and ES2022', async t => {
  const local = resolve(root, '.local');
  await mkdir(local, { recursive: true });
  const app = await mkdtemp(resolve(local, 'guide-'));
  t.after(() => rm(app, { recursive: true, force: true }));
  const config = await readFile(resolve(root, 'examples/ui.config.example.yaml'), 'utf8');
  await writeFile(resolve(app, 'ui.config.yaml'), config.replace(/\nchecks:\n[\s\S]*$/, '\n'));
  await syncProject({ root: app });
  const skill = resolve(app, '.agents/skills/project-ui');
  const guide = await readFile(resolve(skill, 'references/component-checks.md'), 'utf8');
  const permanent = 'Permanent opener';
  const conditional = 'Conditional opener';
  const series = example(guide, 'Sample at or before a time', 'ts');
  assert.match(await readFile(resolve(skill, 'SKILL.md'), 'utf8'), /references\/component-checks\.md#focus-and-series-examples/);

  const source = `
    import { Component, ElementRef, Injector, afterNextRender, inject, input, signal, viewChild } from '@angular/core';
    import { bootstrapApplication } from '@angular/platform-browser';
    ${series}
    @Component({ selector: 'fixed-list', template: ${JSON.stringify(example(guide, permanent, 'html'))} })
    class FixedList {
      ${example(guide, permanent, 'ts')}
      readonly explicit = viewChild.required<unknown, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});
    }
    @Component({ selector: 'changing-list', template: ${JSON.stringify(example(guide, conditional, 'html'))} })
    class ChangingList {
      ${example(guide, conditional, 'ts')}
    }
    @Component({ selector: 'app-root', imports: [FixedList, ChangingList], template: \`
      <fixed-list />
      <button (click)="available.set(false)">Remove item</button>
      <button (click)="allowed.set(false)">Revoke access</button>
      <button (click)="next.set(false)">Remove next</button>
      <changing-list [available]="available()" [allowed]="allowed()" [hasNext]="next()" />
      <output>{{ values }}</output>
    \` })
    class Example {
      readonly available = signal(true);
      readonly allowed = signal(true);
      readonly next = signal(true);
      readonly values = [
        ...[-1, 0, 1500, 2000, 3000].map(t => atOrBefore([0, 1000, 2000], t)),
        atOrBefore([], 500)
      ].map(value => String(value)).join(',');
    }
    bootstrapApplication(Example);`;

  const { compile, withApplication } = await import(new URL('../../scripts/verification/integration-browser.mjs', import.meta.url).href);
  async function build(name: string, code: string) {
    const dir = resolve(app, name);
    await mkdir(dir);
    await writeFile(resolve(dir, 'main.ts'), code);
    return compile(dir, ['main.ts'], { main: 'compiled/main.js' });
  }
  const bundle = await build('published', source);
  const invalidRead = source.replace(">>('opener')", ">>('opener', {read: ElementRef})");
  const invalidSearch = source.replace(series, `function atOrBefore(times: readonly number[], t: number) {
    return times.findLast((x: number) => x <= t) ?? null;
  }`);
  for (const [name, code, diagnostic] of [
    ['single-type-read', invalidRead, /^TS2353$/],
    ['newer-array-method', invalidSearch, /^TS(2339|2550)$/],
  ] as const) {
    assert.notEqual(code, source);
    await assert.rejects(build(name, code), (error: Error) => {
      const message = stripVTControlCharacters(error.message);
      const codes = message.match(/TS\d+/g);
      assert.equal(codes?.length, 1, message);
      assert.match(codes[0], diagnostic, message);
      return true;
    });
  }

  await withApplication(resolve(app, 'published'), bundle, '/examples', async (url: string) => {
    const browser = await chromium.launch({ channel: 'chromium' });
    try {
      const page = await browser.newPage();
      const errors: Error[] = [];
      page.on('pageerror', e => errors.push(e));
      const button = (name: string) => page.getByRole('button', { name, exact: true });
      await page.goto(url);
      await expect(page.locator('output')).toHaveText('null,0,1000,2000,2000,null');
      await button('Show list').click();
      await button('Close list').click();
      await expect(button('Show list')).toBeFocused();

      for (const action of ['', 'Revoke access', 'Remove item', 'Remove next']) {
        await page.goto(url);
        await button('Edit item').click();
        await expect(button('Return')).toBeFocused();
        if (action === 'Remove next') await button('Remove item').click();
        if (action) await button(action).click();
        await button('Return').click();
        const target = action === 'Remove next' ? page.getByRole('heading') : button(action ? 'Next item' : 'Edit item');
        await expect(target).toBeFocused();
        if (action === 'Revoke access') {
          await expect(button('Edit item')).toBeDisabled();
          await button('Next item').click();
          await button('Return').click();
          await expect(button('Next item')).toBeFocused();
          await expect(button('Edit item')).toBeDisabled();
        }
      }
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }, [], false);
});
