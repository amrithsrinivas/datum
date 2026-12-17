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

- **Fader** in a 32 high hit region. Recess a rail with radius 3. Center the thumb at 10 + (width − 20) × normalized value. Radius 4. Repeat the three rib colors across 2, 1 and 1 px. Overlay white .60 at top fading by 22%, black .067 at 75% and .13 at the bottom. Center a 2 wide index at 90% grip height, marker to Signal from top to bottom. Outline 1 px #22222299, then shadows (1,2,0) #777777 and (1,4,4) #00000077.
- **Dial** in an 82 square. Tick ring spans radii 35–39. Mark 1.8° every 13.5° across the sweep. Draw a 62 diameter metal rim with alternating light and dark radial knurling every 3°. Add a 54 diameter grain face with the selected shell.dial base and 135° dialLight, then a recessed circle inset 12 with the etch shadow. Center the optional stationary 112 groove field behind the ticks. Rotate only the 3 wide pointer between radii 12 and 25. Angle = −135 + 270 × normalized value. Capture the drag. Add (deltaX − deltaY) × (max − min) / 170 to the starting value, then round to step and clamp. Expose exact entry or step controls. Arrow keys step and Home / End jump to bounds.
- **Switch** uses a pill well and a circular thumb with the fixed 24° alloy sweep. Use a 36 × 20 well with 2 inset, a 16 diameter thumb and 16 travel. Add a white 1 px top glint and (0,1,3) black .67 shadow. Use motion.change for the rail and motion.up for thumb travel. Label the whole hit area.
- **Plain glass** on a compact standalone reading uses primitives.colors.glass under the matching reflection, dots radius .6 at 3 pitch, rim from materials.glass and inset (0,2,5) black .80. Use an exterior 1 px dark outline and lower glint. Align digits right at −.05 em. Clip the Pilot fill to real progress across a 25-segment track. Use a labeled 8 px pilot light for binary state.

## Fitted shell construction

Use [placement rules](foundations/shell.md) first. In the active finish read S = semantic.shell[tint], M = materials.shell and C = components.shell. Gradient names below refer to M.gradients. See [token formats](tokens/README.md). Paint back to front as listed. A named shadow stack always gives the front shadow first. Keep all reflections fixed in screen space relative to their own part.

### Bed and plates

1. For a persistent rail fill with S.rail, then grain. A small action bank uses S.panel, radius 8, the socket shadow and 4 padding. Keep ordinary rail legends on the neutral end or use a flat S.labelBase patch with S.ink and S.secondary.
2. In an instrument group, fill the bed with a 157° gradient from S.bed to S.groove at .58 and back to S.bed. Overlay grain. Inset 4 and leave a 3 gap between flush plates. Use this joint instead of the ordinary seam.
3. Neutral plate corners are 6. Use theme.deck under wash and grain, then M.relief. Use 11 vertical and 14 horizontal padding. Fit related controls inside that space. Keep outer bounds fixed in every state.
4. For the primary group use C.plate.emphasisRadii, clockwise from top left, 8 / 8 / 16 / 8. Fill with S.panel and grain. Fade S.labelBase vertically from opaque through 12% to clear at 33%, stay clear through 69%, return to opaque at 90%. Add an inset 1 outline #FFFFFF22, inset (0,1,1) #FFFFFF5C and exterior (0,1,0) #010F1A. Set legends in S.ink or S.secondary on the protected ends. If wrapping or zoom moves a legend, extend the opaque backing beneath it. Use S.focus for focus on this surface.

### Optical window

1. Place an S.bezel gradient and grain inside corners 11 / 11 / 22 / 11. Use a 1 outline #0C212E80 and M.bezelEdge. Inset the bezelLight reflection by 2 with corners 10 / 9 / 20 / 10 and inset white lines of 33% at the top and 40% below. Keep the bezel fixed.
2. Inset the glass 6 on three sides and 19 on the right for the strip. With no strip use 6 all around. Use corners 6 / 6 / 12 / 6. Fill M.glass. Add white #FFFFFF08 dots of radius .6 fading to transparent by .9 on a 3 × 3 pitch. Add a top #FFFFFF12 fade to transparent at 14% and the 115° sheen. Draw a 1 M.rim border, 1 exterior #172434CC line and M.glassInset. Place the type above every reflection.
3. Inset content 8 vertically and 12 horizontally. Right-align 36 Plex Mono digits with line height 1.2, tracking −.05 em, with a separate unit. Keep label and exact value visible. Clip Pilot to the actual fraction on a 25-cell, 8 high track with 2 gaps. Never quantize this fill to the coarser light strip.
4. Cut the 6 wide channel 6 from the right, 10 down and 16 up from the bottom of the bezel. Use M.track and the socket shadow. Divide the height equally among a fixed M.marker at the bottom and ten segments above it with 1 gaps. The marker is a physical index and contributes zero to the reading. Count from the bottom. Lit segments use M.segmentOn and a clipped 5 blur M.glow. Others use M.segmentOff. No chasing or pulsing.

```text
if value, minimum and maximum are finite and maximum > minimum
    r = clamp((value - minimum) / (maximum - minimum), 0, 1)
    fill = r
    lit = floor(C.strip.segments * r + 0.5)
else
    omit both scales, report the actual state in words
```

Update in the same frame as the control and result. At 64% light six, at 65% light seven. At zero keep the marker alone. Suppress duplicate announcements. Retain the real value and range in the semantic control. Omit redundant lights first if the track cannot display all divisions.

### Fixed fittings

