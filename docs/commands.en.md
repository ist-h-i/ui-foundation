# CLI reference

[English](commands.en.md) · [日本語](commands.ja.md)

Run the installed CLI from the consuming app's root, where its YAML and source directories live. It uses the current directory and does not search parent directories. See the [integration guide](ui-library-consumer-guide.en.md) for dependencies and assets.

```text
ui-foundation init [--config ui.config.yaml] [--language en|ja]
ui-foundation migrate --split [--dry-run] [--config ui.config.yaml]
ui-foundation sync [--config ui.config.yaml] [--dry-run] [--from-output previous/path]
ui-foundation check [--config ui.config.yaml] [--format text|json] [--require-source-checks] [--baseline PATH]
ui-foundation inspect overview [--config ui.config.yaml] [--format text|json]
ui-foundation inspect profile <id> [--context-only] [--config ui.config.yaml] [--format text|json]
ui-foundation inspect <component|token|primitive> <name> [--config ui.config.yaml] [--format text|json]
ui-foundation diff [--config ui.config.yaml] [--format text|json]
ui-foundation explain generated-internal-import [--format text|json]
ui-foundation --help
ui-foundation -h
```

Use `./node_modules/.bin/ui-foundation` to select the installed version. With no arguments, the CLI prints usage and exits successfully without reading configuration.

| Option | Commands | Meaning |
| --- | --- | --- |
| `--config PATH` | All except `explain` | Project-relative YAML path; defaults to `ui.config.yaml` |
| `--language en\|ja` | `init` | Starter prose and generated default language; defaults to English. Writes YAML `default_language` |
| `--split` | `migrate` | Required. Split an existing v1 file |
| `--context-only` | `inspect profile` | Omit role overrides from the result |
| `--dry-run` | `sync`, `migrate` | Validate and print planned changes without writing generated files; still acquires the sync lock |
| `--from-output PATH` | `sync` | Explicit previous output for legacy v1 migration without an ownership registry |
| `--format text\|json` | `check`, `inspect`, `diff`, `explain` | Output format; defaults to text |
| `--require-source-checks` | `check` | Fail if source checks are missing from the configuration |
| `--baseline PATH` | `check` | Compare with a reviewed source report at a project-relative JSON path |
| `--help`, `-h` | Standalone | Print usage |

Place options after the command and separate their values with spaces. Duplicate, unknown, unsupported or incomplete options fail with exit code 1. There is no `--config=...`, `sync --help`, `--force`, `--root` or `--version` option in the main CLI.

## Inspect settings and preview their effects

These commands are read-only. Put options after the subject and name. Use `--format json` for one compact JSON object. By default the result is indented. Use the same `--config` as sync.

| Command | Result |
| --- | --- |
| `ui-foundation inspect overview` | Product goals, constraints, output path, profile choices and check counts |
| `ui-foundation inspect profile dense --context-only` | Profile ID, label, audience, usage, goals, constraints, guidance, default status and source location |
| `ui-foundation inspect profile dense` | Audience, guidance and explicit overrides for this profile |
| `ui-foundation inspect token color.action` | CSS and Tailwind variables, primitive name, value and source location in each profile |
| `ui-foundation inspect primitive blue` | Effective roles per profile, including optional role fallbacks |
| `ui-foundation inspect component Dialog` | Installed public entry relative to the project root, dependency tier, selector and directly declared bindings |
| `ui-foundation explain generated-internal-import` | Why this rule fires and how to choose a named public import |
| `ui-foundation diff --format json` | Changed settings, check sections, primitives, profiles and effective roles since the last sync |

Run `diff` after editing YAML and before `sync`. It compares the validated result against the previous owned `resolved.json` and verifies that snapshot against the manifest. It reports a reference change even if the value is identical. Missing or modified snapshots cause an error. A move between source files with identical effective settings produces no configuration differences. Review the source diff for comments, approvals and exception reasons. Run `check` separately for generated drift and configured application sources.

