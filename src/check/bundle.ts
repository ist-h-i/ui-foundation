import { buildChecker } from '../../scripts/build-checker.mjs';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
let assets: Promise<ReadonlyMap<string, string>> | undefined;

export function renderCheckerFiles(): Promise<ReadonlyMap<string, string>> {
  return assets ??= checkerAssets();
}

async function checkerAssets(): Promise<ReadonlyMap<string, string>> {
  const { files, packages } = await buildChecker(root);
  const notices: string[] = [];
  for (const name of packages) {
    const directory = resolve(root, 'node_modules', name);
    const metadata = JSON.parse(await readFile(resolve(directory, 'package.json'), 'utf8'));
    const licenses = (await readdir(directory)).filter(file => /^(?:(?:licen[cs]e|copying)(?:[.-]|$)|notice|third[-_]?party)/i.test(file)).sort();
    if (!licenses.length) throw new Error(`Missing license text for bundled dependency: ${name}`);
    notices.push(`${name}@${metadata.version}\n${licenses.join('\n')}\n\n` + (await Promise.all(licenses.map(file => readFile(resolve(directory, file), 'utf8')))).join('\n'));
  }
  files.set('CHECKER-NOTICE.txt', 'Third-party notices for check-ui.cjs and checker/. Dependencies are bundled for Node; this is not a browser runtime asset.\n\n' + notices.join('\n\n---\n\n') + '\n');
  return files;
}
