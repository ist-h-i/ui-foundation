import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import test from 'node:test';
import { readConfigFile, resolveConfig } from '../../src/config.ts';

test('all shipped examples share one spacing scale and distinguish groups at every density', async () => {
  const scale = new Set(['8px', '12px', '16px', '24px', '32px']);
  for (const name of ['repository', 'gallery', 'example', 'example.en', 'showcase']) {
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

test('the downloadable settings reproduce each gallery role and preserve the separate starter defaults', async () => {
  const load = async (name: string) => resolveConfig(
    await readConfigFile(process.cwd(), resolve(`examples/ui.config.${name}.yaml`)));
  const [source, sample, starter] = await Promise.all(['gallery','showcase','example'].map(load));
  assert.equal(sample.default_profile, 'coast');
  assert.deepEqual(Object.keys(sample.profiles), ['coast','flow','print']);
  assert.deepEqual(sample.profiles, source.profiles);
  assert.deepEqual(sample.primitives, source.primitives);
  assert.equal(starter.default_profile, 'guided');
  assert.deepEqual(Object.keys(starter.profiles).sort(), ['dense','guided']);
  for (const role of ['color.link','color.text','color.canvas','radius.action']) {
    assert.equal(new Set(Object.values(sample.profiles).map(profile => profile.semantic[role].value)).size, 3, role);
  }
});
