# Token guide

Use [resolved.json](resolved.json) directly. All eight combinations are concrete. The two finishes have identical paths. There is no runtime dependency, alias resolver, build step or mandated preference API.

## Resolve before the first frame

Read the version and both policies from the root. A failed read returns an absent value for just that field. Use exact lowercase identifiers. The two settings belong to the current app and user.

```text
f = read existing finish preference
t = read shell tint preference
finish = f if f in [steel, aluminum] else tokens.appearance.default
tint = t if t in tokens.shellTint.choices else tokens.shellTint.default
base = tokens[finish]
shell = base.semantic.shell[tint]
geometry = base.components.shell
layers = base.materials.shell
```

The policies in [environment.json](environment.json) default to Steel and Blue. Ignore OS light/dark changes. Honor accessibility preferences. Present the named tint choices next to the finish picker. On an explicit selection validate, rebind the shared theme, repaint without rebuilding the task and save only the selected field. Keep a failed save in memory. Leave absent values absent on startup. A temporary preview can override a field in memory without persisting it. A document reset leaves both preferences alone.

| Lookup within the finish | Value and use |
| --- | --- |
| semantic.shell.blue | Selected structural palette when tint is blue. Includes bezel and rail gradients |
| semantic.shell.rose.labelBase | Contrast backing for labels on the Rose plate |
| components.shell | Enclosure, plate, bezel, window, fastener, slot, dial, grille, strip, fader index and swatch dimensions |
| materials.shell | Shared pigments, gradient recipes, mixing weights and shadow stacks |
| motion.segmentUpdate | Immediate link to the real value, 0 ms |
| semantic.chassis | Chassis base, #d5d6d5 or #393d42 |
| semantic.primary.face | Signal face, #ff601e in both |
| materials.keys.signal | Complete Signal recipe including layers and shadows |
| components.key.height | Standard desktop height, 32 |
| components.type.body | Family, weight, logical size and line height |
| environment.profiles.touch.hit | Minimum touch target, 44 |
| motion.up | Release duration, 125 ms |
| theme.draft | Base for the appropriate [workspace](../layout/workspaces.md) |

Use [the CSV](tokens.csv) for a direct comparison. Dot-separated numerical path segments index arrays from zero. The two columns describe the same property under the two finishes. Use JSON when type distinctions matter.

## Authoring

Seven JSON documents make up one object keyed by filename stem. [Schema](schema.json) validates this combined source. Primitives contain the palette and measurements. Themes select palette roles. Materials describe painting. Semantic binds purpose to color or material. Motion supplies timings and curves. Components describe geometry and input. Environment adapts density and accessibility.

A complete string in braces is an alias. For example `{semantic.primary.face}` resolves through the semantic role to the underlying material. The singular `theme` is the currently selected entry of themes. Traverse dot-separated object keys. Resolve intermediate aliases before descending. Cycles, missing keys and partial string interpolation are errors. The only material-local placeholders are `$lip` and `$topHighlight` in the shared rest shadows. Expand per key, using white with rounded 8-bit alpha for the latter. These are already expanded in materials.keys in the resolved export. The semantic role identifies the finish and base values. Read the corresponding materials.keys entry for composite layers.

Use sRGB hex with trailing alpha, logical pixels, milliseconds and clockwise degrees from twelve. Shadow arrays are [inset, dx, dy, blur, color]. A gradient layer begins with its angle followed by [fraction, color] pairs. Layers run front to back. See [paint](../PAINT.md). Preserve units until the host boundary, then scale exactly once.

## Deriving the shell during authoring

Only maintainers or independent token compilers need this step. After resolving aliases, each entry in semantic.shell is a tint color from primitives.shellTints. Expand each to a record using the selected theme. Use the [paint order](../PAINT.md) for drawing. All weights, angles and offsets below come from materials.shell.

- Let mix(A,B,w) mean the per-channel value floor(A × w + B × (1 − w) + 0.5) on opaque, encoded sRGB bytes. Keep evaluation order consistent. Use the resolved hex for pixel comparison.
- Copy tint. Set panel = mix(tint, theme.shellBase, .45). Steel uses labelBase = mix(#151b22, panel, .28). Aluminum uses labelBase = panel. For Steel / Blue these are #4b6d80 and #3c5666.
- Copy ink, secondary, focus, bed and groove from theme.shellInk, shellSecondary, shellFocus, shellBed and shellGroove respectively. Set dial = mix(tint, #081b29, .48).
- Build a 119° linear bezel from mix(tint, white, .74) at 0, mix(tint, theme.deck, .70) at .25, tint at .54 and dial at 1. Build the 114° rail from labelBase at 0 to theme.plate at .31 and hold the last color.
- Shell gradients have kind, angle and ordered stops. Linear uses the projected bounds, angular sweeps clockwise from angle, radial uses distance from center. Each stop is [fraction, color]. Extend the endpoint colors. Only grooves repeat, once per dial.pitch. Padding YX means vertical then horizontal. TRBL goes clockwise from top. Radii go clockwise from top left.

Use resolved.json for new integrations. The transition files expose shell palettes at tokens.json → shell → finish → tint, shared paint at surfaces.json → shell and geometry at components.json → shell.

## Update discipline

Product extensions live outside Datum. Maintainers edit the seven sources and corresponding schema, then [rebuild](../tools/README.md). The resolved JSON, flat CSV, CSS variables, root compatibility exports, consolidated Markdown and manifest are generated. Do not edit those outputs by hand.
