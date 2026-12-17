# Rendering the materials

Imagine one broad light above and to the left. A raised part gets a bright upper lip and casts a short shadow down and right. A recess reverses the pattern. A panel edge gets a single hairline and its light return. Keep face lighting fixed while the dial pointer turns.

| Part | Construction | Use |
| --- | --- | --- |
| Deck | Fine stationary monochrome grain, broad low-contrast wash, 1 px seam | Structural planes. Omit grain on reading surfaces. |
| Bone resin | #E9E7E2, radius 5, soft white lip, gray sidewall | Frequent everyday commands |
| Graphite resin | #323337, quieter highlight, near-black wall, light legends | Transport, selected modes and secondary actions |
| Alloy | #C5C8CB, tight highlight in first 13%, broad diagonal reflection | View tools, reset, navigation and precision steps |
| Marine / Rose | #4FA4CD / #EAB8B9 with dark legends | Named channels, material samples or local identities |
| Signal resin | Warm lip, orange face, burnt-orange sidewall | One primary action in the active work area |
| Fitted plate | Flush radiused edge on a shared bed, restrained wash | Persistent banks of adjustments with one tinted primary group |
| Optical window | #111820, 1 rim, angled reflection, colored bezel | Primary measured reading, optional linked strip |
| Standalone glass | #16191D, 2 px inset, slight reflection, tabular light digits | Live value, progress and state. Limit to one combined display per task. |
| Grip | Ribbed metal thumb or knurled dial rim, tick at current value | A continuous drag axis |

**Standard key cross-section.** Reserve a 32 px fixed socket. Inset the face by 1 px. Give its visible top 28 px and its sidewall 2 px. Use a 5 px socket radius and a 4 px face radius. Start with a 1 px upper highlight, a 2 px lower wall, a tight contact shadow at (1, 3) and a softer falloff at (2, 5) with 6 px blur. Keep the label on the moving face.

Follow the [shell limits](shell.md). Use perforation only in small inactive margins. Never place a grille under text. Keep modal shadows stronger than control shadows. Avoid full-bleed gloss, continuous glow, decorative oscillation and simulated wear.

## Render order

Choose an opaque base first. Aluminum uses deck #D5D6D5 and plate #E0E1DF. Steel uses #393D42 and #454A50. Follow the plane with stationary grain and seam, then wells, shadows, faces, text and focus. Paper is matte and completely free of noise. Rubber uses #2A2C30 in tracks and #55595D on switch beds. Keep its reflection weaker than the polished metal grip. Blue drafting surfaces use trace for text and dimensions.

Read [PAINT](../PAINT.md) for exact geometry and [materials](../tokens/materials.json) for layer values. Each face has a legend and lip color. Graphite resin refers to resin. The graphite token is a darker product swatch, separate from the resin control. Match [Aluminum](../reference/Aluminum.png) and [Steel](../reference/Steel.png) at equal scale for key states. Use the [shell crops](../reference/shell/) for current fittings. Use stored skins only where procedural painting is impractical.
