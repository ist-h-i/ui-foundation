# Additional interaction requirements from R1 onward

- U1 and U2 Keep keyboard focus visible and usable after saving, showing a partial failure and retrying. Provide the same results by click and Enter.
- U4 Keep the complete standard graphic, table, selection and note usable with the optional chart off. The standard graphic must still fit the narrow screen after switching the specialist off.
- U5 The scroll region marked data-scroll must be keyboard focusable and scrollable. After following a link to chapter two and narrowing the window, pressing Home within that region returns to the top. Keep the visible data-state and the current link (aria-current on data-home or data-chapter, only one at a time) in sync with the chapter being read. At the top show one and 0 progress. Preserve that place on a subsequent width change. Manual scrolling must keep focus in the region and leave the URL fragment and browser history of explicit visits intact.
