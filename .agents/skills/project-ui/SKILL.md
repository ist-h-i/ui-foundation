---
name: project-ui
description: Design and implement UI for this project using its persona profiles, two-layer design tokens, generated Angular components and Tailwind theme. Use for UI changes or explicit UI configuration work.
---

# Project UI development

Use these English instructions and English references for AI-assisted UI design, implementation, and configuration. Human-facing guides provide English and Japanese editions.

## Read the app context

For screen design, run `ui-foundation inspect overview`, confirm the active profile in the app, then run `ui-foundation inspect profile <id> --context-only`. Pass the root YAML path via `--config` when needed. Identify the goal, audience, constraints, guidance and output path. If the CLI is unavailable, use the adjacent `project-context.md` from the last sync. It records the design context and `config_path`. Check for newer edits before relying on it.

Read additional material only as needed. Skip full YAML, `resolved.json`, approval lists and exception lists during routine screen design.

- Use `inspect component Dialog` (or another component or directive name) for the feature entry, selector and declared bindings. Check the installed version and sync before relying on the generated path.
- In 0.10.1, look up components, services, helpers and types by `name` in the installed API catalog's `public_exports`. Import from `angular/<entry>` using `import type` for types. Other supported paths appear in `also_from`. Distinguish names like `shape` and `provideUiIcons` by entry. The `files` list includes internal declarations. With older versions, check the shipped guide for supported entries.
- For styling, look up only the roles in use with `inspect token color.action` or another role. For design changes, trace affected roles with `inspect primitive blue` or another primitive. Use `inspect profile <id>` without the flag when you need all explicit overrides. Edit the indicated YAML sections. Keep literal values in primitives and role overrides in profile semantics.
- For diagnostic work, read the reported rule, affected code and relevant check settings. Look up only matching approvals or exceptions. Never accept new exceptions automatically.
- For changes to a previously synced configuration, review `diff --format json` before sync. Check source edits, including exception reasons and approvals, separately.

- Follow the integration steps for dependencies, assets, translations, and updates. [English consumer guide](../../../docs/ui-library-consumer-guide.en.md)
- Check token roles and generated-file ownership before changing configuration. [Design contract](../../../docs/design.en.md)
- Confirm inputs, outputs, and interaction behavior for the components you use. [Component contracts](../../../docs/ui-components.en.md) · [Public API catalog](../../../docs/ui-library-api.json)
- For advanced forms, locale scopes, RTL, and specialist components, check the runtime contracts. [Runtime integration contracts](references/ui-library-runtime.md)
- Check CLI flags and recovery procedures when changing the output location. [CLI reference](../../../docs/commands.en.md)

After sync, the generated Skill and its references are available under `.agents/skills/project-ui/` in the app.

## Migrate configuration only when requested

Keep the current format during routine work. Version 0.10.1 accepts existing v1 and v2 layouts. For new projects, `init` always creates a v2 root with separate context, token and check files. Each profile pairs `context` (label, audience, goals, constraints, usage and guidance) with `semantic` (role overrides). Resolve `sources` relative to the root YAML directory.

