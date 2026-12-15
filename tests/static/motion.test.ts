import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { test, type TestContext } from 'node:test';
import { stringify } from 'yaml';
import { parseConfig, resolveConfig } from '../../src/config.ts';
import { renderCheckerFiles } from '../../src/check/bundle.ts';
import { createSourcePolicy } from '../../src/check/policy.ts';
import { checkSources } from '../../src/check/scanner.ts';
import { compilerWorkspace } from './compiler-workspace.ts';

const example = await readFile(new URL('../../examples/ui.config.example.yaml', import.meta.url), 'utf8');

async function scan(t: TestContext, files: Record<string, string>) {
  const root = await compilerWorkspace(t);
  const input = parseConfig(example);
  input.output = 'foundation';
  input.checks = { source_roots: ['app'], tsconfig: 'tsconfig.json', approved_components: [], exceptions: [] };
  const config = resolveConfig(input);
  const policy = createSourcePolicy(config);
  await mkdir(resolve(root, 'app'));
  await writeFile(resolve(root, 'tsconfig.json'), JSON.stringify({
    compilerOptions: { paths: { 'motion/local': ['./app/local.ts'] } },
  }));
  for (const [name, source] of Object.entries(files)) {
    await writeFile(resolve(root, 'app', name + '.ts'), source + "\nthrow new Error('Do not execute app code');");
  }
  const { diagnostics, valid } = await checkSources({ root, config, policy });
  const at = (name: string) => diagnostics.filter(d => d.file === 'app/' + name + '.ts');
  return { root, input, policy, diagnostics, valid, at };
}

test('Web Animations timing values use the motion token rules on real DOM elements', async t => {
  const { at, diagnostics } = await scan(t, {
    bad: `export {}; declare const panel: HTMLElement; declare const slow: boolean;
      panel.animate(null, 125);
      panel.animate([], { duration: slow ? 400 : 0, delay: 25, endDelay: -20, easing: 'ease-out' });
      document.querySelector('svg')?.['animate']([], 80 * 2);
      const duration = 250;
      panel.animate([], { duration });
      panel.animate([], { ...(slow ? { duration: 150 } : { duration: 0 }) });
      panel.animate([], { delay: 35, ...(slow ? { delay: 0 } : {}) });
      const rate = 'easing';
      panel.animate([], { [rate]: 'ease-in' });`,
    ok: `export {}; declare const panel: Element; declare const id: string;
      panel.animate([{transform:'translateX(48px)'},{transform:'none'}], {duration:0, delay:0, id});
      panel.animate([], 0); panel.animate([]); panel.animate([], {duration:'auto'});
      panel.animate([], { ...(id ? {duration: 99} : {}), duration: 0 });
      const player = {animate(data: number[], duration: number) {}};
      player.animate([1,2], 200);
      const event = 'panel.animate([], 180)';`,
    dynamic: `export {}; declare const panel: Element; declare const dynamicDelay: number;
      declare const ease: string; declare const options: KeyframeAnimationOptions;
      panel.animate([], {duration:dynamicDelay, easing:ease});
      panel.animate([], options);
      panel.animate([], {duration: dynamicDelay > 0 ? dynamicDelay : 120});`,
  });
  const literals = (file: string) => at(file).filter(d => d.severity === 'error' && d.rule === 'literal-token').map(d => d.source).sort();
  assert.deepEqual(literals('bad'), [
    'animation-duration:125ms', 'animation-duration:400ms', 'animation-delay:25ms',
    'animation-delay:-20ms', 'animation-timing-function:ease-out', 'animation-duration:160ms', 'animation-duration:250ms',
    'animation-duration:150ms', 'animation-delay:35ms', 'animation-timing-function:ease-in',
  ].sort(), JSON.stringify(diagnostics));
  assert.deepEqual(at('ok'), []);
  assert.deepEqual(literals('dynamic'), ['animation-duration:120ms']);
  assert.deepEqual(at('dynamic').filter(d => d.severity === 'warning').map(d => d.line).sort(), [3,4,5]);
});

