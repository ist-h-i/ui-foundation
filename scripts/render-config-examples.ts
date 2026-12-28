import { readFile, writeFile } from 'node:fs/promises';
import { Document, isMap, parse } from 'yaml';
import { fileURLToPath } from 'node:url';
import { parseConfig, readConfigFile, type FoundationConfig, type Profile } from '../src/config.ts';

type StarterTranslation = {
  context: FoundationConfig['context'];
  profiles: Record<string, Pick<Profile, 'label' | 'context' | 'guidance'>>;
};

const readExample = (name: string) => readFile(new URL(`../examples/${name}`, import.meta.url), 'utf8');
const config = await readConfigFile(fileURLToPath(new URL('../', import.meta.url)),
  fileURLToPath(new URL('../examples/ui.config.repository.yaml', import.meta.url)));
const showcase = await readConfigFile(fileURLToPath(new URL('../', import.meta.url)),
  fileURLToPath(new URL('../examples/ui.config.gallery.yaml', import.meta.url)));
const translation: StarterTranslation = parse(await readExample('ui.config.example.en-text.yaml'));
const profileIds = Object.keys(config.profiles);
if (Object.keys(translation.profiles).length !== profileIds.length ||
    profileIds.some(id => !Object.hasOwn(translation.profiles, id))) {
  throw new Error('English starter text must cover the repository profiles.');
}

for (const [name, language, source] of [
  ['ui.config.example.yaml', 'ja', config],
  ['ui.config.example.en.yaml', 'en', config],
  ['ui.config.showcase.yaml', 'ja', showcase],
] as const) {
  // All distributed inputs are self-contained. The CLI retains its two-profile starter.
  const example = new Document({ ...source,
    checks: { source_roots: ['src'], approved_components: [], exceptions: [] },
    default_language: language,
  });
  const primitives = example.get('primitives', true);
  if (isMap(primitives)) {
    for (const { value } of primitives.items) if (isMap(value)) value.flow = true;
  }
  example.commentBefore = language === 'ja'
    ? ' 利用アプリ向けの設定例。init 後は設定の入口にある sources で編集先を確認してください。\n context/guidance は画面設計の判断材料です。CLI は文章から値を推測しません。'
    : ' Starter configuration. After init, follow the sources in your root configuration to edit each section.\n Context and guidance inform screen design. The CLI does not infer token values from prose.';
  if (source === showcase) {
    example.commentBefore = ' 光と余白・風の軌跡・版画と活字。利用先の設定例。\n 編集元は examples/ui.config.gallery.yaml とその参照先。';
  }
  if (language === 'en') {
    example.set('context', translation.context);
    for (const id of profileIds) {
      const { label, context, guidance } = translation.profiles[id];
      example.setIn(['profiles', id, 'label'], label);
      example.setIn(['profiles', id, 'context'], context);
      example.setIn(['profiles', id, 'guidance'], guidance);
    }
  }
  const output = example.toString({ singleQuote: true });
  parseConfig(output);
  const file = new URL(`../examples/${name}`, import.meta.url);
  if (process.argv.includes('--check')) {
    if (await readFile(file, 'utf8') === output) continue;
    console.error(`${name} is out of date. Run npm run config:examples.`);
    process.exitCode = 1;
  } else {
    await writeFile(file, output);
  }
}
