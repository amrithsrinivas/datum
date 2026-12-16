# Behavior

| State | Visual and timing | Interaction contract |
| --- | --- | --- |
| Rest | Face proud of the socket | Label identifies the action without hover |
| Hover | Up to 7% brighter | No layout movement. Pointer devices only |
| Down | Move 2 px in 45 ms, lose wall and compress shadow | Start feedback immediately. Commit on native activation. Cancel on drag-off or pointer cancellation. |
| Release | Return in 125 ms, ease out with a small overshoot | Avoid repeated bounces. A quick tap should still register. |
| Latched | Dark face settled 1 px down, marked glyph | Expose pressed state programmatically. Preserve the color of material samples and use a check. |
| Focus | 2 px ring with 3 px offset | Maintain alongside selection, including on a dark face or blue field |
| Busy | Keep the same socket, offer Pause or Cancel | Show quantity and units if known. Use a stage name for unknown progress. |
| Success | Update the result, short 320 ms acknowledgment if needed | Keep the new value inspectable after feedback fades. Offer Undo for reversible edits. |
| Fault | Persistent message adjacent to source | Maintain focus and entered work. Offer retry or correction. Never rely on light alone. |
| Disabled | Lower relief and omit hover | Disable activation semantically. Explain a dependency in nearby text if it is ambiguous. |

Use 160 ms for short transitions between surfaces. Reduced motion removes travel animation, easing and decorative transitions. Retain a shadow change and state text. Movement essential to an explicit simulation stays under user control. Default sound to off. Optional audio should be brief and quiet with a lower downstroke and lighter return. Never require hearing for confirmation.

### Control selection

- Use a **momentary key** for one verb. A **mode bank** holds one choice. A **switch** changes a persistent independent setting immediately. Reserve an unchecked box for participation in a batch.
- Use a **fader** for absolute position, time or proportion. Give it a value, endpoints, keyboard steps and a mark for the origin when bipolar.
- Use a **dial** for tuning rate or gain. Map a 270° sweep to the allowed range. Up and right increase. Down and left decrease. Supply arrows, Home and End and a second precise input. Keep the pointer visible through the whole range.
- Put **text and numbers** into quiet inset fields. For engineering values show the unit outside the editable string. Validate on commit. Preserve a pending edit if a live update arrives.
- Keep **lists and tables** flat. Use alignment, 28–32 px rows and a visible current row. Give dense lists incremental search and keyboard navigation. Avoid an individual bevel around every cell.
- Show **progress** with a labeled meter and exact value from one data source. Announce stage changes to assistive technology. Avoid announcing every animation frame. Allow cancellation while it can still take effect.

## Momentary command

```text
ready → pointer down inside → armed → release inside → commit once → ready
                               ↳ leave → disarmed → release outside → restore
                                              ↳ re-enter while held → armed
armed or disarmed → cancel / blur / disable → restore without firing
ready → platform activation → commit once → ready or busy
```

A disabled control rejects all entry paths. A pending single-flight command rejects duplicates. If cancellation is supported, expose a distinct cancel action in the same socket. Derive rest appearance from committed state. Overlay armed feedback, then visible focus. Keyboard activation delegates to native controls where available. Suppress repeated command key events. Preserve repeat for directional inputs.