1. For an existing v1 file, save a Git recovery point, run `sync --dry-run`, update the checker with `sync` and run `check`. Keep the same root `--config` path throughout.
2. Run `migrate --split --dry-run`, review paths and conflicts, then run `migrate --split`. This conversion is one-way. V2 inputs stay unchanged.
3. Expect `diff --format json` to report `changed: false` and `check` to match the baseline. If either differs, stop before another sync and inspect the changes. Review and commit the root and all referenced files together. Use the Git recovery point for rollback. [Migration guide](../../../docs/ui-library-consumer-guide.en.md#split-or-restore-yaml)

## Design and synchronize

Use [one spacing scale and a content-driven grid](references/token-design.md#apply-a-single-scale-across-pages-and-components) for each page and component. Check the current project roles before adding styles.

Check [text and box size](references/component-checks.md#text-and-box-size) before styling even an empty output. Use `font-size: var(--ui-text-body)` for text. Omit unnecessary minimums or use a size role such as `min-block-size: var(--ui-size-control)` for a control. Check the CSS property against the token category.

When planning a screen, changing a workflow or selecting components, read the [screen design and component selection guide](references/screen-design.md). For a localized implementation fix, read only the relevant existing contracts and checks. Confirm that the installed version exposes the APIs used in the design.

1. Identify the user's immediate task, the information they need to decide, and the actions and recovery paths they need. Determine the expected devices and usage conditions from app context.
   Sketch the first view at a wide and narrow width. Name its [visual focus](references/screen-design.md#give-the-task-a-visual-focus) and the facts someone should see before acting. Compare the rendered views with those choices after implementing them.
2. Reuse the app's components and choose a valid profile. Apply a profile to a particular region with `data-ui-profile`. Keep focus, form input, and active requests when the profile changes.
3. Use primitive values in YAML and refer to semantic roles from application styles. Use `bg-color-action` for an action background, `text-color-on-action` for its text, and `text-size-body` for a text size. Create a separate semantic role when two uses have different meanings, even if their current values match.
4. For a design configuration change, edit the app's YAML. Review `sync --dry-run`, run `sync`, then run `check` with the installed CLI from the app root. Keep business logic in app-owned code and managed output under generator ownership.
5. If the output directory moves, consult the CLI reference and verify old and new ownership in the dry run. For a legacy v1 project without an ownership registry, sync once at the old path or supply `sync --from-output <previous-output>`. Update app imports explicitly and run a single sync at a time in the app root.

## Implement the interaction

For a review queue, parallel work, editing during playback, measurements or chapter links, read [state changes and reading position](references/component-checks.md#state-changes-and-reading-position) before coding and after each handoff. Use `[focusOnDisable]` on `button[uiAction]` when the active action becomes disabled, `[disabledReason]` on `ui-playback-controls` during a blocked edit and `ChapterNavigation` on a native table of contents. Keep focus, explanation and reading location observable after changes.

Start with a wrapping layout, `min-inline-size: 0` and role-based sizes. For a scrollable reading panel use `block-size: var(--ui-size-collection-viewport)` and `max-block-size: 100dvh`. Avoid fractional viewport heights even inside `clamp()`. Scale an SVG plot with a viewBox and put long numbers in adjacent wrapping text. Give the optional chart its own bounded region.

Before adding a screen or shared component, compare its path with `checks.source_roots` from `inspect overview`. Use the generated public entry points and app-owned components or wrappers.

For staged adoption, `checks.local_component_roots` identifies app-owned source and `checks.source_roots` selects files for quality inspection. A used component outside the inspection roots produces `unchecked-local-component`. Use the default error for full coverage of local components used by inspected screens, or set `checks.unchecked_local_components: warning` during migration and add the child sources as they are ready. Approval of an external component requires its installed package module and public export. For app-wide inspection with known quality violations, use a reviewed baseline. [Source coverage and staged adoption](../../../docs/static-checks.en.md#adopt-checks-screen-by-screen)

Check the standard component’s public API for variants, state, and appearance. Use the [component-specific verification guide](references/component-checks.md) for specialized interactions. Set page layout and custom component styles in app-owned files using semantic tokens. [Consumer styling example](../../../docs/ui-library-consumer-guide.en.md#css-and-distribution-assets)

Use `angular/action-control.ts` for ActionControl and ActionLink on action-only routes when the installed version supports this public entry. Use `angular/core.ts` for its combined action, card, and native form-field APIs. Use `angular/forms.ts` for TextInput, Textarea and labeled native controls. Use `angular/layout.ts` for Stack and other layout components and `angular/disclosure.ts` for Disclosure. Prefer the generated entry for each feature, including its types. Basic screens can use `angular/page-frame`, `angular/navigation`, `angular/feedback`, `angular/data-table`, `angular/selection`, `angular/display`, and `angular/file-upload` without specialist engines. Keep TypeScript project roots in app sources and follow imports into generated files. Existing `angular/index.ts` imports remain supported and require every specialist dependency. Migrate imports, type references and re-exports one screen at a time. Verify `check` and the app build before removing dependencies.

For adjustable panels and dividers, use `angular/interaction` when available. Save only changed commits. For read-only loading or missing content use `angular/async-region`. For parallel work, decisions, and result lookup use one `ExecutionStatus` from `angular/execution` per job. Recheck the latest state and permission before sending. An unknown outcome calls for a lookup of the original operation. See [interaction and execution checks](references/component-checks.md#direct-manipulation-and-execution).

When the installed generator exposes them, use `angular/sortable-list` for SortableList and its types and opt in to `DisclosureMotion` or `SortableListMotion` from `angular/motion` only on screens where movement helps track a change. Import the directive and bind `[uiMotion]="'standard'"`. Keep existing roles, semantic timing tokens and native keyboard behavior. Use the [motion checks](references/component-checks.md#optional-motion) for rapid changes, reduced motion, disposal and request ownership. Never treat a visual completion as confirmation of a save.

With the 0.10.1 generator, use `angular/popup` for Tooltip, Popover, HoverCard, ConfirmPopover, PopupTemplate and popup types. Use `angular/notification` for Snackbar, NotificationHost, NotificationService, NotificationScope and notification types. Use `angular/notification-center` for NotificationCenter, `angular/action-feedback` for ActionFeedback and `angular/tour` for Tour. Keep `angular/floating-panel` and `angular/notifications` internal.

Use `angular/drawer` for Drawer and BottomSheet and `angular/navigation-menus` for Menu. Import only OverlayHost, OverlayRegistry, OverlayPlacement and OverlayCloseReason by name from `angular/overlay`. Existing imports from `angular/overlays` and `angular/notices` remain supported. Test focus, Escape and notification dismissal after changing imports.

For dialogs, use named imports of `Dialog`, `DialogTemplate`, `DialogCloseRequest`, `DialogCloseReason`, `DialogContext` and `DialogResult` from `angular/dialog`. Use `angular/dialog-variants` for confirmations and dynamic dialogs. Keep rendering constants and the focus token internal. On versions supporting these entries, remove only the matching import exceptions. When the checker suggests splitting an import, group names by feature. If an unused package fails to resolve, check for full-catalog re-exports and generated globs before installing anything.

Other entries that use the basic dependencies include:

- Actions and navigation: `angular/action-tools`, `angular/navigation-menus`, `angular/step-navigation`.
- Use `angular/containers` for panels and `angular/content` for rich display content.
- Input and workflow: `angular/form-controls`, `angular/date-controls`, `angular/form-workflow`, `angular/filters`.
- Use `angular/collections` for lists, `angular/trees` for trees and `angular/advanced-table` for editable grids. Version 0.10.1 exposes `queryTable` through `angular/data-table` for filtering, searching and sorting.
- Media and collaboration: `angular/media`, `angular/boards`, `angular/file-browser`, `angular/messaging`.
- For [drawing and diagram editing](../../../docs/ui-library-consumer-guide.en.md#drawing-editor), use `angular/drawing-model` for document state, `angular/drawing` for the surface and `angular/drawing-tools` for panels. Import `angular/drawing-layout` for automatic placement and `angular/drawing-canvas` for optional raster rendering. These five entries require no extra graphics dependency.
  - Route every `intent` through the same owner. Apply `select` before the following `move`. Dragging and arrow keys both emit `move`. Preserve its optional `targets` guard. Property changes, handle adjustments and layout use `update`. Keep the previous state and the draft on rejection. After arranging, call `surface.fit()` and check the outermost label.
  - For panel width and control weight, start with `var(--ui-size-sidebar)` and `var(--ui-weight-control)`. Use `uiAction` on action buttons. Check the localized tool names in the running screen. Verify a completed drag, keyboard editing and undo. Keep fixed document coordinates out of UI CSS.
- For [synchronized content](../../../docs/ui-library-consumer-guide.en.md#synchronized-playback), use one `PlaybackController` from `angular/playback` per session. Bind `<ui-playback-controls [controller]="player" />`. Read `player.frame().samples` for all values, call `player.seek(ms)` to pause and move, and call `player.destroy()` on teardown. Use `angular/playback-model` for pure evaluation. Activity Timeline uses dates. Keep clocks out of individual tracks.
  - Use `angular/playback-editor` to edit scenes and keys, `angular/playback-drawing` for projected drawings, and `angular/playback-media` for a single existing player. Keep static drawing and timeline versions together. Apply accepted changes to the owner. Do not persist a projected frame. Replay must never submit decisions or re-send a notification.
  - Prefer `var(--ui-size-grid-item)` for a panel basis and `var(--ui-weight-control)` for control weight. Only content data uses numeric geometry and times. Check the actual localized names before referring to controls. Follow the [playback checks](references/component-checks.md#synchronized-playback).
- For a permanent or conditional opener and a time series lookup, use the [focus and series examples](references/component-checks.md#focus-and-series-examples). Compile the actual templates against the app’s Angular and TypeScript settings. Test focus after permission loss and reject old responses even when the same series is selected again.
- When combining features, use narrow public entries. Give each opened project a unique session and retain it across edits. Before replacing a document or destroying its fields inspect each `DraftOwner.pendingDrafts()` and unsaved changes separately. Recheck the session, request, document and `draftRevision()` after loading. Offer `revealDraft` and explicit per-field `discardDraft`. A stale token or an active composition must block replacement.
- Commit once per changed operation. Keep input through permission changes and partial failure. After a lost response query the same operation before another write. Never save or approve in a playback callback. Keep a selectable table when a lazy chart fails and remove its imports and types when uninstalling it.
- Preserve raw field text across blur and replacement until the user explicitly applies or discards it. Check the text, preview, committed value and Undo history separately when reload or confirmation moves focus. Keep unresolved conflicts across reloads. Match a lost acknowledgement by operation identity even after another tab saves.
- In a vertical Stack containing an auto-sized chart, use `[wrap]="false"` and give its block a definite available width. Test a change from desktop to 320 CSS pixels at 200% text before and after the chart loads. Let the plot or table scroll locally. Use size tokens for control dimensions, text tokens for fonts and content coordinates only inside the diagram. Give parallel regions unique accessible names.
- For a static reading view, keep native links to every chapter. Check the current chapter, URL, focus and visible heading on entry, link activation and history navigation. Test manual static mode and system motion reduction independently. Load the optional animation separately and retain the same content and keyboard access when loading fails.
- Follow the [graphics and reading checks](references/component-checks.md#graphics-and-reading-after-reflow). Keep the standard diagram and table usable with the chart switched off, failed or uninstalled. Check enlarged labels at the edges. Resize after a chapter jump and verify that the focused destination stays visible before any further interaction.

- For model-only imports such as `ChartSeries`, use `angular/feature-models`.
- For spreadsheet calculations, QR and barcode rendering, install only the local engine archives you use. Match their version to the CLI (0.10.1 for this guide). Verify a production bundle including the worker when applicable. Type declarations do not establish runtime availability.

Check [specialist dependencies by entry point](../../../docs/ui-library-consumer-guide.en.md#specialist-dependencies-by-entry-point) before using `angular/chart`, `angular/gantt`, `angular/map`, `angular/scheduler`, `angular/agenda`, `angular/code-editor`, `angular/rich-text-editor`, `angular/markdown-editor`, `angular/spreadsheet` or `angular/pdf-viewer`. Keep spreadsheets separate from basic tables and PDF previews separate from file selection. Import `QRCode` from `angular/qr-code`, `Barcode` from `angular/barcode`, and use `angular/diff-viewer` and `angular/json-viewer` independently. Load the global styles described in the consumer guide. For a few icons use `Icon` and `selected` from `angular/icons`, importing each `shape` from its public file such as `angular/icons/search`. Register lazy-route shapes on that route. For the twelve defaults use `provideUiIcons()` from `angular/icons/defaults`. Apps sharing Lucide DI enable `icons.lucide_interop`, sync, and use the providers in `angular/icons/lucide`. [Registration and migration examples](../../../docs/ui-library-consumer-guide.en.md#register-icons)

If the installed action API provides `emphasis` and `tone`, choose emphasis from the action's priority in its group and tone from what the action will do. Use a concrete label for irreversible operations and explain their effects before confirmation. The danger tone helps users identify an operation, while the app owns the confirmation, authorization, pending state, and recovery. Keep existing `variant` bindings during an update and migrate them when changing the action.

Before choosing a translation key, identify who owns the text. Use the app's translation system for business labels, labels supplied via component inputs, data, and backend errors. For built-in controls, descriptions, and feedback, use the stable `UiMessageRequest` ID and its typed named arguments. Translate complete sentences, including count variations. Read the [working dictionary adapter](references/examples/locale-adapter.ts) and [language switch guide](../../../docs/ui-library-consumer-guide.en.md#select-english-component-messages) for app-owned loading and built-in fallbacks. Leave drafts and in-flight operations in place during a language change. New configurations default to English; Japanese starters and YAML that omits `default_language` keep Japanese.

Check added display and accessible copy against the app’s translation configuration. [Translation checks and fixes](references/i18n-check.md)

Treat pending, failed, partially available, stale, and unknown results as distinct states. Keep the draft and the information the user can still act on. Connect a component's request events and public completion methods to the app's actual operations. The app owns I/O, permissions, deduplication, and confirmation that persistence, cancellation, or undo succeeded. Correlate responses with request IDs where the public contract supplies them.

Use the relevant component contracts to guide implementation and choose the checks for the screen.

| Screen area | Decisions and checks |
| --- | --- |
| Layout and navigation | Keep required actions available at narrow widths and large text sizes. Use native navigation links and app-owned routing. For tabs and collapsed panels, retain drafts and test focus after the active panel changes or disappears. |
| Buttons, overlays, and notifications | Use native buttons and links. Give busy states a description and prevent duplicate actions. Keep popup content in its modal's scope. Test Escape, keyboard traversal, restoration of owned focus, and the app's confirmation and failure paths. |
| Forms and structured input | Match the documented CVA value types and test nullable reset, disabled, read-only, and validation. Preserve invalid drafts. Correlate asynchronous suggestions with both the query and request ID. Test keyboard and IME behavior where the component edits text. |
| Lists, tables, and virtualization | Use stable item keys and typed templates. Let the app own server-side query state. Persist drafts outside recycled rows, and test selection, keyboard focus, and scroll position when data or viewport size changes. |
| Date, time, and numbers | Keep civil dates separate from instants and supply the business time zone explicitly. Preserve incomplete input across formatting changes. Verify zero, false, missing, and invalid values as distinct cases. |
| Editors, media, and other specialist components | Follow the public worker and asset contracts. Test real HTTP responses, engine startup, failures, and retry. Keep app-owned source text or data available when rendering or processing fails. |

## Verify and report

For routine UI work, use the project context and check results. Skip reading the generated `checker/` modules and bundled libraries in `checker/vendor/`. For an overview, read the header of `check-ui.cjs` in the configured output directory. Keep it together with `checker/` when copying generated output.

When changing save, retry, or dialog focus, adapt the [optional registration retry test](../../../docs/ui-library-consumer-guide.en.md#optional-browser-test-for-retrying-a-save) to the app.

Run the installed CLI's `check`, app type checks and build, and focused browser tests of the changed tasks. Where configured, the source checker scans the selected Angular, CSS, and SCSS files. Record warnings and skipped checks with the scope they leave open. Fix generation mismatches by updating the source configuration and rerunning sync.

When source checks are enabled, the CLI and generated checker load `@angular/compiler` 22.x with `typescript` 6.0.x (or 21.x with 5.9.x) from the app or a parent workspace. Install the app’s development dependencies in CI before checking sources.

Read `NOT_CONFIGURED` as an unperformed source check. Review uncovered Angular projects and expand the configured roots when those projects belong in scope. Correct definite violations, and review warnings individually before changing the app. When a reviewed baseline is enabled, fix new violations and track existing findings. Keep baseline changes explicit, and record a reason and review trigger for each intentional exception. [Check results and scoped exceptions](../../../docs/static-checks.en.md)

For each relevant profile and language, inspect the layout at narrow widths and enlarged text. Verify keyboard focus, reduced motion, visible and accessible labels, and what happens when the user changes settings during editing or a request. Check success, pending, failure, missing data, and recovery with the app's actual inputs. Distinguish build and static-check results, observed interactions, automated accessibility results, and visual or user review.

Before adding an exception, verify template imports and `checks.tsconfig` paths for unresolved elements. Review CDK directives by public export. Use typed app roles such as `size.app-action-column` for repeated design decisions. Preserve structural viewport and grid bounds, complete visually hidden patterns and the standard select glyph. Inspect `unresolved_properties` by name, follow `diagnostic_indexes` to the original warnings and verify each candidate in `declaration_files` before assuming coverage. [Structural values and warning groups](../../../docs/static-checks.en.md#before-adding-an-exception)

For Angular global variables, review `document_root_properties` at the declaration first, then follow the indexed uses to verify their token categories. A known invalid candidate and an uncertain cascade may coexist. Check the configured scope before adding a global stylesheet. [Root variable resolution](../../../docs/static-checks.en.md#variables-inherited-from-angular-global-styles)
