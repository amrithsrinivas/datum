# Selection

[Aluminum](../reference/aluminum/selection@2x.png) · [Steel](../reference/steel/selection@2x.png) · [Live specimen](../reference/index.html#selection)

Use the **selection** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](../layout/density.md), [states](../interaction/states.md), [timing](../foundations/motion.md) and [accessible operation](../foundations/accessibility.md) to every variant.

Choose by meaning. Checkboxes include items, radios pick exactly one, switches immediately change an independent setting. Use a segmented bank for frequent mode changes. Chips express removable filters.

| Variant | Geometry and painting | Input |
| --- | --- | --- |
| Check | 16 square paper well, radius 3, 1 muted rim, 8 label gap. Selected uses focus fill and contrasting tick. Mixed uses a horizontal dash | Space toggles. Mixed becomes checked |
| Radio | Same bounds with circular rim and 8 focus dot | Arrows move within a named group |
| Switch | 36 × 20 recessed track with 2 inset and 16 light thumb. Rubber to Signal, 16 travel | Activate anywhere in the label. State is immediately observable |
| Segment | Compact 28 keys in a common well, pressed resin and marked glyph | Toggle buttons use Tab and activation. A radio implementation follows radio keys |
| Chip | 24 min height, 8 horizontal inset and pill rim, flat paper | Show a check or remove mark, name its effect and preserve neighbor focus |

Disabled choices retain their label and selection. Apply the 125 ms thumb and 160 ms track transitions. Grow the label hit box to the active profile. Stack long options vertically. Avoid standalone colored dots as the only selection cue.

**Check** Confirm focus and selection remain distinct after switching finish. A second activation of an exclusive mode must leave one option selected.