The component query reads the installed template inventory. Adjust the entry to the importing file and sync the same version. Check inherited inputs, aliases and runtime dependencies with the [component guide](ui-components.en.md) and an application build. See the [file layout](design.en.md#split-configuration) for the paths used by `init`.

## Split an existing configuration

Save the current version in Git. After upgrading, sync the original v1 file to refresh the checker. Review each dry run and resolve errors before continuing. For a root named `ui.config.yml`, use the following commands.

```sh
ui-foundation sync --dry-run --config ui.config.yml
ui-foundation sync --config ui.config.yml
ui-foundation check --config ui.config.yml
ui-foundation migrate --split --dry-run --config ui.config.yml
ui-foundation migrate --split --config ui.config.yml
ui-foundation diff --config ui.config.yml --format json
ui-foundation check --config ui.config.yml
```

Migration writes v2 files under `ui/` beside the root, matching its extension. It leaves existing v2 inputs and generated files untouched. It uses the sync lock, compares the validated input and every resolved profile in a temporary workspace, and writes the root last. Conflicting destination files stop migration. Comments are retained, but formatting and comment positions may change.

Expect `changed: false` from `diff` and unchanged check results. Investigate differences before another sync. Track all referenced files with the root. To roll back, restore the matching configuration, package and lockfile, generated files and Skill from Git.

Avoid editing settings during migration. The command briefly moves the root to `.ui-migrate-<id>.previous` in the same directory, verifies its contents again and installs the new root. The root path is briefly absent. If another save prevents restoration, the command keeps both files and the lock. Confirm the writer has stopped, preserve the backup, current settings, source files and lock, then restore a consistent set of files.

## Initialize

```sh
./node_modules/.bin/ui-foundation init
# Or start with Japanese context and profile guidance:
./node_modules/.bin/ui-foundation init --language ja --config config/ui.config.yaml
```

`init` creates a v2 root and the referenced files under `ui/` next to it. It prints each created path and refuses to overwrite the root or conflicting files. The starter sets `default_language: en` or `ja`, selects `src` for checking, and starts with empty approval and exception lists. Edit context, profiles, tokens and check roots for your app before sync. Existing YAML prose is preserved during sync; it is not machine-translated. Older configurations without `default_language` retain Japanese component defaults. Set the field explicitly and resync to migrate; app-owned translations and formatting still need verification.

## Synchronize

The generated `angular/engines/` directory contains adapters and declarations for QR codes, barcodes and spreadsheet formulas. Install the matching [optional engine](ui-library-consumer-guide.en.md#specialist-dependencies-by-entry-point) for each feature used. Copy this directory alongside the compiler output if you bundle `ngc` output separately. Include generated and selected archive notices in your distribution.

```sh
./node_modules/.bin/ui-foundation sync --dry-run
./node_modules/.bin/ui-foundation sync
```

Validates YAML and creates tokens, Tailwind theme, Angular sources, profiles, policy, checker, notices, manifest and the project Skill. Reports `create`, `update` and `delete` paths. An empty plan reports that generation is current. The Skill always lives at `.agents/skills/project-ui/` even when YAML `output` changes.

Sync protects manually edited or unowned files. Move custom code outside managed directories. Restore the matching generated files from version control before retrying; do not change hashes to adopt manual edits.

To move output, change YAML `output`, inspect the dry run and update app-owned imports/scripts. The ownership registry identifies the old directory. A legacy v1 project without that registry must sync once at the old path or explicitly pass `--from-output previous/path`. The option cannot override an existing registry, adopt an arbitrary directory or bypass conflicts. Case-only output renames require an intermediate name.

Paths must remain inside the app. Absolute paths, `.`/`..` segments, backslashes, `.git`, `node_modules`, symlinks in managed paths and output overlapping the Skill directory are rejected.

### Interrupted sync

Run only one sync or dry run in an app root at a time. An existing `.ui-foundation-sync.lock` blocks another run before configuration/output changes. Normal completion and successful rollback remove only the current run's lock. Force termination or failed recovery may leave it behind.

The lock records intended paths and before/after hashes, not file backups. Confirm the writer stopped, verify lock identity and compare files with a saved Git/backup state. Restore matching YAML, output, Skill and manifest together before explicitly moving the lock aside. Do not remove a lock based only on its age or PID. Multi-file updates are not atomic across forced process termination. [Detailed recovery contract](npm-beta-readiness.en.md)

## Check

```sh
./node_modules/.bin/ui-foundation check
./node_modules/.bin/ui-foundation check --format json
```

Reads the source YAML, expected generated files from the installed version, current output/Skill and configured app sources. Checks validation, missing/changed/unowned files and supported static source rules. It does not write these files or acquire the sync lock.

Text output writes generation differences to stderr as `Missing:`, `Changed:` or `Unowned:`. If generation matches, stdout includes `Configuration and generated files match.` followed by source diagnostics and totals. Always read the source result as well.

JSON output is one object on stdout:

| Field | Meaning |
| --- | --- |
| `valid` | Combined generation and source validity |
| `differences` | Missing, changed or unowned generated paths |
| `source` | Source status, validity, file/check counts, diagnostics and exceptions |

Diagnostics include location, rule, severity, message, suggestion and source. Argument/configuration failures instead return `{"valid":false,"error":"..."}`. Automation must inspect the exit code and error field as well as validity.

| Result | Exit code |
| --- | --- |
| Matching generation and no source errors | 0; source status may be `passed` or `warnings` |
| Warnings only | 0; unverified behavior remains |
| YAML has no `checks` | Source is `not_configured`. Exit 1 with `--require-source-checks` or `--baseline`; otherwise exit 0 if generation matches. |
| Generation mismatch, source errors, invalid config, missing sources or parse/read failure | 1 |
| Invalid command/options or another exception | 1 |

`NOT_CONFIGURED` means source checking was not performed. For split checks, set `source_roots` in the file referenced by `sources.checks.policy` (initially `ui/checks/policy.yaml`). In a single file, set `checks.source_roots`. Run `sync` and `check` after editing. Empty or nonexistent configured roots fail. Inspect uncovered projects, internal imports and uncertain runtime findings individually. A reviewed full JSON report can be used via `--baseline <project-relative-path>` to enforce new violations while tracking existing ones. Static success does not certify runtime behavior, business correctness, visual quality, accessibility as a whole or user understanding. [Detailed check contract](static-checks.en.md)

## Standalone generated checker

When source checks are enabled, the CLI and generated checker load `@angular/compiler` 22.x with `typescript` 6.0.x (or 21.x with 5.9.x) from the app or a parent workspace. Install the app’s development dependencies in CI before checking sources.

Read the start of `check-ui.cjs` for an overview. The entry point requires the adjacent `checker/` directory. Run `sync` after upgrades and keep the entire generated directory together, including `policy.json` and notices. Exclude both `check-ui.cjs` and `checker/` from browser bundles.

```sh
node .ui/generated/check-ui.cjs --config ui.config.yaml --format json
```

This checker takes no subcommand. It additionally accepts `--root PATH` (absolute or relative; defaults to the current directory), plus `--config`, `--format`, `--require-source-checks`, `--baseline` and standalone `--help`/`-h`. It validates YAML/policy agreement and checks sources. It does not replace the main CLI's full output and Skill consistency check. JSON success is the source result itself; exceptions return `{valid:false,status:"failed",error}`. Resync with the corresponding installed CLI when policy is missing, invalid or stale.

## Recovery

| Symptom | Action |
| --- | --- |
| `EEXIST` during init | Inspect and use the existing configuration; back it up before replacing it |
| `ENOENT` | Check the app root, config path and actual source files |
| Unsafe path or symlink | Use real project-relative paths outside protected directories |
| Edited/unowned generated file | Preserve the change, establish ownership and move custom code outside managed output |
| Invalid manifest or ownership | Restore YAML/output/Skill/manifest from the same saved state |
| Lock exists | Follow the interrupted-sync checks above |
| Missing/changed output or policy | Confirm the CLI version, review dry run and sync |
| Missing sources or parse failure | Correct source roots, syntax and any `checks.tsconfig` |

Before upgrading, save the package version, lockfile, YAML, output and Skill together. Installing a newer package alone does not update copied sources. Review the dry run, sync, check, then run the app's build and interaction tests. Roll back the complete saved state if necessary.
