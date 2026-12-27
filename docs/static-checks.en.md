# Static checks for UI source

[Japanese](static-checks.ja.md)

The YAML configuration generates a policy and a Node.js checker. Start with `check-ui.cjs` for an overview. It loads the modules in `checker/`, which includes third-party libraries in `checker/vendor/`. For routine UI work, check the diagnostics and relevant settings only.

When source checks are enabled, the CLI and generated checker load `@angular/compiler` 22.x with `typescript` 6.0.x (or 21.x with 5.9.x) from the app or a parent workspace. Install the app’s development dependencies in CI before checking sources. The checker uses the standard declarations shipped with that TypeScript installation. It never installs dependencies automatically. After upgrading, run `sync` to remove unchanged, generator-owned files from the old `checker-lib/` directory.

Definite violations in the selected source fail. Runtime values and unknown producers that cannot be established statically remain warnings. A warning is neither a confirmed violation nor proof of safety. Record the reasons for retained warnings and the conditions for reviewing them again in the consuming app.

## Configuration and distribution

Follow `sources.checks` in `ui.config.yaml` to locate the policy, approvals and exceptions. Policy examples on this page show the contents of `ui/checks/policy.yaml`. In an existing single file, put the policy fields, `approved_components` and `exceptions` under `checks`. Source paths are relative to the app root. Globs, absolute paths, parent traversal and symlinks are not supported.

```yaml
# ui/checks/policy.yaml
source_roots: [src]
tsconfig: tsconfig.app.json
```

```yaml
# ui/checks/approved-components.yaml
- module: '@vendor/ui'
  export: AdoptedButton
  reason: External action component adopted by this project
```

```yaml
# ui/checks/exceptions.yaml
- file: src/scroll-specimen.css
  rule: literal-token
  source: 'width:400px'
  reason: Fixed test dimension reproducing scrolling in a narrow region
```

`tsconfig`, approvals and exceptions are optional. `source_roots` cannot be empty; every root needs at least one applicable source file. Generated output, `.agents`, `.git`, `node_modules`, build/dist/coverage and similar directories are excluded. Only the selected source is checked. Older configurations without `checks` report `NOT_CONFIGURED` while retaining configuration/generated consistency checks. New `init` configurations select `src` and do not inherit the author's exceptions or external-component approvals.

```sh
# Edit the app's source configuration, then synchronize and check.
./node_modules/.bin/ui-foundation sync
./node_modules/.bin/ui-foundation check
./node_modules/.bin/ui-foundation check --format json
# Standalone source checker; examples use the default output.
node .ui/generated/check-ui.cjs --config ui.config.yaml
node .ui/generated/check-ui.cjs --root /absolute/application --config ui.config.yaml --format json
```

Add `"ui:check": "ui-foundation check --config ui.config.yaml --require-source-checks"` to the app's `package.json` and run it before CI/build. The CLI does not edit the app's package.json automatically. Update app imports when moving output. The checker runs in Node and must not enter the browser bundle.

The standalone checker validates YAML, compares it with generated policy and scans source. Reconstructing generated output and detecting unowned files are responsibilities of the full CLI. Standalone success does not establish generation consistency. Update configuration/package version and run `./node_modules/.bin/ui-foundation sync`; generation, ownership, idempotence and migration follow the [design contract](design.en.md).

## Translation checks

Enable `i18n` in the check policy for an app that uses stable message IDs. Leave the key absent when using the previous translation API. The check scans Angular templates and TypeScript in `checks.source_roots` and reads only the dictionaries you select.

```yaml
source_roots: [src]
i18n:
  functions: [t]
  pipes: [translate]
  dictionaries:
    - file: src/orders.messages.json
      complete: true
```

