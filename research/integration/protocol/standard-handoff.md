# Additional interaction requirements for R2

- U1 and U2 Keep keyboard focus visible and usable after permission loss, approval and inspection. Provide the same results by click and Enter.
- U3 While a reload is pending or a conflict is unresolved, stop playback and keep the play button visible but disabled. Disable playback, step, undo and redo controls to protect the draft. Beside playback, visibly explain why it is unavailable and how to resume. Use the built-in disabled explanation on PlaybackControls or mark your own explanation with data-playback-status. Preserve data-playing as off, the committed position and the draft.
- U5 Support manual Home and reflow in static mode too. Only explicit navigation takes focus to the destination.
