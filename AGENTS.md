# Implement Datum in the host product

Apply these instructions to frontend work in the host project. Treat this checkout as a shared design dependency. Keep product code, extensions and test captures in the host. Edit the design system itself only when the task calls for it.

## 1 · Establish the product context

Read the host instructions, manifest, routes, existing controls and tests. Use the project's language, renderer, architecture, native accessibility and platform conventions. When starting from scratch choose the technology that fits the requested product. Datum has no required stack. The offline catalog and CSS are examples of construction.

Identify the working object, user's most frequent verb, live effect, interruption and recovery path. Start with the usable work surface. Add only the structural pieces that earn their space. Never copy the catalog's sidebar, marketing name, example labels or demo content into the product.

## 2 · Read selectively

Start with [DESIGN](DESIGN.md) and [workspace selection](layout/workspaces.md). Inspect [Aluminum](reference/Aluminum.png) and [Steel](reference/Steel.png) at half their image dimensions. For a specific task, continue down the appropriate row.

| Task | Read and apply |
| --- | --- |
| New theme mapping | [Token guide](tokens/README.md), [resolved values](tokens/resolved.json), [paint instructions](PAINT.md) |
| Screen or navigation | [Layout map](LAYOUT.md), [density](layout/density.md), [responsive behavior](layout/responsive.md) |
| Control | [Component index](README.md#component-index), relevant family chapter and both linked images |
| Interaction | [States](interaction/states.md), [gestures](interaction/gestures.md), [physics](interaction/physics.md) |
| Any delivery | [Accessibility](foundations/accessibility.md) and [acceptance](verification/acceptance.md) |

Use the resolved numerical values to settle approximation. Respect system-owned controls and user accessibility requirements. If images cannot be viewed, use the numerical recipes and report the unverified visual comparison. Do not load the entire consolidated guide in addition to the same modules.

## Required appearance policy

All applications, starters and entry points must use [environment.appearance](tokens/environment.json). The resolved export exposes it as top-level appearance before either finish is selected.

1. Before the first visible frame read the current user's app-specific preference. Restore an explicit `steel` or `aluminum` choice, including choices saved by prior versions. If absent, corrupt or unreadable, use appearance.default, currently **Steel**. Ignore system light/dark mode. Continue honoring accessibility settings.
2. Offer both finishes in an accessible settings or theme control. Apply a choice immediately across all surfaces without resetting navigation, focus or edits. Save the explicit choice to durable app preferences. If saving fails, keep the selection active in memory.
3. Never write the default during startup, reset the finish with a document or overwrite preferences during a preview, test or one-off launch override. Do not derive the default from palette order or a toolkit's initial state.
4. Verify fresh start with the OS set to light, Aluminum after relaunch, Steel after switching back, and invalid or unavailable storage. Confirm no flash of the wrong finish.

## 3 · Implement once and reuse

- Map the selected finish into a central host theme. Bind shared values by semantic role, with product data roles in the host's own namespace. Load local assets and ship the applicable font notices. Draw native layers or use the optional skin atlas. Never place a screenshot behind clickable regions.
- Build the primitives required by the current task. Wire one real workflow from input through visible result and recovery. Continue through every remaining surface in scope including transient, disabled, empty, error and narrow states.
- Preserve semantics, keyboard navigation, system shortcuts and active edits. One intent produces one commit. The socket holds still while the face moves. Resolve focus and selection independently.
- A 3D drafting surface is a scene plane. A 2D grid follows the document. Decorative screen grids belong to unused surfaces only. Keep documents, media and tables free of ornamental texture.
- Adapt the interface to the work. A reader can omit every instrument. Dense tools need concise labels, genuine workspace and grouping. Do not recreate the original example layout by default.

## 4 · Verify before delivery

Run the host's checks, render both finishes in equivalent states and compare individual parts at matched scale. Exercise the primary workflow, keyboard, drag-off cancellation, focus, recovery, resizing and reduced motion. Correct common primitives first. Report observed outcomes, remaining discrepancies and checks that could not run. Never infer pixel parity from code review alone.
