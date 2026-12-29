# Component-specific verification

Read this only for the controls used by the app. Confirm exact inputs and outputs in the [component contracts](../../../../docs/ui-components.en.md) and [runtime guide](ui-library-runtime.md).

## Layout, actions and feedback

- Test Grid breakpoints against the actual container and ResponsiveVisibility against the viewport. Sticky positioning uses the closest scroll region. With Panel, Accordion, Splitter, and Card, preserve projected inputs when collapsing content and move only focus that was inside the hidden region. Check narrow widths, enlarged text, and overlapping hover, focus, disabled, busy, and error states. A contrast calculation alone cannot establish readability.
- Keep Toggle's accessible label stable and expose selection with `aria-pressed`. Verify SegmentedControl radio, icon, label, and legend wrapping at enlarged text, including long unbroken labels. Check Toolbar focus when an action moves into or out of overflow. CopyButton announces success after the writer confirms it. Test rejection, retry, expiry, and disposal while waiting.
- Use NotificationHost for concurrency, FIFO, and deduplication. A notification with actions inside a modal needs an internal host and `uiNotificationScope`. If a fixed notice can obscure the focused control, put `<ui-notification-host inline>` beside the trigger and leave the request position unset. Explicit positions still use the viewport. Test action and dismissal at enlarged text in a short dialog. Check the full focus ring, including the bottom edge. Keep the return target in view and never scroll an unrelated editor for background feedback. Connect notice actions, more results, and cancellation to the app's operations. Test stale, partially available, and unknown feedback separately. Check Spinner delay, indeterminate progress, Skeleton reduced motion, and the exact region made inert. Tour targets an actual HTMLElement, may outlive a lost target, and must restore its owned focus.
- ReadMore must measure overflow again when text, width, or max lines change. Alerts and controls whose own button disappears need an in-component focus destination. Leave outside focus untouched.

## Direct manipulation and execution

- Confirm the installed public entries. Test Space, arrows, Enter and Escape on `Splitter`, `MoveHandle` and `ResizeHandle` as well as pointer input. Keep existing single-step keys and buttons usable. Do not block page scrolling outside the handle. Check RTL, bounds, focus, capture loss, a second pointer and disposal.
- Keep `ratioChange` and `rectChange` local to the preview. Persist only `ratioCommitted` or `rectCommitted`. Keep the last confirmed value separately. For live geometry use `previewRect()` with a fallback to the confirmed value or CSS placement. Invalidate the same target with a new `uiHandleRevision` on external resets. Test removal of the handle and a reset during a drag.
- For each independent job use a stable key, increasing request IDs and increasing snapshot sequence numbers. Validate wire data before `receiveExecution`. Keep drafts and completed work in the application. Explain the evidence, consequences, missing data and recovery in the scoped locale. Check the accessible name and focus destination when a choice disappears.
- Call `requestExecution` with the latest permissions. If the reference is unchanged, send nothing. Publish a changed state before I/O. Deny a decision until authorized and check authorization and idempotency again at the service. Use `stopExecutionObservation` with the observed key and request ID on disconnection. Never treat loss of the observation stream as cancellation. Test navigation before delivery and lost rejection responses.
- Retry only confirmed failures that are safe to repeat. For an unknown result allow only `inspect` on the original `operationId`. Test duplicate, old, reversed and late events, repeated inconclusive checks, recovery of missing results alone and retention of input focus in a different job.

## Optional motion

- Keep `Disclosure` from `angular/disclosure` and `SortableList` from `angular/sortable-list` usable on their own. When the installed version generates `angular/motion`, import the matching directive in the component's `imports` and bind `[uiMotion]`. Both support `'none'` and `'standard'`. Only DisclosureMotion supports `'spring'`, and only SortableListMotion supports `'inertia'`. The directives use the current profile's motion tokens and clean up their own effects. Avoid private files, fixed durations, direct engine imports and duplicate transition handlers.
- Keep the next action in a stable location. A button below an expanding or collapsing disclosure can move between pointer press and release, even when its own row has paused. Move that control above the disclosure or omit the disclosure animation if immediate access matters.
- Keep projected fields mounted. Connect `[open]` and `(openChange)` to app state. Check closing from an input, reopening mid-transition and focus returning to the summary. Use unique, stable keys and a new array for each reorder. Adopt `itemsChange` and handle a user commit once through `moved`. Escape discards the preview. Do not send writes from both outputs, from `animation.finished` or from `transitionend`. Match actual responses to the pending request. Preserve drafts and unknown outcomes.
- Check both directions and profiles. Toggle reduced motion during a move, reorder twice, hide the page, remove a row and destroy the view. Verify the last order, focus, field value, selection and request count after old effects would have ended. Static checks cannot establish those outcomes.

