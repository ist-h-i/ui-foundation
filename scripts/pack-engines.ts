// Local, separately installable browser assets. No install hooks or downloads.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundleEngines, engineEntries } from '../src/browser-engines.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const destination = resolve(process.argv[2] ?? 'dist/optional');
const metadata = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const { files, outputs } = await bundleEngines();
const sha256 = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
await mkdir(destination, { recursive: true });
for (const [entry, engine] of Object.entries(engineEntries)) {
  const name = metadata.name + '-' + entry;
  const path = 'engines/' + engine + '.mjs';
  const output = outputs[path];
  if (!output || output.imports.length) throw new Error('Expected standalone module ' + path);
  const modules = new Set<string>();
  for (const input of Object.keys(output.inputs)) {
    if (input === 'templates/angular/' + path) continue;
    const match = input.match(/^(.*\bnode_modules\/(?:@[^/]+\/)?[^/]+)\//);
    if (!match) throw new Error('Unattributed input ' + input);
    modules.add(match[1]);
  }
  const notices = [];
  for (const directory of [...modules].sort()) {
    const pkg = join(root, directory);
    const { name, version } = JSON.parse(await readFile(join(pkg, 'package.json'), 'utf8'));
    const licenses = (await readdir(pkg)).filter(file => /licen[cs]e|copying|notice|third[-_]?party/i.test(file)).sort();
    if (!licenses.length) throw new Error('Missing license for ' + directory);
    for (const file of licenses) {
      const bytes = await readFile(join(pkg, file));
      notices.push(Buffer.from(`${name}@${version} ${file} SHA-256 ${sha256(bytes)}\n`), bytes, Buffer.from('\n\n'));
    }
  }
  if (entry === 'spreadsheet') {
    // The parser also incorporates work with its own attribution, not
    // present in the npm package's top-level license.
    const separator = '='.repeat(72) + '\n';
    const inventory = await readFile(join(root, 'assets/third-party/THIRD-PARTY-NOTICES.txt'), 'utf8');
    const sections = inventory.split(separator).filter(section =>
      section.split('\n', 1)[0].includes('embedded in fast-formula-parser@'));
    if (sections.length !== 3) throw new Error('Check formula parser attributions before packing');
    for (const section of sections) {
      const content = section.split('-'.repeat(72) + '\n')[1];
      if (!content?.endsWith('\n\n') || sha256(Buffer.from(content.slice(0, -2))) !== section.match(/Original file SHA256: (\w+)/)?.[1])
        throw new Error('Changed original text in ' + section.split('\n', 1)[0]);
      notices.push(Buffer.from(separator + section));
    }
  }
  const dir = await mkdtemp(join(destination, 'pack-'));
  try {
    await writeFile(join(dir, 'package.json'), JSON.stringify({
      name, version: metadata.version, private: true, type: 'module',
      exports: { ['./' + metadata.version]: './engine.mjs' },
      license: 'SEE LICENSE IN THIRD-PARTY-NOTICES.txt',
    }, null, 2) + '\n');
    await writeFile(join(dir, 'engine.mjs'), files[path]);
    await writeFile(join(dir, 'THIRD-PARTY-NOTICES.txt'), Buffer.concat(notices));
    const [pack] = JSON.parse(execFileSync('npm', ['pack', '--json', '--offline', '--ignore-scripts',
      '--pack-destination', destination], { cwd: dir, encoding: 'utf8' }));
    const bytes = await readFile(join(destination, pack.filename));
    console.log(JSON.stringify({ entry, name, filename: pack.filename, sha256: sha256(bytes), size: bytes.length }));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
