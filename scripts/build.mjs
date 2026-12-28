import { angularLinker, renderSamples } from './export-samples.mjs';
import { build } from 'esbuild';
import { copyFile, cp, mkdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { readConfigFile, resolveConfig } from '../src/config.ts';
import { renderTokens } from '../src/tokens.ts';

await rm('dist/fixture-app', { recursive: true, force: true });
await cp('.ui/generated/angular/engines', 'build/compiled/.ui/generated/angular/engines', { recursive: true });
await mkdir('dist/fixture-app', { recursive: true });
await build({
  entryPoints: {
    main: 'build/compiled/tests/fixture-app/main.js',
    gallery: 'build/compiled/examples/gallery/main.js',
    'assets/sheet-formula.worker': 'build/compiled/.ui/generated/angular/sheet-formula.worker.js',
  },
  outdir: 'dist/fixture-app',
  splitting: true,
  chunkNames: 'chunks/[name]-[hash]',
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  sourcemap: true,
  plugins: [angularLinker],
});
await copyFile('tests/fixture-app/index.html', 'dist/fixture-app/index.html');
// Keep the additional profiles and their default scope out of the starter and main fixture.
const gallery = resolveConfig(await readConfigFile(process.cwd(), resolve('examples/ui.config.gallery.yaml')));
await renderSamples('dist/fixture-app', 'dist/samples', renderTokens(gallery));
await mkdir('dist/fixture-app/assets/maplibre',{recursive:true});
for(const name of ['maplibre-gl-worker.mjs','maplibre-gl-shared.mjs','maplibre-gl.css'])await copyFile('node_modules/maplibre-gl/dist/'+name,'dist/fixture-app/assets/maplibre/'+name);
await mkdir('dist/fixture-app/assets/pdf',{recursive:true});
await copyFile('node_modules/pdfjs-dist/build/pdf.worker.mjs','dist/fixture-app/assets/pdf/pdf.worker.mjs');
for(const directory of ['cmaps','standard_fonts','wasm','iccs'])await cp('node_modules/pdfjs-dist/'+directory,'dist/fixture-app/assets/pdf/'+directory,{recursive:true});
await cp('assets/media','dist/fixture-app/assets/media',{recursive:true});
await copyFile('node_modules/pdfjs-dist/LICENSE','dist/fixture-app/assets/pdf/LICENSE');
await copyFile('node_modules/maplibre-gl/LICENSE.txt','dist/fixture-app/assets/maplibre/LICENSE.txt');
await cp('assets/pdf-source','dist/fixture-app/assets/pdf/source',{recursive:true});
await cp('assets/third-party','dist/fixture-app/assets/third-party',{recursive:true});
await mkdir('dist/fixture-app/ui-foundation', { recursive: true });
await copyFile('.ui/generated/UI-FOUNDATION-LICENSE.txt', 'dist/fixture-app/ui-foundation/LICENSE.txt');
console.log('Built Angular fixture app in dist/fixture-app');