## Text, numeric and form controls

- For comparable RadioGroup options, check the full label hit area, the native checked indicator, arrow navigation, disabled options and a distinct keyboard focus ring in forced colors. Check the longest labels together. Switch the whole group to a readable stack when equal columns cannot contain them.

- Put Typography on native headings and emphasis, retaining their document hierarchy. Pair semantic foregrounds with their intended surfaces. Test local scrolling for no-wrap text and app-specified tab order.
- Check Badge overflow with the full count available, and Tag selection and removal as separate native actions. Test Avatar image failure, source retry, grapheme fallback, clipping at each size, and AvatarGroup disclosure. Use native description lists and preserve zero, false, empty, and unknown values. A zero comparison denominator has no percentage change. Use native meter for known ranges, and verify RTL number/unit separation and unequal range order.
- Connect HelpText through `aria-describedby` and configure ShortcutHint descriptions. Test CodeBlock source preservation after formatting failure, original JSON tokens and duplicate keys, source line numbers with wrap/blank lines, and copy behavior before/after completion or disposal. Watermark is decorative, does not intercept input, and needs no authorization or content-protection role.
- Test label layout inheritance, native and Angular disabled behavior, Textarea growth after resize or reappearance, and async SearchInput suggestions against query and request ID even when the text repeats. Typed combobox options are for display. Test Escape, Tab, outside click, and a popup inside a modal.
- For MaskedInput, preserve raw values, incomplete drafts, and IME through edits and blur according to its options. OTP preserves leading zeroes and rejects excess digits. TagInput validation applies to the collection, including duplicate/limit checks. Check focus after tag removal. Use native submit/reset with guarded FormActions and connect app confirmations to actual I/O.
- For Slider, RangeSlider and Knob, check positive step, invalid models, non-crossing bounds, keyboard and pointer cancellation. Rating uses native radio choices and explicit clear. ColorPicker preserves incomplete input across focus; verify alpha zero, validation with alpha disabled, formatting on blur, and the same editor across profile changes.
- InlineEdit and FilterBuilder acknowledge only matching pending requests. Keep failed drafts and use `invalidatePending` before a same-turn app model change that invalidates an outstanding response. Match restored filter model to native control display, especially zero, false, missing values, fixed operators, and nested conditions. Test Wizard's explicit branches, disabled or removed steps, old pending request rejection, return path, and preserved projected DOM. The app decides when to approve deferred transitions.

## Popups, navigation and commands

