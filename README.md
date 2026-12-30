# UI Foundation

[English](README.md) · [日本語](README.ja.md)

**Define your design in YAML. Build Angular screens with component tags.**

UI Foundation generates Angular UI components, CSS and a Tailwind theme in your app. Compose forms, tables and dialogs in HTML, bind them to your data and let the components handle interactions such as keyboard navigation and focus management.

The same YAML gives AI coding agents a project guide and your team a script to check design rules in CI.

[Get started](#get-started) · [Browse components](docs/components.en.md) · [Try six sample screens](#try-six-screens-in-three-designs)

![Two versions of the wind chart alongside an illustrated journal, a request editor and a satellite pass.](examples/gallery/overview.jpg)

## Build a screen in HTML

Let reviewers switch between a request and its change history. Add these sections to `src/app.html` and [connect them to your data](#get-started).

```html
<ui-accordion>
  <ui-accordion-item
    itemId="details"
    title="Request details">
    {{ request.summary }}
  </ui-accordion-item>
  <ui-accordion-item
    itemId="history"
    title="Change history">
    {{ request.history }}
  </ui-accordion-item>
</ui-accordion>
```

Opening one section closes the other. The Up and Down arrow keys move focus between headings. The component updates `aria-expanded` as sections open and close. You can allow several sections to stay open by setting `mode="multiple"` on `ui-accordion`.

Your app supplies the data and decides when to fetch, validate or save it. You can listen to `(expandedChange)` if another part of the screen needs to know which sections are open.

## Change the design in YAML

Keep the template above and change one setting in the `ui.config.yaml` created by `init`.

```yaml
default_profile: dense
```

Preview the changes with `./node_modules/.bin/ui-foundation sync --dry-run`, then run `./node_modules/.bin/ui-foundation sync` and rebuild your app. The corner radius of each accordion item changes **from 24px to 12px**. The same change applies wherever you use `radius.surface`. Regions with an explicit `data-ui-profile` keep their selected profile.

The [starter settings](examples/ui.config.example.en.yaml) pair a spacious `guided` profile with a compact `dense` profile. Define your own colors, fonts, spacing and sizes as **primitives**, assign them to roles such as `radius.surface` with **semantic tokens**, and override those roles per **profile**. The components and Tailwind utilities share those values. Your template controls the layout.

## Try six screens in three designs

[Desktop preview](examples/gallery/overview-en.jpg) · [Sample YAML](examples/ui.config.showcase.yaml) · [Use the designs in your app](docs/ui-library-consumer-guide.en.md#use-the-three-designs)

Compare hourly wind speeds, select a station, choose a date and review your visit, edit a request, follow a satellite or read the island journal. With reduced motion enabled, use the slider to choose a time. The journal also has a printable edition that works without JavaScript.

**Try the same task in two designs.** Open Satellite in Daylight, choose a time, then switch to Slipstream in **Profile**. The panel behind the time changes from white to deep navy. The selected time and the position of the lime satellite stay the same. The sample app preserves selections and drafts during a profile switch. Its data is fictional and stays in the browser. Reloading clears drafts.

| Design role | Daylight `coast` | Slipstream `flow` | Woodcut `print` |
| --- | --- | --- | --- |
| Background `color.background` | `#f3f5f9` | `#0b0e18` | `#fbf6eb` |
| Primary action `color.action` | `#005ce9` | `#d3fa63` | `#132e36` |
| Accent text `color.accent-ink` | `#0a4494` | `#b5c1ff` | `#b83214` |
| Surface radius `radius.surface` | `24px` | `12px` | `0px` |
| Primary action radius `radius.action` | `100rem` | `12px` | `3px` |
| Control size `size.control` | `44px` | `44px` | `44px` |

### Run or reuse the samples

The npm package includes the sample YAML and preview images. For the runnable app, clone the [source repository](https://github.com/ist-h-i/ui-foundation/tree/v0.10.1), check out `v0.10.1` and run these commands at the repository root.

```sh
npm ci
npm start
```

- **Run locally or offline.** Open the [local directory](http://127.0.0.1:4183/samples-en.html) or, after the build, `dist/samples/samples-en.html`. Share the entire `dist/samples` directory for offline use.
- **Adapt the whole app.** Run `npm run samples:starter` in the checkout to export the editable Angular app, local library, artwork and settings. Follow the exported README to build your copy.
- **Start from the design.** In a fresh Angular app with the CLI installed, save the [three-profile YAML](examples/ui.config.showcase.yaml) as `ui.config.yaml` and skip `init`. The sample uses Japanese. For English component text and formatting, change `default_language: ja` to `default_language: en` before running `sync`. To make Slipstream the default design, set `default_profile: flow` and sync again. Follow the [integration guide](docs/ui-library-consumer-guide.en.md#use-the-three-designs) for layout styles.

For a direct comparison, open `gallery.html?scene=orbit&profile=coast&lang=en`. The URL's `profile` takes precedence. Without it, Satellite opens in `flow`, Journal in `print` and the four other screens in `coast`. Switching designs in the gallery leaves the YAML unchanged.

## Get started

Use an Angular app with the [required dependencies](docs/ui-library-consumer-guide.en.md#application-dependencies). Your app compiles the source generated by the CLI. The tested baseline for 0.10.1 is Node.js 26.15.1 on macOS arm64, Angular/CDK 22.3.2 and TypeScript 6.0.3. The CLI and generated checker support Node.js 22.22.3+ within 22.x, 24.15.0+ within 24.x, and 26.x.

**Already using UI Foundation?** Save a checkpoint and skip `init`. Follow the upgrade steps for [0.10.0](docs/ui-library-consumer-guide.en.md#upgrade-from-npm-0100) or [0.9.0](docs/ui-library-consumer-guide.en.md#upgrade-from-npm-090).

For a new setup, run these commands from the app root.

```sh
npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.10.1
./node_modules/.bin/ui-foundation init
./node_modules/.bin/ui-foundation sync --dry-run
./node_modules/.bin/ui-foundation sync
```

`init` creates `ui.config.yaml` and separates design guidance, tokens and checks under `ui/`. Track these files together. If your sources live outside `src`, adjust `source_roots` in `ui/checks/policy.yaml` and sync again.

For an app without Tailwind, include these global imports in `src/styles.css`.

```css
@import "../.ui/generated/tokens.css";
@import "../.ui/generated/angular/styles.css";
```

Register the stylesheet in your Angular build. For Tailwind v4, follow the [theme and source scan setup](docs/ui-library-consumer-guide.en.md#load-the-theme).

In `src/app.ts`, import the two generated components and supply the data. This example uses the default output directory.

```ts
import { Component } from '@angular/core';
import { Accordion, AccordionItem } from '../.ui/generated/angular/containers';

@Component({
  selector: 'app-root',
  imports: [Accordion, AccordionItem],
  templateUrl: './app.html',
})
export class App {
  readonly request = {
    summary: 'Reserve the meeting room for Friday.',
    history: 'Changed the start time from 10:00 to 11:00.',
  };
}
```

Build and run your app with the [accordion example](#build-a-screen-in-html). Open **Request details**, press Down and then Enter. You should see the changed start time in **Change history**.

## Choose components for your screen

| Task | Components |
| --- | --- |
| Collect and validate input | Text, number and date inputs, selections, structured input, wizard, filter builder |
| Browse and edit records | Data tables, editable tables, virtual lists, trees, transfer lists |
| Navigate | Menus, side navigation, tabs, breadcrumbs, command palette |
| Confirm actions and show results | Buttons, dialogs, popovers, notifications, progress |
| Arrange content | Page shell, cards, grids, drawers, avatars, statistics |
| Plan work | Calendar, scheduler, agenda, Gantt, Kanban |
| Work with files and media | Upload, image, audio, video and PDF viewers, QR and barcode |
| Explore and edit data | [ReadingPlot](docs/ui-components.en.md#readingplot), charts, maps, spreadsheets, code, rich text and flow editors |

Find a component in the [overview](docs/components.en.md), check its [inputs and events](docs/ui-components.en.md), or look up its import path in the [public API catalog](docs/ui-library-api.json). Some entries need [additional dependencies, workers or assets](docs/ui-library-consumer-guide.en.md#specialist-dependencies-by-entry-point). Your app handles routing, HTTP requests, persistence and undo.

## Give AI coding agents your design rules

Describe the audience, goals and constraints in your YAML. Each `sync` updates the English instructions in `.agents/skills/project-ui/SKILL.md` and the design brief in the adjacent `project-context.md`. Point your agent at the app root and ask it to read the Skill. Try this prompt.

> Read `.agents/skills/project-ui/SKILL.md` and check the active profile. Add a change history section to the request screen using the generated accordion. Keep unsaved edits when switching sections. Run the design checks and report what you verified in the browser.

Use `inspect overview`, `inspect profile <id> --context-only` and `inspect component Accordion` with the installed CLI to look up the guidance and component API. Agent discovery depends on your coding tool. The generated UI runs without an LLM service. [Working with the project Skill](docs/ui-library-consumer-guide.en.md#use-the-english-project-skill)

## Check changes locally and in CI

```sh
./node_modules/.bin/ui-foundation check --require-source-checks
```

The CLI checks generated files and the Skill against your YAML. It also scans configured sources for issues such as hard-coded colors or undefined design tokens. The flag makes missing source checks an error. For a separate policy and source check, run `node .ui/generated/check-ui.cjs --config ui.config.yaml`. Use the CLI for full generation consistency.

Install the app's development dependencies in CI. Both checkers load `@angular/compiler` 22.x with `typescript` 6.0.x (or 21.x with 5.9.x) from the app or a parent workspace. Investigate warnings about values that depend on runtime data. Verify layout, keyboard interaction, accessibility and recovery in your running app. [Static check coverage](docs/static-checks.en.md)

## Maintain and distribute your app

- **Languages.** `init` sets `default_language: en` for built-in text and formatting. Use `init --language ja` for Japanese. Older configurations without this field keep Japanese defaults. Pass the app's locale signal to `provideUiLocale` for live switching. Override built-in messages by stable ID and named arguments. Your app translates business labels, content and backend errors. [Translation guide](docs/ui-library-consumer-guide.en.md#select-english-component-messages) · [Migration from beta.4](docs/ui-message-migration.en.md)
- **Configuration.** Keep app code outside managed directories. Edit YAML, preview with `sync --dry-run`, run `sync`, then `check`. Existing single files still work. To split one, save a Git checkpoint, sync and check with 0.10.1, then preview the one-way migration with `migrate --split --dry-run`. [Split or restore YAML](docs/ui-library-consumer-guide.en.md#split-or-restore-yaml)
- **Git.** Before staging generated files, preserve the exact bytes of the output and Skill. Put the following rules after broader text rules in the app's root `.gitattributes`. Adjust the first path if you changed the output directory.

```gitattributes
.ui/generated/** -text
.agents/skills/project-ui/** -text
```

Verify with `git check-attr text -- .ui/generated/CHECKER-NOTICE.txt .agents/skills/project-ui/ownership.json`. Both must report `unset`. If Git already changed line endings, save a checkpoint and [recover the original bytes](docs/ui-library-consumer-guide.en.md#preserve-managed-files-in-git) before syncing. Stop if you cannot verify the originals against the manifest. Keep the recorded hashes intact.

[CLI reference](docs/commands.en.md) · [Design tokens and profiles](docs/design.en.md) · [Release notes](docs/npm-beta-release-notes.en.md) · [Compatibility and recovery](docs/npm-beta-readiness.en.md)

## 日本語の概要

YAML でデザインを管理し、Angular のテンプレートに部品を配置して画面を作れます。部品の生成、AI エージェントへの設計指針の共有、ソースの静的検査に同じ設定を使えます。`init --language ja` で日本語の設定と部品の標準文言を選べます。[日本語 README](README.ja.md) · [日本語の導入ガイド](docs/ui-library-consumer-guide.ja.md)

## License

The original CLI, templates, Skill and generated code use the [MIT License](LICENSE), Copyright © 2026 Hiroshi Inoue. Keep the generated `UI-FOUNDATION-LICENSE.txt` files and include the license as `ui-foundation/LICENSE.txt` in your distributed app. Preserve third-party notices and corresponding sources as described in the [asset guide](docs/ui-library-consumer-guide.en.md#css-and-distribution-assets). Your app code and third-party assets retain their respective licenses.
