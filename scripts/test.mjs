// npm puts the local tools on PATH and supplies the exact CLI that launched us.
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import {dirname, resolve} from 'node:path';

const require = createRequire(import.meta.url);
const compiler = require.resolve('@angular/compiler-cli/package.json');
const ngc = resolve(dirname(compiler), require(compiler).bin.ngc);

const started = performance.now();
async function run(command, ...args) {
  const label = [command === process.env.npm_execpath ? 'npm' : command, ...args].join(' ');
  const start = performance.now();
  console.log(`[npm test] start ${label}`);
  const code = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [command, ...args], {stdio: 'inherit'});
    child.once('error', reject);
    child.once('exit', (status, signal) => {
      if (signal) reject(new Error(`${label} terminated by ${signal}`));
      else resolve(status);
    });
  });
  console.log(`[npm test] ${label} exited ${code} in ${((performance.now() - start) / 1000).toFixed(1)}s`);
  if (code !== 0) throw new Error(`${label} failed`);
}

const npm = (script, ...args) => run(process.env.npm_execpath, 'run', script, ...args);

async function browser() {
  await npm('ui:check:warnings');
  await run(ngc, '-p', 'tsconfig.json');
  await npm('bundle:fixture');
  // Keep Playwright cleanup separate from the SVG evidence in test-results.
  await run(require.resolve('@playwright/test/cli'), 'test', '--trace=off', '--output=test-results/chromium');
}

// Keep memory-intensive Node suites serial. SVG builds an isolated application.
// Only the browser branch writes the fixture bundle and serves it.
async function verification() {
  await npm('typecheck:tests');
  await npm('test:config');
  await npm('test:model');
  await npm('test:generation');
  await npm('test:package');
  await npm('test:static');
  await npm('test:svg-paint', ...process.argv.slice(2));
}

const results = await Promise.allSettled([browser(), verification()]);
console.log(`[npm test] elapsed ${((performance.now() - started) / 1000).toFixed(1)}s`);
for (const result of results) {
  if (result.status === 'rejected') {
    console.error(result.reason);
    process.exitCode = 1;
  }
}
