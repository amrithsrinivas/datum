# Steel and Aluminum

Use semantic roles from [resolved.json](../tokens/resolved.json). Both modes share the same material colors, spacing, bevel direction and action hierarchy. Aluminum is neutral with a slightly warm paper surface. Steel uses a restrained cool gray. The darker material retains enough value for a black socket to remain visible.

| Role | Aluminum | Steel | Placement |
| --- | --- | --- | --- |
| deck | #D5D6D5 | #393D42 | Continuous control chassis |
| plate | #E0E1DF | #454A50 | Header and status rail |
| well | #C4C6C6 | #2D3035 | Recess around grouped keys |
| paper | #E7E8E6 | #32363B | Reading, lists, tables, forms |
| ink | #202225 | #F1F2F3 | Labels and primary text |
| muted | #505459 | #C1C5CB | Supporting text on deck, plate or paper |
| edge | #999C9D | #202328 | Decorative dividing seam |
| focus | #005BBC | #87CFFF | Keyboard focus on chassis |
| draft | #28578B | #203F61 | Blueprint |
| trace | #E3F3FF | #D9EBFF | Blueprint annotations |
| ok | #126342 | #77E7AC | Confirmed success with text |
| fault | #A52419 | #FFAAA2 | Actionable error with text |

Use **Signal #FF601E** with dark ink #211709 for the main verb. Use Pilot #FF7C35 for light inside the glass. Reserve fault color for a failed operation or a destructive decision. A moving value can be orange while the operating state remains normal. Keep user content and charts independent from this palette.

Measured contrast of solid colors, rounded to two decimals, before grain, gradients and antialiasing.

| Pair | Aluminum | Steel |
| --- | ---: | ---: |
| Ink on deck | 10.94∶1 | 9.76∶1 |
| Muted on deck | 5.23∶1 | 6.31∶1 |
| Ink on paper | 12.97∶1 | 10.85∶1 |
| Trace on draft | 6.56∶1 | 8.88∶1 |

Aim for at least 4.5∶1 for small text and 3∶1 for essential non-text boundaries against adjacent surfaces. Check the final composite. Put an opaque local backing behind annotations that cross bright lines. Keep text off translucent seams. The orange key and its ink measure 5.83∶1. Follow [the shared appearance policy](../tokens/environment.json). First launch uses Steel independently of system light or dark mode. Restore a valid per-user, per-app choice before rendering. Offer both finishes and persist only an explicit choice. Missing, invalid or inaccessible storage falls back to Steel. Keep the session usable if persistence fails.

## Independent shell tint

| Preference | Pigment | Role |
| --- | --- | --- |
| Blue | #64A7CA | Default housing tint |
| Rose | #E8B4BB | Warm housing tint |
| Graphite | #94A1AF | Cool gray housing tint |
| Pearl | #D8D8D2 | Neutral light housing tint |

Use the [resolved palette](../tokens/README.md) to shade each pigment for its finish. Pick this setting beside the finish selector and remember it independently. Use shell ink, secondary and focus on the matching label backing. Plain deck roles still apply on neutral plates. Distinguish shell pigments from the similar names of product swatches and key materials. Preserve the latter when changing tint.

Treat color as information. Keep warning, price, syntax and chart scales under product roles. Provide symbols, units or labels alongside hue. Test custom series on both paper colors and against each other in monochrome. Preserve imported images and document colors unless the reader explicitly requests recoloring. Do not recolor embedded web pages.
