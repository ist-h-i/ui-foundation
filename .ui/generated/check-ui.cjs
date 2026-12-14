/*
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
 */
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/check/entry.ts
var entry_exports = {};
__export(entry_exports, {
  checkSources: () => import_runtime.checkSources
});
module.exports = __toCommonJS(entry_exports);
var import_promises = require("node:fs/promises");
var import_node_path2 = require("node:path");

// src/project-path.ts
var import_node_path = require("node:path");
function isProjectChild(root, path, separator = import_node_path.sep) {
  return path !== root && path.startsWith(root.endsWith(separator) ? root : root + separator);
}

// src/check/entry.ts
var import_config = require("./checker/config.cjs");

// src/check/canonical.ts
var import_node_crypto = require("node:crypto");
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b, "en")).map(([key, item]) => [key, canonical(item)]));
  }
  return value;
}
function stableJSON(value) {
  return JSON.stringify(canonical(value), null, 2) + "\n";
}
function configurationHash(value) {
  return (0, import_node_crypto.createHash)("sha256").update(stableJSON(value)).digest("hex");
}

// src/check/entry.ts
var import_policy = require("./checker/policy.cjs");
var import_runtime = require("./checker/runtime.cjs");
var import_report = require("./checker/report.cjs");
async function safePath(root, name) {
  if (!name || (0, import_node_path2.isAbsolute)(name) || /[\\\u0000-\u001f]/.test(name) || name.split("/").some((part) => !part || part === "." || part === ".." ||
  [".git", "node_modules"].includes(part.toLowerCase()))) throw new Error(`Unsafe project-relative path: ${name}`);
  let path = root;
  for (const part of name.split("/")) {
    path = (0, import_node_path2.resolve)(path, part);
    if ((await (0, import_promises.lstat)(path)).isSymbolicLink()) throw new Error(`Symlink is not a check input: ${name}`);
  }
  if (!isProjectChild(root, path)) throw new Error(`Path is outside the project: ${name}`);
  return path;
}
async function main(args) {
  let root = process.cwd(), configPath = "ui.config.yaml", json = false;
  const seen = /* @__PURE__ */ new Set();
  const sourceMode = {};
  for (let index = 0; index < args.length; index++) {
    const flag = args[index];
    if (seen.has(flag)) throw new Error(`Duplicate option: ${flag}`);
    seen.add(flag);
    if (flag === "--help" || flag === "-h") {
      console.log("Usage: node <output>/check-ui.cjs [--root project] [--config ui.config.yaml] [--format text|json] [--require-source-checks] [--baseline path]");
      return;
    }
    if (flag === "--require-source-checks") {
      sourceMode.requireSourceChecks = true;
      continue;
    }
    const value = args[++index];
    if (!value || value.startsWith("--")) throw new Error(`${flag} requires a value`);
    if (flag === "--root") root = (0, import_node_path2.resolve)(value);
    else if (flag === "--config") configPath = value;
    else if (flag === "--baseline") sourceMode.baselinePath = value;
    else if (flag === "--format" && ["json", "text"].includes(value)) json = value === "json";
    else throw new Error(`Unknown option or format: ${flag} ${value}`);
  }
  root = (0, import_node_path2.resolve)(root);
  const config = (0, import_config.resolveConfig)((0, import_config.parseConfig)(await (0, import_promises.readFile)(await safePath(root, configPath), "utf8")));
  const policyDocument = JSON.parse(await (0, import_promises.readFile)(await safePath(root, `${config.output}/policy.json`), "utf8"));
  const policy = policyDocument && typeof policyDocument === "object" && "source_policy" in policyDocument ? policyDocument.source_policy : void 0;
  const expected = (0, import_policy.createSourcePolicy)(config);
  if (!policy || policy.schema_version !== 1 || policy.configuration_hash !== configurationHash(config) || stableJSON(policy.checks) !== stableJSON(expected.checks) ||
  stableJSON(policy.semantic) !== stableJSON(expected.semantic) || !Array.isArray(policy.generated_components) || policy.generated_components.some((item) => !item ||
  typeof item.file !== "string" || !item.file.startsWith(`${config.output}/angular/`) || typeof item.name !== "string" || typeof item.selector !== "string" || ![
  "component", "directive"].includes(item.kind))) {
    throw new Error("The source check policy is missing, invalid, or out of sync with the YAML. Run ui:sync using the owning ui-foundation version.");
  }
  const report = await (0, import_runtime.checkSources)({ root, config, policy, ...sourceMode });
  if (json) console.log(JSON.stringify(report));
  else for (const line of (0, import_report.formatSourceReport)(report)) console.log(line);
  if (!report.valid) process.exitCode = 1;
}
if (require.main === module) void main(process.argv.slice(2)).catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  if (process.argv.some((arg, index, args) => arg === "--format" && args[index + 1] === "json")) console.log(JSON.stringify({ valid: false, status: "failed", error: message }));
  else console.error(message);
  process.exitCode = 1;
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  checkSources
});
