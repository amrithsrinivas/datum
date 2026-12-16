# Release history

## 2.0.0

Datum becomes a standalone Git dependency. Adds layered design tokens, a theme-resolved export, component chapters, task-specific instructions, an offline reference catalog and a verification suite. Preserves the two original material sheets and the original base palette, sizes and timings.

### Migrating from 1.0

1. Remove local edits from your upgrade path by moving product-specific styles and domain colors into the host. Keep the previous checkout until the main workflow is verified.
2. The root tokens.json still exposes theme, colors, size and motion. Root components.json and surfaces.json are transition exports. Prefer the current finish in [resolved.json](tokens/resolved.json) for full component and material bindings. The new component export uses concrete measurements. State colors are resolved. Screen drafting is explicitly scoped to empty surfaces.
3. Move font references from assets/ to assets/fonts/, icons from assets/svg/ to assets/icons/, grain to assets/textures/grain.png and skins to assets/skins/skins.png. Read the order and texture locations from [atlas.json](atlas.json).
4. Keep the physical key sizes. Review adaptive layout rules before enforcing the editing workspace threshold. Move 3D drafting into the scene and 2D drafting into the document.
5. Replace the host instruction with the current [activation paragraph](README.md#activate-for-coding-agents). Compare isolated controls and repeat the primary task in both finishes before pinning.

## 1.0.0

Original portable design guide, control recipes, token tables, fonts, texture, skin atlas, icon set and approved dual-finish reference images.
