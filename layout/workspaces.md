# Pick the coordinate system first

| Work | Surface | While operating |
| --- | --- | --- |
| 3D design or simulation | World-space drafting plane | Object, base and marks share the scene camera |
| 2D drawing and diagrams | Document-space canvas | Transform the mesh and marks together |
| Reading or writing | Paper | Preserve selection, line length and scroll |
| Tabular data | Flat paper rows | Pin identity and headings, align numeric precision |
| Temporal work | Calibrated timeline | Anchor ticks to time, playhead to actual position |
| Computation | Editor plus output | Keep diagnostics at the relevant location |
| Conversation | Reading surface and composer | Preserve drafts and intentional scroll position |
| Media | Neutral well | Preserve source colors, put controls outside the image |
| Operations | Stable readings and tools | Display actual units, stages and cancellation |
| Transactions | Fields on paper or a deck | Validate near the edit and preserve attempted values |
| Discovery | Content-led surface | Use local actions, headings and a stable return path |
| Empty | Optional screen drafting surface | Invite a first action and remove grid when content arrives |

## 3D plane

Choose the model’s support plane and normal. For Y-up use XZ and place the plane just below the lowest support with a small depth bias. Give it the same view and projection as the model. Compute the grid from distances along its two basis vectors in world units. Draw opaque geometry with depth testing. Apply soft contact shadows below each moving assembly. A Grid command removes rules and keeps contact shading. Never attach this grid to the camera.

For a millimetre-scale part, start with 10 mm minor lines and 50 mm majors. For other scales choose 1, 2 or 5 times a power of ten near 20 projected logical pixels. When zoom changes, step up below 10 px and down above 32 px, keeping the world origin fixed. For each axis use distance to the nearest multiple of pitch divided by the local world distance per screen pixel. Filter the result to a one-pixel line. Fade compressed lines between 3 and 1 projected pixels. Fade the floor edge-on and hide the underside when it would cover the object. Project real annotations from geometry and keep text legible. Screen decorations stay separate.

**Test** Orbit by a quarter turn, pan, zoom and separate a part. A point on the surface stays at the same grid intersection in world coordinates. Shadows follow supports. A front elevation sees the plane edge-on. Top view shows square cells. Moving the viewport cannot change a dimension.

## 2D plane and empty grid

For drawing, invert the document transform at each fragment or draw the lattice in document coordinates. Use the same origin and subdivision as snapping. Let the user hide guides without changing the snap preference. Show the actual unit and scale. Reject decorative marks behind real chart divisions.

For an unused pane only, use the [screen recipe](../PAINT.md) with 20 logical px minor and 100 major lines. This pattern carries no measurement. When a page loads, switch to the appropriate content surface without resetting active tools. A blank text document is already working content. Use plain paper there.