- **Fastener** · Draw an 8 circle with the centered angular alloy gradient. Use a .9 M.pinEdge outline, exterior (0,1.5,1) #FFFFFF9C and (0,−1,2) #000000BB, inset (−.8,−1,1) #00000077 and (1,1,1) #FFFFFFE0. Inset the core 1.7 and fill the [recess path](assets/hardware/fastener.svg) with pinCore from its center to the farthest corner.
- **Recess** · Draw a 42 × 6 capsule, or 24 × 5 short. Fade M.slotShade to #FFFFFF11 vertically and add M.etch. Keep both ends fully rounded.
- **Grille** · Repeat centered holes on a 6 square pitch within the available end strip. The sample is 96 × 18. Fill M.hole through radius 1, #161D2880 at 1.5 and clear by 1.8. Add a lower 1 glint. Keep only complete cells.
- **Dial grooves** · Center the 112 field on the 82 dial without enlarging its hit box. Repeat grooves every 3.4 radial units. Multiply opacity by .85 and a radial mask interpolated through 0 at 40, .6 at 41, 1 at 50 and 0 at 56. Omit where another control or text would intersect.
- **Swatch** · Use a key socket with 6 radius, 32 standard target and the selected sample as face pigment. Draw a white vertical fade from #FFFFFF54 to #FFFFFF02 at .31 and #00000011 at 1. Add a 127° glint through #FFFFFF44 at 0, transparent at .29, #FFFFFF21 at .51, #FFFFFF11 at .52, transparent at .65 and #00000011 at 1. Use the Metal shadow stack. Preserve the sample when selected. Add a contrasting check and 2 outline with 2 gap. Keyboard focus replaces the outline with its own ring and keeps the check. Provide names even without color.

## Static assets and exact sampling

Load fonts from assets/fonts/. Use Inter variable inter.woff2 and IBM Plex Mono Medium plex.woff2 where supported. For native text use regular.ttf for body, bold.ttf for emphasis and mono.ttf for values. Native Inter is pinned at 450 and 620. For intermediate weights use the nearest face or variable Inter when supported. Keep baselines stable. Use the supplied SVG paths with current foreground and round joins. Include the notices from licenses when distributing fonts.

For renderers without equivalent paint effects, use assets/skins/skins.png and atlas.json. The texture contains unlabeled parts at 2×. Use sRGB, straight alpha input and linear texture filtering. For zero-based cell n the logical center is (160 × (n mod 6) + 80, 110 × floor(n / 6) + 55). Add the source offsets below, multiply by 2, then normalize by texture dimensions for UVs. Use the base index for rest and the following index for down.

| Axis | Source cuts from center | Destination cuts in layout coordinates |
| --- | --- | --- |
| X | −65, −48, 48, 65 | left−9, left+8, right−8, right+9 |
| Y | −h−8, −h+8, h−8, h+13 | top−8, top+8, bottom−8, bottom+13 |

Use h = 20 for keys or 26 for glass. Draw the nine rectangles between cuts. Reserve shadow room outside layout. Blend between baked states without translating the whole texture. Move the live label with travel. Use the shell sheet below for the current dial and add its live pointer. Draw icons from centered 32 squares by assets/icons/order.json order and tint. Implement interaction and accessible semantics separately. Never bake in changing text.

The original Steel.png and Aluminum.png key sheets are 960 × 642 logical units at 2×. The six material keys each measure 112 × 32. Compare the same isolated parts against these images. Different text rasterizers can change antialiasing and hinting even with identical metrics.

Use [bounds.json](reference/bounds.json) for identical crops in either finish. Each rectangle is the outer layout box, excluding shadows. Multiply coordinates by two for PNG pixels. Round left and top down and right and bottom up. Include at least 9 logical px on the sides, 8 above and 13 below to inspect shadow falloff. The states row uses the label “Preview” on Metal. Use the same label, font, scale and background when comparing that row. Exclude glyphs from a material comparison when using different labels. The fader rectangle includes the entire hit region.

### Shell atlas

Use the separate shell descriptor in [atlas.json](atlas.json) and [transparent sheet](assets/skins/shell.png). It has four columns of 160 × 128 logical cells at 2×, with an upper-left origin, straight alpha and sRGB color. Use the same sampling convention as the key atlas. The vector alternatives live under [assets/hardware](assets/hardware/).

1. For a shared part use parts[name].index. For a variant use rows[finish][tint] × columns + variants[name].column. All indices are zero-based. For example Steel / Blue bezel is cell 10.
2. Find center = (160 × (index mod 4) + 80, 128 × floor(index / 4) + 64). Subtract half the listed size for the layout origin. Expand all sides by outset to retain the shadow. Multiply by scale for physical pixels. The outset adds paint only.
3. Where inset is supplied, split each axis at −outset, inset, size − inset, size + outset relative to its layout origin. Use the same cuts with the destination size for the target. Preserve corners and keep a zero-length center unstretched. For a slot stretch only along its length. For other parts draw at native size. Repeat complete grille cells. Prefer procedural fills on large expanses to keep grain scale constant.
4. Center machining behind the dial variant. Draw the pointer over the face. Place the thumb and faderGrip at the live control position. Composite glass inside bezel, then draw all lettering, units, scales, selection and focus at runtime. Never sample adjacent cells or bake actions into the artwork.

Compare [the registered enclosure](reference/shell/bounds.json) with the appropriate 1× or 2× [finish and tint crop](reference/shell/). Test all states with real input even when the renderer uses a static fallback.
