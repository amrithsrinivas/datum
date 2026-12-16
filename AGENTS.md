# Implement the product in Datum

These instructions apply to the frontend work the user assigns with this folder. Work in the host project. Keep this folder reusable and free of app-specific code. Observe the project's own engineering conventions, platform requirements and user instructions.

## Before editing

1. Read [DESIGN.md](DESIGN.md), [LAYOUT.md](LAYOUT.md) and [PAINT.md](PAINT.md). Inspect [Aluminum](reference/Aluminum.png) and [Steel](reference/Steel.png) at half image dimensions if you can view images. They are material samples. Do not reproduce their rows, branding or specimen content in the product.
2. Inspect the app's existing routes, state, inputs, rendering system, accessibility and tests. Identify the main object, primary verb, frequent adjustments, progress or result, and recovery path. Choose a layout from the work itself. Preserve existing functionality and shortcuts.
3. Read tokens.json for shared values, components.json for geometry and behavior, surfaces.json for painting and atlas.json for image regions. Use the exact numbers to resolve approximate prose. A string like size.travel means a lookup in tokens.json. Resolve theme roles at runtime. Keep product data colors separate. Never use a sample screenshot as a UI layer.

## Build

- Implement the host’s theme mapping and reusable controls once. Bind every screen, overlay and state to them. Load local assets and retain license notices. Avoid network font dependencies. Use the project's stack without importing a second application framework.
- Start with a working slice of the highest-frequency task. Connect a real command, its changed object and confirmation. Verify in both finishes. Continue through remaining workflows and secondary surfaces in the same task.
- Keep native semantics and input behavior. In a custom renderer provide focus order, names, roles, values, key activation, cancellation and accessible equivalents. Keep hit tests fixed as a face moves. Never fire a command from both keydown and native click.
- Use real data where available. Include meaningful loading, empty, error, disabled, selection and recovery states where relevant. No decorative machinery, fake progress, dead buttons, unnecessary inspectors or always-on blueprint behind content.

## Finish

Run the project's checks. Render both finishes with identical content. Compare a standard key and one task control with the reference at matched scale. Verify pressed, focus, cancellation, reduced motion, narrow width and keyboard operation. Use the acceptance checklist in LAYOUT.md. Fix defects before returning. Report actual evidence, any missing verification and necessary platform deviations. Never claim a pixel match based on source inspection alone.
