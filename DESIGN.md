# Datum • Interface design guide 1.0

**Make the work expansive and the controls tangible.** Someone arriving from another product should already know where to start, how to tune a value, where to check progress and how to stop. Use the shape of a part to suggest the gesture. Show the result on the thing being changed.

[Layout](LAYOUT.md) · [Paint specification](PAINT.md) · [Aluminum](reference/Aluminum.png) · [Steel](reference/Steel.png)

## 1. The design decisions

Build the smallest instrument that supports the job. Start with the work at full size. Add one narrow strip for frequent actions and one inspector only if there are live parameters. Every raised part spends attention. Give depth to controls that people can actually move.

The signature interaction is a **closed loop**. When the operator moves a fader, the thumb moves under the pointer, the nearby display reports position, and the part moves by the same amount. When a process takes over, the instrument tracks that process. Moving the fader again takes manual control. Preserve that relationship in every product.

## 2. The frame

Use logical pixels at 1×. Map them to points or density-independent units on native platforms. Use an integral device-pixel hairline for edges. Start with a 4 px spacing unit and reserve 1–2 px for light, seams and travel.

| Region | Desktop target | Rules |
| --- | --- | --- |
| Product strip | 44–58 px | Product or document at left, local tools in groups, reset and primary command at right. Keep the stop action where start was. |
| Work plane | ≥60% of the entire window at 1280 × 800, aim for 70% or more in shipping apps | One continuous surface. Put data under the pointer and avoid overlay cards in the center. |
| Inspector | 236–268 px | One column. Put the result above the control. Use 16–20 px inset and one seam between sections. Keep the main parameter first. |
| Status | 28–32 px | Stable state at left, a short contextual hint, units or coordinates at right. |
| Key bank | 28 px compact, 32 px standard | Leave 4–6 px within a family, 12–16 px between families. Use extra space for separation before drawing another divider. |
| Touch | 44 px target | Widen hit areas without overlapping. Move the inspector underneath the work as width runs out. Allow page scrolling. |

Keep theme and sound preferences in settings. Ship the product’s own name, tasks and vocabulary. Omit any reference sheet headings and example labels.

At 1040 px hide redundant visible captions on familiar tools while retaining accessible names. Around 760 px wrap the tool strip, move the inspector below the plane and keep the primary command visible. At very narrow widths use a single column. Keep units and error messages when space is tight. Allow longer translated labels to determine width.

## 3. Steel and Aluminum

Use semantic roles from [tokens.json](tokens.json). Both modes share the same material colors, spacing, bevel direction and action hierarchy. Aluminum is neutral with a slightly warm paper surface. Steel uses a restrained cool gray. The darker material retains enough value for a black socket to remain visible.

| Role | Aluminum | Steel | Placement |
| --- | --- | --- | --- |
| deck | #D5D6D5 | #393D42 | Continuous control chassis |
| plate | #E0E1DF | #454A50 | Header and status rail |
| well | #C4C6C6 | #2D3035 | Recess around grouped keys |
| paper | #E7E8E6 | #32363B | Reading, lists, tables, forms |
| ink | #202225 | #F1F2F3 | Labels and primary text |
| muted | #505459 | #C1C5CB | Supporting text on deck, plate or paper |
| edge | #999C9D | #202328 | Decorative dividing seam |
| focus | #005BBC | #87CFFF | Keyboard focus on chassis |
| draft | #28578B | #203F61 | Blueprint |
| trace | #E3F3FF | #D9EBFF | Blueprint annotations |
| ok | #126342 | #77E7AC | Confirmed success with text |
| fault | #A52419 | #FFAAA2 | Actionable error with text |

Use **Signal #FF601E** with dark ink #211709 for the main verb. Use Pilot #FF7C35 for light inside the glass. Reserve fault color for a failed operation or a destructive decision. A moving value can be orange while the operating state remains normal. Keep user content and charts independent from this palette.

Measured contrast of solid colors, rounded to two decimals, before grain, gradients and antialiasing.

