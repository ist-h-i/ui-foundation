# Release notes

[Japanese](npm-beta-release-notes.ja.md)

Consumer changes through `@hiroshi.inoue/ui-foundation@0.10.1`. Original CLI/templates/Skill/generated code use the MIT License (2026 Hiroshi Inoue). Existing third-party terms apply to their assets.

## 0.10.1

- Both READMEs now show how to build a request accordion in Angular, change its design in YAML, explore six screens in three designs, give an AI coding agent project instructions and check design rules in CI.
- Component APIs and YAML formats are unchanged. [Upgrade from 0.10.0](ui-library-consumer-guide.en.md#upgrade-from-npm-0100) and run `sync` to refresh the recorded generator version and project Skill documentation.

## 0.10.0

- [ReadingPlot](ui-components.en.md#readingplot) shows evenly spaced readings as a line or bars. Select a value with buttons or a slider. Use `<ui-notification-host inline />` to place notifications in the page flow.
- The npm package now includes the three-design YAML and preview images. Run the sample app from the repository.
- If you access `PlaybackTimeline.selectedTrack` or `selection` in TypeScript, check the [type changes and upgrade steps](ui-library-consumer-guide.en.md#upgrade-from-npm-090).

## 0.9.0

- The starter now distinguishes a spacious blue `guided` profile from compact green `dense` screens. Existing YAML keeps its settings. The [gallery](https://github.com/ist-h-i/ui-foundation/tree/v0.9.0/examples/gallery) adds animated, editorial and analytical examples. Drawing, playback and board controls use the same dropdown indicator spacing.

- **CLI changes for new projects.** `init` now creates only a v2 root and files under `ui/`. Each profile has separate guidance and token overrides. Replace `init --split` in setup scripts with `init` and track the root and all referenced files together.
- **Existing projects.** Keep your v1 file or existing v2 layout. The optional [migration](ui-library-consumer-guide.en.md#split-or-restore-yaml) goes from v1 to v2 only. The CLI no longer accepts `migrate --flatten`. Restore your Git checkpoint to undo a split.
- The synced `project-context.md` focuses on design guidance. It omits token values, overrides, approvals and exceptions. Use `inspect overview` and `inspect profile <id> --context-only` for screen design. Omit the flag to include explicit overrides.
- For new screens, import Tooltip and Popover from `angular/popup` and Snackbar and notification services from `angular/notification`. Other new public entries include `angular/overlay`, `angular/drawer`, `angular/action-feedback`, `angular/notification-center` and `angular/tour`. Import `queryTable` from `angular/data-table`.
- Look up the recommended and alternative entries for each type or value in `public_exports` in the [API catalog](ui-library-api.json). Existing imports from `angular/index`, `angular/overlays` and `angular/notices` remain supported, so you can migrate one screen at a time.
- When copying from CodeBlock fails, the feedback message leaves the copy button in place for a retry.
- The checker now bundles `postcss-selector-parser` 7.1.8. If your app uses Angular CDK, check that its lockfile resolves `parse5` to 8.1.1 or later. Updating UI Foundation alone does not update the app’s dependencies.
- Back up the configuration, generated files, Skill and lockfile before upgrading. Follow the [upgrade guide](ui-library-consumer-guide.en.md#upgrade-from-npm-080) to update the CLI and any local formula, QR and barcode archives you use to 0.9.0. Review `sync --dry-run`, then run `sync`, `check` and the app build.

## 0.8.0

- Add motion, direct manipulation, parallel task status, SVG and Canvas editing, and synchronized playback where needed. Static screens can continue without playback controls.
- Back up YAML, generated output, the Skill and lockfile before upgrading. Formula, QR and barcode engines now use separate local archives. Follow the [installation guide](ui-library-consumer-guide.en.md) to prepare matching versions, then sync, bundle and test the app. The aggregate entry may also require these dependencies.

## 0.7.0

- Use named imports from `angular/dialog` and `angular/dialog-variants` or choose from 18 other new feature entry points. The checker suggests public names and paths for internal imports. Existing full-catalog imports still work.
- Use `inspect` to find component entry points and token definitions, `diff` to compare settings against the last sync, and `explain` to look up checker rules.
- Version 0.7.0 introduced optional splitting for existing v1 files. See the current [migration guide](commands.en.md) for the supported workflow and Git recovery steps.
- Save the configuration, lockfile, generated output and Skill before upgrading. After installing 0.7.0, remove only the `generated-internal-import` exceptions for newly public imports. Then run `sync --dry-run`, `sync`, `check` and the app build. If copying the checker, keep `check-ui.cjs` together with its sibling `checker/` directory. To roll back to 0.6.0, revert imports that use new entries and restore 0.6.0 together with the saved single-file configuration, lockfile, output and Skill.

## 0.6.0

- Use `presentation="standalone"` for search and selection controls in a toolbar. When switching between tables and cards, share app-owned query and page state across `DataTableView` and `DataView`. [Combining components in a screen](ui-components.en.md#combining-components-in-a-screen)
- Virtual lists retain scroll position and keyboard focus more reliably when text size changes. Notifications stack in narrow spaces. Busy buttons wrap long labels and status text.
- Cards, fields, secondary actions, popups and indicators now have optional background colors. Contrast checks include the [fallback colors](design.en.md) in each profile. If validation fails after upgrading, adjust the reported color pair to reach at least 4.5:1.
- If your app translates every message, add the four new IDs from the [message catalog](ui-message-arguments.json) — `uiFoundation.dataTableView.rowActionsForLabel` (`{label}`), `uiFoundation.dataTableView.emptyPage`, `uiFoundation.dataView.pageUnavailable`, `uiFoundation.mediaPlayer.playbackPosition`. Virtual tables now offer a menu on each row. Remove “row actions” from custom translations of the message that recommends switching to the standard table.
- Save the configuration, lockfile, generated output and Skill before upgrading. After installing 0.6.0, inspect `sync --dry-run`, run `sync` and `check`, then build your app. To roll back an upgrade from 0.5.1, restore 0.5.1 and the saved files together.

## 0.5.1

- The generated Skill keeps implementation references. Read release notes in the installed package’s `docs/` directory. After updating, `sync` removes unmodified copies of the release notes and legacy message map. If you use source keys, follow the [migration guide](ui-message-migration.en.md).

## 0.5.0

- When source checks are configured, the CLI and generated checker require local or workspace `@angular/compiler` and `typescript` packages. Pair Angular 21 with TypeScript 5.9.x or Angular 22 with 6.0.x. Install development dependencies before checking in CI. Initialization and generation do not require these packages.
- `sync` removes unchanged legacy `checker-lib/` files. Save the configuration, lockfile, output and Skill before upgrading. To roll back, restore those files together with 0.4.4.
- Feature-specific Angular entry points and separate ESM engines isolate QR, barcode and formula dependencies.

## 0.4.4

- The checker recognizes scoped Angular element directives and specific structural patterns for viewport sizes, grid bounds, visually hidden content and the standard select chevron. Run `sync` after upgrading and review exceptions that no longer match.
- CSS variable checks trace global `:root` declarations. Verified supply clears unresolved warnings. Uncertain overrides retain warnings and known invalid candidates can now fail checks. Review [declarations and uses](static-checks.en.md) when upgrading.

## 0.4.3

- Fixed false internal import warnings for public APIs on Windows. Suggested imports and source roots use `/`. The CLI and checker also accept projects at drive and UNC share roots. Run `sync` after upgrading to refresh `check-ui.cjs`.

## 0.4.2

- Fixed false `unchecked-local-component` errors and duplicate file counts for inspected sources on Windows. Run `sync` after upgrading to refresh the generated `check-ui.cjs`.

## 0.4.1

- The CLI and generated `check-ui.cjs` support Node.js 22.22.3+ within 22.x, 24.15.0+ within 24.x, and 26.x. Run `sync` after upgrading to refresh generated files and guides.

## 0.4.0

- Node.js 26.14.0 is required. We tested Angular/CDK 22.3.2 with TypeScript 6.0.3. Pin `0.3.0` if you need Node.js 24.19.0.
- The checker distinguishes Angular component ownership from template scope. Run `check` after upgrading to review diagnostics.
- If Git converted line endings in a previous checker notice, the CLI can suggest recovery when it verifies the original hash. Save the package, lockfile, YAML, generated output and Skill before upgrading. Restore these together with your previous Node.js version to roll back.

## 0.3.0

- For actions, set `emphasis` and `tone` independently or keep existing `variant` bindings. On retry buttons, `retainFocusWhileBusy` preserves the button name and keyboard focus while preventing repeated activation. Action-only routes can import from `angular/action-control`.
- Forms can show instructions before an input with `hintPosition` and set the preferred editor width with `controlCharacters`. A short required or optional marker stays together when the label wraps.
- Use the optional page, section and subheading typography roles and the separate field and section spacing. `StepNavigation` supports progress across pages while the app owns routing and drafts. The generated Skill includes guidance on choosing components and arranging a screen.
- The source checker accepts intrinsic basis keywords such as `max-content` in the `flex` shorthand. Fixed lengths still require semantic tokens or a justified exception.
- The command palette leaves room for the error text and the selected command name on narrow screens with enlarged text, so users can read the error before retrying.

When upgrading from 0.2.0, save the package, lockfile, YAML, generated output and Skill together. If you track generated files in Git, preserve their exact bytes using the attribute rules in the guide. Remove scoped checker exceptions for a now-public action import or an intrinsic flex basis that no longer produces a diagnostic. Run `sync --dry-run`, `sync`, `check`, then build and test your app. To roll back, restore the saved files together, including any removed exceptions. Use `npm ls @hiroshi.inoue/ui-foundation` to check the installed package and `tool_version` in the generated `manifest.json` to check which version last synchronized the files. [Consumer guide](ui-library-consumer-guide.en.md) · [Upgrade and recovery](npm-beta-readiness.en.md)

## 0.2.0

- Import `Stack` and other layout components from `angular/layout` and `Disclosure` from `angular/disclosure`. Both public entries work with Angular Core without CDK or specialist dependencies. [Issue #55](https://github.com/ist-h-i/ui-foundation/issues/55)
- `FormField` loads only its own built-in labels when used with native controls from `angular/core` or `angular/forms`. Existing message IDs and translation overrides still work. [Issue #54](https://github.com/ist-h-i/ui-foundation/issues/54)
- Generated icons, charts, and CodeEditor languages load less code. Apps sharing icon registrations or paint settings with native Lucide directives or providers must enable `icons.lucide_interop` in YAML and use the provider from `angular/icons/lucide`. [Icon registration and migration](ui-library-consumer-guide.en.md#register-icons)

Keep the previous package version, lockfile, YAML, generated files and Skill together as a recovery point. Install `0.2.0`, run `sync --dry-run`, `sync`, and `check`, then rebuild and verify the screens you use. [Upgrade and recovery](npm-beta-readiness.en.md#upgrade-and-recovery)

## 0.1.0

The first regular release uses Angular/CDK 22.3.0 and adds the lightweight `angular/forms` entry for text controls. The beta.6 candidate introduced this entry and updated PDF loading, virtual row behavior, form handling during text composition, and clipboard feedback.

- From `beta.4`, migrate Japanese translation keys and overrides to stable message IDs with named arguments. [Message migration and rollback](ui-message-migration.en.md)
- From `beta.4` or `beta.5`, align app dependencies with the verified versions for `0.1.0` and use `angular/forms` when your screen needs only its text controls. If your app stays on Angular 21, keep its verified package version pinned until you can move to the tested Angular version. [Application dependencies](ui-library-consumer-guide.en.md#application-dependencies)
- Save a recovery point, install the new version, and run `sync --dry-run`, `sync`, and `check`. Build the app and exercise its main interactions. [Upgrade and recovery](npm-beta-readiness.en.md#upgrade-and-recovery)

## beta.5: Breaking change to library translations

Library messages use stable IDs and typed named arguments. The runtime locale selects built-in English or Japanese. Apps can supply an external translator to override those messages and keep their own text under app ownership. The old Japanese-key dictionaries and message pipe are removed. The English `SKILL.md` is the single AI entry point.

Keep `0.1.0-beta.4` and its matching app checkpoint to continue using Japanese keys. Choose beta.5 explicitly when ready to convert the app's overrides and synchronize. Beta.5 was published under `next`. [Key mapping, upgrade and rollback](ui-message-migration.en.md)

## beta.4: English AI references and bilingual human contracts

The standard AI Skill, runtime/token reference instructions, generated-context prose and optional authoring-reference notices use English. Existing Japanese Skill entry points remain for compatibility; app-authored context and labels retain their own language. Human-facing design, full component APIs, static checks, beta recovery and Tree/Scheduler/Table/Media/Specialist/Runtime guides now have English and Japanese editions. Standard AI links select English references, including the copies in the synced Skill. This changes documentation and generated guidance, not component runtime APIs or locale selection.

After updating the package, review sync --dry-run and resync to replace copied guidance/documents. Edited/unowned generated files remain protected. Run check and app verification; rollback restores the matching saved package/lockfile/YAML/output/Skill as a unit. Original third-party legal text and corresponding-source archives are retained; the PDF source guide has a Japanese counterpart.

## beta.3: English-first UI with Japanese support

English is the primary README, CLI/component guidance and project Skill language. Japanese documentation and the Japanese Skill remain bundled. New `init` configurations select English built-in text and `en-US` formatting without a locale provider; `init --language ja` selects Japanese. Existing YAML that omits `default_language` keeps Japanese defaults after sync.

Both dictionaries are available from the generated entry point. Language switches preserve inputs and retained feedback; app-owned labels, data and backend errors stay under the app's translation system. In English dictionaries, override dynamic messages by their parameterized key (such as `{limit}件まで選択してください。`), not just a completed instance. Detailed specialist references still include Japanese prose.

Upgrade the package and lockfile, review `sync --dry-run`, sync, check, then build and test the app. To opt an existing app into English defaults, explicitly set `default_language: en` and verify app-owned translations plus date/number presentation. Time zone, native input format and tokens are unchanged. Older CLIs reject the new field; rollback restores the matching saved package, YAML, generated files and Skill together.

The release lockfile uses Zod 4.6.7 within Angular Forms' supported range to address the known oversized-collection memory exhaustion advisory affecting versions before 4.6.6. Consuming apps manage their own dependency lockfiles and should select a patched transitive Zod version.

## beta.2 changes

- npm `docs/` and generated Skill `references/docs/` contain consumer documentation: installation, CLI, component catalog, API, configuration, static checks, upgrade/recovery.
- Development plans, ADRs, requirement matrices and audit/verification history remain in the authoring repository. Consumer feature limits and license/notice/corresponding-source delivery obligations remain documented in the package.
- README/usage installation examples, document placement/update instructions and explicit AI Skill-loading steps were updated. YAML schema_version=1 and component APIs were retained.

## Upgrading from beta.1

Save old CLI version, lockfile, YAML, generated output and Skill together before updating the CLI to beta.2. npm updates alone do not update copied output/documents.

Review `sync --dry-run` then resync. Former beta.1-owned developer documents/ADRs/requirement matrices retire. Manually edited owned files stop synchronization rather than being silently deleted. Save needed additions outside generated regions and verify ownership/file correspondence before resync. Unowned-file adoption and forced overwrite are unsupported.

After resync, run check, app typecheck/build and key interactions. Manage YAML/output/Skill/app changes together rather than partially copying generated files. Follow the [asset guide](ui-library-consumer-guide.en.md#css-and-distribution-assets) for third-party notices, workers and PDF source kit.

## Rollback and limits

Restore the saved CLI and matching lockfile/YAML/output/Skill to the same recovery point, then run its check and app verification. Do not mix manifests or claim recovery by adopting/deleting unowned files. Follow [interruption recovery](npm-beta-readiness.en.md#concurrent-execution-and-interruption) for retained markers.

The full `angular/index.ts` entry includes specialist components and requires the listed engines. Verify your app's browsers, persistence, and undo behavior with its own deployment. [Application dependencies](ui-library-consumer-guide.en.md#application-dependencies)
