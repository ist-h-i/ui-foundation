import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// Prepare outside the checkout-denied process. Install only into consumers
// which intentionally use the full catalog or a selected specialist.
export async function packOptionalEngines(repository, vendor, execute) {
  const packed = await execute(process.execPath, ['--import', 'tsx', 'scripts/pack-engines.ts', vendor], repository);
  const archives = {};
  for (const line of packed.trim().split('\n')) {
    const a = JSON.parse(line);
    assert.deepEqual(a.name, '@hiroshi.inoue/ui-foundation-' + a.entry);
    assert.match(a.filename, /^[\w.-]+\.tgz$/);
    assert.ok(!Object.hasOwn(archives, a.entry));
    const content = await readFile(resolve(vendor, a.filename));
    assert.equal(createHash('sha256').update(content).digest('hex'), a.sha256);
    archives[a.entry] = a;
  }
  assert.deepEqual(Object.keys(archives).sort(), ['barcode', 'qr-code', 'spreadsheet']);
  return archives;
}
