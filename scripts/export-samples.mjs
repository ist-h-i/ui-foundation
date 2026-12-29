import { buildEdition } from '../examples/gallery/edition/build.mjs';
import { buildDirectory } from '../examples/gallery/directory/build.mjs';
import { transformAsync } from '@babel/core';
import linkerPlugin from '@angular/compiler-cli/linker/babel';
import { needsLinking } from '@angular/compiler-cli/linker';
import { build } from 'esbuild';
import { copyFile, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { designs } from '../examples/gallery/catalog.ts';
import { editionFile } from '../examples/gallery/static.mjs';

// The editable starter and the fixture compile the same components and copy
// the same assets. Only the source of the resolved profile values differs.
export const angularLinker = {
  name: 'angular-linker',
  setup(builder) {
    builder.onLoad({ filter: /\.mjs$/ }, async ({ path }) => {
      const source = await readFile(path, 'utf8');
      if (!needsLinking(path, source)) return;
      const linked = await transformAsync(source, {
        filename: path,
        babelrc: false,
        configFile: false,
        plugins: [linkerPlugin],
        sourceMaps: 'inline',
      });
      if (!linked?.code) throw new Error(`Angular linker did not produce code for ${path}`);
      return { contents: linked.code, loader: 'js' };
    });
  },
};

// Replace the owned artwork directory. A renamed image must not linger in
// either build/site or the folder handed to a reader after a rebuild.
async function copyArtwork(source, destination) {
  await rm(destination, { recursive: true, force: true });
  await cp(source, destination, { recursive: true });
}

export async function renderSamples(fixture, output, tokens, download) {
  await writeFile(join(fixture, 'gallery-tokens.css'), tokens);
  await copyFile('examples/gallery/index.html', join(fixture, 'gallery.html'));
  await copyArtwork('examples/gallery/art', join(fixture, 'assets/observatory'));
  await copyFile('.ui/generated/angular/styles.css', join(fixture, 'gallery-controls.css'));
  await copyFile('.ui/generated/angular/composition.css', join(fixture, 'gallery-composition.css'));
  await copyFile('examples/gallery/layout.css', join(fixture, 'gallery-layout.css'));
  await buildEdition(fixture);
  await buildDirectory(fixture, download);
  await exportSamples(fixture, output);
}

// Ship only the sample entry and its local art. The fixture also contains
// unrelated test surfaces, workers and API endpoints which need a server.
export async function exportSamples(fixture, output) {
  await mkdir(output, { recursive: true });
  const from = file => join(fixture, file);
  const to = file => join(output, file);
  const editions = designs.flatMap(({ id }) => ['ja', 'en'].map(lang => editionFile(id, lang)));
  for (const file of [
    ...editions, 'journal.css', 'samples.html', 'samples-en.html', 'samples.css',
    'gallery-tokens.css', 'gallery-controls.css', 'gallery-composition.css', 'gallery-layout.css',
    'ui.config.showcase.yaml',
  ]) await copyFile(from(file), to(file));
  await copyFile(from('samples.html'), to('index.html'));
  await copyArtwork(from('assets/observatory'), to('assets/observatory'));

  // Module imports from file: are blocked by default in several browsers.
  // Rebundle the already linked gallery and keep deferred execution.
  const html = await readFile(from('gallery.html'), 'utf8');
  const tag = '<script type="module" src="gallery.js"></script>';
  if (!html.includes(tag)) throw new Error('Cannot identify the gallery entry for local viewing.');
  await build({
    entryPoints: [from('gallery.js')], outfile: to('gallery.js'),
    bundle: true, format: 'iife', target: 'es2022', minify: true, legalComments: 'inline',
  });
  await writeFile(to('gallery.html'), html.replace(tag, '<script defer src="gallery.js"></script>'));
  await copyFile('LICENSE', to('LICENSE.txt'));
  const notices = [];
  for (const file of [
    '@angular/core/LICENSE', '@angular/common/LICENSE', '@angular/platform-browser/LICENSE',
    '@angular/forms/LICENSE', '@angular/cdk/LICENSE', 'rxjs/LICENSE.txt',
    'tslib/LICENSE.txt', 'tslib/CopyrightNotice.txt',
  ]) {
    const notice = await readFile(join('node_modules', file), 'utf8');
    notices.push(`=== ${file} ===\n\n${notice}`);
  }
  await writeFile(to('THIRD-PARTY.txt'), notices.join('\n\n'));
}
