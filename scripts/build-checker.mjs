import { build } from 'esbuild';
import { isBuiltin } from 'node:module';
import { posix, resolve } from 'node:path';
import { compilerPlugin } from './compiler-plugin.mjs';

const overview = `/*
 * Generated UI source checker. Run from your app: node <output>/check-ui.cjs --help
 * This command validates YAML against policy.json and checks configured source files.
 * Use ui-foundation check for the full generated-file comparison.
 *
 * checker/config.cjs and policy.cjs validate settings and build the expected policy.
 * runtime.cjs loads the project's compilers before scanner.cjs inspects Angular code.
 * application.cjs handles coverage and baselines, styles.cjs checks CSS and classes,
 * i18n.cjs checks messages, and report.cjs formats diagnostics.
 * checker/vendor/ contains bundled dependencies. See CHECKER-NOTICE.txt.
 *
 * Keep the generated directory together. Run sync to update it. For normal UI work,
 * use the diagnostics and app configuration. No need to read the bundled modules.
 */`;

// Keep stable paths in manifests and diffs. The CLI and standalone checker share
// the same runtime instance, including the compilers selected for this project.
const entries = {
  'check-ui.cjs': 'src/check/entry.ts',
  'checker/config.cjs': 'src/config.ts',
  'checker/policy.cjs': 'src/check/policy.ts',
  'checker/runtime.cjs': 'src/check/runtime.ts',
  'checker/scanner.cjs': 'src/check/scanner.ts',
  'checker/application.cjs': 'src/check/application.ts',
  'checker/styles.cjs': 'src/check/styles.ts',
  'checker/i18n.cjs': 'src/check/i18n.ts',
  'checker/report.cjs': 'src/check/report.ts',
  'checker/vendor/yaml.cjs': 'yaml',
  'checker/vendor/tailwindcss.cjs': 'tailwindcss',
  'checker/vendor/postcss.cjs': 'css-parsers',
  'checker/vendor/postcss-selector-parser.cjs': 'postcss-selector-parser',
  'checker/vendor/postcss-value-parser.cjs': 'postcss-value-parser',
};

export async function buildChecker(root) {
  const outputs = new Map(Object.entries(entries).map(([file, source]) =>
    [source.startsWith('src/') ? resolve(root, source) : source, file]));
  const packages = new Set();
  const files = new Map();
  for (const [file, source] of Object.entries(entries)) {
    // esbuild's automatic splitting uses ESM. Keep the existing CommonJS API
    // and defer scanner loading until runtime has installed the compiler adapters.
    const linkModules = {
      name: 'checker-modules',
      setup(builder) {
        // SCSS subclasses PostCSS internals. Bundle both once so they share
        // the same parser classes, even when used by different check modules.
        if (source !== 'css-parsers') {
          builder.onResolve({ filter: /^postcss(-scss)?$/ }, ({ path }) => ({ path, namespace: 'css-parser' }));
          builder.onLoad({ filter: /.*/, namespace: 'css-parser' }, ({ path }) => ({
            contents: `module.exports = require('css-parsers')[${JSON.stringify(path)}]`,
          }));
        }
        builder.onResolve({ filter: /.*/ }, args => {
          if (args.kind === 'entry-point') return;
          const target = outputs.get(args.path.startsWith('.') ? resolve(args.resolveDir, args.path) : args.path);
          if (target && target !== file) {
            return { path: './' + posix.relative(posix.dirname(file), target), external: true };
          }
        });
      },
    };
    const entry = file === 'check-ui.cjs';
    const result = await build({
      // Keep node_modules/ paths in the notice inventory when a consumer links its dependencies.
      absWorkingDir: root, bundle: true, preserveSymlinks: true, plugins: [linkModules, compilerPlugin],
      ...(source === 'css-parsers' ? { stdin: {
        resolveDir: root, contents: `module.exports = { postcss: require('postcss'), 'postcss-scss': require('postcss-scss') };`,
      } } : { entryPoints: [source] }),
      platform: 'node', target: 'node22', format: 'cjs', minify: !entry, lineLimit: 160,
      banner: entry ? { js: overview } : undefined,
      // Some dependencies include third-party notices only in the bundled source.
      write: false, metafile: true, legalComments: 'inline', logLevel: 'silent',
    });
    if (result.warnings.length) throw new Error(result.warnings.map(warning => warning.text).join('\n'));
    for (const item of Object.values(result.metafile.outputs)[0].imports) {
      if (item.external && !isBuiltin(item.path) && !Object.hasOwn(entries, posix.join(posix.dirname(file), item.path))) {
        throw new Error(`Unexpected checker dependency in ${file}: ${item.path}`);
      }
    }
    for (const input of Object.keys(result.metafile.inputs)) {
      if (input.startsWith('node_modules/')) {
        packages.add(input.split('/').slice(1, input.startsWith('node_modules/@') ? 3 : 2).join('/'));
      }
    }
    files.set(file, result.outputFiles[0].text);
  }
  return { files, packages: [...packages].sort() };
}