Register the function and pipe names your app actually uses. Functions receive the ID and optional named argument object, as in `t('order.count', {count: 3})`. Pipes receive the ID on the left and an optional named object after the colon. Set `display_bindings: [toastMessage]` to include a custom display input. Set up a generated `injectUiMessageText()` or `injectUiMessage()` field on the Angular component to have its direct calls checked in templates and host bindings. The checker reads only statically supported IDs and named argument shapes. When a template-local name hides the field, use `this` to refer to the component field explicitly.

Use a flat JSON file for app-owned message IDs. A string can declare required names with `{name}` placeholders. Use a `parameters` object for explicit types. Supported types are `string`, `number`, `boolean`, and `null`. The checker resolves the library's own IDs and types from the shipped contract. Selected app files form one dictionary scope, so an ID found in any selected file is present. To detect a missing ID for a particular language, check that language’s complete catalog without selecting other languages’ copies.

```json
{
  "order.save": "Save order",
  "order.count": { "parameters": { "count": "number" } }
}
```

Suppose the following template creates a raw-text warning for the button label, another for the accessible label, and an argument error for `count`.

<!-- i18n-check: before -->
```html
<button data-testid="save-order" aria-label="Save order">保存</button>
<p>{{ t('order.count', {count: '3'}) }}</p>
<p>{{ 'uiFoundation.actionControl.busy' | uiStableMessage }}</p>
<p>{{ order.reference }}</p>
```

Add the copy to the app's catalog and pass the number as a named argument. Angular `i18n` and `i18n-aria-label` are also accepted for copy owned by Angular's localization flow.

<!-- i18n-check: after -->
```html
<button data-testid="save-order" [attr.aria-label]="t('order.save')">{{ 'order.save' | translate }}</button>
<p>{{ t('order.count', {count: 3}) }}</p>
<p>{{ 'uiFoundation.actionControl.busy' | uiStableMessage }}</p>
<p>{{ order.reference }}</p>
```

| Diagnostic | Action |
| --- | --- |
| `i18n-raw-text` warning | Translate the displayed text, including app-defined error messages selected by a backend status code. Test IDs, route properties, and received data are outside this rule. |
| `i18n-message-reference` or `i18n-message-arguments` error | Fix the ID or selected dictionary. Pass the required named arguments with the indicated types. Removing an ID from a complete dictionary can create an error without any template edits. |
| `i18n-fragment` warning | Move the whole sentence into one message and pass inserted values in its argument object. |
| `i18n-unconfirmed` warning | Verify which ID, arguments, and dictionary are used at runtime. Set `complete: false` for a selected dictionary that represents only part of the app's available messages. |
| `i18n-legacy-key` error | Use a stable library ID or register the app's translation path and use an app-owned ID. |

After changing the YAML, run the installed CLI's `sync`, then run `check --format json`. Both the CLI and generated checker use the same source rules. Use a reviewed baseline for existing errors. For a deliberate one-site exception, copy the complete `source` value from the diagnostic and record the reason and review trigger. Confirm lazy catalogs and language switching in the actual app.

## Workspace coverage and existing findings

When the project root contains `angular.json`, the checker compares each project's `sourceRoot` (or `root` when omitted) with `checks.source_roots`. A project outside those roots yields an `uncovered-project` warning with its name and path. The scan still uses only the configured roots. To document an intentionally excluded project, add its name and reason under `checks.excluded_projects`:

```yaml
source_roots: [src, projects/admin/src]
excluded_projects:
  - name: playground
    reason: The playground is validated by its own CI job
```

Use `--require-source-checks` to make `NOT_CONFIGURED` exit 1. Both the full CLI's `check` and the standalone checker accept this flag and `--baseline <project-relative-json-path>`.

An existing app can capture a reviewed baseline with a full `check --format json` run and save that output as a project-owned file. A full run with existing violations exits 1, so check that the JSON contains the source report you intend to adopt. Run `check --baseline ui-check-baseline.json` to fail on new violations and inspection failures. Matching errors are listed in `source.existing_diagnostics` (top-level `existing_diagnostics` in the standalone output). Matching uses file, rule, parsed violation subject and structural context with occurrence counts. A finding moved to a different CSS condition, template parent, or TypeScript target or branch is a new violation. Unrelated edits and formatting whitespace in supported CSS values and HTML opening tags do not change the match. Diagnostics retain the original source text as evidence. Findings without a supported subject or context remain active. Capture a fresh full report when an older baseline lacks identity metadata. Source warnings, read/parse failures and invalid exceptions remain active; the CLI still checks generated files. Omit the flag for full enforcement. Review baseline changes explicitly.

