import assert from 'node:assert/strict';
import path, { posix, win32 } from 'node:path';
import { test } from 'node:test';
import { childPath } from '../../scripts/package-verification/package-paths.mjs';

for (const [name, api, root] of [['native', path, path.resolve('public')], ['Windows', win32, 'C:/consumer/public'], ['POSIX', posix, '/consumer/public']]) {
  test(name + ' delivery and Skill paths retain slash-separated evidence only for descendants', () => {
    for (const file of ['index.html', 'assets/sheet-formula.worker.js', 'docs/guide.ja.md', '..notes/info']) {
      assert.equal(childPath(root, api.resolve(root, file), api), file);
    }
    for (const outside of ['.', '..', '../outside.js', '../public-copy/index.html', 'assets/../../outside.js']) {
      assert.equal(childPath(root, api.resolve(root, outside), api), null);
    }
  });
}

test('Windows rejects a different drive or UNC share and accepts mixed separators', () => {
  assert.equal(childPath('C:/public', 'D:/public/main.js', win32), null);
  assert.equal(childPath('//host/share/public', '//host/other/public/main.js', win32), null);
  assert.equal(childPath('C:/public', 'C:\\public\\assets/main.js', win32), 'assets/main.js');
});
