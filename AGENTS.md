# Implement Datum in the host product

Apply these instructions to frontend work in the host project. Treat this checkout as a shared design dependency. Keep product code, extensions and test captures in the host. Edit the design system itself only when the task calls for it.

## 1 · Establish the product context

Read the host instructions, manifest, routes, existing controls and tests. Use the project's language, renderer, architecture, native accessibility and platform conventions. When starting from scratch choose the technology that fits the requested product. Datum has no required stack. The offline catalog and CSS are examples of construction.

Identify the working object, user's most frequent verb, live effect, interruption and recovery path. Start with the usable work surface. Add only the structural pieces that earn their space. Never copy the catalog's sidebar, marketing name, example labels or demo content into the product.

## 2 · Read selectively

Start with [DESIGN](DESIGN.md), [shell placement](foundations/shell.md) and [workspace selection](layout/workspaces.md). Inspect the [assembly](reference/steel/assembly@1x.png), [reading and touch patterns](reference/aluminum/contexts@1x.png) and [matched parts](reference/shell/). The original [Aluminum](reference/Aluminum.png) and [Steel](reference/Steel.png) sheets calibrate key states only. For a specific task, continue down the appropriate row.

| Task | Read and apply |
| --- | --- |
| New theme mapping | [Token guide](tokens/README.md), [resolved values](tokens/resolved.json), [paint instructions](PAINT.md) |
| Screen or navigation | [Layout map](LAYOUT.md), [density](layout/density.md), [responsive behavior](layout/responsive.md) |
| Control | [Component index](README.md#component-index), relevant family chapter and both linked images |
| Interaction | [States](interaction/states.md), [gestures](interaction/gestures.md), [physics](interaction/physics.md) |
| Any delivery | [Accessibility](foundations/accessibility.md) and [acceptance](verification/acceptance.md) |

Use the resolved numerical values to settle approximation. Respect system-owned controls and user accessibility requirements. If images cannot be viewed, use the numerical recipes and report the unverified visual comparison. Do not load the entire consolidated guide in addition to the same modules.

## Required appearance policy

All applications, starters and entry points use [environment.appearance and environment.shellTint](tokens/environment.json). The [resolved export](tokens/resolved.json) exposes both policies at its root. Apply the fitted shell as the shared design wherever the task supports it. There is no legacy look or separate hybrid mode.

1. Before the first visible frame read the current user's app-specific preference. Restore an explicit `steel` or `aluminum` choice, including choices saved by prior versions. If absent, corrupt or unreadable, use appearance.default, currently **Steel**. Ignore system light/dark mode. Continue honoring accessibility settings.
2. Independently restore a valid shellTint.choices entry or use shellTint.default, currently **Blue**. Preserve existing finish keys during migration. A missing or invalid value affects only its own setting.
3. Provide a named shell tint selector beside the Steel / Aluminum picker in appearance settings. Offer Blue, Rose, Graphite and Pearl with visible selection, accessible names and keyboard operation. Apply changes immediately without resetting navigation, focus, edits or the other preference. Save only the changed preference per user and app. Keep the selection active in memory if saving fails.
4. Never write either default during startup, reset appearance with a document or overwrite preferences during a preview, test or one-off launch override. Do not derive the default from palette order or a toolkit's initial state.
5. Verify the first visible frame with a light OS, a saved finish alone, a tint alone, all eight pairs, invalid and unavailable storage. Confirm no flash and no implicit writes.

## 3 · Implement once and reuse

- Assign each region its [shell treatment](foundations/shell.md). Keep paper, rows, fields, menus and media quiet. Tint real rails and banks. Fit related controls into a shared bed with at most one emphasized plate and one working window per task. Use up to two inert fasteners per plate. Remove ornaments before reducing work area. Never invent telemetry.
- Map the selected finish into a central host theme. Resolve `tokens[finish].semantic.shell[tint]` together with `materials.shell` and `components.shell` within that finish. Keep control materials, Signal, Pilot, status colors, documents and product swatches independent. Bind shared values by semantic role, with product data roles in the host's own namespace. Load local assets and ship the applicable font notices. Draw native layers or use the optional skin atlas. Never place a screenshot behind clickable regions.
- Build the primitives required by the current task. Wire one real workflow from input through visible result and recovery. Continue through every remaining surface in scope including transient, disabled, empty, error and narrow states.
- Preserve semantics, keyboard navigation, system shortcuts and active edits. One intent produces one commit. The socket holds still while the face moves. Resolve focus and selection independently.
- A 3D drafting surface is a scene plane. A 2D grid follows the document. Decorative screen grids belong to unused surfaces only. Keep documents, media and tables free of ornamental texture.
- Adapt the interface to the work. A reader can omit every instrument. Dense tools need concise labels, genuine workspace and grouping. Do not recreate the original example layout by default.

## 4 · Verify before delivery

Run the host’s checks. Render the same parts in all eight finish and tint combinations at matched scale. Verify the [fixtures](verification/component-checks.json), include a content-heavy surface when applicable and report any intentional omissions. Check the actual painted text background and focus contrast. Exercise the primary workflow, keyboard, drag-off cancellation, focus, recovery, resizing and reduced motion. Correct common primitives first. Report observed outcomes, remaining discrepancies and checks that could not run. Never infer pixel parity from code review alone.
