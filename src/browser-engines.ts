import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

// Keep each engine self-contained so the two canvas imports remain lazy and
// the spreadsheet parser stays in its worker. The npm CLI embeds these bytes.
export async function browserEngines(): Promise<Record<string, string>> {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const names = ['qrcode', 'jsbarcode', 'fast-formula-parser'];
  const result = await build({
    absWorkingDir: root, entryPoints: names.map(name => `templates/angular/engines/${name}.mjs`),
    bundle: true, format: 'esm', platform: 'browser', target: 'es2022',
    minify: true, keepNames: true, legalComments: 'eof', write: false, outdir: 'engines',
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
  return Object.fromEntries(result.outputFiles.map(file => {
    const name = basename(file.path);
    const notice = name === 'fast-formula-parser.mjs'
      ? '/*! UI Foundation modified Chevrotain (Apache-2.0) by removing the unreachable eval after return in toFastProperties. See THIRD-PARTY-NOTICES.txt. */\n'
      : '';
    return [`engines/${name}`, notice + file.text];
  }));
}
