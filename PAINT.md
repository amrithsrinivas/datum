# Paint the shared parts

Use logical px, milliseconds, sRGB hex with alpha last, clockwise angles from twelve and a top-left origin. Scale once for the device. Align edges to the physical pixel grid. Interpret gradient arrays as angle followed by [fraction, color] stops, ordered front to back. Project the box onto the gradient axis from minimum to maximum extent. Use premultiplied alpha interpolation. A shadow is [inset, x, y, blur, color] with zero spread. Blur values use the CSS convention, roughly twice Gaussian sigma. Composite the first shadow on top. Resolve lip per material and topHighlight as white with the listed opacity.

## Planes

Paint deck or plate with the matching theme base, then its gradient and a repeating 140 × 140 tile of assets/textures/grain.png. The 2× tile already carries alpha. Keep grain stationary and at native opacity. Finish a horizontal seam with a 1 px inset bottom edge and a 1 px glint directly below. For sockets and wells use black inset (0,1,3) at .40 and a 1 px glint underneath. Keep paper untextured. Fields use theme.paper, theme.edge and black inset (0,1,2) at .13.

For an empty screen-space draft, start with theme.draft and the tile. Add an elliptical radial wash centered at 40% across and 35% down, #89C2FF17 to transparent at 70% of the farthest-corner radius. Draw 1 px theme.grid lines every 20 and theme.major over every fifth. Center the repeated tiles in the plane. Add inset (0,2,7) #07121F70. Use white focus on this plane. For spatial work use [workspace coordinates](layout/workspaces.md).

## Key construction

1. For width W and height H paint a fixed rounded socket using materials.socket. Use a 1 px glint at (0,1) and black at .27 at (0,−1), both blur 1. The outer box owns focus, hit testing and layout.
2. Face bounds are (1,1,W−2,H−4). Paint exterior rest shadows behind it. Fill with the material face, gradient layers, tile and inset shadows. The hard lip is the fourth rest shadow. Do not add a second wall.
3. Center the legend and optional 17 px icon on the face. Minimum width H. Allow 11 padding on either end of the content plus the socket inset, with 7 between icon and label. Use −.01 em letter spacing. Keep external markings fixed.
4. Hover brightens the composite. On down, replace rest shadows with down, multiply brightness by .91 and translate the whole face with its contents. Use the timings and return curve in components.json. A latched mode uses resin with the latched gradient and shadows, light text and a Pilot glyph. A selected material sample retains its own finish with a check and outline.
5. Disabled wins over input. Lower the face 1, omit exterior shadow, retain an inset white line at .40 and fade the whole key to .46. During press use down relief even for a latched key. Restore the prior state on cancellation, focus loss or release outside. Draw visible focus last. Reduced motion uses immediate shadow and state changes without animated displacement.

## Direct manipulation

- **Fader** in a 32 high hit region. Recess a rail with radius 3. Center the thumb at 10 + (width − 20) × normalized value. Radius 4. Repeat the three rib colors across 2, 1 and 1 px. Overlay white .60 at top fading by 22%, black .067 at 75% and .13 at the bottom. Outline 1 px #22222299, then shadows (1,2,0) #777777 and (1,4,4) #00000077.
- **Dial** in an 82 square. Tick ring spans radii 35–39. Mark 1.8° every 13.5° across the sweep. Draw a 62 diameter metal rim with alternating light and dark radial knurling every 3°. Add a 54 diameter grain face with 130° gradient ending at 67%. Rotate only the 3 wide pointer between radii 12 and 25. Angle = −135 + 270 × normalized value. Capture the drag. Add (deltaX − deltaY) × (max − min) / 170 to the starting value, then round to step and clamp. Expose exact entry or step controls. Arrow keys step and Home / End jump to bounds.
- **Switch** uses a pill well and a circular thumb shaded top to bottom. Add a white 1 px top glint and (0,1,3) black .67 shadow. Use motion.change for the rail and motion.up for thumb travel. Label the whole hit area.
- **Glass** uses primitives.colors.glass under the matching reflection, dots radius .6 at 3 pitch, rim from materials.glass and inset (0,2,5) black .80. Use an exterior 1 px dark outline and lower glint. Align digits right at −.05 em. Clip the Pilot fill to real progress across a 25-segment track. Use a labeled 8 px pilot light for binary state.

## Static assets and exact sampling

Load fonts from assets/fonts/. Use Inter variable inter.woff2 and IBM Plex Mono Medium plex.woff2 where supported. For native text use regular.ttf for body, bold.ttf for emphasis and mono.ttf for values. Native Inter is pinned at 450 and 620. For intermediate weights use the nearest face or variable Inter when supported. Keep baselines stable. Use the supplied SVG paths with current foreground and round joins. Include the notices from licenses when distributing fonts.

For renderers without equivalent paint effects, use assets/skins/skins.png and atlas.json. The texture contains unlabeled parts at 2×. Use sRGB, straight alpha input and linear texture filtering. For zero-based cell n the logical center is (160 × (n mod 6) + 80, 110 × floor(n / 6) + 55). Add the source offsets below, multiply by 2, then normalize by texture dimensions for UVs. Use the base index for rest and the following index for down.

| Axis | Source cuts from center | Destination cuts in layout coordinates |
| --- | --- | --- |
| X | −65, −48, 48, 65 | left−9, left+8, right−8, right+9 |
| Y | −h−8, −h+8, h−8, h+13 | top−8, top+8, bottom−8, bottom+13 |

Use h = 20 for keys or 26 for glass. Draw the nine rectangles between cuts. Reserve shadow room outside layout. Blend between baked states without translating the whole texture. Move the live label with travel. Draw the dial from its centered 92 square with 5 outset and add a live pointer. Draw icons from centered 32 squares by assets/icons/order.json order and tint. Implement interaction and accessible semantics separately. Never bake in changing text.

The two reference images are 960 × 642 logical units at 2×. The six material keys each measure 112 × 32. Compare the same isolated parts against these images. Different text rasterizers can change antialiasing and hinting even with identical metrics.

Use [bounds.json](reference/bounds.json) for identical crops in either finish. Each rectangle is the outer layout box, excluding shadows. Multiply coordinates by two for PNG pixels. Round left and top down and right and bottom up. Include at least 9 logical px on the sides, 8 above and 13 below to inspect shadow falloff. The states row uses the label “Preview” on Metal. Use the same label, font, scale and background when comparing that row. Exclude glyphs from a material comparison when using different labels. The fader rectangle includes the entire hit region.
