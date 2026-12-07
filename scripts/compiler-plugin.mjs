// Only the checker bundle uses these adapters. The checkout uses normal imports.
export const compilerPlugin = {
  name: 'project-compilers',
  setup(builder) {
    builder.onResolve({ filter: /^(typescript|@angular\/compiler)$/ }, ({ path }) => ({ path, namespace: 'compiler' }));
    builder.onLoad({ filter: /.*/, namespace: 'compiler' }, ({ path }) => ({
      resolveDir: builder.initialOptions.absWorkingDir,
      contents: `module.exports = require('./src/check/runtime.ts').compiler(${JSON.stringify(path)})`,
    }));
    // The standalone checker reads the generated declaration list from policy.json.
    builder.onLoad({ filter: /[/\\]check[/\\]declarations\.ts$/ }, () => ({
      contents: 'export const angularDeclarations = () => [];',
    }));
  },
};
