# ui-foundation

[English](README.md) · [日本語](README.ja.md)

Angular UI components and a configurable design foundation, generated from YAML settings. Build forms, tables, navigation, dialogs, schedules, media viewers and editors with working interactions, state and events.

Define colors, typography, spacing, dimensions and shapes once. Generate Angular source, two-layer design tokens, a Tailwind theme, AI development guidance and a source checker together.

## Try three designs on the same screen

![Daylight showing hourly wind and a five-station map at East cape](examples/gallery/overview-en.jpg)

Switch between **Daylight**, **Slipstream** and **Woodcut** on six screens. Compare hourly readings, edit a request, play a satellite pass, read a journal, locate stations or plan a visit. Each language has 18 interactive examples and three static editions of the complete journal that work with JavaScript disabled.

From this source tree, run `npm ci` and `npm start`, then open the [sample directory](http://127.0.0.1:4183/samples-en.html). After the build, open `dist/samples/samples-en.html` to explore offline.

- **Use the whole app.** Run `npm run samples:starter` from this checkout to export the local library, editable Angular app, artwork and configuration into a new folder. Follow its README to build it.
- **Use the settings.** See the [three-design YAML](examples/ui.config.showcase.yaml) and [consumer guide](docs/ui-library-consumer-guide.en.md#use-the-three-designs). The normal `init` command still starts with the two application profiles `guided` and `dense`.

## Get started

For a new setup, run these commands from the root of your Angular app. If you already use UI Foundation, skip `init` and follow the [upgrade guide for 0.8.0 users](docs/ui-library-consumer-guide.en.md#upgrade-from-npm-080).

```sh
npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.9.0
./node_modules/.bin/ui-foundation init
./node_modules/.bin/ui-foundation sync --dry-run
./node_modules/.bin/ui-foundation sync
```

`init` writes an English configuration with `default_language: en`, so generated built-in UI text and default formatting start in English without a locale provider. Use `init --language ja` to start with Japanese prose and `default_language: ja`. If your sources are outside `src`, update `source_roots` in `ui/checks/policy.yaml` and run `sync` again before `check`. The CLI runs from the current app root and preserves existing configuration and manually edited generated files.

Follow the [English installation and integration guide](docs/ui-library-consumer-guide.en.md) for Angular dependencies, styles, workers, assets, updates and recovery. [日本語の導入ガイド](docs/ui-library-consumer-guide.ja.md)

The CLI and `check-ui.cjs` support Node.js 22.22.3+ within 22.x, 24.15.0+ within 24.x, and 26.x. The tested baseline for `0.9.0` is Node.js 26.14.0, Angular/CDK 22.3.2, and TypeScript 6.0.3 on macOS arm64. The package distributes a CLI and source templates. Your app compiles the generated Angular code and installs its dependencies.

When source checks are enabled, the CLI and generated checker load `@angular/compiler` 22.x with `typescript` 6.0.x (or 21.x with 5.9.x) from the app or a parent workspace. Install the app’s development dependencies in CI before checking sources.

### Configuration files

`init` creates `ui.config.yaml` and separates design guidance, token settings and checks under `ui/`. Track the root and its referenced files together. Existing apps can keep their YAML. To split a single file, save a Git checkpoint, run `sync` and `check` with 0.9.0, then preview the one-way migration with `migrate --split --dry-run`. [Migration and recovery](docs/ui-library-consumer-guide.en.md#split-or-restore-yaml)

## Build with components

| Area | Examples |
| --- | --- |
| Forms | Text, number and date inputs, selections, structured input, wizard, filter builder |
| Lists and tables | Data tables, editable tables, virtual lists, trees, transfer lists |
| Navigation | Menus, side navigation, tabs, breadcrumbs, command palette |
| Actions and feedback | Buttons, dialogs, popovers, notifications, progress |
| Layout and display | Page shell, cards, grids, drawers, avatars, statistics |
| Scheduling | Calendar, scheduler, agenda, Gantt, Kanban |
| Files and media | Upload, image/audio/video/PDF viewers, QR and barcode |
| Visualization and editing | Charts, maps, spreadsheets, code and rich-text editors, flow editor |

See the [English component overview](docs/components.en.md), [日本語の部品一覧](docs/components.ja.md) and [public API catalog](docs/ui-library-api.json). The app owns screen composition, business logic, routing, HTTP requests, persistence and undo.

## English and Japanese

Human-facing documentation is available in English and Japanese. After sync, start with the English `.agents/skills/project-ui/SKILL.md`. For screen design, use `inspect overview` and `inspect profile <id> --context-only` or the adjacent `project-context.md`. Look up token values and exceptions only when needed.

New English configurations start with English UI text. Existing configurations that omit `default_language` retain Japanese defaults. Pass the app's locale signal to `provideUiLocale` for live switches. UI Foundation selects its built-in text by locale and accepts app overrides through stable message IDs and named arguments. The app translates its labels, content and backend errors. [Language switching and external translations](docs/ui-library-consumer-guide.en.md#select-english-component-messages) · [Upgrade from beta.4](docs/ui-message-migration.en.md)

## Track generated files in Git

If generated files are committed, preserve their exact bytes across checkout. Before the first `git add` of the generated output and Skill, put these rules **after** broad text rules in the app's root `.gitattributes`:

```gitattributes
.ui/generated/** -text
.agents/skills/project-ui/** -text
```

Use the configured output directory in the first pattern and in the first path passed to `git check-attr`. The guide shows how to quote paths with spaces or brackets. Commit the rules and check the effective attributes with `git check-attr text -- .ui/generated/CHECKER-NOTICE.txt .agents/skills/project-ui/ownership.json`. Both must report `unset`. Keep other byte-changing filters and encodings off managed files. `CHECKER-NOTICE.txt` can contain original third-party text with mixed line endings, and the manifest hashes the exact bytes. [Git attributes for custom output](docs/ui-library-consumer-guide.en.md#preserve-managed-files-in-git)

If Git has already normalized managed files, first save a recovery point. Restore the exact original files from a verified pre-normalization copy or regenerate in a separate directory with the previously installed, locked package version and configuration. Before replacing any file, compare the recovered files' SHA-256 with the existing manifest and verify that the checkout differs only by line endings. Stop on non-line-ending edits or unverifiable bytes. Do not change manifest hashes to accept local edits. After adding the attributes, stage the restored files, review the diff, and verify `sync --dry-run` and `check` in a fresh checkout. If the ownership registry itself was converted, recover it using the same manifest-hash check. If the manifest was converted, restore a verified original; if no original is available, verify that the regenerated manifest matches the entire recorded manifest after line-ending normalization and that every recovered file matches its recorded hash. If the original bytes cannot be verified, stop and resolve the ownership conflict rather than discarding edits.

## Configure and verify

The [sample settings](examples/ui.config.showcase.yaml) define three profiles. Each column shows the resolved values after applying that profile to the shared settings.

| Role | Daylight `coast` | Slipstream `flow` | Woodcut `print` |
| --- | --- | --- | --- |
| Background `color.background` | `#f3f5f9` | `#0b0e18` | `#fbf6eb` |
| Primary action `color.action` | `#005ce9` | `#d3fa63` | `#132e36` |
| Accent text `color.accent-ink` | `#0a4494` | `#b5c1ff` | `#b83214` |
| Surface radius `radius.surface` | `24px` | `12px` | `0px` |
| Primary action radius `radius.action` | `100rem` | `12px` | `3px` |
| Control size `size.control` | `44px` | `44px` | `44px` |

Open **Satellite** in Daylight from the sample directory or visit `gallery.html?scene=orbit&profile=coast&lang=en`. Pick a time, open **Profile** and switch to Slipstream. The panel behind the time changes from white to deep navy. The selected time and the lime satellite on the night sky stay the same.

The interactive screens use the `profile` in the URL. Without it, Satellite opens in `flow`, Journal in `print` and the other four interactive screens in `coast`. Switching designs in the gallery leaves the YAML file unchanged.

**In your own app**, follow the [consumer guide](docs/ui-library-consumer-guide.en.md#use-the-three-designs) to install the three profiles. For example, set `default_profile` to `flow` and run `sync` to make Slipstream the default. Regions with an explicit `data-ui-profile` keep their selected profile.

Primitives hold concrete values. Semantic tokens describe their uses. Named profiles assign values and design guidance for different contexts. The bundled `guided` and `dense` profiles are editable examples; they do not automatically restructure screens.

Edit YAML, preview `sync --dry-run`, run `sync`, then `check`. Keep generated files under generator ownership and place application code outside managed directories. Static checks detect generation mismatches and supported source deviations; verify interactions, accessibility, layout and recovery in the app as well.

- [English CLI reference](docs/commands.en.md) · [日本語CLI](docs/commands.ja.md)
- [English usage](docs/ui-library-consumer-guide.en.md) · [日本語usage](docs/ui-library-consumer-guide.ja.md)
- [Spacing, type, layout and token generation contracts](docs/design.en.md)
- [Detailed component contracts](docs/ui-components.en.md)
- [Static-check scope and limits](docs/static-checks.en.md)
- [Release notes](docs/npm-beta-release-notes.en.md) · [Compatibility and recovery](docs/npm-beta-readiness.en.md)

## 日本語の概要

YAMLの設定から、AngularのUI部品、デザイントークン、Tailwindテーマ、AI向けの開発指針と検査器を生成します。標準の文書と新規アプリの部品文言は英語です。`ui-foundation init --language ja` で日本語の設定と部品の既定値を選べます。言語項目のない既存設定は、更新・再同期しても日本語を維持します。

npmから導入したパッケージには、全文の `README.ja.md` と日本語の導入ガイドを同梱しています。利用アプリで依存関係・CSS・workerや資産を組み込み、生成後に実際の操作を検証してください。詳細は[日本語README](README.ja.md)と[日本語の導入ガイド](docs/ui-library-consumer-guide.ja.md)を参照できます。

## License

The original CLI, templates, Skill and generated code use the [MIT License](LICENSE), Copyright © 2026 Hiroshi Inoue. Retain generated `UI-FOUNDATION-LICENSE.txt` files and include the license as `ui-foundation/LICENSE.txt` in distributed app assets. Preserve third-party notices and corresponding sources as described in the [asset guide](docs/ui-library-consumer-guide.en.md#css-and-distribution-assets). Application code and third-party assets retain their respective licenses.
