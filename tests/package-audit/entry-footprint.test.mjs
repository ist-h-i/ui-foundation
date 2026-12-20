import test from 'node:test';
import assert from 'node:assert/strict';
import { inputOwner, contributions } from '../../scripts/package-verification/entry-footprint.mjs';

test('attribute third-party output once to the innermost package or embedded engine', () => {
  assert.equal(inputOwner('node_modules/echarts/node_modules/tslib/tslib.es6.js'), 'tslib');
  assert.equal(inputOwner('node_modules\\@codemirror\\state\\index.d.ts'), '@codemirror/state');
  assert.equal(inputOwner('.ui/generated/angular/engines/qrcode.d.mts'), 'embedded:qrcode');
  assert.equal(inputOwner('compiled/.ui/generated/angular/playback.js'), undefined);
  assert.deepEqual(contributions([{ inputs: {
    'main.js': { bytesInOutput: 50 },
    'node_modules/echarts/core.js': { bytesInOutput: 7 },
    'node_modules/echarts/removed.js': { bytesInOutput: 0 },
    'compiled/.ui/generated/angular/engines/qrcode.mjs': { bytesInOutput: 24 },
  } }, { inputs: { 'node_modules/echarts/extra.js': { bytesInOutput: 3 } } }]),
  { echarts: 10, 'embedded:qrcode': 24 });
});
