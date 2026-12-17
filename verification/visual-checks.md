# Matched comparisons

1. Capture a 112 × 32 key with the same label and finish as the [approved sheet](../reference/Aluminum.png). Compare the [other finish](../reference/Steel.png) in the identical state. At 2× these images are 1920 × 1284. Read [original bounds](../reference/bounds.json) in logical units. Include shadow outsets.
2. Compare additional components with the matched family renders in [Aluminum](../reference/aluminum/) and [Steel](../reference/steel/). Read [1×](../reference/states/bounds@1x.json) or [2×](../reference/states/bounds@2x.json) coordinates relative to the section image. Multiply by the indicated scale. Floor left and top and ceil right and bottom. The bench section includes material, hover, pressed, focus, latched and disabled specimens.
3. Verify solid colors in the base layer, then silhouette, rim, face, lip, shadow and glyph separately. Require exact token colors before compositing and at most one logical pixel deviation on geometry. Record antialiasing, hinting and blur differences with matched crops. Never stretch a reference to force agreement.
4. Confirm focus and selection coexist. Hold a key to measure 2 travel with no neighbor movement. Verify that release outside produces zero commits, release inside one and reduced motion no animated travel. Confirm dial, fader and status agree.
5. For 3D, orbit and pan to verify the grid remains attached to real coordinates. For reading, remove all ornamental mesh. Judge the usable work bounds against the appropriate family. Report differences per control and workflow rather than a whole-screen score for unrelated products.

The reference catalog is an engineering fixture. Its explanatory text, navigation and fixed demonstration widths are specific to that viewer.

## Matched shell comparisons

For the eight independent palettes load reference/shell/{finish}-{tint}@{scale}x.png and [shared bounds](../reference/shell/bounds.json). Use the order and scales from [component-checks](component-checks.json). These are logical rectangles relative to the enclosure, independent of the catalog navigation. The full sections in reference/steel and reference/aluminum use Blue. Inspect assembly for the overall grouping, materials for the enlarged construction and contexts for the quiet alternative.

1. Set the same control state, scale and labels. Compare outer plate, bezel, protected label area, glass, channel, fastener, dial, thumb and grip separately where applicable. Match geometry within one logical unit. Keep geometry invariant across palette changes.
2. Check flat pigments against resolved values before compositing. Inspect relief, highlights and grain separately at native resolution. With text temporarily hidden and layout unchanged, sample the background under the actual glyph bounds. Check the foreground against the least favorable sample. Restore the text, exercise keyboard focus and confirm the figure remains legible.
3. Compare the same work area before and after a tint change. Crop out tools. Unchanged paper, content, scene and data colors are part of the expected result. Report captures, differences, fallback decisions and untested states by part.

## Maintainer regression check

The catalog test renders 112-wide keys at the original 960 × 642 sheet positions with display scale 2. The artifact test compares each isolated RGB crop with the approved sheet using rounded device coordinates, no registration adjustment and a mean absolute difference below 6 per 8-bit channel averaged over the socket. The compact sample is 28 high and the other samples are 32 high. Geometry, keyboard behavior and timing remain separate checks. This tolerance belongs to the reference regression test. A new platform still requires evaluation in its own context.
