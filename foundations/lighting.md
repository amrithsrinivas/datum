# Lighting and texture

A single soft light sits above the leading left edge in screen coordinates. Keep it there across themes, right-to-left layout and moving parts. The lit edge is thin and the falloff is broad. A pressed cap loses its lower wall and picks up an occluding shadow above. An inset reverses the relief. Use an edge and glint at a flat seam. In a [fitted group](shell.md), the recessed 3-unit joint and the plate relief replace that seam. Confine hard reflection bands to metal, glazing and its bezel. Keep the sheen behind the digits and verify label contrast on the final composite.

Read the [numerical recipes](../PAINT.md). Use a 140 logical unit stationary tile. Keep texture off glyphs, paper, media and chart data. A 280 pixel texture is 2×. Sample it once at physical resolution and composite its baked alpha once. Avoid multiplying opacity twice. In linear GPU pipelines decode sRGB color textures, preserve alpha and check the final display transform. Match the reference gradient interpolation when comparing materials.

For a scene, light the model in its own space. Position contact shadows beneath supports and update them when assemblies move apart. Keep overlays in screen coordinates. Never project a screen texture across a 3D viewport to impersonate a floor.
