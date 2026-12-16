# Datum · Design contract

**Make the work expansive and the controls tangible.** A returning user should know where to begin, what can be moved, what changed and how to recover, even when the product is unfamiliar.

[Aluminum](reference/Aluminum.png) · [Steel](reference/Steel.png) · [Live catalog](reference/index.html) · [Resolved values](tokens/resolved.json)

## Required across products

1. Build from one continuous matte chassis with a broad upper-left light. Reserve raised relief for movable controls. Keep content quiet and untextured. Use the exact [materials](foundations/materials.md), [type](foundations/typography.md) and [paint order](PAINT.md).
2. Start in Steel unless a valid saved choice exists. Follow [the appearance policy](tokens/environment.json) before first paint. Remember explicit choices across launches. Use semantic roles. Aluminum and Steel change surface colors while preserving control finish, value, selection, layout and focus. Signal marks at most one primary next action in the active decision. A pilot reports a labeled state.
3. A raised key sits inside a fixed socket. The face and legend move together. A drag updates its control, printed reading and actual result in the same frame. Support keyboard operation and an exact alternative to continuous gestures.
4. Keep every action reversible where feasible. Preserve work through errors, theme switches, resizing and cancellation. Never use ambient motion, simulated progress, sound or color as the only feedback.
5. Preserve platform accessibility, text editing, navigation and system-owned dialogs. Keep controls usable in high contrast and reduced motion. Honor user preferences ahead of decorative fidelity.

## Adapt to the task

Choose the [work surface](layout/workspaces.md) before choosing controls. Use [composition](layout/composition.md) to group related verbs and [density](layout/density.md) to fit the input device. Protect the editing area. Omit unused rails, inspectors, meters and status bars. A document, a single form or a conversation can be the whole work surface.

For a 3D tool, seat the object on a world-space drafting plane. In a 2D editor, transform the grid with the document. Reserve a fixed screen grid for an empty surface. Remove decoration under live prose, tables, photos and pages.

## Product decisions

The host determines its stack, architecture, navigation, workflows, voice, units, domain visualizations and data. Place additions under product-specific roles. Use the closest existing primitive first. Avoid copying example branding, application layouts or serial numbers.

## Resolving differences

Use product and accessibility requirements to decide what is appropriate. Use resolved tokens for shared numerical values, the component chapters for semantics, and the paint guide for construction. Inspect the registered crops to check perception at matched scale. CSS is an optional worked rendering of these rules. Record unavoidable differences with the affected state and reason. Run the [acceptance checks](verification/acceptance.md).
