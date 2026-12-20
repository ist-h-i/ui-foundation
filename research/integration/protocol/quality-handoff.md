# Additional requirements for C / quality, R2 only

Supply this page together with the unchanged handoff brief. Keep the initial interactions and the R1 changes other than the requested U4 removal.

- U3 Show users the committed horizontal position as a visible number in `data-committed-x`, bound to the current document. It follows stopped edits, Undo and Redo. Typing a draft may preview the position, but moving focus, requesting a reload, continuing to edit or encountering a conflict must never apply that draft to the document. Keep the input intact and return focus to it when continuing.
- U5 Start with `data-mode` showing `dynamic` when motion is allowed. Switching the OS preference to reduced motion must switch to `static` even without a manual selection. Stay static if already static. In static mode keep both chapters readable. On each explicit chapter link and on browser Back, keep the current chapter, URL fragment and displayed content together. Move focus to the destination heading or a visible element within that chapter, with the focused destination in view. Honor native navigation without animated or playback-driven scrolling.
