# Playback creation and maintenance exercise

Run from the repository root after generating the Angular files. Each author independently writes an Angular standalone AppComponent with selector app-root under its assigned folder, using ../../.ui/generated/angular public entries. Start with the generated project UI skill and public consumer guide, then inspect the public types. Do not inspect other submissions, the fixture or grading code, run tests or modify the first submission after saving it. The second submission is a separate full file incorporating an additional requirement.

All first drafts use PlaybackController + PlaybackControls with one 4,000 ms scene, a visible [data-reading] with the exact numeric value, and a visible [data-phase] with the exact text below. Seek via the standard range. No autonomous timer or side effects. Clean up on disposal.

| Task | Value at 0 / 2000 / 4000, linear | Phase before 2000 / from 2000 |
|---|---|---|
| lesson | 0 / 50 / 100 | Intro / Practice |
| oscillator | -1 / 0 / 1 | Left / Right |
| workflow | 0 / 2 / 4 | Running / Review |
| series | 20 / 30 / 40 | Morning / Evening |
| product | 20 / 220 / 420 | Source / Destination |

Use a meaningful visual explanation in addition to the readout. Lesson shows a percentage, oscillator shows a moving point, workflow a read-only progress display, series a comparison with 30, and product a real generated DrawingSurface with a movable object 'dot' whose x equals the reading. Second draft adds a button [data-jump] to pause and seek to 1000 and [data-reference] showing the absolute difference of the reading from the task's midpoint value. Preserve the original behavior. Keep input [data-note] for editable notes in both drafts. No external libraries. Evaluate each author once per round. Record static findings separately from strict AOT, action results, regressions and repair needs.

Run `node --import tsx research/playback-ai/run.mjs` with Chromium installed. SHA256SUMS identifies the evaluated content. A changed draft is a new input.
