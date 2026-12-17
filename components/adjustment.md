# Adjustment

[Aluminum](../reference/aluminum/adjustment@2x.png) · [Steel](../reference/steel/adjustment@2x.png) · [Live specimen](../reference/index.html#adjustment)

Use the **dial, fader, switch** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](../layout/density.md), [states](../interaction/states.md), [timing](../foundations/motion.md) and [accessible operation](../foundations/accessibility.md) to every variant.

**[Shell treatment](../foundations/shell.md)** Fit related adjustments onto neutral plates in a shared enclosure. The main one can share its tinted plate with the active reading. Center the optional 112 stationary groove field behind the dial. Tint only the recessed face. Keep the rim, ticks, shadows and etched center fixed while the pointer moves. Center a 2 wide orange index on the ribbed fader grip. Use an alloy thumb on switches. Check that a palette change during an adjustment preserves value, capture, step and unit.

Use a fader for an absolute interval, a dial for relative tuning and a stepper for a bounded discrete value. Display the live number, scale and units next to the grip. Use [input math](../interaction/physics.md) and the [paint layers](../PAINT.md).

| Variant | Construction | Edge behavior |
| --- | --- | --- |
| Dial | 82 footprint, fixed 62 rim, 54 face, 3 pointer over radii 12–25, sweep 270° | Drag up or right. Hold the start as origin. Never spin the lighting |
| Fader | 32 target, 6 rubber bed, 20 × 25 ribbed grip, 10 center insets | Track hit sets position, thumb drag keeps offset |
| Stepper | Two square Metal keys with a quiet value field | Disable at corresponding endpoint. Keep minus and plus stationary |
| Interval | Two independently named grips sharing the bed. Mark the included span with a 2 line | Clamp start ≤ end. When overlapped choose focused grip first. Offer two numerical fields |
| Exact input | Mono entry with unit outside the text | Validate at commit and leave invalid text visible |

Capture through release. Supply arrows, endpoints and an exact alternative. Avoid easing a tracked value. Grow the grip target for touch and stack the value above the track on narrow surfaces.

**Check** Move from 40 by 42 logical units upward on 5–100 with step 5. Expect 65. Cancel a second drag and confirm 65 remains. The displayed number must equal the changed object.
