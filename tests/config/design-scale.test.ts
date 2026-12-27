import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import test from 'node:test';
import { readConfigFile, resolveConfig } from '../../src/config.ts';

test('all shipped examples share one spacing scale and distinguish groups at every density', async () => {
  const scale = new Set(['8px', '12px', '16px', '24px', '32px']);
  for (const name of ['repository', 'gallery', 'example', 'example.en']) {
    const config = await readConfigFile(process.cwd(), resolve(`examples/ui.config.${name}.yaml`));
    for (const [id, profile] of Object.entries(resolveConfig(config).profiles)) {
      const roles = profile.semantic;
      for (const [role, token] of Object.entries(roles)) {
        if (role.startsWith('space.')) assert.ok(scale.has(String(token.value)), `${name} / ${id} / ${role}: ${token.value}`);
      }
      const [control, field, section] = ['control-gap', 'field', 'section']
        .map(role => parseFloat(String(roles[`space.${role}`].value)));
      assert.ok(control < field && field < section, `${name} / ${id}: ${control} < ${field} < ${section}`);
    }
  }
});
