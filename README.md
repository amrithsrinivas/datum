# DatumSpec 1.0

Copy this entire folder into the project root as **DatumSpec/**. No installation, runtime library, remote files or example app required. The host implements the UI. Keep only assets actually used and their license notices in the shipped application.

## Make it apply to the whole frontend

A nested instructions file may have directory scope. Add the following paragraph to the project’s root AGENTS.md or equivalent persistent instructions. Preserve existing instructions. For a single session, paste it before the task.

> For every frontend change, read and follow DatumSpec/AGENTS.md first. Apply it across the entire app, including screens outside DatumSpec/. Implement the product in the host stack using the supplied tokens, local assets and material references. Verify both finishes and interaction states before finishing.

Choose a [task prompt](PROMPTS.md). Attach the entire folder if your tool cannot access the project. For a text-only session include AGENTS.md, DESIGN.md, LAYOUT.md, PAINT.md and the JSON files. Asset-dependent visual parity requires the actual files.

| File | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Implementation sequence and verification |
| [DESIGN.md](DESIGN.md) | Visual language, hierarchy, type, color, states |
| [LAYOUT.md](LAYOUT.md) | Product patterns, dimensions, responsive behavior, secondary surfaces |
| [PAINT.md](PAINT.md) | Paint order, measurements, input math and atlas sampling |
| [tokens.json](tokens.json) | Shared colors, sizes and motion |
| [components.json](components.json) | Component geometry, states and gestures |
| [surfaces.json](surfaces.json) | Gradients, highlights, shadows and finishes |
| [atlas.json](atlas.json) | Regions of the optional native skin texture |
| [Aluminum](reference/Aluminum.png) · [Steel](reference/Steel.png) | Matched 2× reference sheets |
| assets/ · licenses/ | Local fonts, grain tile, control skins, 20 SVG icons and font notices |

Keep one version of the folder per project. Add product-specific roles in host code. When upgrading, compare the same controls in the same state and viewport before and after.
