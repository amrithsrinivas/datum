# Tables and trees

[Aluminum](../reference/aluminum/data@2x.png) · [Steel](../reference/steel/data@2x.png) · [Live specimen](../reference/index.html#data)

Use the **data** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](../layout/density.md), [states](../interaction/states.md), [timing](../foundations/motion.md) and [accessible operation](../foundations/accessibility.md) to every variant.

**[Shell treatment](../foundations/shell.md)** Place a tinted bank in a persistent filter or batch strip when useful. Keep column headers, cells, sort indicators and selection on neutral surfaces. Preserve the host’s data colors. Compare rows before and after changing the tint. Row heights, status marks, chart series and selection must stay identical.

Make values easy to compare. Keep paper continuous and use real column alignment. Use 30 rows, 32 plate headings, 8 cell padding and a 1 faint rule. Numeric columns align to the trailing edge in mono with common precision. Keep the unit in the heading when shared.

| Variant | Construction | Behavior |
| --- | --- | --- |
| List | One leading identity and one trailing state | Stable item IDs, keyboard traversal and incremental search |
| Table | Sticky heading and optional frozen identity | Named sort buttons expose ascending, descending or unsorted with a glyph and accessible state |
| Tree | 16 indentation per level and fixed disclosure area | Right opens or descends. Left closes or reaches parent. Announce level and expansion |
| Inspector | Labels and values with 8 gap, shared value start | Show mixed values explicitly during multi-edit. Preserve units |
| Selected row | 10% focus wash, 2 leading rule and check | Focus ring remains visible. Persist selection by ID through sorting |

Keep a semantic table for static data. Only interactive grids need cell-by-cell navigation. Enter edits and Escape rolls back a cell. Hide lower-priority columns in details before losing essential values. Support horizontal scroll for necessary comparisons. Never bevel every cell.

**Check** Sort a selected row, filter it out and restore the list. Verify identity, selection count and announced ordering.