The `generated-internal-import` warning checks where a TypeScript import or re-export resolves, including aliases in the configured tsconfig. The checker prefers engine-free entries when the same names are available. Split mixed imports by feature when suggested. The development version accepts `angular/popup` for `Tooltip` and `angular/notification` for `Snackbar`. Direct imports from `angular/floating-panel` and `angular/notifications` still trigger a warning. For `angular/overlay` and `angular/dialog`, use only the named exports in the [consumer guide](ui-library-consumer-guide.en.md#import-generated-components). The checker still accepts `angular/overlays`, `angular/notices` and `angular/index`. Compiling the full index requires all specialist dependencies. App-owned imports and wrappers using a public entry point remain valid. If a dependency must remain internal, add a narrow exception with a reason and when to review it again.

## Adopt checks screen by screen

```yaml
source_roots: [apps/portal/src/screen.ts]
local_component_roots: [apps/portal/src, packages/shared/src]
tsconfig: apps/portal/tsconfig.app.json
unchecked_local_components: warning
```

`source_roots` selects files for quality checks. `local_component_roots` establishes app ownership from resolved TypeScript source declarations within the project. When omitted, the checker uses the project root. In a monorepo, use the workspace as the checker project root and list app and shared source directories that TypeScript can resolve directly. Listed roots must be existing project-relative directories. Globs, traversal, generated/build/dependency directories and source symlinks are rejected. Workspace package links that the existing TypeScript IO boundary cannot read require a direct in-project source mapping or separate support.

When a template uses an app-owned component or directive outside `source_roots`, the report shows `unchecked-local-component` once per screen and declaration. It identifies the use, declaration file and selector. With `warning`, this finding alone leaves the exit code at 0. The default `error` makes it exit 1. Caller checks still run. The checker counts the child body only when it is selected for inspection. An uninspected body cannot certify CSS custom-property supply or the possible values of host state. Unused imports do not produce this diagnostic.

For gradual adoption, add the child file or directory to `source_roots` as you migrate it. For an app-wide check with known quality violations, select the entire app and use a reviewed baseline to track those violations. The unchecked component diagnostic stays active with a baseline and is ineligible for reasoned exceptions. Remove legacy `unapproved-component` exceptions for app-owned children as you enable warning mode or add those children to the inspection roots. Keep external approvals and review any remaining exceptions separately.

External approval requires the actual installed package module and its public export name in `approved_components`. The checker follows aliases, namespace references, re-exports and resolvable Angular scopes. A local barrel or tsconfig alias does not supply a package identity. A genuine package re-export used by the template scope can supply an identity. For an explicitly non-standalone screen, include its declaring NgModule in `source_roots` if the current TypeScript program cannot reach that module. If an NgModule has imports or exports that cannot be resolved statically, the checker reports incomplete scope coverage. Unresolved declarations and project-local declaration-only files cannot establish app ownership.

## Inputs and results

The checker parses TypeScript/Angular syntax: inline/external templates and styles, host metadata, `HostBinding`, class/style/ngClass/ngStyle and statically identifiable DOM style writes. It does not search comments or ordinary business strings as CSS, or execute app code.

`HostBinding` is identified through the real Angular export, tracking import aliases, namespaces and explicit re-exports. Even without Angular declarations in the consumer, explicit named import/re-export chains are followed for up to32 symbols. Member decorators depending on unavailable declarations remain unknown; CSS-writer completeness is not certified. All finite key candidates are checked; no argument means the member name; unknown keys and invalid types produce warnings. Conditional keys do not become unconditional producers. Exclusive class/id choices retain their computation/instance association. Choice products stop at128 candidates and report unexplored cases. `attr.style`/`attr.class` are checked; ordinary attributes such as `attr.style.color` are not mistaken for style declarations. Same-named local functions or shadows are not treated as Angular APIs.

Logical DOM-style assignments inspect every right-hand side that can write. `+=` treats the prior value as unknown and checks known fragments without promoting them to complete CSS supply values. Unsupported compound assignments and storage-changing `++`/`--` retain warnings. Numeric unary `+`, `-` and `~` use their computed result; a nonzero value is not permitted as if it were zero.

For a direct call to the DOM method `Element.animate()`, the checker inspects the second argument. A numeric duration and the `duration`, `delay`, `endDelay` and `easing` options follow the CSS motion token rules. Times are in milliseconds. Zero and the automatic duration are allowed. For spreads and identifiable `const` objects, the checker follows each timing key across branches and discards values overwritten on every path. It tracks simple assignments in the same block before a call, including writes through constant aliases. Spreads and numeric copies use the value at the point of copying. The right side of an assignment reads the previous value. The checker includes `??` defaults when a property may be absent. Each timing field is checked independently. For repeated conditions or a large initial search, the checker can fix the values of up to four unchanged boolean variables or parameters along a path. A ternary, logical negation or conditional spread that tests only truthiness treats `false`, `null` and `undefined` alike. With `strictNullChecks: false`, even required `boolean` parameters and parameters with defaults can receive `null`. If an expression such as `??` distinguishes `false` from `null` or `undefined` and the checker cannot determine the value, it reports a warning. Each initial search and subsequent evaluation allows up to 128 reads. On overflow the checker first tries branches where fixing a condition is likely to save more reads. This bounded search can leave some combinations unexplored. An unresolved field produces an `unresolved` warning while fixed values in the other fields are still checked. Array lookups and deeply nested property reads may remain unresolved. Conditional mutations, method calls and passing the object to other code can leave timing unresolved and produce an `unresolved` warning. Check the active profile and reduced motion at runtime. This check excludes keyframe data and unrelated methods named `animate`.

In the development version the checker warns with `unresolved` when an expression statement discards the result of `requestExecution`, `receiveExecution` or `stopExecutionObservation`. It resolves named imports, including aliases, and namespace member calls to their generated function declarations. Parentheses, `void` and `await` around a discarded call are included. This check does not infer behavior from a local function name, a structurally identical adapter, calls through copied function values, or later use of an assigned result. Test state updates before I/O, server authorization, result lookup and duplicate prevention separately.

The same discarded-expression check applies to `applyDrawingIntent` and `markDrawingSaved` from `angular/drawing-model`. Direct value imports, re-exports and literal dynamic imports of `konva`, `dagre`, `@dagrejs/dagre` or their subpaths trigger review. Type-only references and local mappings are excluded. Check wrappers, computed paths, accepted edits, saved versions and actual interactions separately.

Playback checks flag direct value references to `@motion-canvas/*`, `remotion` and `@remotion/*`. Type-only references and local path mappings are excluded. A discarded expression statement also triggers a warning if it resolves to the generated `applyPlaybackIntent`, `appendPlaybackData`, `applyPlaybackEdit`, `keyframeDrawing`, `applyPlaybackProjectIntent` or `markPlaybackSaved`.

The checker looks at inline first-argument callbacks to `effect`, `computed`, `requestAnimationFrame` and `setInterval`. A read of a generated controller’s `frame()` or `state()` prompts review of a timer driving that callback and calls named `save`, `approve`, `notify`, `send`, `submit`, `fetch`, `requestAnimationFrame` or `setInterval` inside it. Unrelated namesakes can trigger warnings. Aliases, callbacks passed by reference, nested functions and wrappers may escape detection. Verify requests and effects separately during seek, reverse and disposal.

Direct value imports, re-exports and literal dynamic imports of `motion`, `motion-dom`, `framer-motion`, `animejs`, `ola`, `shifty` and `tweenjs`, including their subpaths, produce a review warning. The check skips explicit type-only references and module names resolved to local code. It also warns when a matching package name cannot be resolved. Use the generated `angular/motion` entry when it meets the interaction requirements. Review any specialist dependency separately from `approved_components`.

For DOM `Animation` objects, direct uses of `await animation.finished`, `animation.finished.then(handler)`, assignment of an `onfinish` handler and `addEventListener('finish', handler)` produce an `unresolved` warning. This includes types that inherit the DOM `finished` property and logical assignments to `onfinish`. Visual cleanup also uses these hooks, so a warning alone cannot establish misuse. Verify that saves and approvals follow the operation result even when motion is interrupted or skipped. Removing a handler and calling a signal such as `finished()` are outside this check. The checker does not follow a promise stored in another variable, control flow across functions, `transitionend` or `animationend`.

CSS uses PostCSS; SCSS follows [postcss-scss parsing](https://github.com/postcss/postcss-scss). Sass compilation, variable evaluation and mixin expansion are not run. Unresolved variables/mixins remain unknown.

| Input | Checks |
| --- | --- |
| Tokens | Colors, font families/sizes, line height, weight, spacing, radii, dimensions, borders, motion and opacity: literals, direct primitive references, undefined semantics and wrong roles. |
| CSS values | Shorthands, logical properties, functions and fallbacks, including the literal in `calc(var(--ui-space-page) + 12px)`. Zero, inheritance/reset, suitable structural keywords and dimensionless calculation coefficients are allowed. |
| Tailwind | Protected utilities and state/responsive variants: declarations from the pinned built-in parser undergo the same CSS value checks. |
| Native dimensions | HTML/SVG `width`/`height`, distinguished from same-named business inputs on Angular components. In Angular templates, SVG `rect` width and height attributes describe drawing geometry. The viewport, CSS dimensions, fill and stroke remain in scope. |
| Angular components/directives | Native HTML, generated components, inspected app-owned declarations and standard Angular core/common/forms/router are allowed. Used app-owned declarations outside the inspection roots produce a coverage diagnostic. Approve external components by installed package module and public export. |

Generated Tailwind utilities connect to policy semantics. Local classes are checked through their CSS declarations; Emulated/ShadowDom component classes are not allowed in unrelated components. Global CSS and explicit `ViewEncapsulation.None` classes can be shared. App Tailwind configuration, plugins and imports are not executed. Numeric utilities and concrete arbitrary values violate the contract. Arbitrary-value purposes follow Tailwind type hints/default behavior: for example `text-(length:--ui-text-body)` and `border-(length:--ui-border-control)`. Unresolved slash-modifier variables warn. Named breakpoints are framework structure; explicit dimensions such as `min-[900px]` or `@min-[40rem]/sidebar`, including compound variants, need individual exceptions.

External component identity follows import aliases/re-exports. Alias names or attribute spelling alone do not grant approval. Services, pipes and models are distinguished from UI components; this is not an exhaustive acceptance check for external rendering engines.

Results include file, line/column, rule, reason, suggestion, counts, unknowns and applied exceptions, with JSON available. Violations, invalid configuration, missing targets and read/parse failures exit1. The normal CLI and standalone checker exit0 for warnings alone and retain their locations/counts.

## Finite expression tracking

Constants, arrays, concatenation and finite conditional branches are inspected. All determinable value branches are checked even when their condition is dynamic. Toggling a fixed class name creates no new class name. Input defaults, annotations alone and mutable initializers do not guarantee runtime values.

Analysis covers real-symbol-verified readonly Angular `computed`, arguments and normal returns of closed private helpers, limited Map writes and array/index loops. Membership/own-key/safe-integer throw guards narrow values only within verified builtin identity and mutation paths. Escaping values/helpers, mutation, unknown callbacks and unsupported control flow remain warnings. Guarded ASCII identifiers with fixed class prefixes are finalized only after showing they cannot reach the pinned Tailwind registry/utility grammar.

Methods on exposed instances do not acquire a closed value range even if their normal body or known replacement returns are additionally inspected. Const callable aliases, synchronous functions and limited known-own-data `Object.assign` are associated; unknown receivers/factories/spreads/accessors/keys/multiple sources remain unknown. A definite pre-initialization failure within a confirmed same execution frame, such as a synchronous IIFE, is excluded from candidates, distinct from later closures, async/generators, reflection and unknown call sites. Arbitrary methods/getters are not executed.

## CSS overrides and inheritance

Custom properties are checked against known candidates that can reach consumers. The checker does not select a cascade winner or prove exhaustive coverage of unknown writers/dynamic CSS. Conditional definitions under state/ancestors/media/supports alone cannot establish unconditional consumption. Unresolved style bags, resets, cycles and uncertain inheritance retain warnings while known literal/token violations are still detected.

Candidates retain CSS owner, applicable instance, actual native element, host computation origin, selector/condition and lookup layer. Aliases are evaluated at their defining computation origin, without borrowing dependent values from a consuming child/sibling/pseudo-element/other instance. This association is retained across multiple `styles`/`styleUrl(s)`, shared stylesheets, parent templates, same-element directives and known host metadata/HostBinding supplies. Equal stylesheet text does not allow reusing another stylesheet's reachability result.

Simple tag/class/id selectors and finite class/id bindings are checked per element/branch. Matching only some elements does not establish complete supply: missing values and unknown classes/IDs remain. Complex selectors check candidates consistent with known terminal conditions and retain unknowns. Comma-separated Angular selectors are alternatives, not a conjunction of class/tag requirements.

On one physical host, incoming parent values and child-owned values are separated at the initial lookup; dependent aliases consult all needed layers. HostBinding key choices retain independent associations even when class values are unresolved. Exclusive class/id choices are not combined as separate producers. Incoming parent values are not reflected as new child writers; child CSS/metadata/HostBinding remain candidates. Parent-scoped CSS is not copied into a child's definition pool. Actual native-ancestor supplies pass to actual descendants, not backward to siblings/hosts. `@property` inheritance boundaries, host writes and pseudo-element definitions remain distinct.

`ng-container` is transparent. Styles of non-rendering template elements are not producers. Views inside explicit `ng-template` can move to another outlet, so outer-host DOM ancestry/document reachability is not established. Known candidates from actual ancestors, same elements and component hosts inside the view remain.

External document CSS, shared None CSS and Emulated/ShadowDom scoped CSS have distinct reachability. Document selectors do not apply inside a shadow tree; inherited custom properties reaching its host differ from selector application inside it. Standard ShadowDom's own styles and None CSS supplied through Angular `SharedStylesHost` are internal candidates. Standard ShadowDom internal shared reachability can sometimes be established even if outer-host placement is unknown. Unknown encapsulation, isolated renderers and uncertain placement are not inferred as document/shared destinations.

When external global CSS or parent None CSS consumes a child's internal native element, it binds to the verified actual native element and the same instance's host resolver. Host aliases are not recomputed using a leaf's same-named values; adding a native consumer does not duplicate checking of the same host. Untransformed `:host` in None CSS is not treated as that None component's own host definition; valid global selectors and host bindings are checked. Not all routes from shared-CSS `:host` to its enclosing ShadowRoot host, arbitrary child-internal scoped CSS that avoids the host, or dynamic adopted stylesheets are covered.

Cycles use the pair of resolver environment and referenced name, not alias name alone. Same-named aliases at different computation origins are followed; true cycles at one origin remain unknown. Unexplored cases remain after alias depth32,512 candidate visits per declaration, parent depth8,32 parent branches or incoming-owner expansion budget128. Literal values outside aliases are still inspected. Diagnostics/use categories are not mixed into the computed-value cache.

## Reasoned exceptions

For placement dimensions, data colors, circles and assistive-technology clipping outside the recognized patterns, review the purpose and generation path before deciding whether an exception is needed. Ordinary UI values return to semantics. A use exception is a limited token-requirement permission, not approval of actual dimensions, interactions or arbitrary-input safety.

Match exactly one diagnostic using file, rule and the complete JSON `source` snippet. Repeated snippets can be narrowed by `line`/`column`. Moved positions, no match, multiple matches or duplicate exceptions are configuration errors. Explain the use and why it is not tokenized. Exceptions remain separately listed and do not alter input source. Whole-file exclusions, automatic approvals from detections and exceptions hiding read/parse failures are unsupported.

Alias violations include the consumer declaration and ` :: name=candidate-value` in `source`, so a literal-only exception cannot silently approve new overrides/dependencies. If an old exception also matches a new candidate, multiple-match failure results. Regressions detect changes to the supporting source/helpers of authoring structural/data exceptions. That evidence preservation is not a standalone proof of arbitrary data flow.

## Verification scope and completion

Completion means these rules run on selected source and retained warnings have traceable reasons/recheck conditions. Arbitrary runtime data flow, unknown CSS supply, the full cascade, external engine internals, real user understanding and overall visual/accessibility quality need separate verification. Passing finite browser tests of DOM measurements, image decoding, async updates or interaction sequences does not by itself resolve static Unknowns.

## Before adding an exception

Check template imports and set `checks.tsconfig` to the application configuration that resolves path aliases. A scoped Angular framework directive must match the element selector itself (e.g. RouterOutlet). An attribute alone cannot establish a tag. Inspected local roots use ordinary declaration matching. The checker does not prove bootstrap calls. Review CDK behavior directives by public export even when they only control structure. Review visual components for token and state compatibility too.

Full viewport dimensions on the corresponding axis, subtraction of variable offsets and parent caps on grid tracks, `width` or `inline-size` (including minimum and maximum) such as `min(100%, var(--ui-size-grid-item))` may be structural. Fixed spacing, fallbacks and alias writers remain checked. Review circle geometry, safe-area expressions, explicit query thresholds and data drawings by purpose. A visually hidden rule needs absolute positioning, both dimensions at 1px, hidden overflow, nowrap and inset(50%) clipping together to admit that geometry and optional -1px margin. Only the static standard select chevron with matching path and attributes admits its two-unit stroke. Verify actual accessibility separately.

Map a length primitive to `size.app-action-column` in semantic and use `var(--ui-size-app-action-column)` if existing roles do not fit. CSS declarations cannot register reserved semantic names.

In JSON, `unresolved_properties` groups warnings by name. Follow zero-based `diagnostic_indexes` into diagnostics. The source report lives under source in CLI output and at the top level in the generated checker. Files in `declaration_files` contain same-name CSS declarations, not proof of coverage or cascade precedence. Check scope, Sass expansion and dynamic producers. Groups index emitted warnings only. A declaration with several unresolved variables may emit a single warning.

### Variables inherited from Angular global styles

For a single Angular application, check the injected build styles listed in angular.json that are already in the inspected files. Component styles without local candidates can use a top-level `:root` declaration. Dependencies compute at the root and are checked against the consuming property. A descendant cannot supply a missing dependency. Multiple projects, configuration-specific styles overrides, non-injected sheets and Shadow DOM are outside this inference.

Retain warnings for uncertain coverage such as imports, dynamic writers, conflicting definitions, registrations, conditional supply and cycles. A direct relative `@use './layout'` from the global SCSS entry can supply candidates to an inspected `_layout.scss` without executing Sass. Known invalid values may produce errors alongside uncertainty warnings. JSON `document_root_properties` groups these errors by declaration. Follow zero-based `diagnostic_indexes` into diagnostics for individual uses. A declaration may supply many values and uses. The checker does not determine the runtime cascade winner.
