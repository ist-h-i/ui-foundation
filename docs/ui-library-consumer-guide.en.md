# Use UI Foundation in an Angular app

[English](ui-library-consumer-guide.en.md) · [日本語](ui-library-consumer-guide.ja.md)

UI Foundation generates Angular components, design tokens, a Tailwind theme, a project Skill, and a source checker from your YAML configuration. Start in an existing Angular app and choose components for the tasks people need to complete. [Component contracts](ui-components.en.md) · [Public API catalog](ui-library-api.json)

## Install and generate

For a new setup, run the commands below from your app root. If you already have a configuration, upgrade from [0.10.0](#upgrade-from-npm-0100) or [0.9.0](#upgrade-from-npm-090) without initializing. Commit `package.json` and `package-lock.json` together so teammates and CI can install the same version with `npm ci`.

```sh
npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.10.1
./node_modules/.bin/ui-foundation --help
./node_modules/.bin/ui-foundation init
```

The CLI and `check-ui.cjs` support Node.js 22.22.3+ within 22.x, 24.15.0+ within 24.x, and 26.x. The tested baseline for `0.10.1` is Node.js 26.15.1 on macOS arm64, Angular and CDK 22.3.2, and TypeScript 6.0.3. Install the required dependencies before compiling the generated Angular code. [Application dependencies](#application-dependencies) · [Compatibility and recovery](npm-beta-readiness.en.md)

Basic components need only the installed package and the [app dependencies](#application-dependencies). To build [local archives for formulas, QR codes or barcodes](#specialist-dependencies-by-entry-point), use the source checkout matching the CLI version.

`init` creates `ui.config.yaml` and a `ui/` directory beside it. Follow `sources` in the root to edit the [individual files](design.en.md#split-configuration) before generating. English is the default configuration language. Use `init --language ja` for Japanese. `init` stores `default_language: en` (or `ja` with `--language ja`), selecting both starter prose and the generated built-in language/Intl defaults. New English apps need no locale provider for English built-in text. Existing YAML remains unchanged by sync; if it omits this setting, generated defaults stay Japanese. The bundled examples show the fields together in one file for reference. [English example](../examples/ui.config.example.en.yaml) · [日本語の例](../examples/ui.config.example.yaml)

| Field | What the app defines |
| --- | --- |
| `context` | Product, user goals, and constraints that inform design decisions |
| `primitives` | Concrete values for color, dimensions, typography, and other scales |
| `semantic` | References from roles such as body text, primary action, or page padding to primitive values |
| `profiles` | Per ID, a design brief in `ui/context/profiles/` and role overrides in `ui/tokens/profiles/` |
| `default_profile` | Profile ID applied by default |
| `default_language` | `en` or `ja` for generated built-in text and locale defaults; absent in older YAML means Japanese |
| `output` | Managed output directory, initially `.ui/generated` |
| `checks` | App source roots and any scoped, documented exceptions for static checking |

The `guided` and `dense` IDs in the example are editable profile names. The CLI resolves explicit token references and profile overrides. Developers use the prose in `context` and `guidance` to make layout and interaction decisions. Use the app's YAML as the source of truth for configuration changes. [Token and generation design](design.en.md)

```sh
./node_modules/.bin/ui-foundation sync --dry-run --config ui.config.yaml
./node_modules/.bin/ui-foundation sync --config ui.config.yaml
./node_modules/.bin/ui-foundation check --config ui.config.yaml
```

Track the root configuration and every referenced file, the full output directory, and `.agents/skills/project-ui/` together in version control. The generated manifest records ownership and content hashes. Put application code and custom styles in app-owned paths. To move an existing output directory, follow the CLI's migration procedure and update app-owned imports and scripts. [CLI reference](commands.en.md)

## Split or restore YAML

The migration is optional and one-way. Existing v1 files and v2 layouts, including a single file per profile, remain supported. `sync` and `check` leave the file layout unchanged. To migrate a single file, first save a Git checkpoint with the configuration, package and lockfile, generated output and Skill. Keep design edits separate from this change. Run the following steps with the updated CLI. Running the migration again on v2 leaves it unchanged.

Run from the app root. Replace `ui.config.yml` throughout with your actual path (default `ui.config.yaml`). Review the sync preview before updating the checker. Resolve any check errors before migrating, then review the migration preview before writing.

```sh
./node_modules/.bin/ui-foundation sync --dry-run --config ui.config.yml
./node_modules/.bin/ui-foundation sync --config ui.config.yml
./node_modules/.bin/ui-foundation check --config ui.config.yml
./node_modules/.bin/ui-foundation migrate --split --dry-run --config ui.config.yml
./node_modules/.bin/ui-foundation migrate --split --config ui.config.yml
./node_modules/.bin/ui-foundation diff --config ui.config.yml --format json
./node_modules/.bin/ui-foundation check --config ui.config.yml
```

The v2 root references files under `ui/` beside it. The CLI reuses identical files and stops on conflicting content. Review the root and all referenced files together, including comments, approvals and exception reasons. Expect `changed: false` and the same check results. If they differ, stop before syncing again and inspect the Git diff. Commit all referenced files with the root. Keep using the root path in CI.

To roll back, restore the complete checkpoint from Git. Keep unrelated edits intact. [CLI reference](commands.en.md)

## Use the English project Skill

After `sync`, point the AI tool at your app root and start with `.agents/skills/project-ui/SKILL.md`. The adjacent `project-context.md` records the product, goals, constraints, profile guidance, defaults, `output` and `config_path`. It omits resolved tokens, overrides, approvals and exceptions. The Skill directory stays fixed when `output` changes.

| Task | Read as needed |
| --- | --- |
| Design a screen | `ui-foundation inspect overview`, then `ui-foundation inspect profile <id> --context-only` for the active profile. Without CLI access, use the synced `project-context.md`. |
| Implement a component | `inspect component <name>` and the relevant contracts in the Skill's `references/docs/` |
| Change a design value | `inspect token <role>`, `inspect primitive <name>`, and only the affected YAML sections. Use `inspect profile <id>` for all explicit overrides. |
| Fix a diagnostic | The rule, affected code and relevant policy, approval or exception entries |

The CLI validates the full configuration even when the result omits values. Use the same root `--config` path as sync. Recheck the active profile in the app after changes.

### Ask the AI to read the files

The AI tool controls automatic discovery. If it cannot run the CLI, attach the synced context alongside the Skill. You can start with this prompt.

```text
Read .agents/skills/project-ui/SKILL.md and identify the app context and active profile.
Use inspect overview and inspect profile <id> --context-only, or the synced project-context.md.
Read only the specific token or check settings required for this task.
Use the English references selected by the Skill for component contracts and dependencies.
Briefly report the files you read, the selected profile and the generated output path.
Report missing or inaccessible files instead of assuming their contents.
```

Check the returned paths/profile IDs/output against your app. If the AI cannot access files, provide the required material through a capability it supports; verify its account of what it read.

### Ask for a screen or configuration change

Explain the task, data, existing operations and interactions to verify. For an app that already fetches and saves requests:

```text
Follow the project-ui workflow to implement a request list and editing screen.
Use the default profile identified in the overview, the existing fetch/save operations and generated public components.
Support searching, selecting, editing and checking persistence outcomes.
Handle pending, error and partial-information states while preserving drafts.
Report changed app files, reused components, checks run and anything unverified.
```

Edit the affected YAML sources for configuration changes. Review `diff --format json` on previously synced projects, then run `sync --dry-run`, `sync` and `check`. Do not require a profile-switch UI if the app uses one fixed profile.

### Provide real diagnostics and verify the result

Run the app's installed check. Share the exit code and relevant diagnostics with the AI.

```text
Read this actual ui-foundation check result and explain each relevant file/rule/reason.
Fix confirmed app-source/configuration errors, synchronize if needed, and rerun the check.
Retain unsupported static cases as warnings with reasons and recheck conditions.
Do not infer interaction, accessibility or business correctness from exit code 0.
Report exact checks and the scope left unverified.
```

Review the actual generated/app diff and the new check result. AI proposals, static checks, builds, interaction tests and human UX review establish different things.

## Load the theme

Apply the generated CSS globally. For an app with a Tailwind v4 build and `src/styles.css`, use paths relative to that stylesheet.

```css
@import "tailwindcss" source(none);
@import "../.ui/generated/tokens.css";
@import "../.ui/generated/tailwind.css";
@import "../.ui/generated/angular/styles.css";

@source "./**/*.ts";
@source "./**/*.html";
@source "../.ui/generated/angular/**/*.ts";

.app-screen {
  font-family: var(--ui-font-body);
  font-size: var(--ui-text-body);
  line-height: var(--ui-leading-body);
  color: var(--ui-color-text);
  background: var(--ui-color-background);
  padding: var(--ui-space-page);
}
```

The generated TypeScript contains inline templates, so include it in Tailwind's source scan. Apps without Tailwind can load `tokens.css` and `angular/styles.css` globally and use the same semantic CSS variables. Register the global stylesheet in the Angular build. Specialist components have additional stylesheet and asset requirements. [CSS and distribution assets](#css-and-distribution-assets)

`tokens.css` applies the default profile at `:root`. To apply another configured profile to a region, set `data-ui-profile` on that region. For a runtime switcher, use the generated `uiProfiles` export from `profiles.ts` to obtain the valid IDs and labels. Keep the form DOM, focus, and active requests when switching profiles. The app owns persistence for a user's profile choice.

### Use the three designs

The [sample settings](../examples/ui.config.showcase.yaml) in this source version include Daylight (`coast`, the default), Slipstream (`flow`) and Woodcut (`print`). The usual `init` command still provides `guided` and `dense` for applications.

**To try the whole app**, run `npm ci` and `npm run samples:starter` in this library checkout. Copy the printed output folder to your workspace. Run `npm ci` and `npm run build` there, then open `dist/samples-en.html`. The build generates and checks the foundation before compiling Angular. It uses the local package, configuration, artwork, six interactive screens and a printable static edition. You can rebuild without editing generated files.

**To use the settings**, install the package built from this source version in a fresh Angular app. Save the single file above as `ui.config.yaml` and skip `init`. The sample specifies `default_language: ja`. For English built-in text and formatting, change it to `default_language: en` before the first sync. The default scan root is `src`. Compare the result in a separate directory before integrating into an existing project. The download omits application-specific exceptions.

```sh
./node_modules/.bin/ui-foundation sync
./node_modules/.bin/ui-foundation check
```

For the optional layouts, add this global import immediately after `angular/styles.css`. The app supplies art, text, values, selection and save behavior.

```css
@import "../.ui/generated/angular/composition.css";
```

Bind the heading, value, unit and summary in the app. At a container width of 56rem or more the summary sits beside the main content. Below that width it follows the main content.

```html
<main class="ui-composition" data-ui-profile="coast">
  <div class="ui-workspace">
    <section class="ui-panel">
      <h1 class="ui-title">{{ title }}</h1>
      <div class="ui-reading"><strong>{{ value }}</strong><span>{{ unit }}</span></div>
    </section>
    <aside class="ui-panel">{{ summary }}</aside>
  </div>
</main>
```

The `ui-reading` class presents a value. Use [ReadingPlot](ui-components.en.md#readingplot) for an interactive series. When changing the profile on a form, update `data-ui-profile` on the same parent to preserve unfinished edits and focus.

### Keep playback controls in place

With `angular/composition.css`, set `data-ui-reserve` to a sample as wide as the largest expected value in the chosen typeface. Put the displayed value in a single child `span`. The browser uses the hidden sample to size the cell.

```html
<strong data-ui-reserve="00°"><span>{{ elevation }}°</span></strong>
```

For numbers, apply `font-variant-numeric: tabular-nums` after any `font` shorthand. The satellite example reserves space for the time, elevation, and localized Play and Pause labels. At each text size and in each language, check that you can pause at the original pointer position when the reading loses a digit.

## Import generated components

For new code, import each component, service and type from its generated feature entry. This example uses `src/app.ts` and the default output path in **0.10.1**.

```ts
import { Tooltip, type PopupTrigger } from '../.ui/generated/angular/popup';
import { Snackbar, NotificationHost, NotificationService, type NotificationOptions } from '../.ui/generated/angular/notification';
```

Use `ui-foundation inspect component Tooltip` or `ui-foundation inspect component Snackbar` to find the generated path. For the complete list in 0.10.1, look up `name` in the [API catalog](ui-library-api.json) under `public_exports`. Import from `angular/<entry>` and use `import type` for `kind: "type"`. `also_from` lists other supported entries. Check the entry as well as the name for distinct APIs such as icon `shape` and `provideUiIcons`. The `files` list includes internal declarations.

### Upgrade from npm 0.10.0

Keep your screen code and YAML. Before upgrading, save the app, package manifests, lockfile, local archives, YAML, generated files and Skill in one checkpoint.

1. Run `npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.10.1` and match any [local formula, QR or barcode archives](#specialist-dependencies-by-entry-point) to 0.10.1.
2. Skip `init`. Review `sync --dry-run`, then run `sync` to update the generator version in the manifest and refresh the project Skill and its documentation. Run `check`, build the app and verify key interactions.
3. To return to 0.10.0, restore the entire checkpoint without leaving files added by the upgrade. Run `npm ci`, `check`, the build and the interaction checks again.

### Upgrade from npm 0.9.0

1. Commit the app code, package manifests, lockfile, local archives, configuration, generated files and Skill together.
2. Run `npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.10.1`. Match any [local formula, QR or barcode archives](#specialist-dependencies-by-entry-point) to 0.10.1.
3. Keep your configuration and skip `init`. Review `sync --dry-run`, then run `sync` and `check`.
4. If you store `PlaybackTimeline.selectedTrack` or `selection` as `InputSignal<T>`, use `Signal<T>` for reads. Access the inputs via `selectedTrackSource` and `selectionSource`. Template input names are unchanged. Typecheck and build the app, then verify selection and keyboard navigation.

To return to 0.9.0, restore the complete checkpoint from step 1 and rerun `npm ci`, `check` and the app build.

### Upgrade from npm 0.8.0

To use the entries and `queryTable` marked *0.9.0* below, update the generator to 0.9.0 and run `sync`. Existing imports from `angular/overlays` (popups, overlay services, drawers), `angular/notices` (notifications, action feedback, tours) and `angular/index` remain supported.

1. Save `package.json`, the lockfile, any local engine archives, YAML sources, generated files and Skill together in Git. Review the [CLI and dependency changes](npm-beta-release-notes.en.md#090).
2. Run `npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.9.0` and update any [local formula, QR and barcode archives](#specialist-dependencies-by-entry-point) you use to 0.9.0. Skip `init` and keep the existing YAML.
3. Remove only the `generated-internal-import` exceptions for imports that are now public. Review `sync --dry-run`, then run `sync` and `check`. Use the same root `--config` path throughout. You can [split a v1 file](#split-or-restore-yaml) separately after the upgrade.
4. Migrate imports one screen at a time, including type imports and re-exports. Keep local aliases. Run `check`, strict Angular compilation and the app build. Verify focus, Escape and notification dismissal. Check the dependency graph and bundle sizes in both development and production. Tree shaking can remove unused code even when the compiler needs all dependencies.

To return to 0.8.0, revert app imports that require 0.9.0 and restore the matching package, lockfile, optional archives, YAML, output and Skill from your checkpoint. [Recovery steps](npm-beta-readiness.en.md#upgrade-and-recovery)

In 0.7.0, import `SortableList` from `angular/collections`. Versions 0.6.0 and 0.7.0 treat `angular/sortable-list` as internal and have no `angular/motion` entry. The `angular/dialog` and `angular/dialog-variants` entries are public from 0.7.0 onward.

### Feature entries

| Entry point | When to use it |
| --- | --- |
| `angular/action-control.ts` | Load `ActionControl`, `ActionLink`, and their types individually when the installed version supports this entry point. |
| `angular/core.ts` | Only actions, cards, native form fields, and their icons and locale APIs. |
| `angular/forms.ts` | Text inputs, text areas, and labeled native form fields. |
| `angular/layout.ts` | Layout components such as `Stack` and their layout types. |
| `angular/disclosure.ts` | Expand and collapse content with `Disclosure`. |
| `angular/interaction.ts` | `Splitter`, `MoveHandle`, `ResizeHandle` and `InteractionSession`. |
| `angular/async-region.ts` | Read-only data display with `AsyncRegion` and `AsyncRegionState`. |
| `angular/execution.ts` | `ExecutionStatus` and state transitions for requests and snapshots. |
| `angular/sortable-list.ts` | Reorder rows with `SortableList`, its row template, types and helper. |
| `angular/motion.ts` | Opt in to `DisclosureMotion` or `SortableListMotion`. |
| `angular/playback-model.ts` | Validate a `PlaybackDocument` and evaluate it at a given time. |
| `angular/playback.ts` | Share one clock with `PlaybackController`, `PlaybackControls` and `PlaybackScroll`. |
| `angular/playback-editor.ts` | Edit scenes, tracks and keyframes with `PlaybackEditor`. |
| `angular/playback-media.ts` | Follow one audio or video player with `MediaPlaybackSync`. |
| `angular/playback-drawing.ts` | Use `projectDrawing` only for display. Apply edits to the original workspace with `applyPlaybackProjectIntent`. |
| `angular/drawing.ts` | Edit SVG with `DrawingSurface`. |
| `angular/drawing-model.ts` | Use `DrawingState`, `DrawingIntent`, history, validation and document JSON. |
| `angular/drawing-tools.ts` | Place `DrawingToolbar`, `DrawingObjectList`, `DrawingLayers` and `DrawingInspector`. |
| `angular/drawing-layout.ts` | Create an automatic layout operation with `layoutDrawing`. |
| `angular/drawing-canvas.ts` | Pass `drawingCanvas` to the surface. |
| `angular/step-navigation.ts` | Controlled procedure progress through an individual entry when the installed version generates it. |
| `angular/page-frame.ts` | PageFrame |
| `angular/navigation.ts` | Navigation, NavigationItem, Breadcrumb |
| `angular/feedback.ts` | Alert, EmptyState, ResultState, ProgressBar, Spinner, Skeleton, LoadingOverlay |
| `angular/data-table.ts` | DataTable, TableContainer, TableColumn, createTableState, `queryTable` (0.9.0) |
| `angular/selection.ts` | Select, MultiSelect, Listbox, ListChoiceTemplate, Combobox, Checkbox, Switch |
| `angular/display.ts` | Descriptions, DescriptionTemplate, Typography, Badge, Tag, Avatar, Statistic, Meter |
| `angular/file-upload.ts` | FileUpload, UploadList, selectFiles, uploadProgress |
| `angular/dialog.ts` | Dialog, DialogTemplate, DialogCloseRequest, DialogCloseReason, DialogResult, DialogContext |
| `angular/dialog-variants.ts` | ConfirmDialog, AlertDialog, FormDialog, DynamicDialogHost, DynamicDialogService, DynamicDialogRef, DynamicDialogConfiguration, UI_DYNAMIC_DIALOG_DATA, UI_DYNAMIC_DIALOG_REF |
| `angular/action-tools.ts` | IconButton, SplitButton, CopyButton, Toolbar |
| `angular/navigation-menus.ts` | SideNav, AnchorNavigation, Menu, Menubar, MegaMenu, CommandPalette |
| `angular/containers.ts` | Tabs, TabPanel, Panel, Accordion, AccordionItem |
| `angular/popup.ts` | 0.9.0 · Tooltip, Popover, HoverCard, ConfirmPopover, PopupTemplate, PopupCloseRequest, PopupTrigger, PopupArea, PopupContext, PopupCloseReason, PopupResult |
| `angular/notification.ts` | 0.9.0 · Snackbar, NotificationHost, NotificationService, NotificationScope, NotificationOptions, ScopedNotificationRecord, NotificationRequest, NotificationRecord, NotificationSeverity, NotificationPosition, NotificationDismissReason, NotificationDedup |
| `angular/overlay.ts` | 0.9.0 · OverlayHost, OverlayRegistry, OverlayPlacement, OverlayCloseReason |
| `angular/drawer.ts` | 0.9.0 · Drawer, BottomSheet |
| `angular/action-feedback.ts` | 0.9.0 · ActionFeedback, ActionFeedbackState |
| `angular/notification-center.ts` | 0.9.0 · NotificationCenter, CenterNotification, NotificationReadChange |
| `angular/tour.ts` | 0.9.0 · Tour, TourStep, TourCloseReason |
| `angular/overlays.ts` | Compatibility · `popup`, `overlay`, `drawer`, MoveHandle, ResizeHandle, PanelRect |
| `angular/notices.ts` | Compatibility · `notification`, `notification-center`, `action-feedback`, `tour`, AsyncRegion, AsyncRegionState |
| `angular/content.ts` | ReadMore, CodeBlock, InlineCode, Watermark, Timeline |
| `angular/form-controls.ts` | RadioGroup, NumberInput, PasswordInput, SearchInput, OTPInput, Slider, InlineEdit |
| `angular/date-controls.ts` | Calendar, DatePicker, TimePicker, DateRangePicker, DateInputFormat |
| `angular/form-workflow.ts` | FormLayout, FormGroup, FormErrorSummary, Wizard, WizardStep |
| `angular/filters.ts` | FilterBuilder, FilterField, FilterRule, compileFilter |
| `angular/collections.ts` | GridList, List, DataView, VirtualList, InfiniteScroll, TransferList |
| `angular/trees.ts` | Tree, TreeSelect, Cascader, OrganizationChart, TreeNode |
| `angular/advanced-table.ts` | DataTableView, Pagination, DataGrid, TreeGrid, VirtualDataTable, CellEditor, TableGridCell |
| `angular/media.ts` | Image, ImageViewer, Lightbox, Gallery, Carousel, ImageCropper, MediaPlayer |
| `angular/boards.ts` | Kanban, KanbanCardTemplate, BoardColumn, BoardCard |
| `angular/file-browser.ts` | FileExplorer, FileExplorerItemTemplate, ExplorerNode |
| `angular/messaging.ts` | Chat, MessageList, MessageComposer, ChatMessage |
| `angular/feature-models.ts` | ChartSeries, MapMarker, SheetModel, CodeLanguage, checkedRichDocument |
| `angular/index.ts` | Compatibility · Full catalog for apps that can resolve all specialist dependencies. |

`sync` generates every source file. The individual entries above work with the Angular, CDK and RxJS baseline. Set your TypeScript project roots to application sources. A glob covering the generated directory forces TypeScript to resolve even unused engines. Use the recommended entries for types as well as components. This example needs no spreadsheet or PDF dependencies or workers.

```ts
import { Dialog, type DialogResult } from '../.ui/generated/angular/dialog';
import { ConfirmDialog } from '../.ui/generated/angular/dialog-variants';
import { DataTable, TableContainer, type TableColumn } from '../.ui/generated/angular/data-table';
import { FileUpload } from '../.ui/generated/angular/file-upload';
import { Select, MultiSelect, Listbox } from '../.ui/generated/angular/selection';
```

For a dialog alone, use just the first import above. Select the named exports you need from the six listed for `angular/dialog`, including aliases and type-only imports. Rendering strings, styles and the initial focus token are internal. Use `angular/dialog-variants` for confirmations and dynamic dialogs. Neither entry needs ECharts or PDF.js.

Use only the four named exports listed for `angular/overlay`. Placement helpers are internal. Import `Menu` and `MenuItem` from `angular/navigation-menus`. The `angular/floating-panel` and `angular/notifications` files are internal.

When upgrading from 0.6.0, keep existing named imports of `Dialog` from `angular/dialog`. Remove only the `generated-internal-import` exceptions for newly public imports. With 0.7.0, run `sync --dry-run`, `sync`, `check` and the app build in that order. If an unused engine still fails to resolve, check other imports and re-exports of the full catalog and the TypeScript project roots. Use `angular/feature-models` for models such as `ChartSeries` without a chart renderer.

`action-control`, `layout`, and `disclosure` use `@angular/core` at runtime. Load the shared generated tokens and component styles.

For a route that only needs a button or link, use the action entry to keep card and form translations out of its development JavaScript. The import below uses the default output path. If you use an icon, [register its shape](#register-icons).

```ts
import { ActionControl, ActionLink } from '../.ui/generated/angular/action-control';
```

When upgrading to a version that supports this public entry, remove any `generated-internal-import` exception for this import from the app's configuration, then run `sync` and `check`.

Import cards and labeled form fields from `core` using the configured output path.

```ts
import { Card, FormField, FieldControl } from '../.ui/generated/angular/core';
```

The core entry resolves Angular core, common, CDK and its Angular Forms peer, and RxJS. The app still supplies its normal Angular build and bootstrap packages. Use app-owned source files as TypeScript roots and let imports select the generated code. A glob that adds every generated TypeScript file makes the compiler resolve specialist sources too. Load the shared tokens and component styles described above. The core entry requires no app-side `sideEffects` override or specialist CSS and worker assets. The full entry remains available to existing users.

In an Angular CLI 22.3.2 app that already includes Angular Forms and RxJS, add CDK for the core and forms entries.

```sh
npm install --save-exact @angular/cdk@22.3.2
```

The following standalone component uses the forms entry with the same dependency set as core and belongs in `src/app.ts` when the app uses the default output path.

```ts
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TextInput } from '../.ui/generated/angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TextInput, ReactiveFormsModule],
  template: `
    <main class="app-screen">
      <ui-text-input controlId="application-name" label="Application name"
        [formControl]="name" />
    </main>
  `,
})
export class App {
  readonly name = new FormControl<string | null>('');
}
```

Connect controls to app-owned data and use the value type documented for each component. Verify nullable resets, disabled and read-only states, and invalid drafts with real input. Where a component provides a typed template directive, pass typed data through its public input so Angular can check the projected context. The app owns routing, unsaved-change handling, authorization, requests, and persistence.

Keep `strictTemplates` and `strictInjectionParameters` enabled. The Angular builder applies the linker to partial-compiled dependencies. For a custom pipeline, bundle the AOT output and use the Angular Babel linker from `@angular/compiler-cli/linker/babel` for partial-compiled dependencies. Preserve browser ESM and dynamic imports, and build standalone module workers where needed.

### Commit a layout change and check an operation

The `angular/interaction`, `angular/async-region` and `angular/execution` entries are available from 0.8.0 onward. In 0.7.0 use `angular/containers` for `Splitter`, `angular/overlays` for the handles and `angular/notices` for `AsyncRegion`. Use the commit outputs and execution API below only when your generator supports them.

Keep the settled ratio in the parent and let the splitter display intermediate values. Arrows commit a step. After Space, press Enter to commit or Escape to cancel. The [panel handles](ui-components.en.md#interactionsession) follow the same convention.

```html
<ui-splitter splitterId="review" primaryLabel="Claim" secondaryLabel="Receipts"
  [ratio]="savedRatio()" (ratioCommitted)="savedRatio.set($event.value)">
  <section uiSplitPrimary>Claim</section>
  <section>Receipts</section>
</ui-splitter>
```

For independent jobs such as approving a claim and verifying receipts, store state per key. When [ExecutionStatus](ui-components.en.md#executionstatus) emits an intent, recheck permissions and publish the new state before I/O. Ignore an unchanged reference.

```ts
import type { WritableSignal } from '@angular/core';
import {
  receiveExecution, requestExecution, stopExecutionObservation, type ExecutionAction, type ExecutionIntent,
  type ExecutionState, type ExecutionUpdate,
} from '../.ui/generated/angular/execution';

export function decide(job: WritableSignal<ExecutionState>, intent: ExecutionIntent,
    allowed: readonly ExecutionAction[],
    send: (action: ExecutionAction, state: ExecutionState) => void) {
  const before = job();
  const next = requestExecution(before, intent, allowed, before.requestId + 1);
  if (next === before) return;
  job.set(next);
  send(intent.action, next);
}

export function accept(job: WritableSignal<ExecutionState>, snapshot: ExecutionUpdate) {
  job.update(current => receiveExecution(current, snapshot));
}

export function disconnected(job: WritableSignal<ExecutionState>, request: ExecutionState) {
  job.update(current => stopExecutionObservation(current, request));
}
```

The app supplies `send`. For inspection, read the original `operationId`. If a response is missing or the connection drops, call `disconnected` with the original request and allow another lookup. Never relabel a stale event with the current ID or restore decision controls without a fresh permission check. When leaving, stop observation and retain the draft and operation identity. Actual cancellation requires service confirmation.

### Keyboard focus, blocked playback and reading position

- On `button[uiAction]`, bind `[focusOnDisable]="result"` and `[disabled]="done()"` to hand focus to a persistent result such as `<p #result tabindex="-1" role="status">{{ message() }}</p>`. This applies when the button owns focus and becomes disabled. The app handles removing the button, hiding a panel and transferring focus between dialogs. For temporary processing, combine `busy` with `retainFocusWhileBusy` and keep the existing request guard.
- Pause playback before a pending edit or conflict. Pass a localized reason and next step through `[disabledReason]` on `ui-playback-controls`. A nonblank reason disables the controls. Clear it when editing resumes. Guard custom controls and other callers separately. This input does not cancel a request or pause the controller.
- For native links in a table of contents use `ChapterNavigation` from `angular/navigation` on `nav[uiChapterNavigation]`. Bind `[chapterIds]` to unique, ordered heading IDs and set `tabindex="-1"` on the headings. For an inner scroll area, bind `[chapterRoot]` to the focusable scrolling element. Use `(currentChapterChange)` to set `[currentLocation]` on the current `a[uiNavigationItem]`, including during manual scrolling. Use `[currentPage]` only for a page. Use `(chapterActivated)` for explicit navigation and history only. Keep links, text and reading position available in static mode. Avoid competing focus and history handlers.

### Synchronized playback

Read one frame per player. Dates in the activity Timeline and relative offsets in a scene have separate meanings. Use `angular/playback-model` for pure `validatePlayback`, `evaluatePlayback` and `appendPlaybackData`. Validation freezes the accepted input. A track targets one property of one object with ascending local millisecond offsets. Endpoints hold. Curves are step, linear, ease, spring or inertia. Text and booleans switch at a key. A color is RGB or RGBA hex.

```ts
import {Component, DestroyRef, inject} from '@angular/core';
import {PlaybackController, PlaybackControls} from '../.ui/generated/angular/playback';

@Component({
  selector: 'app-player', standalone: true, imports: [PlaybackControls],
  template: `<ui-playback-controls [controller]="player" />
    <span>{{ player.frame().samples[0].value }}%</span>`,
})
export class Player {
  readonly player = new PlaybackController({version:1, scenes:[{
    id:'one', name:'Transfer', durationMs:4000, tracks:[{
      id:'count', name:'Progress', target:'info', property:'value', kind:'number',
      keys:[{timeMs:0,value:0},{timeMs:4000,value:100}]
    }]
  }]});
  constructor() { inject(DestroyRef).onDestroy(() => this.player.destroy()); }
}
```

- Use `play(-1)`, `pause()`, `seek(ms)`, `stop()`, `setSpeed(rate)` and `setLoop({startMs,endMs})`. Attach `[uiPlaybackScroll]="player"` to a focusable scroll region. Explicit commands take priority. Use scene navigation and the range when motion is reduced.
- `player.receive(data)` accepts a newer immutable version. Call `goLive()` to follow it. Seeking or pausing pins the current version. A missing reading stays null. Never send a request from a frame evaluation.
- Use `PlaybackEditor` from `angular/playback-editor` with document, timeMs, session and targets. Handle edit, seek and trackSelected. Update the accepted document with `player.replace(next)`. Keep time drafts on rejection. Tracks with a pageId refer to a drawing on that page, others to app values.
- `PlaybackEditor` uses the last accepted selection for consecutive keystrokes. For the same behavior in a standalone `PlaybackTimeline`, bind the signals themselves to `[selectedTrack]` and `[selection]`. Update both when accepting `keysSelected` and leave them unchanged on rejection. Plain values still work once Angular applies the inputs. The editor preserves a newer selection after a move. It only seeks to the new key position when the parent document reflects that move. Selection and deselection remain available while moving keys. The timeline ignores another move or deletion on that track until the next render, so a reused timestamp cannot target a different key.
- `PlaybackTimeline` keeps the existing template input names and the return types of `selectedTrack()` and `selection()`. If your TypeScript code stores those members as `InputSignal<T>`, use `Signal<T>` to read their current values. `selectedTrackSource` and `selectionSource` expose the actual inputs as `InputSignal<T | Signal<T>>`.
- Use `angular/playback-drawing` to createPlaybackWorkspace, applyPlaybackProjectIntent, projectDrawing and markPlaybackSaved. Pass the projection to DrawingSurface. Forward edits to the original workspace. Persist only playbackProject(state) and match a successful response to the sent contentId. Pass drawingCanvas to the surface only when needed. Set `[showHistory]="false"` on the drawing toolbar and offer undo and redo for the entire project.
- Apply `{type:'capture', data}` to the project to persist a chosen snapshot. Duplicating a position driven by a data series is rejected to avoid overlap. Under reduced motion the user can still listen via the media controls and inspect the linked scene with manual seeks.
- For one existing audio or video player, import MediaPlaybackSync from `angular/playback-media` and bind `[uiPlaybackMedia]="player"`. Observe mediaSyncChange. The actual position drives playback. Reverse and looping controls are unavailable while attached. Use pause and seek to inspect an earlier frame. Handle permissions, storage, request outcomes and recovery in the app.

### Editing and playback on one screen

Create a unique session for each opened document and bind the same object to playback editing via `[session]`. Drawing panels use the session of the editing state. Reloading even the same document ID starts a new session.

1. Collect `pendingDrafts()` from each `DraftOwner` in `drawing-tools` and `playback-editor` before destroying any fields. Track unapplied fields separately from unsaved changes. Show saved only when both are empty.
2. Confirm before reload, deletion or navigation. Use `revealDraft(draft)` to return to the field or review a detached value. Call `discardDraft(draft)` only for fields the user explicitly chose. Stop replacement during composition, submission or a false return.
3. Capture the session, document revision, each `draftRevision()`, time and request number before loading. Recheck them after validating the response. Preserve input and history until replacement can succeed. Keep field tokens private to the live screen.

Update reordering from `itemsChange` and avoid saving twice from `moved`. The app owns authorization, persistence and reconciliation. Resolve an unknown result by querying the original operation ID and checking current permission before proceeding. Never send writes from playback observations. Keep table selection available if an optional chart fails. Remove its lazy import, types and dependency together when retiring it.

#### Checks when combining features

- **Return focus.** For a native `<button #opener>` that stays mounted and enabled use `viewChild.required<ElementRef<HTMLButtonElement>>('opener')`. The single-type overload accepts no `read` option. For a button inside `@if` use `viewChild<ElementRef<HTMLButtonElement>>('opener')` and check it in `afterNextRender` with the component injector. Try the next available button and then a persistent heading with `tabindex="-1"` if focus fails. Revoke permission while editing. Return, reopen and verify that saving remains unavailable. Check permission again before writing.
- **Drafts and Undo.** Type a position and start a reload. Moving to confirmation can fire `change` and `blur`. Keep the edit pending through both. Stop the reload, resume in the original field and simulate a version conflict. Compare raw text, the displayed position and the committed document separately. A preview may move while the committed position and history stay unchanged. Resolve composition and the conflict, explicitly apply, then verify that one Undo restores the previous committed position.
- **Time series.** For ES2022, scan ascending timestamps from the end and return the first timestamp at or before the requested time. Return `null` for an empty series or a request before the first point. Check zero, both endpoints, gaps and later times. Have the parent advance a generation on every series change and correction. After switching away and back, apply a correction and deliver an older response. Reject stale generations and older revisions so the table and chart keep the corrected value and selection.
- **Narrow screens.** In a vertical `<ui-stack [wrap]="false">` give the chart container `inline-size: 100%` and `min-inline-size: 0`. Resize from desktop to 320 CSS pixels at 200% text. Check the page width before and after the chart loads and with it missing. Allow local scrolling in a wide table or plot. Keep notes, captions and selection accessible without clipping the page.
- **Output height.** Let an empty output grow with its contents. Use `font-size: var(--ui-text-body)` for text and `min-block-size: var(--ui-size-control)` when aligning the output with a control. The two lengths have different roles.
- **After reflow.** Switch the chart off, block its load and remove it. Check that the standard graphic and table still share the corrected data and retain selection and notes. If enlarged labels overlap or clip at the edges, put them in wrapping text outside the plot. After following a chapter link, change width and text size. Check the visible heading and focus before interacting again. Respect a reader who has since moved away.
- **Static reading.** Keep the full text and diagrams in the document. Link `<a href="#methods">Methods</a>` to `<h2 id="methods" tabindex="-1">Methods</h2>`. Check the fragment, current chapter, visible heading and focus on entry, link activation, Back and Forward. After rendering, bring the target below any sticky header and focus it with `preventScroll: true`. Avoid adding a history entry during restoration. Test manual static mode, a change to `prefers-reduced-motion` alone, and both together. Automatic movement stops while links and the full text remain usable even if animation loading fails.

### Link a read-only chart to a table

When a table, chart and playback slider share one observation, keep the accepted selection and viewport in one `Signal<DrawingState>` in the parent. For example, bind `[readonly]="true" [state]="diagram()" [navigationState]="diagram"` on `DrawingSurface`. Update that same signal when accepting an `intent`. Leave it unchanged on rejection. PageDown and PageUp can then use the most recently accepted position even after a table click or several keys while zoomed in, before the next render. If a table or slider selects an item whose center is outside the chart, the surface emits a `viewport` intent to reveal it. Update the viewport in the parent only if you accept the move. Return a new `selection` object for each accepted choice, including reselection of the same time. Keep that object unchanged during pan and zoom so users can inspect a different area.

Use a stable ID for each observation. A null selection starts at the first item. Relative navigation pauses if the current item cannot be found or the session or page has changed. Editing and surfaces without `navigationState` use `state`. Without attached audio or video, `PlaybackControls` realigns the thumb with the accepted time even when several inputs return to the original time before the next render.

### Drawing editor

Use the same editor for network maps, sticky notes, forms, screen layouts and approval flows. This example uses the drawing entries available since 0.8.0 under `.ui/generated`. Start on a blank page, choose Node and press Add twice. Turn on Multi-select in the object list, select the other node and apply Connect selection. Arrange left to right and then press Undo to revert just the layout.

The surface and controls share the parent's `DrawingState`. They emit committed operations through `intent`. Check permissions and business rules in the parent, then pass the state accepted by `applyDrawingIntent` back to every component. This example assumes the user can edit the document.

```ts
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ActionControl } from '../.ui/generated/angular/action-control';
import { DrawingSurface } from '../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, type DrawingIntent,
} from '../.ui/generated/angular/drawing-model';
import {
  DrawingInspector, DrawingLayers, DrawingObjectList, DrawingToolbar,
} from '../.ui/generated/angular/drawing-tools';
import { layoutDrawing } from '../.ui/generated/angular/drawing-layout';
import { drawingCanvas } from '../.ui/generated/angular/drawing-canvas';

@Component({
  selector: 'app-drawing', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, DrawingSurface, DrawingToolbar, DrawingLayers, DrawingObjectList, DrawingInspector],
  template: `
    <ui-drawing-toolbar [state]="state()" (intent)="apply($event)"
      (fitRequested)="$event === 'page' ? surface.fit() : surface.fitSelection()" />
    <button uiAction (click)="arrange()">Arrange left to right</button>
    <button uiAction [disabled]="canvasFailed()" [attr.aria-pressed]="useCanvas()"
      (click)="useCanvas.set(!useCanvas())">Canvas</button>
    @if (canvasFailed()) { <p role="status">Canvas unavailable. Editing continues in SVG.</p> }
    @if (rejected()) { <p role="alert">Could not apply the change. Check the selection and layer locks.</p> }
    <ui-drawing-surface #surface label="Network map" [state]="state()" (intent)="apply($event)"
      [canvas]="useCanvas() ? raster : null" (canvasFailed)="fallback()" />
    <ui-drawing-layers [state]="state()" (intent)="apply($event)" />
    <ui-drawing-object-list [state]="state()" (intent)="apply($event)" />
    <ui-drawing-inspector [state]="state()" (intent)="apply($event)" />
  `,
})
export class AppDrawing {
  readonly state = signal(createDrawingState());
  readonly useCanvas = signal(false);
  readonly canvasFailed = signal(false);
  readonly raster = drawingCanvas;
  readonly rejected = signal(false);

  apply(intent: DrawingIntent) {
    const next = applyDrawingIntent(this.state(), intent);
    this.rejected.set(!next.accepted);
    if (next.accepted) this.state.set(next.state);
  }

  arrange() { this.apply(layoutDrawing(this.state(), 'LR')); }

  fallback() {
    this.useCanvas.set(false);
    this.canvasFailed.set(true);
  }
}
```

- SVG is the default. This example also imports the Canvas implementation for switching renderers. For SVG alone, omit the Canvas button, `drawing-canvas` import, `[canvas]`, `(canvasFailed)` and related state and methods. Neither renderer needs an additional graphics package.
- Dragging and arrow keys both emit `move`. Dragging an unselected object emits `select` first. Process those events in order and keep `targets` so a rejected selection cannot move the previously selected object. Handle adjustments, property changes and automatic layout use `update`. Call `surface.fit()` after arranging. The next render fits the paper, visible objects, lines and labels within 25–400% zoom. Use the list and `fitSelection()` if the drawing exceeds the viewport at minimum zoom.
- Choose `LR` for left-to-right layout or `TB` for top-to-bottom. Omit `drawing-layout` when manual placement suffices. Place the toolbar, list, layers and inspector independently. Apply read-only, disabled and busy restrictions consistently to every component and app-owned action.
- Document coordinates start at the top left in CSS pixels. The inspector uses 96 px per 25.4 mm. Store object colors and sizes in the document. Use semantic UI tokens for controls and panel spacing.
- Save the result of `serializeDrawing(state.document)`. On import, pass `parseDrawing(json)` to `createDrawingState` and retain the open document on failure. Associate each save with the document and its sent `contentId`. Only call `markDrawingSaved(current, sentId)` for the matching successful request. Edit status follows `contentId !== savedId` even if the user kept working. Check an unknown outcome against the same request and preserve changes while resolving conflicts.

### Animate disclosure and reordering

This example uses the `angular/motion` and `angular/sortable-list` entries, public since 0.8.0. Import each directive on the screen that needs it. This example keeps the note mounted and applies the review order locally.

```ts
import { Component, signal } from '@angular/core';
import { Disclosure } from '../.ui/generated/angular/disclosure';
import { SortableList } from '../.ui/generated/angular/sortable-list';
import { DisclosureMotion, SortableListMotion } from '../.ui/generated/angular/motion';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [Disclosure, DisclosureMotion, SortableList, SortableListMotion],
  template: `
    <ui-disclosure title="Note" [open]="expanded()" (openChange)="expanded.set($event)"
      [uiMotion]="'standard'">
      <label>Review notes <textarea class="ui-field-control"></textarea></label>
    </ui-disclosure>
    <ui-sortable-list controlId="review-order" label="Review order"
      keyField="id" labelField="name" [items]="queue()" (itemsChange)="queue.set($event)"
      [uiMotion]="'inertia'" />
  `,
})
export class Review {
  readonly expanded = signal(false);
  readonly queue = signal<readonly { id: number; name: string }[]>([
    { id: 1, name: 'Equipment' }, { id: 2, name: 'Travel' },
  ]);
}
```

- Both controls work immediately by default. Omit the motion import and binding on screens that need no movement. Switch to `'none'` to stop an effect. The same controls work with reduced motion or without Web Animations.
- `'standard'` uses the profile's `--ui-motion-duration` and `--ui-motion-easing`. Disclosure's `'spring'` and the list's `'inertia'` use their own curves within the same duration. Inertia slows the row to its destination without tracking finger velocity. Changing the destination starts from the current position.
- Buttons below a disclosure can move while it opens or closes. If the next action is immediate, keep that control in a stable location such as above the disclosure, or omit the disclosure animation.
- Keep keys stable and unique. Pass a new array when the order changes. Retained rows stay in place during a press. New rows appear on release. If the source data changes between pressing the handle and dropping the row, the list cancels that drag.
- On consecutive button presses, the list checks the position and permissions of the same key against the order rendered by the parent. Set `[busy]` to block further moves while saving.
- When a keyboard move would take a row out of view, the list scrolls to reveal it. If the row is too tall, the active control takes priority. Keep drafts in the application by row key if editing should survive unmounting the list.
- Apply the new order in `(itemsChange)`. To persist it, send one request from the following `(moved)` handler. Keep the list mounted until that handler runs. Destroying it synchronously in `(itemsChange)` prevents the second notification. Match responses by request ID. Visual completion cannot confirm a write. Retain drafts across cancellation, failure and unknown results.

## Select English component messages

The English starter config sets `default_language: en`. `default_language: ja` sets Japanese, and existing configs that omit the field keep Japanese. Sync after changing the YAML. At runtime the resolved `locale` selects the built-in text and Intl formatting. Locales whose language is Japanese use Japanese text and other locales use English text. There is no browser-language inference. Keep the business time zone and native date input format explicit where a feature needs them.

UI Foundation passes `UiMessageRequest` with a stable ID and typed named parameters to the app's optional `translate(request, locale)` callback. Use it for library-owned actions, status, instructions and diagnostics. The app continues to supply translated business labels, content and backend errors. The built-in text is visible while an external dictionary loads, when an entry is missing or blank, or when the adapter echoes the requested ID.

Copy the [working lazy dictionary adapter](../skills/ui-development/references/examples/locale-adapter.ts) to the app root, next to `.ui/`. Adjust its generated import and resource URL if your app uses different paths. Pass its `options` signal to `provideUiLocale` at app bootstrap, or bind `options()` to `[uiLocale]` after importing `UiLocaleScope` for a region. Connect the app language control to `switchLanguage` and serve the app's locale JSON at the requested URL. The same adapter is compiled and exercised against the packed npm consumer.

A dictionary can map `uiFoundation.dialog.closeAction` to a translated string, or `uiFoundation.card.expand` to `Show details: {title}`. Keep parameter names from `UiMessageRequest` and translate the whole sentence, including singular/plural or other grammatical cases, in the app's i18n system. After a language switch, the selected locale and direction take effect while the request is pending. A late dictionary response populates its own locale cache. Existing controls and user data stay in place.

A child scope inherits its parent's translator unless it supplies one or uses `translate: null` to select built-in texts. A regional scope wires up native `lang` and `dir`, and respects app-owned attributes. For an app-wide switch, update the document's attributes in your app as well. [Runtime contract](ui-library-runtime-foundation-spec.en.md) · [Upgrade from Japanese keys](ui-message-migration.en.md)

## Register icons

For one icon, register its shape on the component or route that displays it. Import shapes used only on a lazy route in that route’s source file.

```ts
import { Icon, selected } from '../.ui/generated/angular/icons';
import { shape as search } from '../.ui/generated/angular/icons/search';

// @Component({ imports: [Icon], providers: [selected(search)], ... })
// <ui-icon name="search" />
```

For the standard twelve names, import `provideUiIcons` from `angular/icons/defaults` and call `provideUiIcons()`. Existing imports from `angular/core` and `angular/index` also work. For a lazy route that needs both search and a chevron, import the shapes from `icons/search` and `icons/chevron-right` there and call `selected(search, chevronRight)`. A local registration replaces inherited registrations in that injector.

If you use raw `svg[lucideIcon]`, `provideLucideIcons` or `provideLucideConfig` with UI Foundation, install `@lucide/angular@1.52.0`, set `icons: { lucide_interop: true }` in the source YAML, and sync before updating the app. Switch your provider import to `angular/icons/lucide` and call its `provideUiIcons(...extraIcons)` to share registrations. If your app already supplies its own Lucide registry, keep that registry and add `provideUiLucideInterop()` from the same entry. Passing a class imported from `@lucide/angular` also loads the Angular adapter in that route.

At the application root, combining plain `selected(...)` with an empty `provideLucideIcons()` leaves the selected shapes available to `ui-icon`. To clear both registries in provider order, use `provideUiIcons(...)` from the interop entry followed by the empty native provider.

## Application dependencies

The npm package installs the CLI. Install the dependencies for the generated code in the consuming app and record the exact versions in its lockfile. The `0.10.1` verification setup uses Angular and CDK `22.3.2`, RxJS `7.8.2`, `@lucide/angular@1.52.0`, TypeScript `6.0.3`, and, when Tailwind is used, `tailwindcss@4.3.0`. Use your Angular compiler and builder to compile the app.

### Specialist dependencies by entry point

Install only the packages for the entries you use. The version table below lists exact package names. The full `angular/index.ts` entry requires all rows, including engines loaded lazily at runtime. See [distribution assets](#css-and-distribution-assets) for worker paths and files for maps, PDF and spreadsheets.

| Generated entry | Additional packages and assets |
| --- | --- |
| `angular/map` | `maplibre-gl`, `@types/geojson`, MapLibre CSS + worker + shared module |
| `angular/chart`, `angular/gantt` | `echarts` |
| `angular/pdf-viewer` | `pdfjs-dist`, PDF worker + assets + source kit |
| `angular/code-editor` | `@codemirror/{autocomplete,commands,lang-javascript,lang-json,lang-markdown,state,view}` |
| `angular/markdown-editor` | `angular/code-editor` dependencies + `marked` |
| `angular/rich-text-editor` | `prosemirror-{commands,history,keymap,model,schema-basic,state,view}` |
| `angular/diff-viewer` | `@codemirror/{merge,state,view}` |
| `angular/json-viewer` | `jsonc-parser` |
| `angular/scheduler`, `angular/agenda` | `temporal-polyfill` |
| `angular/spreadsheet` | `@hiroshi.inoue/ui-foundation-spreadsheet` (`fast-formula-parser`) Build and serve the formula worker separately. |
| `angular/qr-code` | `@hiroshi.inoue/ui-foundation-qr-code` (`qrcode`) |
| `angular/barcode` | `@hiroshi.inoue/ui-foundation-barcode` (`jsbarcode`) |

For formulas, QR codes and barcodes, use local npm archives that match the CLI version. Run `node --import tsx scripts/pack-engines.ts` in the source checkout used to build the CLI. From `dist/optional`, copy only the archives your app needs into its `vendor` directory. For example, install the QR archive with `npm install --offline ./vendor/hiroshi.inoue-ui-foundation-qr-code-0.10.1.tgz` for a local 0.10.1 build. Commit the chosen archives and lockfile together. The script sets `private: true` for these optional packages.

Use the feature entries above. The full index can require resolution of all of them. The generated type declarations and small ESM files under `angular/engines` reference versioned exports. An absent or mismatched engine fails during bundling. A type check alone cannot prove the engine is installed. When bundling `ngc` output separately, copy `angular/engines` alongside the emitted modules before bundling. Remove the feature, worker and deployment assets before uninstalling its engine. Retain the notices of each distributed archive and the generated notices. The repository's own fixture uses the same engine bytes directly for development.

### Additional package versions

| Package | Tested version | Used for |
| --- | --- | --- |
| `@codemirror/autocomplete` | `6.20.3` | Autocomplete |
| `@codemirror/commands` | `6.11.1` | Editor commands |
| `@codemirror/lang-javascript` | `6.2.5` | JavaScript syntax |
| `@codemirror/lang-json` | `6.0.2` | JSON syntax |
| `@codemirror/lang-markdown` | `6.5.2` | Markdown syntax |
| `@codemirror/merge` | `6.12.2` | Diffs |
| `@codemirror/state` | `6.7.6` | Editor state |
| `@codemirror/view` | `6.43.13` | Editor rendering |
| `echarts` | `6.1.0` | Charts, sparklines and Gantt |
| `jsonc-parser` | `3.3.1` | JSON structure |
| `maplibre-gl` | `6.12.0` | Map rendering |
| `marked` | `18.1.0` | Markdown |
| `prosemirror-commands` | `1.7.2` | Rich-text commands |
| `prosemirror-history` | `1.5.1` | Rich-text history |
| `prosemirror-keymap` | `1.2.3` | Rich-text keyboard operations |
| `prosemirror-model` | `1.25.12` | Rich-text document model |
| `prosemirror-schema-basic` | `1.2.5` | Rich-text schema |
| `prosemirror-state` | `1.4.4` | Rich-text state |
| `prosemirror-view` | `1.42.6` | Rich-text rendering |
| `pdfjs-dist` | `6.4.299` | PDF |
| `temporal-polyfill` | `1.0.5` | Scheduler time and time zones |

For the map or full entry, install the GeoJSON types in the app with `npm install --save-dev @types/geojson@7946.0.16`. The public `angular/index.ts` entry point references the map component and its GeoJSON types, even when the app uses only basic components.

## CSS and distribution assets

Use app-owned styles for page layout and spacing. For example, set the section padding in the app and choose the standard primary action style. With Tailwind, `p-section` uses the same spacing token.

```html
<section class="app-actions">
  <button uiAction emphasis="primary">Save</button>
</section>
```

```css
.app-actions { padding: var(--ui-space-section); }
```

Use the current action inputs when adopting a new appearance. Existing `variant="primary"` and `variant="secondary"` bindings retain their appearance. To migrate `variant="danger"` to the equivalent appearance, use `emphasis="primary" tone="danger"`. Choose a different prominence only when the action has a different priority in its group, and use a label that describes what the action does. See the [action contract](ui-components.en.md#actioncontrol--actionlink).

Load the generated `angular/specialist.css` globally for screens using specialist components. MapView also needs the CSS from the installed MapLibre version.

The CLI, templates, Skill, and generated code carry the MIT license. Retain the package's `LICENSE` and the generated `UI-FOUNDATION-LICENSE.txt` files. Copy the generated license text into the distributable as `ui-foundation/LICENSE.txt`. Preserve third-party notices and corresponding sources alongside their assets. The CLI and checker notices cover their respective tools.

In this table, `assets/` refers to the installed UI Foundation package's assets. Copy the third-party notice tree in full. When distributing PDF assets, also copy the complete PDF source tree, including original notices, font source archives, build recipes, and font mapping. Keep the deployment paths and component URLs in sync.

| Source | Example public location | Component setting |
| --- | --- | --- |
| `pdfjs-dist/build/pdf.worker.mjs` | `/assets/pdf/pdf.worker.mjs` | `PDFViewer.workerUrl` |
| `pdfjs-dist/{cmaps,standard_fonts,wasm,iccs}/` | Matching directories under `/assets/pdf/` | `PDFViewer.assetsBaseUrl` |
| `pdfjs-dist/LICENSE` | `/assets/pdf/LICENSE` | Retain the original license |
| `assets/pdf-source/` | `/assets/pdf/source/` | Copy the entire tree |
| `maplibre-gl/dist/maplibre-gl-worker.mjs` | `/assets/maplibre/maplibre-gl-worker.mjs` | `MapView.workerUrl` |
| `maplibre-gl/dist/maplibre-gl-shared.mjs` | Same directory as the MapLibre worker | Keep the worker's relative import |
| `maplibre-gl/dist/maplibre-gl.css` and `maplibre-gl/LICENSE.txt` | `/assets/maplibre/` | Include CSS and the original license |
| Generated `sheet-formula.worker.ts` bundled as a separate ESM entry | `/assets/sheet-formula.worker.js` | `Spreadsheet.workerUrl` |
| `assets/third-party/` | `/assets/third-party/` | Copy the entire tree, including both notices |

```html
<ui-pdf-viewer label="Application documents" [source]="pdfSource()"
  workerUrl="/assets/pdf/pdf.worker.mjs" assetsBaseUrl="/assets/pdf/" />
<ui-map label="Site locations" [markers]="markers"
  workerUrl="/assets/maplibre/maplibre-gl-worker.mjs" />
<ui-spreadsheet label="Cost worksheet" [sheet]="sheet"
  workerUrl="/assets/sheet-formula.worker.js" />
```

Match the PDF worker version to the PDF library version. Serve module workers with a JavaScript MIME type and Wasm as `application/wasm`. Check that public worker URLs serve the actual files without hitting the app's HTML fallback. Verify CSP against the deployed script, worker, stylesheet, and data origins. For a map that needs external tiles or styles, the app chooses the provider and handles access, attribution, and fallback.

Keep dynamically imported browser engine chunks and worker entries in the deployed build. For SSR, defer browser-only screens until the browser and supply appropriate server fallbacks. Verify the actual server bundle and hydration paths used by the app.

## Check changes and upgrade

The CLI's `check` validates settings, compares generated files, and scans application sources selected by `checks`. In new configurations, `ui/checks/policy.yaml` starts with `source_roots: [src]`. Use actual project-relative paths for those roots and for the optional `checks.tsconfig`.

```sh
./node_modules/.bin/ui-foundation check --config ui.config.yaml --format json
node .ui/generated/check-ui.cjs --config ui.config.yaml --format json
```

The generated checker runs with Node and checks the generated policy against the configuration and selected app sources. `check-ui.cjs` cannot run on its own. Keep the entire generated directory together, including `checker/`, `policy.json` and `CHECKER-NOTICE.txt`. Use the full CLI for generated-file consistency and ownership checks. Keep the checker out of the browser bundle.

When source checks are enabled, the CLI and generated checker load `@angular/compiler` 22.x with `typescript` 6.0.x (or 21.x with 5.9.x) from the app or a parent workspace. Install the app’s development dependencies in CI before checking sources.

In an npm script, use `"ui:check": "ui-foundation check --config ui.config.yaml --require-source-checks"`. For CI that requires source coverage, run `ui-foundation check --require-source-checks` for generated consistency and source checks, or `node .ui/generated/check-ui.cjs --require-source-checks` for the standalone source check. If `angular.json` lists a project outside `checks.source_roots`, review the reported source root and add coverage or document the deliberate exclusion. To adopt checks in stages, pass a reviewed full JSON report with `--baseline ui-check-baseline.json`. See the linked check contract for output fields and scoped exceptions.

Fix errors in app source or the YAML, then rerun the check. Warnings record cases the static checker could not establish. `NOT_CONFIGURED` means no source scan was configured. [Static checks and scoped exceptions](static-checks.en.md)

Enable the translation checks for apps using stable message IDs. The checks cover displayed and accessible copy, message IDs, and named arguments. [Configure translation checks](static-checks.en.md#translation-checks)

Build the app and exercise the actual tasks in the browser after synchronization. Check supported profiles and languages with narrow layouts, longer translated labels, text zoom, and keyboard focus. Exercise pending, failure, partial-data, and retry paths and verify that a language change retains the current draft or request. For media and specialist components, verify worker startup and real asset responses. Track compile results, automated accessibility findings, observed behavior, and visual review separately.

To migrate an existing Japanese app to an English generated default, set `default_language: en`, inspect the sync diff, sync and check, then verify app-owned translations and date/number presentation. Time zone, native input format and business data are unchanged. Older CLI versions reject the new field, so rollback must restore the saved YAML with the matching package and generated files.

When updating the package or YAML, keep the previous package version, lockfile, configuration, generated files, and Skill together as a recovery point. Review dependencies and API changes. Run `sync --dry-run`, `sync`, and `check`, then repeat the applicable app checks. `npm install` updates the package in `node_modules`. `sync` updates the app's copied artifacts. [Interruption recovery](npm-beta-readiness.en.md) · [Upgrade from 0.2.0](npm-beta-release-notes.en.md#030) · [Upgrade to 0.2.0](npm-beta-release-notes.en.md#020) · [Upgrade from beta](npm-beta-release-notes.en.md#010)


### Preserve managed files in Git

Before tracking generated output and the generated Skill, place these rules after broad text rules in the app's root `.gitattributes`:

```gitattributes
.ui/generated/** -text
.agents/skills/project-ui/** -text
```

Replace the first path with the configured output directory in both `.gitattributes` and the attribute check. Start the custom Git attribute pattern with `/` to anchor it at the app root, including for directory names starting with `!` or `#`. Double-quote patterns for paths containing spaces and escape literal brackets inside the quotes with doubled backslashes. For example, an output of `custom output/generated[1]` has this rule:

```gitattributes
"/custom output/generated\\[1\\]/**" -text
```

After staging the generated files and attributes, check every staged or tracked file in both directories. Later patterns and attributes closer to a file can change the effective result. Every file must report `text: unset`. Use the actual output path in this example.

```sh
git --literal-pathspecs ls-files -- 'custom output/generated[1]' .agents/skills/project-ui |
  git check-attr --stdin text
```

Avoid any other byte-changing filter or encoding. Managed files include original third-party notice bytes, and the manifest verifies exact content. [Git attribute precedence](https://git-scm.com/docs/gitattributes)

If an existing checkout is already normalized, save a recovery point first. In a separate directory, use the previous locked package and configuration to reproduce the original bytes. Verify the recorded manifest against the recovered manifest (only line-ending differences are acceptable) and every recovered file against its recorded SHA-256. Verify that the affected checkout has only line-ending differences before restoring. If a non-line-ending edit, missing evidence, or another conflict remains, stop and resolve it separately. Do not rewrite hashes to approve edits. Commit the attributes and verified recovery; check a fresh checkout with `sync --dry-run`, `check`, and a no-change sync.

## Optional browser test for retrying a save

Copy `skills/ui-development/references/examples/dialog-retry.ts` from the installed npm package, or `references/examples/dialog-retry.ts` from the synchronized Skill. In your existing Playwright suite, import `verifyRegistrationRetry` and call it in a test that receives the `page` fixture. Run that spec with your project's Playwright command. Use Playwright's `baseURL` for a relative screen path, or pass the full URL. Adapt the Tab order and focus assertions to the screen, including where focus lands after a failed save.

Set the page URL, accessible names and expected error to match your registration screen. Adjust the intercepted POST route, request body and the two fixture responses to match your API. The example checks the draft after a failed save, retries through the keyboard, and checks focus after the successful retry.

## Screen design guidance

For screen design, the distributed Skill includes an on-demand English guide to information hierarchy, component selection, action scope and recovery. Use the component contracts for actual inputs, outputs and state. For a local implementation fix, read only the relevant contracts and checks; do not introduce a new page structure unnecessarily.