- Dialog and its Drawer/BottomSheet variants preserve projected inputs across size and position changes. Test their native disabled controls while busy, cumulative move/resize keys, and focus recovery after failed save and successful close. Attach popup anchors with an actual HTMLElement. For a directive’s host use `viewChild.required(MyDirective, {read: ElementRef})` if always present. See [native element queries](#focus-and-series-examples) for template references.
- Tooltip only describes its anchor. Verify delay, Escape, timer cleanup, and owned descriptions. Expose HoverCard's supplemental info to keyboard users. Popover lifecycle covers scope loss, hidden anchors, async close handling, and removal. In ConfirmPopover, verify that a requested action blocks closure until busy takes over or the next render releases the guard. Escape respects child key handling and composition. A pending topmost overlay still consumes Escape, so it cannot dismiss a parent. Test actual document-root direction, profile, and inert changes.
- Use native links for navigation and native disclosure for hierarchy. Preserve the app's URL/current/disabled state. Browser geometry alone is insufficient to identify a usable descendant of a closed disclosure. For Tabs check manual activation, RTL, keyboard order, visibility, and the last-panel focus fallback. Let the app decide whether a tab can close and keep stable panel IDs.
- For AnchorNavigation verify placement and current section with the actual scroll root, sticky offsets, and scroll padding. Restore owned style properties and selector focus without erasing later app changes. Menubar must handle root roving, nested loops, disabled states, typeahead, and leaving by Tab. MegaMenu exposes group headings and links through ordinary Tab order.
- CommandPalette needs a live modal, searchable groups, its actual shortcut and request acknowledgement. Keep its native search input through list refresh. On narrow or enlarged layouts, check that the search and active command remain inside the rendered clipping regions and can be hit. Verify no results, long errors with local scrolling, keyboard retry, disabled repeat submission, and cleanup after destruction. Wait for DOM or ARIA changes before testing keys after a locale/profile switch.

## Collections and specialist views

- For List/Masonry/DataView, use stable keys and typed item templates. Verify DOM order, absolute and page indexes, page/state repair, and preserved inputs across list/grid mode. Verify that virtual lists recycle rows and measure correctly under changed text size, profile, width, and RTL. Save drafts by item key outside the row. Check the end of the list, prefetch, horizontal overflow, and cleanup. A fixed row height or an app-projected template requires its own fit test.
- Listbox and SelectionList options must remain keyboard-selectable without nested actions. Preserve disabled or search-hidden selected values. Verify accessible virtual groups and rendered active options in the accessibility tree. Native radio groups spanning virtual rows need the full membership, effective hidden/disabled flags and canonical value via `radioGroups`. Keep dynamic configuration as a signal. Compare keyboard entry to native groups on the same browser, and leave selection and arrow wrapping to the native controls.
- Sortable/Transfer use the same permission decision for keyboard and pointer; reject operations based on outdated snapshots. Verify Escape cancellation and the next Escape reaching the parent. TransferList/PickList retain hidden/disabled selections and unknown/duplicate model values, check limits for the whole batch, and allow users to reduce invalid values. Projected editors and outside focus must survive internal controls disappearing.
- InfiniteScroll and Timeline acknowledge the same host and request ID. Test rapid inputs, stale/reset/destroyed loads, end of results, real intersection, and retry. Increment content version only after app data or cursor advances. ActivityLog preserves native disclosure state and uses timestamps with explicit offset and time zone. Distinguish missing from invalid dates.
- Verify Calendar's focused date and real control visibility after month/year changes at narrow widths, enlarged text, and RTL. Kanban should retain an actionable focused card and actual move target after reorder or column transfer. Keep fixed FilterBuilder operators fully visible.
- Check `DrawingSurface` with SVG and, when enabled, Canvas. Compare ports and labels against wrapped, zoomed, rotated or rearranged objects. Use the object list and inspector with the keyboard to add, select, connect, move and undo. Test locked and hidden layers, canceled gestures, invalid values, IME, RTL, both profiles, 320px and 200% text. Confirm renderer fallback retains edits and history. Exercise realistic text, overlapping shapes and connections at 100, 1,000 and 10,000 objects. Measure interaction at the first two sizes and report the observed performance range at 10,000 separately from correctness.
- Check native submission/focus around condition saves, spreadsheet calculation and media playback or retry. For async completion, retain source data, retry after failure, and keep any control the user moved focus to. Test deployed worker/assets, readiness and error paths with actual responses.

## Synchronized playback

- Share one read-only frame for position, displayed values, scene and drawing. Check forward, reverse and random seeks at the same times. Use real DOM positions and painted pixels. Verify that a direct action wins over pending scroll and that hiding or disposing a session stops updates.
- Check keyboard alternatives to dragging, reduced motion, 320px, 200% text, RTL and both profiles. Announce meaningful transitions only. Preserve selection, rejected fields and saved versions through repeated edits, undo, interrupted saves and document switches.
- Use an explicit null for a gap. Pin data during review and explicitly follow the latest version. Confirm that seeking across past approvals does not call any service. Distinguish a requested media seek from its observed outcome and discard events from the previous source.

## Cross-feature checks

- Commit once on reorder (`itemsChange` and `moved` describe one change). Cancel leaves order and history unchanged. Test the next click, selection and focus.
- Test editing while a load or save is pending, composition, invalid fields, Undo then Redo and a new branch. Pending tokens are scoped to their current owner and session. Never persist them. Inspect a detached value without applying it to a new target.
- Test approval twice, stale permission, lost response, failed lookup then recovery. Confirm the number of actual writes. Keep partial results and retry only failed work.
- Pause only the active playback on intervention. Stop listeners and media on destruction. Keep manual navigation and static content under reduced motion. Check a missing chart, old data and corrected readings without resetting selection.
- With a time axis, compare ticks against the visible series and explicit limits. Hide a series with long category labels, enlarge the text and inspect both axes. Keep date suffixes with their numbers. Check the table in standard and compact layouts, including raw timestamps when a time zone is missing.
- In a vertical `<ui-stack [wrap]="false">`, put a chart in a block with `inline-size: 100%` and `min-inline-size: 0`. Resize from desktop to 320 CSS pixels with 200% text. Measure the outer width before and after the chart loads. Keep the caption, notes and selection usable if it fails or is removed. Limit horizontal scrolling to the table or plot. Clipping page overflow can hide inaccessible controls.
- Keep each chapter in the document. For example, link `<a href="#methods">Methods</a>` to `<h2 id="methods" tabindex="-1">Methods</h2>`. On entry, link activation and Back or Forward, resolve the current fragment after rendering. Update the current chapter, scroll its heading into view below any sticky header, and focus it with `preventScroll: true`. Handle history traversal without pushing a new entry. Verify the actual viewport and focus before any test-driven scroll. Test a static reading preference, a live change to `prefers-reduced-motion`, and both together. Stop automatic movement and retain all text, diagrams and manual links even if the animation fails.
- Keep raw text and the optional preview separate from the committed document and saved revision. Read the committed coordinate directly from that document. A reload or confirmation can trigger `change` and `blur`. Neither event may apply a draft. Block replacement, return to the original field, and check text, preview, committed position and history after a conflict. Finish composition and resolve the conflict before explicit Apply. Check that one Undo restores the prior committed position. Resolve only the submitted version on acknowledgement.

### Text and box size

Choose the semantic role by the CSS property. A text token controls the font. For a live output that starts empty, allow natural growth. If it must align with an adjacent control, use a size token for its minimum.

```css
.progress-output {
  font-size: var(--ui-text-body);
  min-block-size: var(--ui-size-control);
  overflow-wrap: anywhere;
}
```

Check empty, streamed and long text in every profile. Run the app's source check on both template styles and stylesheets. A text token on a minimum dimension still violates the role even when the lengths happen to match.

### State changes and reading position

**Actions and background work.** Keep reorder controls outside a repeated row or track by stable identity. Keep the action available when another activation is meaningful. For a temporary wait, `[busy]` with `retainFocusWhileBusy` suppresses duplicate activations. When an action becomes disabled, pass a rendered native element in the same region. Use `[disabled]` on the directive. For a disappearing action, restore owned focus after rendering as in the conditional opener below. Do not steal focus from someone typing elsewhere.

```html
<button uiAction type="button" [disabled]="complete()" [focusOnDisable]="feedback"
        (click)="finish()">Confirm</button>
<p #feedback tabindex="-1" role="status">{{ result() }}</p>
```

Give the result a meaningful visible message, visible focus and a next step. Test Enter on the final page of a queue, the last update of a stream, permission changes, retry, approval and recovery. Tab to a different input before an asynchronous result arrives and check it keeps focus. Preserve the operation identity and the user's note across all these transitions.

**Pending edits.** Pause the controller before blocking interaction. Pass `[disabledReason]="blocked() ? reason() : null"` to `ui-playback-controls`. Supply visible localized text describing both the cause and the recovery action. Keep the reason outside hidden or inert subtrees. Disable custom play, step and history buttons too, and guard their handlers. Keep the pending draft, preview and last confirmed value separate. Retain the draft on conflict and move focus back to the field on an explicit request to continue.

### Tracking the chapter being read

Import `ChapterNavigation`, `Navigation` and `NavigationItem` from `angular/navigation`. Use stable heading IDs in document order. Set `current = signal('intro')`. Update the current link from the chapter being read. Reserve `chapterActivated` for explicit navigation. Do not drive the current link from the last clicked URL or register a second scrolling handler for the same links.

```html
<nav uiNavigation uiChapterNavigation label="Contents" [chapterIds]="['intro', 'details']"
     [chapterRoot]="reader" (currentChapterChange)="current.set($event)">
  <ul>
    <li><a uiNavigationItem href="#intro" [currentLocation]="current() === 'intro'">Introduction</a></li>
    <li><a uiNavigationItem href="#details" [currentLocation]="current() === 'details'">Details</a></li>
  </ul>
</nav>
<article #reader class="reader" tabindex="0" aria-label="Article">
  <section><h2 id="intro" tabindex="-1">Introduction</h2><p>…</p></section>
  <section><h2 id="details" tabindex="-1">Details</h2><p>…</p></section>
</article>
```

```css
.reader {
  block-size: var(--ui-size-collection-viewport);
  max-block-size: 100dvh;
  overflow-y: auto;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.reader section { min-block-size: 100%; }
```

Omit `chapterRoot` for document scrolling. Measure progress against the scrollable extent, including after reflow. Press Home in the scroll area after jumping to a chapter, then resize. Confirm the top link becomes current and progress returns to zero while focus, URL and history remain undisturbed.

### Graphics and reading after reflow

- Check a time series at its endpoints, peak and an intermediate value. Verify the visible zero line, magnitude ratios and units. With a separate slider, click directly below several marks including the ends. A track aligned to the page instead of the marks can select the wrong value.
- After sorting, compare the highlighted row, location, text and related action. Compare a seek to the same time from each direction. Read numbers as well as looking at the path. Holding an unrelated form draft or changing the profile must not change the result.

- For a plot in a narrow column, use a padded SVG viewBox, `display: block; inline-size: 100%; block-size: auto` and a responsive parent. Fit the entire series in view. Use content coordinates for geometry and semantic colors for ink. Keep times and values in matching, wrapping HTML and in the table. Keep an optional specialist view in a separate container. Fit its axes to the available width or offer an overview and a clearly labelled detail view.
- Derive a standard graphic, selectable table and optional interactive chart from the same accepted data. Turn the chart off, fail its load and remove it. The standard view still needs its own drawing, labels, current selection and notes. A table alone cannot replace a requested diagram. Keep growing labels in normal flow beside the plot, or measure them after text enlargement. Check extrema and both edges for clipping and overlap.
- Follow an explicit chapter link, then change width and text size without clicking or scrolling. Compare the fragment, current chapter, heading and focused element inside the actual scroll container. Use native anchoring where possible. If layout can move the destination, observe the content that changes height, including preceding sections. While the reader is still at the requested destination, realign only a displaced target, instantly and without a history entry. Release that intent on manual navigation away. Avoid focus theft, resize loops and animation. Disconnect observers on teardown.

## Focus and series examples

Use each template with its own component members. Import the Angular symbols from `@angular/core`. Run strict template compilation in the consumer. A single explicit type argument on `viewChild.required` selects the overload without `read`. When reading another token, let Angular infer both types or provide both.

### Permanent opener

A native button that stays mounted and enabled can take focus immediately.

```html
<button type="button" #opener (click)="shown.set(true)">Show list</button>
@if (shown()) {
  <button type="button" (click)="close()">Close list</button>
}
```

```ts
readonly shown = signal(false);
readonly opener = viewChild.required<ElementRef<HTMLButtonElement>>('opener');

close() {
  this.shown.set(false);
  this.opener().nativeElement.focus();
}
```

### Conditional opener

Read optional queries after the list renders again. Keep a focusable heading outside the condition. The parent supplies current availability and edit permission. Recheck permission at submission and on the service. Returning to the list must preserve a revocation.

```html
<h2 #heading tabindex="-1">Items</h2>
@if (detail()) {
  <button type="button" #back (click)="close()">Return</button>
} @else {
  @if (available()) {
    <button type="button" #opener [disabled]="!allowed()" (click)="open('edit')">Edit item</button>
  }
  @if (hasNext()) {
    <button type="button" #next (click)="open('next')">Next item</button>
  }
}
```

```ts
readonly available = input.required<boolean>();
readonly allowed = input.required<boolean>();
readonly hasNext = input.required<boolean>();
readonly detail = signal<'edit' | 'next' | null>(null);
readonly opener = viewChild<ElementRef<HTMLButtonElement>>('opener');
readonly next = viewChild<ElementRef<HTMLButtonElement>>('next');
readonly back = viewChild<ElementRef<HTMLButtonElement>>('back');
readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heading');
private readonly injector = inject(Injector);

open(item: 'edit' | 'next') {
  this.detail.set(item);
  afterNextRender(() => this.back()?.nativeElement.focus(), {injector: this.injector});
}

close() {
  const item = this.detail();
  this.detail.set(null);
  afterNextRender(() => {
    if (this.detail()) return;
    const choices = item === 'edit' ? [this.opener(), this.next()] : [this.next()];
    for (const choice of choices) {
      const button = choice?.nativeElement;
      if (!button || button.disabled) continue;
      button.focus();
      if (button.ownerDocument.activeElement === button) return;
    }
    this.heading().nativeElement.focus();
  }, {injector: this.injector});
}
```

### Sample at or before a time

For ascending finite timestamps, scan backwards in ES2022. The result is a timestamp. Use `null` for missing data and preserve zero. Test an empty series, a time before the first point, exact endpoints, a gap and a time past the end.

```ts
function atOrBefore(times: readonly number[], t: number): number | null {
  for (let i = times.length - 1; i >= 0; --i) {
    const time = times[i];
    if (time !== undefined && time <= t) return time;
  }
  return null;
}
```

The parent assigns a new generation on every series switch and correction. Capture it when starting a request or subscription. Reject stale generations and earlier revisions before updating either the chart or the table. Switch away and back, apply a correction and deliver the old response last. Verify the corrected value and current selection in both views.
