# Profiles and two-layer token design

[Japanese](design.md)

## Purpose

The foundation lets the same UI components vary substantially in color, spacing, typography, dimensions and shape for user goals, experience and environments. AI proposes configuration and composition; ordinary programs generate/check from adopted YAML. There is no runtime LLM API.

Two-layer tokens and profiles are the initial structure. There is no compatibility layer for old preset/density settings, CSS variables or generation paths.

## Source configuration

The app owns the root `ui.config.yaml` and all YAML files listed in `sources`. Track them together. `init` creates a split configuration. Pass the root path to the CLI.

### Split configuration

```yaml
schema_version: 2
output: .ui/generated
default_profile: guided
default_language: en
sources:
  context: ui/context/project.yaml
  profiles:
    guided:
      context: ui/context/profiles/guided.yaml
      semantic: ui/tokens/profiles/guided.yaml
    dense:
      context: ui/context/profiles/dense.yaml
      semantic: ui/tokens/profiles/dense.yaml
  primitives: ui/tokens/primitives.yaml
  semantic: ui/tokens/semantic.yaml
  checks:
    policy: ui/checks/policy.yaml
    approved_components: ui/checks/approved-components.yaml
    exceptions: ui/checks/exceptions.yaml
```

Each source contains the data for its section. For example, the primitives file starts with primitive names, and the exceptions file contains a list. Use `[]` for an empty list.

| Source | File contents |
| --- | --- |
| `context` | Product, goals and constraints |
| `profiles.<id>.context` | `label`, `context` (audience, usage, goals and constraints) and `guidance` |
| `profiles.<id>.semantic` | Role overrides such as `color.action: green`, or `{}` for no overrides |
| `primitives`, `semantic` | Concrete values and shared role references in separate files |
| `checks.policy` | Source roots and other check settings |
| `checks.approved_components`, `checks.exceptions` | Separate lists of approved external components and reasoned exceptions |

The profile ID pairs the two files. Both paths are required when using this form. Edit `ui/context/profiles/dense.yaml` to change who the design serves, and `ui/tokens/profiles/dense.yaml` to change how its roles map to primitives. The latter file contains the role mapping directly. A profile override also affects roles that use this role as their default.

Resolve source paths relative to the root YAML directory. Keep output and check targets relative to the app root. Use normalized descendant paths ending in `.yaml` or `.yml`. The loader rejects symlinks, generated directories, repeated sources, duplicate definitions, aliases and nested source directives.

