# Charts, timelines and canvases

[Aluminum](../reference/aluminum/visualization@2x.png) · [Steel](../reference/steel/visualization@2x.png) · [Live specimen](../reference/index.html#visualization)

Use the **visualization, draft** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](../layout/density.md), [states](../interaction/states.md), [timing](../foundations/motion.md) and [accessible operation](../foundations/accessibility.md) to every variant.

**[Shell treatment](../foundations/shell.md)** Keep the tint in view tools and the primary inspector. Draw series, traces, selection and annotations with domain roles. Preserve scale and coordinate transforms across appearance changes. For 3D verify the grid by orbiting the camera. For 2D zoom and pan the drawing and its grid together. Spare inactive space around the visualization can host fittings only within actual control panels.

Use calibrated coordinates for meaningful marks. Reserve trace ink for the drafting plane, theme ink on paper and accessible domain colors for data. Separate measured content from decoration.

| View | Geometry | Behavior |
| --- | --- | --- |
| Chart | 2 primary trace, 1 guides, 11 mono tick labels | Use actual units and direct labels. Expose the underlying data in text or a table |
| Timeline | 32 lanes, 1 cursor, physical time origin | Scrub with pointer or arrows. Printable timecode follows the playhead |
| Node editor | 160 starting width, plate title, 8 ports with expanded hits | World coordinates and named connections. Provide keyboard connect and disconnect |
| 2D | Transform-aware grid and readable overlay | Zoom around pointer. Keep measured origin stable |
| 3D | Ground under model, filtered grid and contact shading | Share camera transforms, expose named views and Fit |

Follow [workspace math](../layout/workspaces.md). The 2D CSS grid in the catalog demonstrates an empty canvas only. A 3D viewport must project the ground in world space. For small displays reduce tick count without changing measurements. Use a distinctive marker or dash alongside hue. Keep labels readable when traces cross.

**Check** Confirm that hiding decorative guides leaves all values unchanged. Zoom, pan and restore. Verify a non-drag path to each operation.
