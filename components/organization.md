# Panels and separators

[Aluminum](../reference/aluminum/organization@2x.png) · [Steel](../reference/steel/organization@2x.png) · [Live specimen](../reference/index.html#organization)

Use the **organization** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](../layout/density.md), [states](../interaction/states.md), [timing](../foundations/motion.md) and [accessible operation](../foundations/accessibility.md) to every variant.

**[Shell treatment](../foundations/shell.md)** A persistent inspector can use one common bed and fitted plates for distinct control groups. Indentations identify spare margin only. Splitters and drag handles retain their grab affordance, input behavior and full target. Remove decorative recesses near those handles and keep collapsible rows flat.

Structure according to the work. Adjacent panes share a seam. An independent scroll region needs a visible boundary and keyboard access. Keep the reading surface continuous within each region.

| Element | Geometry | Operation |
| --- | --- | --- |
| Panel | 16 edge inset, 16 between jobs, 8 within each job | Use headings aligned to controls and content |
| Divider | 1 dark edge with 1 light return | Inert and omitted from focus order |
| Splitter | 4 central grip in 12 hit band | Provide orientation, position and limits. Arrows step 4, Shift steps 16. Escape cancels |
| Disclosure | Minimum 32 summary row with a direction mark | Space or Enter toggles, move focus to summary before hiding focused children |
| Scrollbar | Prefer system scrolling. Custom rail 8 with visible thumb at least 24 long | Thumb position tracks offset. Support keys, wheel and touch |

Honor minimum readable pane widths. Replace a cramped split with a drawer. Provide a button to adjust when the drag target cannot expand to 44 on touch. Store split preference per layout, clamp it on restoration and preserve scroll anchor. Avoid draggable-looking ornament.

**Check** Collapse and restore a pane after resizing. A user can recover every region and no content is trapped off screen.
