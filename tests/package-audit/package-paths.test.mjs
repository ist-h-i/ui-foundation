import assert from 'node:assert/strict';
import { resolve, win32 } from 'node:path';
import { test } from 'node:test';
import { childPath } from '../../scripts/package-verification/package-paths.mjs';

test('native delivery and Skill paths retain slash-separated evidence only for descendants', () => {
  const root = resolve('public');
  for (const file of ['index.html', 'assets/sheet-formula.worker.js', '..notes/info']) {
    assert.equal(childPath(root, resolve(root, file)), file);
  }
  for (const outside of ['.', '..', '../public-copy/index.html']) {
    assert.equal(childPath(root, resolve(root, outside)), null);
  }
});

test('Windows rejects a different drive or UNC share and accepts mixed separators', () => {
  assert.equal(childPath('C:/public', 'D:/public/main.js', win32), null);
  assert.equal(childPath('//host/share/public', '//host/other/public/main.js', win32), null);
  assert.equal(childPath('C:/public', 'C:\\public\\assets/main.js', win32), 'assets/main.js');
});
