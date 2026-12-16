# Matched comparisons

1. Capture a 112 × 32 key with the same label and finish as the [approved sheet](../reference/Aluminum.png). Compare the [other finish](../reference/Steel.png) in the identical state. At 2× these images are 1920 × 1284. Read [original bounds](../reference/bounds.json) in logical units. Include shadow outsets.
2. Compare additional components with the matched family renders in [Aluminum](../reference/aluminum/) and [Steel](../reference/steel/). Read [1×](../reference/states/bounds@1x.json) or [2×](../reference/states/bounds@2x.json) coordinates relative to the section image. Multiply by the indicated scale. Floor left and top and ceil right and bottom. The bench section includes material, hover, pressed, focus, latched and disabled specimens.
3. Verify solid colors in the base layer, then silhouette, rim, face, lip, shadow and glyph separately. Require exact token colors before compositing and at most one logical pixel deviation on geometry. Record antialiasing, hinting and blur differences with matched crops. Never stretch a reference to force agreement.
4. Confirm focus and selection coexist. Hold a key to measure 2 travel with no neighbor movement. Verify that release outside produces zero commits, release inside one and reduced motion no animated travel. Confirm dial, fader and status agree.
5. For 3D, orbit and pan to verify the grid remains attached to real coordinates. For reading, remove all ornamental mesh. Judge the usable work bounds against the appropriate family. Report differences per control and workflow rather than a whole-screen score for unrelated products.

The reference catalog is an engineering fixture. Its explanatory text, navigation and fixed demonstration widths are specific to that viewer.

## Maintainer regression check

The catalog test renders 112-wide keys at the original 960 × 642 sheet positions with display scale 2. The artifact test compares each isolated RGB crop with the approved sheet using rounded device coordinates, no registration adjustment and a mean absolute difference below 6 per 8-bit channel averaged over the socket. The compact sample is 28 high and the other samples are 32 high. Geometry, keyboard behavior and timing remain separate checks. This tolerance belongs to the reference regression test. A new platform still requires evaluation in its own context.