| Pair | Aluminum | Steel |
| --- | ---: | ---: |
| Ink on deck | 10.94∶1 | 9.76∶1 |
| Muted on deck | 5.23∶1 | 6.31∶1 |
| Ink on paper | 12.97∶1 | 10.85∶1 |
| Trace on draft | 6.56∶1 | 8.88∶1 |

Aim for at least 4.5∶1 for small text and 3∶1 for essential non-text boundaries against adjacent surfaces. Check the final composite. Put an opaque local backing behind annotations that cross bright lines. Keep text off translucent seams. The orange key and its ink measure 5.83∶1. Offer a persistent manual theme choice. A host can use system appearance on first launch.

## 4. Rendering the materials

Imagine one broad light above and to the left. A raised part gets a bright upper lip and casts a short shadow down and right. A recess reverses the pattern. A panel edge gets a single hairline and its light return. Keep face lighting fixed while the dial pointer turns.

| Part | Construction | Use |
| --- | --- | --- |
| Deck | Fine stationary monochrome grain, broad low-contrast wash, 1 px seam | Structural planes. Omit grain on reading surfaces. |
| Bone resin | #E9E7E2, radius 5, soft white lip, gray sidewall | Frequent everyday commands |
| Graphite resin | #323337, quieter highlight, near-black wall, light legends | Transport, selected modes and secondary actions |
| Alloy | #C5C8CB, tight highlight in first 13%, broad diagonal reflection | View tools, reset, navigation and precision steps |
| Marine / Rose | #4FA4CD / #EAB8B9 with dark legends | Named channels, material samples or local identities |
| Signal resin | Warm lip, orange face, burnt-orange sidewall | One primary action in the active work area |
| Glass | #16191D, 2 px inset, slight reflection, tabular light digits | Live value, progress and state. Limit to one combined display per task. |
| Grip | Ribbed metal thumb or knurled dial rim, tick at current value | A continuous drag axis |

**Standard key cross-section.** Reserve a 32 px fixed socket. Inset the face by 1 px. Give its visible top 28 px and its sidewall 2 px. Use a 5 px socket radius and a 4 px face radius. Start with a 1 px upper highlight, a 2 px lower wall, a tight contact shadow at (1, 3) and a softer falloff at (2, 5) with 6 px blur. Keep the label on the moving face.

Use perforation only in small inactive margins. Never place a grille under text. Keep modal shadows stronger than control shadows. Avoid full-bleed gloss, continuous glow, decorative oscillation and simulated wear.

## 5. Type, marks and language

| Level | Typeface | Size / line | Use |
| --- | --- | --- | --- |
| Readout | IBM Plex Mono Medium | 38 / 46 | Live values, right aligned, fixed precision |
| Workspace title | Inter 560 | 22–24 / 30 | Object or document name |
| Body | Inter 450 | 14 / 20 | Reading and instructions |
| Group | Inter 640 | 14 / 20 | Inspector section |
| Control | Inter 560 | 12–13 / 16 | Verbs, modes and fields |
| Legend | IBM Plex Mono Medium | 11 / 15 | Units, identifiers and short uppercase tags |

Draw 16–18 px icons on a 24-unit grid with 1.7-unit strokes. Fill transport marks. Give icon keys a name and tooltip. Use direct verbs such as “Run cycle”, “Pause” and “Reset”. Describe failures with the object, the cause when known and a recovery action. For example, use “Position exceeds 100 mm. Enter a value from 0 to 100.” Preserve the attempted value.

## 6. Behavior

