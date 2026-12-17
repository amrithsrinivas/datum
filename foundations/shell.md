# The fitted shell

Datum 3 pairs the familiar matte chassis and moving keycaps with closely fitted panels, small fasteners and one polished instrument window. The shell is the structure around the work. Its depth should explain which parts belong together. Keep one light source, one command hierarchy and the maximum usable area for the task.

[Assembly](../reference/steel/assembly@2x.png) · [Layer study](../reference/steel/materials@2x.png) · [Application patterns](../reference/steel/contexts@2x.png) · [Live examples](../reference/index.html#contexts)

## Assign each region a job

Choose the first matching row for each region independently. A screen often contains three different treatments. This is the default construction in both finishes. There is no style switch.

| Question | Surface | Required treatment | Leave out |
| --- | --- | --- | --- |
| Is this the thing someone reads, creates, reviews or imports? | Work | Paper, original media or the appropriate [coordinate system](../layout/workspaces.md). Keep reading backgrounds flat. | Shell color, grain, vents, optical highlights, permanent screen grids |
| Is it repeated information, direct entry or a temporary choice? | Quiet control | Flat rows, field wells, restrained separators, native selection and ordinary labels. Use relief for true commands. | A plate per row, decorative screws in dialogs, glass on passive counts |
| Does it hold persistent actions or navigation? | Rail | Add the short tint fade to a leading edge or seat a related command bank in a tint-colored well. Keep hit areas and legends clear. | Bolts on every tool, reflections across labels, extra rails created for decoration |
| Does it group several adjustments around the same object? | Fitted panel | Inset a group of flush neutral plates into one bed, with a shared seam. Fit an indent or fastener into existing spare margin. Use one tinted plate for the primary group. | Nested panels, floating shadows, a perimeter on every switch |
| Is a changing number the main feedback for an operation? | Instrument | Put the primary reading in a glazed window in the emphasized plate, with its unit and the corresponding control. For a bounded value, add the linked scale. | A second emphasized plate, fabricated percentages, looping lights |

When an operation spans multiple readings, group the related values or emphasize the active one. A field can be the entire working area. A reader with hidden chrome can show uninterrupted paper. If a platform owns a surface, preserve its behavior, accessibility and native appearance constraints.

## Limit the detail

- Use **one emphasized panel per active task**, including any optical window. The remaining plates stay neutral. A rail wash and quiet wells may repeat where they anchor real controls. Keep Signal on the primary verb. Reserve Pilot for live feedback.
- A fitted bed has a 4 inset and 3 gap. Neutral plates have 6 corners. The emphasized plate has one 16 corner and three 8 corners. Align that eased corner through the bezel and glass. Keep the part inside its parent at every size.
- Put **zero to two 8-unit fasteners per panel** on a shared fastening line. Use 6 clear units around hardware. Keep a 42 × 6 recess or its 24 × 5 version within a spare header margin. Put one grille only in an unused end strip. Grooves belong around the axis of a dial.
- Every fastener, recess, groove and grille is fixed, absent from navigation and accessibility, and transparent to input. It has no pressed state, tooltip, pointer change or animation. Separate it from grab handles, disclosure glyphs and overflow commands.
- Remove the grille, fasteners, recesses and outer grooves as space runs out. Simplify reflected layers, then use a plain reading or rail when necessary. Preserve labels, units, target size, focus, error text, motion feedback and the work area. Never add a row to accommodate a screw.
- In forced colors use system fills, outlines, text, focus and native control indicators. Remove decorative material, grain and redundant lights. Keep the selected name and check, current reading, range semantics and state text. Reduced motion keeps immediate value updates.

## Keep color roles independent

**Finish** sets chassis, paper, text and contrast. **Shell tint** changes only structural color, the bezel, dial face and their local contrast partners. **Material** belongs to a control or product object. **State** belongs to a command, selection or reported result. **Content** belongs to the user. Each has its own source. Changing any one of them leaves the others intact.

For example, a user in Steel with a Rose shell can select a Marine part. The active material stays Marine after changing the shell to Pearl. The check still identifies Marine. The primary action stays orange, the drawing stays blue and the exported model keeps its selected material. A fault carries its own text and color in every combination.

## Apply this outside an instrument

| Product | Place the detail here | Protect this surface |
| --- | --- | --- |
| Browser or agent | Navigation rail, grouped run and stop controls, an active transfer with a measured total | Actual pages, text history, permission and error messages |
| Reader, chat or notes | One reading toolbar or composer bank | Prose, code, messages and attachments |
| Tables and analytics | Shared filters, batch actions, a live acquisition control if present | Rows, plot area, series keys and conditional formatting |
| Audio, video or photography | Transport, level or timecode window, scrubber and adjustment dial | Source content, scopes and thumbnails |
| CAD or spatial editor | View tools and the selected object's inspector | Scene geometry, world grid, selection and dimensions |
| Phone checklist or settings | Compact header and one reachable commit or recovery key | Touch rows, fields, assistive labels and validation |
| Small dialog or system extension | One existing action group when custom controls are supported | Platform navigation, decisions and required disclosures |

Use [paint instructions](../PAINT.md) and [resolved shell roles](../tokens/README.md) for construction. The [registered parts](../reference/shell/bounds.json) measure individual components. Their arrangement in the example belongs to that particular task.