test('DOM Animation completion needs review even when callback intent is unknown', async t => {
  const { at, valid } = await scan(t, {
    save: `export {}; const animation = document.body.animate([], 0);
      let saved = false;
      async function save() { await animation.finished; saved = true; }
      animation.finished.then(() => { saved = true; });
      animation.onfinish = () => { saved = true; };
      animation.addEventListener('finish', () => { saved = true; });`,
    unknown: `export {}; declare const animation: Animation | null; declare function cleanup(): void;
      animation?.['finished'].then(cleanup);
      if (animation) animation['onfinish'] = cleanup;
      const event = 'finish'; animation?.addEventListener(event, cleanup);
      async function done() { await (animation?.finished); }`,
    ok: `export {}; const animation = document.body.animate([], 0);
      animation.onfinish = null;
      animation.onfinish = animation.oncancel = null;
      animation.removeEventListener('finish', () => {});
      animation.addEventListener('cancel', () => {});
      animation.finished.then(null, () => {});
      animation.finish();
      const view = { finished: () => Promise.resolve() };
      async function done() { await view.finished(); }
      view.finished().then(() => {});
      document.body.addEventListener('finish', () => {});
      document.body.addEventListener('animationend', () => {});`,
    local: `export {}; class Animation {
        finished = Promise.resolve();
        onfinish = () => {};
        addEventListener(event: string, callback: () => void) {}
      }
      const animation = new Animation();
      async function done() { await animation.finished; }
      animation.finished.then(() => {});
      animation.onfinish = () => {};
      animation.addEventListener('finish', () => {});`,
  });
  assert.ok(valid);
  assert.deepEqual(at('ok'), []);
  assert.deepEqual(at('local'), []);
  for (const file of ['save', 'unknown']) {
    assert.deepEqual(at(file).map(d => d.line).sort(), file === 'save' ? [3,4,5,6] : [2,3,4,5]);
    for (const diagnostic of at(file)) {
      assert.equal(diagnostic.severity, 'warning');
      assert.equal(diagnostic.rule, 'unresolved');
      assert.match(diagnostic.message, /review.*animation completion/i);
      assert.match(diagnostic.suggestion, /save|approval/i);
    }
  }
});

test('engine imports request review, excluding types and locally resolved names', async t => {
  const { at, valid } = await scan(t, {
    local: 'export function animate() {}',
    use: `import { animate as move } from 'motion';
      import * as engine from 'animejs/animation';
      export {spring} from 'motion';
      const library = import('shifty');
      import ola = require('ola');
      import 'tweenjs';`,
    safe: `import type {Animation} from 'motion';
      import {type AnimationOptions} from 'animejs';
      export type {Tween} from 'shifty';
      type Config = import('motion').Config;
      import {animate} from 'motion/local';
      import * as motion from './local';
      const text = "import('motion')";
      animate(); motion.animate();`,
  });
  assert.ok(valid);
  assert.deepEqual(at('safe'), []);
  assert.deepEqual(at('use').map(d => d.line).sort(), [1,2,3,4,5,6]);
  for (const item of at('use')) {
    assert.equal(item.severity, 'warning');
    assert.equal(item.rule, 'unresolved');
    assert.match(item.message, /motion engine/i);
  }
});

test('standalone checker reports the same animation errors and warnings as the source scanner', async t => {
  const { root, input, policy, diagnostics } = await scan(t, {
    page: "import {animate} from 'motion';\ndocument.body.animate([], {duration: 100}).finished.then(() => {});",
  });
  await writeFile(resolve(root, 'ui.config.yaml'), stringify(input));
  for (const [file, source] of await renderCheckerFiles()) {
    const target = resolve(root, input.output, file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, source);
  }
  await writeFile(resolve(root, input.output, 'policy.json'), JSON.stringify({ source_policy: policy }));
  const result = spawnSync(process.execPath, ['foundation/check-ui.cjs', '--format', 'json'], {
    cwd: root, encoding: 'utf8', timeout: 60_000, env: { ...process.env, NODE_PATH: '' },
  });
  assert.equal(result.status, 1, result.stderr + result.stdout);
  assert.deepEqual(diagnostics.map(d => d.rule).sort(), ['literal-token', 'unresolved', 'unresolved']);
  assert.deepEqual(JSON.parse(result.stdout).diagnostics, JSON.parse(JSON.stringify(diagnostics)));
});