The CLI and generated checker use the same loader. Existing v1 files still work. To migrate, follow the [Git checkpoint and verification steps](ui-library-consumer-guide.en.md#split-or-restore-yaml). Splitting leaves resolved values and policy unchanged.

### Configuration fields

- `schema_version: 1` for a single file, `schema_version: 2` with explicit sources.
- `context`: product/goals/constraints, used as AI decision context.
- `output`: project-local dedicated generated directory.
- `default_profile`: default profile ID.
- `icons.lucide_interop` is an optional boolean. Set it to `true` to generate the Lucide DI integration entry. By default the app uses generated icon data and the shared renderer.
- `default_language`: optional `en`/`ja`, selecting initial built-in messages/Intl locale. Init writes `en`; `init --language ja` writes `ja`; older omitted settings retain Japanese. Time zone, native date-input format, business data and visual tokens are unchanged.
- `primitives`: names mapped to `{ type, value }`, the only layer holding concrete design values.
- `semantic`: roles referencing primitive names, forming the base for all profiles.
- `profiles`: IDs mapped to label, context (audience/usage/goals/constraints), guidance and semantic overrides.

Generated `angular/locale-defaults.ts` is generator-owned; change language in YAML. Runtime provider/scope/explicit-prop precedence is retained. Rollback to older CLIs restores saved YAML without the new field together with its matching package/output.

The CLI does not infer appearance from context/guidance prose. Profiles are not automatically selected by age/role; the app applies an initial choice or an explicit user selection. AI may propose new palettes/scales; no fixed aesthetic or palette is required.

Primitive types: `color` (opaque3/6-digit hex), `length` (nonnegative px/rem/em), `fontFamily` (local font list), `number` (finite nonnegative), `duration` (nonnegative ms/s), and `easing` (standard CSS names). Arbitrary CSS, URLs and var() expressions are not accepted. Semantic tokens directly reference primitives; there are no semantic-to-semantic references or cycles.

Names use `category.kebab-case-role`. Additional roles are supported. Foundation-required roles and reference types are:

| Category | Required roles | Type |
| --- | --- | --- |
| color | text, muted, surface, background, border, action, action-hover, on-action, link, tab-selected, danger, danger-hover, on-danger, success, success-surface, warning, warning-surface, error-surface, focus, disabled-surface, backdrop, shadow | color |
| font | body, code | fontFamily |
| text | body, small, heading, avatar | length |
| leading | body, heading, control | number |
| weight | body, heading, control | number |
| space | page, section, field, control-x, control-y, control-gap, table-x, table-y | length |
| radius | control, surface | length |
| size | control, icon, dialog, content, table-column-min, table-viewport, input-max-height, form-label, grid-item, sidebar, avatar, elevation-blur, overlay-min, dialog-min, drawer-inline, drawer-block, navigation-rail, mega-menu, navigation-column, knob, collection-item, collection-viewport, media-viewport, visualization-viewport | length |
| border | control, focus, focus-offset | length |
| motion | duration | duration |
| motion | easing | easing |
| opacity | watermark, map-region | number |

Opacity values range from 0 to 1.

Avatar text uses `text.avatar`; map-region opacity uses `opacity.map-region`. Add these roles to older configurations before resync. The example maps avatar text to its existing avatar-dimension primitive and opacity to0.25, preserving both profiles' earlier appearance.

Unsupported versions, unknown structural fields, duplicate keys, missing references, wrong types, missing required roles, unknown default-profile IDs and unsafe values are rejected with location/reason. Defined text/background pairs are contrast-checked per profile. That numeric check does not establish overall UX/accessibility acceptance.

`size.collection-item`/`size.collection-viewport` are positive lengths for fixed-height virtual lists; `size.media-viewport` is for media; `size.visualization-viewport` is for diagrams. They differ from `size.table-viewport` and may reference independent primitives per profile. Even if all sample viewports use480px, components read purpose-specific semantics. Catalog numbers, map coordinates, image pixels and QR encoding pixels are data, distinct from UI-color/dimension configuration.

`color.action`/`color.action-hover` are primary-action backgrounds and `color.on-action` is their text. Navigation/breadcrumb text uses `color.link`; selected-tab text/underline uses `color.tab-selected`. Roles can reference the same primitive when concrete colors match. Normal transparent links are used over surface/background; hover/current links over background. Both pairs are checked at4.5:1. Selected tabs are checked against explicit surface at4.5:1. Do not reuse bright action backgrounds as link/tab text. Verify any additional app-owned backgrounds separately.

## Generation and use

```text
Users, goals and environment
  → people/AI propose primitives and mappings
  → adopt YAML
  → validate types and resolve every profile
      ├─ tokens.css (primitives and every profile's semantic tokens)
      ├─ tailwind.css (@theme inline connections to the same tokens)
      ├─ angular/ (semantic-token components and structural CSS)
      ├─ profiles.ts / resolved.json / policy.json / manifest.json
      ├─ check-ui.cjs / checker/ / CHECKER-NOTICE.txt
      └─ .agents/skills/project-ui/ (app context and AI design instructions)
```

CSS variables use `--ui-p-...` and `--ui-category-role`. Components/screens use only semantic tokens. Tailwind `bg-color-action`, `px-control-x`, `font-family-body` and similar utilities connect to the same variables. Literal numeric/arbitrary utilities are not the standard design workflow.

Because Tailwind shares `text-*` between color/font size and `font-*` between family/weight, generated names distinguish purpose: `bg-color-action`/`text-color-on-action`, `text-size-body`, `font-family-body`, `font-weight-body`. Adding the same body/control role in different categories does not overwrite the other. Additional roles producing colliding theme variables, such as spacing/size, are rejected with location. There are no aliases for old utility names.

`:root` receives the default profile. Each `data-ui-profile="ID"` scope redefines all semantic mappings, preventing outer-profile leakage through partial inheritance even when nested. The app prevents selecting unknown IDs.

Tailwind v4 uses top-level `@theme inline`. Generate CSS and load it rather than passing YAML directly to Tailwind. See the [official theme specification](https://tailwindcss.com/docs/theme#referencing-other-variables) and [CLI](https://tailwindcss.com/docs/installation/tailwind-cli).

Init creates a starter without overwriting files. `sync --dry-run` reports changes without writing output; sync deterministically generates the same content for the same input/tool version. Previous-manifest checks reject manual edits, unowned-file collisions, symlinks and output outside the project. Check verifies configuration/output agreement and manifest ownership. Optional `checks` additionally scans selected Angular/CSS/SCSS source; see [targets, exceptions and unknowns](static-checks.en.md).

Define app-specific dimensions such as `size.app-action-column` within an existing semantic category and reference a length primitive. Viewport and grid bounds can express structure. Use semantic roles for the spacing and column widths inside those expressions.

The fixed Skill's ownership.json holds schema_version/output/manifest_path; its hash is owned by the output's v1 manifest. The registry does not hash the manifest itself. Output migration reads the old manifest from this machine metadata and verifies old/new output plus all Skill files. It removes only old-owned files, then establishes new manifest, registry update and old-manifest retirement. Ordinary I/O failures restore every attempted file, including both manifests/registry. Sync and dry-run exclusively acquire root `.ui-foundation-sync.lock` and reject concurrent runs. Successful ordinary restoration removes the run's marker; forced termination/incomplete restoration leaves it to block later sync. Neither PID nor age automatically clears it. Atomic multi-file transactions/automatic forced-termination recovery are not guaranteed; follow [interruption recovery](npm-beta-readiness.en.md#concurrent-execution-and-interruption).

Legacy v1 without a registry upgrades by sync at the same output. Combining first upgrade and output movement requires sync-only `--from-output <previous-output>`, also compatible with dry-run. Explicit old paths do not bypass corrupt registries/hash mismatches. The tool does not parse prose context, search all project manifests or adopt same-content unowned files. There is one active fixed-Skill owner per project root. Case-only moves are rejected; parent/child moves still check ownership of all existing files.

The CLI owns generated output/Skill. Feature code, business tests and custom extensions are not synchronized. Track generated files in Git. Existing safe pending/error/recovery/focus/input-retention behavior connects to the new tokens without adding compatibility APIs.

## Screen composition and AI

Profile guidance informs information priority, lists/stepwise input and assistance. AI verifies user goals/target features and implements suitable composition. YAML is not a duplicate definition of every screen DOM/business rule; the CLI does not automatically generate screens from prose.

`size.sidebar` controls PageFrame sidebar width. Container/Grid default padding/gaps use existing spacing roles. Explicit app widths/ratios/scroll coordinates are placement controls.

`size.drawer-inline` and `size.drawer-block` independently control left/right width and top/bottom height, explicitly mapped in source YAML for guided/dense. Explicit pixel dimensions and BottomSheet viewport ratios are placement control, not direct component access to color/typography/spacing primitives.

## Optional visual hierarchy roles

Choose the native HTML heading level from the document outline. Use `page-title` for a page's subject, `section-title` for a group of related content, and `subheading` for divisions within that group. Select these visual roles independently of the heading level. For example, use `<h2 uiTypography="section-title">…</h2>` for a section in a page with an existing `h1`. Typography without an explicit role still uses `heading` on native headings and `body` elsewhere.

| Optional role | Fallback in the same profile |
| --- | --- |
| `color.card-surface` | `color.surface` |
| `color.canvas` | `color.surface` |
| `color.field-surface` | `color.surface` |
| `color.secondary-action-surface` | `color.surface` |
| `color.popup-surface` | `color.surface` |
| `color.indicator-surface` | `color.background` |
| `color.divider` | `color.border` |
| `color.line` | `color.divider` |
| `color.selected-surface` | `color.surface` |
| `color.selected-text` | `color.link` |
| `color.cursor-surface` | `color.selected-surface` |
| `color.cursor-text` | `color.selected-text` |
| `font.heading` | `font.body` |
| `font.measure` | `font.body` |
| `text.page-title` | `text.heading` |
| `text.section-title` | `text.heading` |
| `text.subheading` | `text.body` |
| `text.caption` | `text.small` |
| `text.label` | `text.body` |
| `text.micro` | `text.small` |
| `text.brand` | `text.subheading` |
| `weight.medium` | `weight.control` |
| `space.navigation-gap` | `space.control-gap` |
| `space.frame-narrow` | `space.control-x` |
| `border.current` | `border.focus` |
| `text.measure` | `text.heading` |
| `text.measure-wide` | `text.heading` |
| `radius.action` | `radius.control` |
| `radius.choice` | `radius.control` |
| `size.workspace` | `size.content` |
| `size.inspector` | `size.sidebar` |
| `color.series` | `color.text` |
| `color.series-end` | `color.text` |
| `leading.solid` | `leading.heading` |
| `radius.pill` | `radius.surface` |
| `radius.mark` | `radius.control` |
| `size.chart` | `size.visualization-viewport` |
| `size.chart-small` | `size.table-column-min` |
| `size.bar` | `size.icon` |
| `size.progress` | `size.icon` |
| `size.masthead` | `size.navigation-rail` |
| `size.action` | `size.control` |
| `size.nav-height` | `size.navigation-rail` |
| `size.nav-item` | `size.table-column-min` |
| `opacity.series` | `opacity.map-region` |
| `opacity.guide` | `opacity.map-region` |

Explicit mappings take precedence. Heading roles share the heading line height and weight. PageFrame titles use `page-title`. Container, Card, Dialog and Drawer titles, floating and mega menu headings, feedback and notification center headings, tour titles, scheduler titles, and Wizard step headings use `section-title`. The Statistic value retains the legacy `heading` size for numerical emphasis.

Use `space.control-gap` within related controls, `space.field` between items and `space.section` between sections or around a contained section. The new starters separate field and section spacing in both profiles. Existing apps keep their YAML and continue to resolve their own spacing and heading mappings.

## Design rules for every page and component

People need to identify their task, understand the relevant information, check the result and resume work after an interruption. Follow [Apple HIG layout](https://developer.apple.com/design/human-interface-guidelines/layout) by establishing priority and alignment first. Change the arrangement when text grows. Preserve this reading order as profiles vary in density and appearance.

### How the six systems inform these rules

| System and official sources | Spacing and grids | Type and adaptation | Decision for UI Foundation |
| --- | --- | --- | --- |
| Apple HIG [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) | Align related edges and show relationships through indentation and proximity | Stack elements and let rows grow with Dynamic Type | Keep decision-critical values visible. Disclose supporting details as needed |
| Google Material 3 [Spacing](https://m3.material.io/foundations/layout/grids-spacing/spacing), [Grids](https://m3.material.io/foundations/layout/grids-spacing/grids), [Type scale](https://m3.material.io/styles/typography/type-scale-tokens) | Use space to show grouping. [Android guidance](https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units) uses 8dp for layout and 4dp for details | Use type roles and adapt to [available window space](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes) | Place actions close to their targets. Choose columns from available width |
| Microsoft Fluent 2 [Layout](https://fluent2.microsoft.design/layout), [Typography](https://fluent2.microsoft.design/typography) | A 4px base, optical adjustments for icons and an optional 12-column grid | Web Body 1 uses 14px with a 20px line height. Adapt margins and layout to the region | Distinguish gutters from outer margins. Keep optical adjustments specific to icons |
| IBM Carbon [Spacing](https://carbondesignsystem.com/elements/spacing/overview/), [2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/), [Typography](https://carbondesignsystem.com/elements/typography/overview/) | An 8px base grid with up to 16 columns on wide layouts | Distinct productive and expressive type systems. Column counts depend on width | Vary the density and heading hierarchy of lists and articles within one scale |
| Atlassian [Spacing](https://atlassian.design/foundations/spacing/), [Grid](https://atlassian.design/foundations/grid/), [Typography](https://atlassian.design/foundations/typography/) | An 8px token base with 2, 6 or 12 columns in the main area | Separate heading, body and code roles. Gaps and columns change with width | Align sections at the page level. Use semantic spacing inside components |
| Ant Design [Layout](https://ant.design/docs/spec/layout/), [Grid](https://ant.design/components/grid/), [Font](https://ant.design/docs/spec/font/) | A base unit of 8 and a 24-column grid | A 14px base font with a 22px line height and responsive column spans | Align columns and numeric values. Keep comparisons available at narrow widths |

These platform values provide context. Points, dp and CSS pixels use different units. The dimensions below are web design choices for the examples in this repository.

### One spacing scale

All five example profiles use **8, 12, 16, 24 and 32 CSS pixels** for spacing. Use zero for no space. Reference semantic roles in components and pages.

| Purpose | Role | guided | dense | coast, flow, print |
| --- | --- | ---: | ---: | ---: |
| Label to control, related actions | `space.control-gap` | 12 | 8 | 8 |
| Between items | `space.field` | 24 | 16 | 24 |
| Between sections | `space.section` | 32 | 24 | 32 |
| Page edge | `space.page` | 32 | 16 | 32 |
| Control insets, inline / block | `space.control-x` / `space.control-y` | 16 / 8 | 12 / 8 | 16 / 8 |
| Table cell insets, inline / block | `space.table-x` / `space.table-y` | 16 / 12 | 12 / 8 | 16 / 12 |
| Shared frame, regular / narrow | `space.frame` / `space.frame-narrow` | 32 / 16 | 32 / 16 | 32 / 16 |
| Navigation gaps, regular / narrow | `space.navigation` / `space.navigation-gap` | 24 / 12 | 24 / 12 | 24 / 12 |

- Increase the gap from related controls to items to sections. Stack uses the same progression for `compact`, `normal` and `wide`. When a parent such as FormLayout sets a gap, remove the child's standalone end margin.
- Narrow page edges, inline cell insets and short editor buttons can use `space.control-gap`. Avoid dividing a token or using a border width for spacing. Reserve space for focus rings, select indicators, tree indentation, drawing coordinates and virtual rows according to their geometry.
- Preserve the scale in an existing app. Regression tests check scale membership and the increasing gaps between controls, items and sections in the starters and gallery. Custom scales and equal role values in existing apps remain valid.

### Type and grids

- For page, section and subsection titles, body and supporting text, guided uses 2, 1.5, 1.25, 1.125 and 1rem. Dense uses 1.625, 1.25, 1.125, 1 and 0.875rem. The three gallery designs use 2, 1.5, 1.25, 1 and 0.875rem. Body line height is 1.6 for guided and 1.5 for the others. Heading line height is 1.35. The journal and visit use 3rem display headings on wide screens and `text.heading` on narrow screens.
- Start with one column. Add columns only when the minimum content widths plus gutters fit. The default content limit is `size.content` (1120px), and equal items use `size.grid-item` (256px) as a guide. With a 24px gap, two items need 536px and three need 816px of inner width. Wrap earlier when long labels or enlarged text require more room.
- Stack independent information in reading order. Keep a time, number or short identifier together and wrap at its boundary with the description. Confine any essential two-dimensional scrolling to the relevant table or diagram and preserve keyboard access. Provide wrapping text nearby if a selected option can be clipped.

### Different tasks in one product

A (`coast`) carries daylight photography into a white working surface and marks the current selection in blue. B (`flow`) uses lavender series on a dark background, reserving lime for current values and confirmation. C (`print`) uses serif headings, rules and vermilion marks. Check marks, underlines and explicit times give another way to identify the selection. All three keep edits intact and use the same spacing scale.

- Give the pane that loads the tokens the `ui-composition` class. At a container width of 56rem, `ui-workspace` places a `size.inspector` column beside the primary task. Smaller panes place it after the task.
- `ui-scene` uses a single set of navigation controls. Below 56rem the controls move to the bottom. At 16rem or less the bar scrolls with the content. Keep focus on a visible control after reflow.
- For find-in-page, put `hidden="until-found"` on a non-interactive wrapper such as `div`, `header` or `nav` around the button or link. Hiding the control itself can prevent a match on its direct text.
- Use `text.measure` and `text.measure-wide` for the current wind reading, `color.cursor-text` and `color.cursor-surface` for the selected time, and `color.series` and `color.series-end` for the data. Calculate axis positions from the values. Station numbers stay the same after a sort.
- Place edits beside their before-and-after comparison. In narrow panes, stack the comparison and let users move between the list and the editor. Keep one primary action. In a product that sends requests, distinguish pending, failed and unknown outcomes and preserve the draft until confirmed.
- Reserve `color.divider` for decoration. Use dedicated control borders and focus colors. Check the actual crop and contrast of text over artwork, including enlarged text.

The additional shared roles are optional. Omitted roles resolve within each profile. The source checkout includes six interactive examples and a static edition in `examples/gallery/README.md` and the design rationale in `docs/verification/observatory-design.ja.md`.

### Input and verification

1. Allow primary controls at least 44 by 44 CSS pixels and let them grow with the text. Apple uses 44pt as a default on iOS. [WCAG 2.2 minimum target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) specifies 24 CSS pixels with exceptions.
2. Check [normal text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) of at least 4.5 to 1. Indicate selection, errors and progress with text or shape as well as color. Keep [keyboard focus visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html). Verify that reduced motion preserves information and that switching layout or profile preserves input and results.
3. Check [reflow at 320 CSS pixels](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) and [text at 200%](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) separately and together. Inspect the document width, broken values, overlapping controls, heading order, selection and recovery actions. Record automated findings separately from visual inspection and interaction tests.
