# Token guide

The quickest integration is [resolved.json](resolved.json). Read the version and top-level appearance first. Restore a valid saved finish or use appearance.default (steel), then bind to that subtree. The source of this policy is [environment.json](environment.json). followSystem is false. Both allowSwitching and persistPreference are true. Each application owns its preference storage. Save on explicit selection only. The names are lowercase and case-sensitive. Both contain the same paths. No resolver or build step is required.

| Lookup within the finish | Value and use |
| --- | --- |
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

## Update discipline

Product extensions live outside Datum. Maintainers edit the seven sources and corresponding schema, then [rebuild](../tools/README.md). The resolved JSON, flat CSV, CSS variables, root compatibility exports, consolidated Markdown and manifest are generated. Do not edit those outputs by hand.
