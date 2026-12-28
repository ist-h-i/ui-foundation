// Package a fresh, editable consumer without the fixture, the repository checker
// policy or any generated output from this checkout. Never overwrite a prior copy.
import { execFileSync } from 'node:child_process';
import { copyFile, cp, mkdir, mkdtemp, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse, parseDocument } from 'yaml';

const read = file => readFile(file, 'utf8');
const json = object => JSON.stringify(object, null, 2) + '\n';
const { name, engines, devDependencies } = JSON.parse(await read('package.json'));
const lock = JSON.parse(await read('package-lock.json'));
const cli = process.env.npm_execpath;
if (!cli) throw new Error('Use npm run samples:starter to build the local package.');
const npm = (args, cwd) => execFileSync(process.execPath, [cli, ...args], { cwd, stdio: 'inherit' });
await mkdir('dist', { recursive: true });
const root = await mkdtemp('dist/sample-source-');
const dest = path => join(root, path);
const copy = path => copyFile(path, dest(path));

// The tarball goes through the same prepack checks as the library. The app
// references that file so a published build with the same version cannot win.
npm(['pack', '--silent', '--pack-destination', root], process.cwd());
const archive = name.replace(/^@/, '').replace('/', '-') + '-' + lock.version + '.tgz';
await rename(dest(archive), dest('ui-foundation.tgz'));
await mkdir(dest('scripts'));
await copy('LICENSE');
await copy('scripts/export-samples.mjs');
await copyFile('scripts/sample-source/build.mjs', dest('scripts/build.mjs'));
await copyFile('scripts/sample-source/README.md', dest('README.md'));
await cp('examples/gallery', dest('examples/gallery'), {
  recursive: true,
  filter: path => !/\.(?:png|jpg|md)$/.test(path),
});

const config = parseDocument(await read('examples/ui.config.showcase.yaml'));
const exceptions = parse(await read('examples/ui/checks/exceptions.yaml'));
config.commentBefore = ' Design settings for this sample app. Edit this file, then run npm run build.';
config.set('checks', {
  source_roots: ['examples/gallery'], tsconfig: 'tsconfig.json', approved_components: [],
  exceptions: exceptions.filter(item => item.file.startsWith('examples/gallery/')),
});
await writeFile(dest('ui.config.yaml'), config.toString({ singleQuote: true }));
const ts = JSON.parse(await read('tsconfig.json'));
ts.include = ['examples/gallery/main.ts'];
await writeFile(dest('tsconfig.json'), json(ts));

const packages = [
  '@angular/cdk', '@angular/common', '@angular/compiler', '@angular/compiler-cli',
  '@angular/core', '@angular/forms', '@angular/platform-browser', '@babel/core',
  'esbuild', 'rxjs', 'tslib', 'tsx', 'typescript', 'yaml',
];
const versions = packages.map(pkg => {
  const version = lock.packages['node_modules/' + pkg].version;
  if (devDependencies[pkg] && devDependencies[pkg] !== version) throw new Error('Outdated dependency lock for ' + pkg);
  return [pkg, version];
});
await writeFile(dest('package.json'), json({
  name: 'island-observatory', private: true, type: 'module', version: '1.0.0', engines,
  scripts: {
    build: 'ui-foundation sync && ui-foundation check && ngc -p tsconfig.json && tsx scripts/build.mjs',
    check: 'ui-foundation check',
  },
  devDependencies: { [name]: 'file:ui-foundation.tgz', ...Object.fromEntries(versions) },
}));
// Seed npm from the checkout's existing lock, then remove unused dependencies
// and record the *local* package integrity without network or lifecycle scripts.
await copy('package-lock.json');
npm(['install', '--offline', '--package-lock-only', '--ignore-scripts', '--no-fund', '--no-audit'], root);
console.log('Sample source:', root);
