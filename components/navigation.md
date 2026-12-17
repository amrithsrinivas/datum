# Navigation

[Aluminum](../reference/aluminum/navigation@2x.png) · [Steel](../reference/steel/navigation@2x.png) · [Live specimen](../reference/index.html#navigation)

Use the **navigation** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](../layout/density.md), [states](../interaction/states.md), [timing](../foundations/motion.md) and [accessible operation](../foundations/accessibility.md) to every variant.

**[Shell treatment](../foundations/shell.md)** Use the short rail fade on the persistent tool edge or tint one bank. Keep repeated links, breadcrumbs and tab labels quiet. A tint has no navigation meaning. Indicate the current location with the existing selection treatment and explicit semantics. Verify that long destinations wrap without colliding with hardware or changing the active route.

Separate destinations from commands. Use a flat persistent rail for places, tabs for peers within one context and Metal keys for precision navigation. Keep the active location distinguishable during keyboard focus.

| Variant | Construction | Movement |
| --- | --- | --- |
| Rail | 216 wide plate, flat 32 rows, 8 inset and 2 selection bar | Named destinations, current marker, restore previous scroll |
| Tabs | Minimum 32, 12 horizontal pad, 2 focus-color underline | Roving focus, arrows and Home / End. Activate on focus only for instant content |
| Breadcrumb | One text line with 8 gaps and separators excluded from speech | Current item is text. Collapse middle ancestors first |
| Toolbar | 52 strip with 16 edge and 4 bank gaps | Preserve common commands, move rare ones to labeled overflow |
| Menu | Paper, 4 inset, 30 rows, 16 mark column | Up / Down, type ahead, Escape back to trigger |
| Pagination | Metal previous and next around mono current and total | Disable unavailable ends, announce changed range |

When the rail collapses, expose a named trigger and preserve system Back. Keep current status through resizing. Avoid multiple orange actions across destinations.

**Check** Reach the last destination using only keys, open an overflow action and escape. Confirm focus returns and the selected location stays obvious.
