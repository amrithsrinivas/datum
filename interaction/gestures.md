# Gestures

| Input | Commit | Cancel or alternative |
| --- | --- | --- |
| Key press | Release inside or platform activation once | Leaving disarms, returning rearms, capture loss restores |
| Continuous grip | Capture one pointer, preview live, finish once on release even outside | Escape or pointer cancellation restores start, arrows or numerical input set exactly |
| Resize | Drag separator, constrain both panes to minimum size | Escape restores previous split, arrows step 4, Shift steps 16 |
| Canvas | Pan on background, zoom around pointer or pinch midpoint | Fit and zoom controls, keyboard pan, reset view without changing data |
| Long press or secondary click | Open anchored actions | Provide a visible menu trigger and keyboard equivalent |
| Text | Use platform caret, composition and selection | Never steal editing shortcuts or consume Enter during composition |

Give the active pointer exclusive ownership until release. Ignore secondary contacts unless multi-touch is explicit. Leave ordinary scrolling to the host outside a drag target. Preserve platform back gestures. On a keyboard, use arrow repeat for discrete adjustments, Home and End for bounds and Page Up or Down for ten steps. Display the actual snapped value. Keep optional audio and haptics off unless requested.
