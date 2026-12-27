import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { prepareCandidate } from './package-verification/candidate.mjs';

// Build once per invocation. Each test still verifies and installs its own copy.
const root = await mkdtemp(join(tmpdir(), 'ui-package-suite-'));
try {
  const candidate = await prepareCandidate({
    repository: process.cwd(), root,
    execute: (file, args, cwd) => execFileSync(file, args, {
      cwd, encoding: 'utf8', timeout: 120_000, maxBuffer: 16 * 1024 * 1024,
      env: { ...process.env, NODE_PATH: '', NODE_OPTIONS: '' },
    }),
  });
  console.log(`Package suite: ${candidate.origin} sha256=${candidate.sha256}`);
  const result = spawnSync(process.execPath, ['--test', '--test-concurrency=1', ...process.argv.slice(2)], {
    stdio: 'inherit',
    env: {
      ...process.env,
      UI_FOUNDATION_PACKAGE_TARBALL: candidate.tarball,
      UI_FOUNDATION_PACKAGE_SHA256: candidate.sha256,
      UI_FOUNDATION_SUITE_BUILD: candidate.origin === 'source-build' ? candidate.sha256 : '',
    },
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  await rm(root, { recursive: true, force: true });
}
