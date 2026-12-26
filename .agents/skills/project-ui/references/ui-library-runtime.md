# Shared UI runtime contracts

Compose only the components needed for the user's task; do not place the entire catalog on one screen. YAML semantic tokens and profiles are the source of truth for the design foundation. Do not infer machine configuration from runtime locale or business state.

## Forms, language and direction

`provideUiLocale(options | Signal<UiLocaleOptions>)` and a local `UiLocaleScope` with `[uiLocale]` share locale, date-input format, Intl display options, an explicit time zone, direction and an optional `translate` callback. Explicit component props take precedence. Use `injectUiMessage()` with `UiMessageRequest` and `UiStableMessagePipe@ in templates with a stable ID and any named arguments. The app owns its labels, data, and backend errors. Consult the [integration guide](../../../../docs/ui-library-consumer-guide.en.md#select-english-component-messages) and [shared lazy dictionary adapter](examples/locale-adapter.ts) for built-in fallback, scopes and language switching.

Date inputs retain civil ISO values, numbers retain numeric values and selections retain raw keys. `DateRange` retains both raw endpoint drafts and does not publish a complete range while one endpoint is invalid. Provider, read-only, disabled and profile changes must not recreate input DOM or incomplete drafts. Verify nullable reset, `updateOn:'blur'` and zoneless OnPush value display in the actual consumer. Implementing CVA does not guarantee that a `FormControl` generic agrees with every template binding.

`UiLocaleScope` connects native `lang`/`dir` and the public CDK `Directionality`. It respects explicit app `Dir` and external attribute changes, and restores only attributes it still owns when destroyed. A physical-coordinate chart renderer, code or identifiers may use local LTR, while surrounding descriptions and controls retain the scope's RTL direction.

## Hierarchies, tables and scheduling

`Tree`, `TreeSelect`, `Cascader` and `OrganizationChart` distinguish raw IDs from safe DOM IDs. Unfetched means `children === undefined && hasChildren === true`; `children: []` means fetched and empty. Keep unfetched, empty, disabled and unknown states distinct. Request identity excludes stale lazy-load responses. Escape, parent navigation and popup closure restore owned focus according to the APG pattern without taking focus from an external owner.

Table column IDs can be arbitrary strings. Column-width, pin, template, validation and paste records use own entries only; `__proto__` and `constructor` must not acquire special business-key semantics. Separate raw cell/row drafts, selection, column arrangement, search/multiple conditions and client/server ownership. Editing and paste return intents only after complete validation and commit after the app acknowledges them. Do not treat a partially invalid rectangle as successful, or invent unfetched server rows in output.

`Scheduler` supports day/week/month/list views; `Agenda` is a separate list-only component. Resources and time-band filters affect browsing, and the native movement editor emits move requests rather than performing general event persistence. Distinguish explicit `timeZone`, Instant `start`/`end`, local editing drafts and ambiguous/nonexistent DST times. Movement uses request/cancel and acknowledgments for the current request ID. Backend updates and safe retry are app responsibilities.

## Media and specialist components

The CVA value of `FileUpload`/`Dropzone` is the last completely accepted `File` batch, not completed upload. Rejection retains the parent's batch; reset repairs it. Match IDs/request IDs to reject stale progress or retry responses. The app performs transport, deletion, authorization and undo.

PDF, image decode/crop, media playback and spreadsheet calculation invalidate old results through source/request epochs and dispose owned workers, bitmaps and timers. Every part of a rotated image remains reachable by scrolling. Configuration changes must not undo explicit or focus-triggered gallery pauses. Subtitle source/order changes update cues and selection.

`Chart` uses an actual ECharts renderer; maps use MapLibre; editors use CodeMirror/ProseMirror; spreadsheets use a formula worker. Retain full value tables, native selection and keyboard navigation so tasks do not depend solely on canvas or pointer input. Do not replace zero, missing/invalid numbers or calculation errors with invented values. Inspect fractional ticks, axis names, legends and long labels at narrow widths and enlarged text sizes.

Use the [drawing editor example](../../../../docs/ui-library-consumer-guide.en.md#drawing-editor) for diagrams, free placement, forms, layouts and annotation. Keep one parent-owned `DrawingState` per open document. Bind `state` on `DrawingSurface`, `DrawingToolbar`, `DrawingObjectList`, `DrawingLayers` and `DrawingInspector`. Handle their `intent` outputs through the same authorization and `applyDrawingIntent` path. Keep the previous state and explain rejected edits. Respect `readonly`, `disabled` and `busy` in app actions too.

- Use `angular/drawing-model`, `angular/drawing` and `angular/drawing-tools`. Add `layoutDrawing` from `angular/drawing-layout` for left-to-right (`LR`) or top-to-bottom (`TB`) placement. Apply it as one undoable update.
- SVG is the default. For Canvas, pass `drawingCanvas` from `angular/drawing-canvas` to the surface. Handle `canvasFailed` by reflecting the fallback to SVG without replacing document state. Keep keyboard selection, numeric editing and connection controls accessible in either mode.
- Use CSS pixels for document coordinates, including negative positions. A millimeter input converts at 96 px per 25.4 mm. Keep document paint and geometry separate from semantic control tokens. Reject blank names and invalid numbers while retaining the raw draft. Preserve text composition when profiles or language change.
- Persist the document with `serializeDrawing`. Validate with `parseDrawing` before replacing a document. Pair the sent content ID with the document and save attempt. Call `markDrawingSaved` only for its confirmed success. Keep newer edits dirty, preserve drafts on conflict and check an unknown outcome before issuing another save.

Code/Rich/Markdown CVA values represent editing content. Validate Rich JSON schema/URLs before display; send Markdown HTML through Angular's sanitizer. Do not unconditionally trust input with `bypassSecurityTrust`. `Chat`/`MessageComposer` CVA values represent the current text draft; the app answers the current send-intent ID with complete/fail/unknown. Reset invalidates old acknowledgments. Failure and unknown drafts remain until explicitly reset.

## Delivery and verification

Use the [public entry and dependency guidance](../../../../docs/ui-library-consumer-guide.en.md#application-dependencies) for the components in your app. Use the feature entry in `public_exports` for new code where available. Existing `angular/index.ts` imports require all specialist dependencies. Apps using only `angular/core.ts` can use the documented core dependencies. For specialist components in use, configure worker URLs and stylesheet and asset delivery, and verify the actual HTTP responses. Preserve original notices and licenses for the distributed assets. Copy the complete PDF source kit when serving PDF assets and retain the foundation and third-party notices from the installed package. See the [CSS and asset guide](../../../../docs/ui-library-consumer-guide.en.md#css-and-distribution-assets).

Generation/consistency checks, strict AOT, an independent generated consumer, actual interactions, axe and semantic/visual review provide distinct evidence. Do not infer full-source AST checks, actual assistive-technology/Safari testing or SSR hydration from narrower results. Business persistence, undo and safe continuation remain app responsibilities.

Date-format runtime changes retain invalid incomplete input and the format currently displayed. Provider/prop changes alone must not reset validity to VALID. Repair, explicit reset/clear or a calendar selection adopts the new format. Library-owned formula-worker structural diagnostics are retranslated when dictionaries change; failure text supplied by an app-owned worker is retained.

Retained library messages read the current dictionary at the `uiMessageState` display boundary. Conditions, counts and app values are captured when the operation occurs. Dictionary changes do not rerun workers, fetches or saves. Explicit `set(appText)` retains original text even if it equals a dictionary key. `setMessage(parts)` delays only library text; dynamic untranslated parts retain their operation-time strings. This also covers FileUpload rejection text, private Scheduler movement state, vendor Diff descriptions and displayed JSON diagnostics. Preserve original JSON, technical type names/parse codes/offsets and pure-model diagnostics. See the [detailed public contracts](../../../../docs/ui-components.en.md) and [runtime foundation](../../../../docs/ui-library-runtime-foundation-spec.en.md).
