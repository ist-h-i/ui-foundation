import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

export const engineEntries = { 'qr-code': 'qrcode', barcode: 'jsbarcode', spreadsheet: 'fast-formula-parser' };

// An installed CLI only emits these imports. The application bundler resolves
// a versioned export when the corresponding canvas or worker is actually used.
export async function browserEngines(repository = false): Promise<Record<string, string>> {
  if (repository) return (await bundleEngines()).files;
  const { name, version } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  return Object.fromEntries(Object.entries(engineEntries).map(([entry, engine]) =>
    [`engines/${engine}.mjs`, `export { default } from '${name}-${entry}/${version}';\n`]));
}

// Used by the development fixture and the optional packages only.
export async function bundleEngines() {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const names = Object.values(engineEntries);
  const result = await build({
    absWorkingDir: root, entryPoints: names.map(name => `templates/angular/engines/${name}.mjs`),
    bundle: true, format: 'esm', platform: 'browser', target: 'es2022',
    minify: true, keepNames: true, legalComments: 'eof', write: false, metafile: true, outdir: 'engines',
    // Chevrotain 7 uses unreachable eval as a legacy V8 optimization hint.
    // Remove only this dead statement before re-bundling the worker as ESM.
    plugins: [{ name: 'chevrotain-dead-eval', setup(builder) {
      builder.onLoad({ filter: /[/\\]chevrotain[/\\]lib[/\\]src[/\\]utils[/\\]utils\.js$/ }, async ({ path }) => {
        const source = await readFile(path, 'utf8');
        const contents = source.replace(/return toBecomeFast;\s*(?:\/\/[^\n]*\s*|\/\* istanbul ignore next \*\/\s*)+eval\(toBecomeFast\);/, 'return toBecomeFast;');
        if (contents === source) throw new Error('Review the Chevrotain optimization hint after upgrading.');
        return { contents, loader: 'js' };
      });
    } }],
    outExtension: { '.js': '.mjs' },
  });
  const files = Object.fromEntries(result.outputFiles.map(file => {
    const name = basename(file.path);
    const notice = name === 'fast-formula-parser.mjs'
      ? '/*! UI Foundation modified Chevrotain (Apache-2.0) by removing the unreachable eval after return in toFastProperties. See THIRD-PARTY-NOTICES.txt. */\n'
      : '';
    return [`engines/${name}`, notice + file.text];
  }));
  return { files, outputs: result.metafile.outputs };
}
