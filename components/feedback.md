# Readings and status

[Aluminum](../reference/aluminum/feedback@2x.png) · [Steel](../reference/steel/feedback@2x.png) · [Live specimen](../reference/index.html#feedback)

Use the **glass, meter, feedback** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](../layout/density.md), [states](../interaction/states.md), [timing](../foundations/motion.md) and [accessible operation](../foundations/accessibility.md) to every variant.

Use a single inset Glass surface for related live information. Place a stage or unit above a right-aligned 38 / 46 reading and the progress track below. Preserve the reading width through sign and digit changes.

| Variant | Construction | Meaning |
| --- | --- | --- |
| Meter | 10 high, 25 segments, 2 gaps, Pilot fill clipped by actual fraction | Expose the value and bounds. An unknown total uses words only |
| Indicator | 8 recessed point plus label | Report the state of the named operation |
| Badge | 20 high flat well, 6 horizontal inset, mono count | Include its subject in the accessible name |
| Notice | 12 padding and 8 gap, text plus optional recovery | Announce once. Keep recovery reachable |
| Alert | Fault text and explicit cause, action adjacent | Interrupt only if continued work is unsafe |

Never invent completion percentages. A confirmation may last 320 ms while the result persists. Retain recent notifications when they contain information the user needs later. On small surfaces stack the unit above the value and preserve all significant digits.

**Check** Simulate unknown progress, completion, failure and retry. Confirm no duplicate commands or per-frame announcements.
