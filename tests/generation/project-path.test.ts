import assert from 'node:assert/strict';
import { posix, win32 } from 'node:path';
import { test } from 'node:test';
import { isProjectChild } from '../../src/project-path.ts';

test('resolved project children include files directly under filesystem roots', () => {
  for (const root of ['C:\\', '\\\\server\\share\\', 'C:\\app']) {
    assert.ok(isProjectChild(root, win32.resolve(root, 'ui.config.yaml'), win32.sep));
    assert.ok(isProjectChild(root, win32.resolve(root, '.ui/generated/policy.json'), win32.sep));
    assert.ok(!isProjectChild(root, root, win32.sep));
  }
  assert.ok(isProjectChild('/', '/ui.config.yaml', posix.sep));
  assert.ok(!isProjectChild('C:\\app', 'C:\\app-other\\file', win32.sep));
  assert.ok(!isProjectChild('C:\\', 'D:\\file', win32.sep));
  assert.ok(!isProjectChild('\\\\server\\share\\', '\\\\server\\share2\\file', win32.sep));
});
