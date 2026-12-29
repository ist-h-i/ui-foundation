import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { parseDocument } from 'yaml';
import { angularLinker, renderSamples } from './export-samples.mjs';

const workspace = 'build/site';
await mkdir(workspace, { recursive: true });
await build({
  entryPoints: { gallery: 'build/compiled/examples/gallery/main.js' },
  outdir: workspace, bundle: true, format: 'esm', target: 'es2022', minify: true,
  plugins: [angularLinker],
});

// Download the design without carrying this sample app's check exceptions
// or source paths into another project.
const download = 'build/ui.config.showcase.yaml';
const settings = parseDocument(await readFile('ui.config.yaml', 'utf8'));
settings.commentBefore = ' Design settings for a new project.';
settings.set('checks', { source_roots: ['src'], approved_components: [], exceptions: [] });
await writeFile(download, settings.toString({ singleQuote: true }));
await renderSamples(workspace, 'dist', await readFile('.ui/generated/tokens.css'), download);
console.log('Open dist/index.html');