| State | Visual and timing | Interaction contract |
| --- | --- | --- |
| Rest | Face proud of the socket | Label identifies the action without hover |
| Hover | Up to 7% brighter | No layout movement. Pointer devices only |
| Down | Move 2 px in 45 ms, lose wall and compress shadow | Start feedback immediately. Commit on native activation. Cancel on drag-off or pointer cancellation. |
| Release | Return in 125 ms, ease out with a small overshoot | Avoid repeated bounces. A quick tap should still register. |
| Latched | Dark face settled 1 px down, marked glyph | Expose pressed state programmatically. Preserve the color of material samples and use a check. |
| Focus | 2 px ring with 3 px offset | Maintain alongside selection, including on a dark face or blue field |
| Busy | Keep the same socket, offer Pause or Cancel | Show quantity and units if known. Use a stage name for unknown progress. |
| Success | Update the result, short 320 ms acknowledgment if needed | Keep the new value inspectable after feedback fades. Offer Undo for reversible edits. |
| Fault | Persistent message adjacent to source | Maintain focus and entered work. Offer retry or correction. Never rely on light alone. |
| Disabled | Lower relief and omit hover | Disable activation semantically. Explain a dependency in nearby text if it is ambiguous. |

Use 160 ms for short transitions between surfaces. Reduced motion removes travel animation, easing and decorative transitions. Retain a shadow change and state text. Movement essential to an explicit simulation stays under user control. Default sound to off. Optional audio should be brief and quiet with a lower downstroke and lighter return. Never require hearing for confirmation.

### Control selection

- Use a **momentary key** for one verb. A **mode bank** holds one choice. A **switch** changes a persistent independent setting immediately. Reserve an unchecked box for participation in a batch.
- Use a **fader** for absolute position, time or proportion. Give it a value, endpoints, keyboard steps and a mark for the origin when bipolar.
- Use a **dial** for tuning rate or gain. Map a 270° sweep to the allowed range. Up and right increase. Down and left decrease. Supply arrows, Home and End and a second precise input. Keep the pointer visible through the whole range.
- Put **text and numbers** into quiet inset fields. For engineering values show the unit outside the editable string. Validate on commit. Preserve a pending edit if a live update arrives.
- Keep **lists and tables** flat. Use alignment, 28–32 px rows and a visible current row. Give dense lists incremental search and keyboard navigation. Avoid an individual bevel around every cell.
- Show **progress** with a labeled meter and exact value from one data source. Announce stage changes to assistive technology. Avoid announcing every animation frame. Allow cancellation while it can still take effect.

## 7. Drafting space

Start with a 20 px square mesh. Draw the fifth division slightly stronger. Keep the minor lines around 8–10% opacity. The guide’s mesh sits in screen coordinates and is a visual aid. Measurements project from model coordinates. For a calibrated drawing, anchor the grid to world coordinates and adjust divisions in a 1, 2, 5 sequence as zoom changes. Show a scale. Never imply that a screen grid can be measured in millimeters without a transform.

| Product | Empty | Working | Afterward |
| --- | --- | --- | --- |
| Browser agent | Blueprint and a single clear starting task | Remove the grid as soon as the document appears. Keep progress on the side. | Leave results available. New session restores the clean grid. |
| Actuator studio | Origin, axes, quiet grid | Model occupies the middle. Dimensions follow geometry. The side deck drives stroke and speed. | Pause in place. Reset restores a known assembly. Hide dimensions during explosion. |
| Code editor | Faint grid only on an unused pane | Flat text surface, run key, output in a separate area | Keep diagnostics anchored to the relevant line. |
| Analysis tool | Empty plotting grid and a data source action | Use real chart divisions. Drop ornamental grid lines. Leave tables flat. | Retain the last result and show its freshness. |

## 8. Preflight for a new product

1. Place a screenshot beside an existing app in each finish. Confirm the same action, selection, status, focus and fault semantics.
2. Check the workspace share and remove low-frequency controls until the primary work has room. Verify long labels, narrow windows, touch and 200% zoom.
3. Complete one task using only a keyboard. Verify visible focus, cancellation, Undo, error recovery and the ability to operate any dial without dragging.
4. Repeat with sound off, reduced motion and high contrast. Verify contrast on rendered materials and test with a screen reader.
5. Watch someone start, pause, adjust and resume without coaching. Record where they hesitate. If they press an inert surface, flatten it. If they overlook a command, improve its placement and label before increasing its size.
