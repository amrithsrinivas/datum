# Datum 3.0.0 · Complete design guide

Generated from the repository. Use the linked files for visual comparison.

---

# Implement Datum in the host product

Apply these instructions to frontend work in the host project. Treat this checkout as a shared design dependency. Keep product code, extensions and test captures in the host. Edit the design system itself only when the task calls for it.

## 1 · Establish the product context

Read the host instructions, manifest, routes, existing controls and tests. Use the project's language, renderer, architecture, native accessibility and platform conventions. When starting from scratch choose the technology that fits the requested product. Datum has no required stack. The offline catalog and CSS are examples of construction.

Identify the working object, user's most frequent verb, live effect, interruption and recovery path. Start with the usable work surface. Add only the structural pieces that earn their space. Never copy the catalog's sidebar, marketing name, example labels or demo content into the product.

## 2 · Read selectively

Start with [DESIGN](DESIGN.md), [shell placement](foundations/shell.md) and [workspace selection](layout/workspaces.md). Inspect the [assembly](reference/steel/assembly@1x.png), [reading and touch patterns](reference/aluminum/contexts@1x.png) and [matched parts](reference/shell). The original [Aluminum](reference/Aluminum.png) and [Steel](reference/Steel.png) sheets calibrate key states only. For a specific task, continue down the appropriate row.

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

---

# Datum · Design contract

**Make the work expansive and the controls tangible.** A returning user should know where to begin, what can be moved, what changed and how to recover, even when the product is unfamiliar.

[Steel assembly](reference/steel/assembly@1x.png) · [Aluminum assembly](reference/aluminum/assembly@1x.png) · [Material layers](reference/steel/materials@1x.png) · [Live catalog](reference/index.html) · [Resolved values](tokens/resolved.json)

Datum 3 uses the [fitted shell](foundations/shell.md) across products. Start with the work. Seat related controls together, keep the chassis matte and concentrate colored reflections at the working instrument. An inset or pair of small fasteners describes a fixed joint. A moving cap signals an action. A lit segment measures a real change. This hierarchy applies equally to custom drawing, native controls and web layouts.

## Required across products

1. Build from one continuous matte chassis with a broad upper-left light. Reserve raised relief for movable controls. Keep content quiet and untextured. Use the exact [materials](foundations/materials.md), [type](foundations/typography.md) and [paint order](PAINT.md).
2. Start in Steel with a Blue shell. Restore each valid saved choice independently. Offer a named tint selector alongside the finish picker. Follow [the appearance policy](tokens/environment.json) before first paint. Remember explicit choices across launches. Use semantic roles. Shell tint changes fitted surfaces and their local contrast partners. Preserve control materials, data, statuses and content. Aluminum and Steel change surface colors while preserving control finish, value, selection, layout and focus. Signal marks at most one primary next action in the active decision. A pilot reports a labeled state.
3. A raised key sits inside a fixed socket. The face and legend move together. A drag updates its control, printed reading and actual result in the same frame. Support keyboard operation and an exact alternative to continuous gestures.
4. Keep every action reversible where feasible. Preserve work through errors, theme switches, resizing and cancellation. Never use ambient motion, simulated progress, sound or color as the only feedback.
5. Preserve platform accessibility, text editing, navigation and system-owned dialogs. Keep controls usable in high contrast and reduced motion. Honor user preferences ahead of decorative fidelity.

## Adapt to the task

Use a tinted rail or bank for persistent tools. Fit a group of related adjustments inside a shallow bed. Emphasize at most one plate per active task and put an optical window there only for a real reading. Omit decorative hardware from repeated rows, ordinary forms, dialogs and reading surfaces. [Compare three applications](reference/steel/contexts@1x.png).

Choose the [work surface](layout/workspaces.md) before choosing controls. Use [composition](layout/composition.md) to group related verbs and [density](layout/density.md) to fit the input device. Protect the editing area. Omit unused rails, inspectors, meters and status bars. A document, a single form or a conversation can be the whole work surface.

For a 3D tool, seat the object on a world-space drafting plane. In a 2D editor, transform the grid with the document. Reserve a fixed screen grid for an empty surface. Remove decoration under live prose, tables, photos and pages.

## Product decisions

The host determines its stack, architecture, navigation, workflows, voice, units, domain visualizations and data. Place additions under product-specific roles. Use the closest existing primitive first. Avoid copying example branding, application layouts or serial numbers.

## Resolving differences

Use product and accessibility requirements to decide what is appropriate. Use resolved tokens for shared numerical values, the component chapters for semantics, and the paint guide for construction. Inspect the registered crops to check perception at matched scale. CSS is an optional worked rendering of these rules. Record unavoidable differences with the affected state and reason. Run the [acceptance checks](verification/acceptance.md).

---

# Accessible operation

Use the host’s semantic controls when available. Custom drawings expose an accessibility node per actionable unit with name, role, value, range, enabled state, selection and actions. Exclude decorative layers and texture. Connect error messages, labels and units to the corresponding control. Check navigation in logical reading order with a screen reader.

Support visible keyboard focus and simultaneous selection. Use a 2 ring, 3 gap and theme focus color around controls. On the drafting plane use white, and inside crowded lists use an inset outline. Avoid clipping around the first and last actions. Restore focus after closing a transient surface. Provide a single-pointer and keyboard alternative to drags, gestures and hover-only actions.

Target at least 4.5∶1 contrast for ordinary text and 3∶1 for meaningful boundaries and large text. Verify the actual composite across the eight shell combinations. On a tinted plate use the shell focus role against its backing. Keep tint names, selection checks and live readings available with all decorative layers hidden. Exclude duplicate scales, screws and recesses from the accessible tree. Where an edge communicates a required field boundary, strengthen it with muted ink. In forced colors use system surfaces, explicit outlines and native inputs. Drop texture and special lighting before losing meaning. Test 200% text size and long translated content.

Preserve platform navigation, secure entry, selection, autofill, text composition and assistive shortcuts. Restore unsaved content after a failed commit. Avoid sudden focus movement during background updates. Respect reduced motion, sound preferences and user-requested contrast throughout.

---

# Steel and Aluminum

Use semantic roles from [resolved.json](tokens/resolved.json). Both modes share the same material colors, spacing, bevel direction and action hierarchy. Aluminum is neutral with a slightly warm paper surface. Steel uses a restrained cool gray. The darker material retains enough value for a black socket to remain visible.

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

Aim for at least 4.5∶1 for small text and 3∶1 for essential non-text boundaries against adjacent surfaces. Check the final composite. Put an opaque local backing behind annotations that cross bright lines. Keep text off translucent seams. The orange key and its ink measure 5.83∶1. Follow [the shared appearance policy](tokens/environment.json). First launch uses Steel independently of system light or dark mode. Restore a valid per-user, per-app choice before rendering. Offer both finishes and persist only an explicit choice. Missing, invalid or inaccessible storage falls back to Steel. Keep the session usable if persistence fails.

## Independent shell tint

| Preference | Pigment | Role |
| --- | --- | --- |
| Blue | #64A7CA | Default housing tint |
| Rose | #E8B4BB | Warm housing tint |
| Graphite | #94A1AF | Cool gray housing tint |
| Pearl | #D8D8D2 | Neutral light housing tint |

Use the [resolved palette](tokens/README.md) to shade each pigment for its finish. Pick this setting beside the finish selector and remember it independently. Use shell ink, secondary and focus on the matching label backing. Plain deck roles still apply on neutral plates. Distinguish shell pigments from the similar names of product swatches and key materials. Preserve the latter when changing tint.

Treat color as information. Keep warning, price, syntax and chart scales under product roles. Provide symbols, units or labels alongside hue. Test custom series on both paper colors and against each other in monochrome. Preserve imported images and document colors unless the reader explicitly requests recoloring. Do not recolor embedded web pages.

---

# The frame

Use logical pixels at 1×. Map them to points or density-independent units on native platforms. Use an integral device-pixel hairline for edges. Start with a 4 px spacing unit and reserve 1–2 px for light, seams and travel.

| Region | Desktop target | Rules |
| --- | --- | --- |
| Product strip | 44–58 px | Product or document at left, local tools in groups, reset and primary command at right. Keep the stop action where start was. |
| Work plane | ≥60% of the entire window at 1280 × 800, aim for 70% or more in shipping apps | One continuous surface. Put data under the pointer and avoid overlay cards in the center. |
| Inspector | 236–268 px | One column. Put the result above the control. Use 16–20 px inset for flat sections. For [fitted controls](foundations/shell.md) use a 4 bed inset, 3 joints and 11 × 14 vertical and horizontal padding. Keep the main parameter first. |
| Status | 28–32 px | Stable state at left, a short contextual hint, units or coordinates at right. |
| Key bank | 28 px compact, 32 px standard | Leave 4–6 px within a family, 12–16 px between families. Use extra space for separation before drawing another divider. |
| Touch | 44 px target | Widen hit areas without overlapping. Move the inspector underneath the work as width runs out. Allow page scrolling. |

Keep finish and shell tint together in settings. Put optional sound there too. Ship the product’s own name, tasks and vocabulary. Omit any reference sheet headings and example labels.

At 1040 px hide redundant visible captions on familiar tools while retaining accessible names. Around 760 px wrap the tool strip, move the inspector below the plane and keep the primary command visible. At very narrow widths use a single column. Keep units and error messages when space is tight. Allow longer translated labels to determine width.

---

# Marks and icons

Use [the supplied set](assets/icons/order.json) first. Render a 24-unit view box at 17 logical units. Draw round caps and joins, stroke 1.7 in source coordinates, and filled transport marks. Bind currentColor or the equivalent tint to the material legend. Use a 7 gap before a label. Put the glyph and label on the moving face and external legends on the chassis.

Keep a mode distinguishable by text, outline, position or check. A pilot-colored glyph on resin indicates a selected mode. On a material sample keep the sample and add a check. Identify every icon-only action by an accessible verb and show a short tooltip on focus or hover. Mirror directional navigation when reading direction changes. Retain the meaning of transport, measured axes and printed symbols.

For new marks, match stroke density at the actual display size. Reserve 2 source units around the silhouette. Test small marks on Bone, resin, Signal and both chassis finishes. Avoid visual marks that look like screws, grips or switches unless they perform that role.

---

# Lighting and texture

A single soft light sits above the leading left edge in screen coordinates. Keep it there across themes, right-to-left layout and moving parts. The lit edge is thin and the falloff is broad. A pressed cap loses its lower wall and picks up an occluding shadow above. An inset reverses the relief. Use an edge and glint at a flat seam. In a [fitted group](foundations/shell.md), the recessed 3-unit joint and the plate relief replace that seam. Confine hard reflection bands to metal, glazing and its bezel. Keep the sheen behind the digits and verify label contrast on the final composite.

Read the [numerical recipes](PAINT.md). Use a 140 logical unit stationary tile. Keep texture off glyphs, paper, media and chart data. A 280 pixel texture is 2×. Sample it once at physical resolution and composite its baked alpha once. Avoid multiplying opacity twice. In linear GPU pipelines decode sRGB color textures, preserve alpha and check the final display transform. Match the reference gradient interpolation when comparing materials.

For a scene, light the model in its own space. Position contact shadows beneath supports and update them when assemblies move apart. Keep overlays in screen coordinates. Never project a screen texture across a 3D viewport to impersonate a floor.

---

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

Follow the [shell limits](foundations/shell.md). Use perforation only in small inactive margins. Never place a grille under text. Keep modal shadows stronger than control shadows. Avoid full-bleed gloss, continuous glow, decorative oscillation and simulated wear.

## Render order

Choose an opaque base first. Aluminum uses deck #D5D6D5 and plate #E0E1DF. Steel uses #393D42 and #454A50. Follow the plane with stationary grain and seam, then wells, shadows, faces, text and focus. Paper is matte and completely free of noise. Rubber uses #2A2C30 in tracks and #55595D on switch beds. Keep its reflection weaker than the polished metal grip. Blue drafting surfaces use trace for text and dimensions.

Read [PAINT](PAINT.md) for exact geometry and [materials](tokens/materials.json) for layer values. Each face has a legend and lip color. Graphite resin refers to resin. The graphite token is a darker product swatch, separate from the resin control. Match [Aluminum](reference/Aluminum.png) and [Steel](reference/Steel.png) at equal scale for key states. Use the [shell crops](reference/shell) for current fittings. Use stored skins only where procedural painting is impractical.

---

# Motion

Use monotonic elapsed time. Interpolate from the current displayed state whenever intent reverses. A fast release must commit exactly once even if the surface has not reached full travel.

| Event | Duration | Curve and result |
| --- | ---: | --- |
| Press | 45 ms | Ease to 2 down, replace exterior shadows with inset |
| Release | 125 ms | Cubic Bézier (0.16,0.90,0.23,1.22) for travel only, ease for paint |
| Toggle thumb | 125 ms | Ease across 16 |
| Track or plane | 160 ms | Ease between final colors with stable text |
| Confirmation | 320 ms | Temporary acknowledgment then stable result |
| Pointer drag | 0 | Follow current input directly |

Ease is (0.25,0.10,0.25,1). Solve the x component for normalized time before evaluating y. Keep opacity and colors within bounds. No chained bounces. Reduced motion makes all decorative transitions instantaneous. Show the shadow swap, persistent latch, focus and updated reading. Only animate real user-controlled media and simulations where needed.

---

# The design decisions

Build the smallest instrument that supports the job. Start with the work at full size. Add one narrow strip for frequent actions and one inspector only if there are live parameters. Every raised part spends attention. Give depth to controls that people can actually move.

The signature interaction is a **closed loop**. When the operator moves a fader, the thumb moves under the pointer, the nearby display reports position, and the part moves by the same amount. When a process takes over, the instrument tracks that process. Moving the fader again takes manual control. Preserve that relationship in every product.

## How much depth?

| Level | Use | Visual cue |
| --- | --- | --- |
| 0 | Words, numbers, media, table rows | Flat content, aligned edges |
| 1 | Deck, rail, chassis | One continuous material, a rail fade or [fitted plates](foundations/shell.md) in a shared bed |
| 2 | Field, track, socket, glass | Recess and inset shadow, localized sheen on optical glass |
| 3 | Pressable command or switch thumb | Edge glint, wall, contact shadow |
| 4 | Tunable instrument | Visible grip or ticks and direct manipulation |

Most pixels belong to levels 0 and 1. A blank rectangle with shadow implies an action. Remove the shadow if no action follows. When every tool looks primary, keep Signal on the next consequential step and return adjacent keys to Bone or Metal. Enduring destructive actions use a separate confirmation with precise words.

## Decide a new case

Identify the gesture and the information that must remain visible. A color picker, for example, pairs a flat continuous color field with a grip, inset numeric entries and a single Apply key when preview is reversible. A content tile stays flat even when selectable. Only the controls inside it need key travel. Record new domain semantics under the host’s namespace.

---

# The fitted shell

Datum 3 pairs the familiar matte chassis and moving keycaps with closely fitted panels, small fasteners and one polished instrument window. The shell is the structure around the work. Its depth should explain which parts belong together. Keep one light source, one command hierarchy and the maximum usable area for the task.

[Assembly](reference/steel/assembly@2x.png) · [Layer study](reference/steel/materials@2x.png) · [Application patterns](reference/steel/contexts@2x.png) · [Live examples](reference/index.html#contexts)

## Assign each region a job

Choose the first matching row for each region independently. A screen often contains three different treatments. This is the default construction in both finishes. There is no style switch.

| Question | Surface | Required treatment | Leave out |
| --- | --- | --- | --- |
| Is this the thing someone reads, creates, reviews or imports? | Work | Paper, original media or the appropriate [coordinate system](layout/workspaces.md). Keep reading backgrounds flat. | Shell color, grain, vents, optical highlights, permanent screen grids |
| Is it repeated information, direct entry or a temporary choice? | Quiet control | Flat rows, field wells, restrained separators, native selection and ordinary labels. Use relief for true commands. | A plate per row, decorative screws in dialogs, glass on passive counts |
| Does it hold persistent actions or navigation? | Rail | Add the short tint fade to a leading edge or seat a related command bank in a tint-colored well. Keep hit areas and legends clear. | Bolts on every tool, reflections across labels, extra rails created for decoration |
| Does it group several adjustments around the same object? | Fitted panel | Inset a group of flush neutral plates into one bed, with a shared seam. Fit an indent or fastener into existing spare margin. Use one tinted plate for the primary group. | Nested panels, floating shadows, a perimeter on every switch |
| Is a changing number the main feedback for an operation? | Instrument | Put the primary reading in a glazed window in the emphasized plate, with its unit and the corresponding control. For a bounded value, add the linked scale. | A second emphasized plate, fabricated percentages, looping lights |

When an operation spans multiple readings, group the related values or emphasize the active one. A field can be the entire working area. A reader with hidden chrome can show uninterrupted paper. If a platform owns a surface, preserve its behavior, accessibility and native appearance constraints.

## Limit the detail

- Use **one emphasized panel per active task**, including any optical window. The remaining plates stay neutral. A rail wash and quiet wells may repeat where they anchor real controls. Keep Signal on the primary verb. Reserve Pilot for live feedback.
- A fitted bed has a 4 inset and 3 gap. Neutral plates have 6 corners. The emphasized plate has one 16 corner and three 8 corners. Align that eased corner through the bezel and glass. Keep the part inside its parent at every size.
- Put **zero to two 8-unit fasteners per panel** on a shared fastening line. Use 6 clear units around hardware. Keep a 42 × 6 recess or its 24 × 5 version within a spare header margin. Put one grille only in an unused end strip. Grooves belong around the axis of a dial.
- Every fastener, recess, groove and grille is fixed, absent from navigation and accessibility, and transparent to input. It has no pressed state, tooltip, pointer change or animation. Separate it from grab handles, disclosure glyphs and overflow commands.
- Remove the grille, fasteners, recesses and outer grooves as space runs out. Simplify reflected layers, then use a plain reading or rail when necessary. Preserve labels, units, target size, focus, error text, motion feedback and the work area. Never add a row to accommodate a screw.
- In forced colors use system fills, outlines, text, focus and native control indicators. Remove decorative material, grain and redundant lights. Keep the selected name and check, current reading, range semantics and state text. Reduced motion keeps immediate value updates.

## Keep color roles independent

**Finish** sets chassis, paper, text and contrast. **Shell tint** changes only structural color, the bezel, dial face and their local contrast partners. **Material** belongs to a control or product object. **State** belongs to a command, selection or reported result. **Content** belongs to the user. Each has its own source. Changing any one of them leaves the others intact.

For example, a user in Steel with a Rose shell can select a Marine part. The active material stays Marine after changing the shell to Pearl. The check still identifies Marine. The primary action stays orange, the drawing stays blue and the exported model keeps its selected material. A fault carries its own text and color in every combination.

## Apply this outside an instrument

| Product | Place the detail here | Protect this surface |
| --- | --- | --- |
| Browser or agent | Navigation rail, grouped run and stop controls, an active transfer with a measured total | Actual pages, text history, permission and error messages |
| Reader, chat or notes | One reading toolbar or composer bank | Prose, code, messages and attachments |
| Tables and analytics | Shared filters, batch actions, a live acquisition control if present | Rows, plot area, series keys and conditional formatting |
| Audio, video or photography | Transport, level or timecode window, scrubber and adjustment dial | Source content, scopes and thumbnails |
| CAD or spatial editor | View tools and the selected object's inspector | Scene geometry, world grid, selection and dimensions |
| Phone checklist or settings | Compact header and one reachable commit or recovery key | Touch rows, fields, assistive labels and validation |
| Small dialog or system extension | One existing action group when custom controls are supported | Platform navigation, decisions and required disclosures |

Use [paint instructions](PAINT.md) and [resolved shell roles](tokens/README.md) for construction. The [registered parts](reference/shell/bounds.json) measure individual components. Their arrangement in the example belongs to that particular task.

---

# Type, marks and language

| Level | Typeface | Size / line | Use |
| --- | --- | --- | --- |
| Readout | IBM Plex Mono Medium | 38 / 46 | Live values, right aligned, fixed precision |
| Workspace title | Inter 560 | 22–24 / 30 | Object or document name |
| Body | Inter 450 | 14 / 20 | Reading and instructions |
| Group | Inter 640 | 14 / 20 | Inspector section |
| Control | Inter 560 | 12–13 / 16 | Verbs, modes and fields |
| Legend | IBM Plex Mono Medium | 11 / 15 | Units, identifiers and short uppercase tags |

Draw 16–18 px icons on a 24-unit grid with 1.7-unit strokes. Fill transport marks. Give icon keys a name and tooltip. Use direct verbs such as “Run cycle”, “Pause” and “Reset”. Describe failures with the object, the cause when known and a recovery action. For example, use “Position exceeds 100 mm. Enter a value from 0 to 100.” Preserve the attempted value.

Use the local variable sans face where possible. Map regular and semibold static faces to 450 and 620 when intermediate weights are unavailable. Mono uses 500. Use sentence case for actions and 0.065 em tracking on short uppercase technical legends. Set key labels at −0.01 em and large readings at −0.05 em. Reserve enough width for the longest localized value at the chosen precision. Align signs and decimal places. Use a nonbreaking space before a unit where the locale permits.

Fallback by script to a platform face with a matching baseline and complete glyph coverage. Test accented caps, descenders, Arabic shaping, ideographs, bidirectional identifiers and native numerals. Let the line grow before clipping. Never synthesize outlines to imitate weight.

---

# Compose a product

Start with a sentence. “A person changes ___ using ___ and knows it worked when ___.” Put the first blank on the largest surface, the second within direct reach and the third next to the change. If there are several workflows, identify the active one through selection or navigation. A foreground dialog owns the active command while open.


## Place the shell

Mark the work, repeated content, persistent tools and primary adjustment separately. Apply [shell placement](foundations/shell.md) to each. Put a tint fade or a bank on the tool edge. Fit related instruments together in one shallow bed. Give at most one plate per task a strong tint and a real reading. When there is no instrument, keep the rail and let the rest of the work stay quiet. [Compare the three densities](reference/index.html#contexts).

## Pick the work surface

| Main activity | Composition | Where depth earns its place |
| --- | --- | --- |
| Draw, arrange, model or map | Full-bleed canvas, view tools in one edge bank, properties for selected object | Zoom, reset, manipulation mode and a live measurement. World grid follows transforms. |
| Write, code, converse or browse | Continuous paper pane, flat outline or history when needed, local find strip or composer | Send, run, navigation and editor commands. Keep text flat. Preserve external page colors. |
| Sort, compare, schedule or monitor | Table or timeline reaches edges, sticky headings, flat aligned rows, small filter strip | Batch command and filters. Use a glass window only for an actively changing quantity. |
| Inspect photos, play media or mix | Media gets a neutral well. Dock transport and scrubber below. Keep source colors untouched. | Graphite transport, metal grip, timecode and optional channel identities. |
| Configure, authenticate or check out | One reading column up to 560 wide. Align fields and labels. Keep errors beside edits. | Inset fields, independent switches and one commit command. Omit stage, status rail and meter when idle. |
| Read or discover content | Flat paper sections with clear headings and content-led imagery. Limit prose to about 68 characters per line. | One compact action bank at the decision point. Reserve chassis texture for navigation and tools. |

For hybrids, change the central content when the task changes. Retain common navigation and command positions. Give one decision visual priority. Read-only surfaces can omit the primary key entirely.

---

# Density profiles

| Profile | Key | Row | Minimum control hit | Use |
| --- | ---: | ---: | ---: | --- |
| Compact | 28 | 28 | 28 | Repeated precision tools with pointer and keyboard |
| Standard | 32 | 30 | 32 | Ordinary tool strips and desktop controls |
| Touch | 44 | 44 | 44 | Touch-first surfaces and hybrid input |

Measurements are logical units. A flat list row may use its full width as the target. A compact picture inside a touch target may remain visually small when its hit and focus bounds are unambiguous. Never overlap expanded hit regions. Increase dimensions to meet stricter platform minima. Use the standard profile when unsure. Do not change all measurements as a proportion of window size.

Start with 4 between related keys, 8 between label and field, 16 between jobs. For space pressure, drop decorative hardware and groove fields, then remove redundant labels and collapse secondary tools before reducing type or control height. Keep the same density for peers in one bank. A user preference may increase density only if the active input method remains usable.

---

# Secondary surfaces

Use 30 high flat rows, 8 horizontal padding, 1 px faint edge separators and right-aligned numeric columns. Use a 2 px focus-colored leading bar, a check and a 10% focus-color wash on paper for selection. Keyboard focus adds its own outline. Keep row actions discoverable without hover. Reserve error color for recovery and pair it with words.

Menus use paper, 4 corners, 4 inner padding and the same rows. Anchor beside the trigger and constrain to the viewport. Dialogs use a plate heading, a continuous deck with 16 padding and a trailing command bank, maximum width 480 for a short decision. Use a 1 px edge and a black shadow at (2,8), blur 20, alpha .28. Dim the background with black at .26. Contain focus, support Escape where safe and return focus to the trigger. Keep reversible changes local with Undo. Put destructive actions apart from routine ones.


## Structural vocabulary

A rail holds destinations and persists across tasks. A command strip operates on the current object. An inspector follows selection and closes without deleting it. An instrument cluster shares a reading, unit and control. A status strip reports passive state. A drawer preserves context while showing secondary tools. A sheet owns a focused decision. A seam communicates a structural change without a second border.

| Task shape | Assemble | On constrained widths |
| --- | --- | --- |
| Browse and inspect | 216 rail, flexible list, detail pane | Single stack with Back restoring scroll and selection |
| Edit a resource | Strip, continuous work, optional 268 inspector | Named property sheet, selected object visible above keyboard |
| Review a batch | Filters, header, table, footer counts | Freeze identity and expose less-used columns in details |
| Tune live values | Content next to readings over controls | Dock only the active parameter, preserve units |
| Ask and respond | History, transcript, bottom composer | Drawer for history, safe-area composer |
| Commit a decision | 560 maximum reading column, fields, error slot, trailing action | One column, inline recovery, avoid hidden submit |

Use the minimum pieces that make the next action apparent. A short flow can occupy the full window. Menus use local positioning and flip before touching a safe edge.

---

# Geometry in logical units

Start with a 52 high top plate, 16 horizontal insets and 32 high tools centered vertically. Within a bank leave 4 between sockets. Leave 8 between related items and 16 between groups. Align the document title left, frequent local tools together and the primary command at the trailing edge. Place rare actions in a named menu. On a reading screen the plate can be the only visible chrome.

For an editing window with a command strip of width W and height H, set S to 30 when persistent status is useful, otherwise 0. Set I to 268 when a live inspector earns space, otherwise 0. Main work bounds are (0,52,W−I,H−52−S) in x,y,width,height order. The inspector starts at W−I with 16 padding and 16 between groups. Give it its own scroll when needed. A persistent navigator consumes additional width. Avoid simultaneous side rails if they squeeze the work. At 1280 × 800 with inspector and status the work is 1012 × 718, about 71% of the window. Count the usable document or table viewport including its internal margins. Exclude toolbars and panels.

- At 1040 wide or when labels collide, shorten low-priority tools first. Collapse an inspector to a named drawer before shrinking the work below 60% on desktop. Keep shortcuts and accessible names.
- At 760 or below, prioritize the object, primary verb and recovery. Dock adjustments below the object or in a dismissible sheet. Keep the active selection in view. On touch use 44 × 44 minimum targets and safe-area insets. At 390 wide use 16 gutters, leaving 358 for content before device insets.
- Respect intrinsic size, locale, text scale and right-to-left reading order. Never scale the entire interface to fit. Let long labels wrap and rows grow. Keep physical light direction fixed.


At 320 wide use two 144 wide fields only when both labels still fit. Otherwise stack at the full 288 width. Reflow at content collision even when a nominal breakpoint has not been reached. Restore the selection and focus anchor after a drawer changes back to a panel. On hybrid devices keep touch targets reachable after the last pointer type changes. Respect physical cutouts, virtual keyboards, window controls and display scaling.

---

# Pick the coordinate system first

| Work | Surface | While operating |
| --- | --- | --- |
| 3D design or simulation | World-space drafting plane | Object, base and marks share the scene camera |
| 2D drawing and diagrams | Document-space canvas | Transform the mesh and marks together |
| Reading or writing | Paper | Preserve selection, line length and scroll |
| Tabular data | Flat paper rows | Pin identity and headings, align numeric precision |
| Temporal work | Calibrated timeline | Anchor ticks to time, playhead to actual position |
| Computation | Editor plus output | Keep diagnostics at the relevant location |
| Conversation | Reading surface and composer | Preserve drafts and intentional scroll position |
| Media | Neutral well | Preserve source colors, put controls outside the image |
| Operations | Stable readings and tools | Display actual units, stages and cancellation |
| Transactions | Fields on paper or a deck | Validate near the edit and preserve attempted values |
| Discovery | Content-led surface | Use local actions, headings and a stable return path |
| Empty | Optional screen drafting surface | Invite a first action and remove grid when content arrives |

## 3D plane

Choose the model’s support plane and normal. For Y-up use XZ and place the plane just below the lowest support with a small depth bias. Give it the same view and projection as the model. Compute the grid from distances along its two basis vectors in world units. Draw opaque geometry with depth testing. Apply soft contact shadows below each moving assembly. A Grid command removes rules and keeps contact shading. Never attach this grid to the camera.

For a millimetre-scale part, start with 10 mm minor lines and 50 mm majors. For other scales choose 1, 2 or 5 times a power of ten near 20 projected logical pixels. When zoom changes, step up below 10 px and down above 32 px, keeping the world origin fixed. For each axis use distance to the nearest multiple of pitch divided by the local world distance per screen pixel. Filter the result to a one-pixel line. Fade compressed lines between 3 and 1 projected pixels. Fade the floor edge-on and hide the underside when it would cover the object. Project real annotations from geometry and keep text legible. Screen decorations stay separate.

**Test** Orbit by a quarter turn, pan, zoom and separate a part. A point on the surface stays at the same grid intersection in world coordinates. Shadows follow supports. A front elevation sees the plane edge-on. Top view shows square cells. Moving the viewport cannot change a dimension.

## 2D plane and empty grid

For drawing, invert the document transform at each fragment or draw the lattice in document coordinates. Use the same origin and subdivision as snapping. Let the user hide guides without changing the snap preference. Show the actual unit and scale. Reject decorative marks behind real chart divisions.

For an unused pane only, use the [screen recipe](PAINT.md) with 20 logical px minor and 100 major lines. This pattern carries no measurement. When a page loads, switch to the appropriate content surface without resetting active tools. A blank text document is already working content. Use plain paper there.

---

# Feedback and recovery

First move the control, then update its material and the affected work together. Show a label where the outcome is uncertain. Add a brief sound or haptic only after opt-in, with at most one cue per distinct event. Never fire it every frame of a drag.

On asynchronous start reserve the socket width for the longest label. Show a named stage until a measurable total exists. Keep the last valid output inspectable during refresh. Ignore stale responses after a later request wins. Disable duplicate submission. Expose a real cancellation action if available and acknowledge completion only after the underlying task stops.

A fitted reading can use a [linked light strip](PAINT.md). Feed the same actual measurement to the value, continuous bar, lit segments and working object. Update in the current frame, even under reduced motion. The marker at zero is fixed. Omit scales with no valid bounds. A shell tint change must never imply a changed measurement or status.

For success, prefer the changed object itself. A short 320 ms acknowledgment may accompany a durable status. Keep Undo reachable beyond the animation. For a fault retain the attempted input and name the object, cause and correction. Announce state changes once. Avoid announcing each frame of a meter. After reconnection distinguish queued changes from confirmed saves.

---

# Gestures

| Input | Commit | Cancel or alternative |
| --- | --- | --- |
| Key press | Release inside or platform activation once | Leaving disarms, returning rearms, capture loss restores |
| Continuous grip | Capture one pointer, preview live, finish once on release even outside | Escape or pointer cancellation restores start, arrows or numerical input set exactly |
| Resize | Drag separator, constrain both panes to minimum size | Escape restores previous split, arrows step 4, Shift steps 16 |
| Canvas | Pan on background, zoom around pointer or pinch midpoint | Fit and zoom controls, keyboard pan, reset view without changing data |
| Long press or secondary click | Open anchored actions | Provide a visible menu trigger and keyboard equivalent |
| Text | Use platform caret, composition and selection | Never steal editing shortcuts or consume Enter during composition |

Give the active pointer exclusive ownership until release. Ignore secondary contacts unless multi-touch is explicit. Leave ordinary scrolling to the host outside a drag target. Preserve platform back gestures. On a keyboard, use arrow repeat for discrete adjustments, Home and End for bounds and Page Up or Down for ten steps. Display the actual snapped value. Keep optional audio and haptics off unless requested.

---

# Control mechanics

Targets own interaction. The face and its glyph move. The socket, external legend, focus and neighboring targets stay fixed. Sample the current pose on reversal, start immediate feedback and finish at the correct rest or latched position. Never queue decorative transitions behind rapid edits. Follow the [timing table](foundations/motion.md).

For a bounded value let u = clamp((value − min) / (max − min), 0, 1). Disable the range and print its fixed value if max ≤ min. Clamp the raw input, round to the nearest step from min, then clamp again. Use integer ticks for decimals. Expose exact endpoints even if the last interval is shorter. Resolve ties toward the larger step.

For a fader set u from (pointerX − left − 10) / (width − 20). Preserve the initial pointer-to-thumb offset during grip drags. For a dial add (deltaX − deltaY) × span / 170 to the original value. Render the pointer at −135° + 270° × u. Keep lighting and fixed ticks still. Show input, number and affected object from one value in one update.

---

# Behavior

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

## Momentary command

```text
ready → pointer down inside → armed → release inside → commit once → ready
                               ↳ leave → disarmed → release outside → restore
                                              ↳ re-enter while held → armed
armed or disarmed → cancel / blur / disable → restore without firing
ready → platform activation → commit once → ready or busy
```

A disabled control rejects all entry paths. A pending single-flight command rejects duplicates. If cancellation is supported, expose a distinct cancel action in the same socket. Derive rest appearance from committed state. Overlay armed feedback, then visible focus. Keyboard activation delegates to native controls where available. Suppress repeated command key events. Preserve repeat for directional inputs.

---

# Actions

[Aluminum](reference/aluminum/actions@2x.png) · [Steel](reference/steel/actions@2x.png) · [Live specimen](reference/index.html#actions)

Use the **key** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Seat related commands in one shallow shell bank when they form a persistent toolbar. Keep the standard socket, material, wall and travel. The bank and its markings stay fixed. Preserve Signal on the next action even when a shell or product swatch changes color. Never apply a fastener or window reflection to a moving key.

Use a key for a discrete verb. Put a shortcut or icon beside the word only if it improves recognition. Bind everyday commands to Bone, precision and navigation to Metal, transport to resin and the active forward step to Signal. Separate destructive actions, name the affected object and provide recovery.

| Variant | Construction | Behavior |
| --- | --- | --- |
| Text | 32 socket, radius 5, 1 inset, 11 horizontal padding, 28 face, 2 wall | Single release inside, stable target |
| Icon | Square socket, centered 17 glyph, 0 face padding | Name and tooltip describe the action |
| Bank | 4 gaps, optional well with 3 inset and 7 corners | Separate accessible names in reading order |
| Split | Verb plus adjacent Metal menu trigger, one visible seam | Independent targets. Escape dismisses the menu and restores its trigger |
| Destructive | Bone with explicit destructive wording, fault label beside it | Require confirmation for permanent loss. Give Cancel safe initial focus |

Follow the key layer order in [Paint](PAINT.md). Hover brightens the face by 7%. Down moves it 2 and dims to .91. Latch lowers 1 with resin. Disabled lowers 1 at .46 opacity. Keep a selected swatch’s color and add a check. Preserve the separate focus ring while pressed.

**Check** Hold, drag off and release without committing. Tab back and use Space once. Increase the label length and verify the bank reflows. Never attach the action both to press and activation.

---

# Adjustment

[Aluminum](reference/aluminum/adjustment@2x.png) · [Steel](reference/steel/adjustment@2x.png) · [Live specimen](reference/index.html#adjustment)

Use the **dial, fader, switch** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Fit related adjustments onto neutral plates in a shared enclosure. The main one can share its tinted plate with the active reading. Center the optional 112 stationary groove field behind the dial. Tint only the recessed face. Keep the rim, ticks, shadows and etched center fixed while the pointer moves. Center a 2 wide orange index on the ribbed fader grip. Use an alloy thumb on switches. Check that a palette change during an adjustment preserves value, capture, step and unit.

Use a fader for an absolute interval, a dial for relative tuning and a stepper for a bounded discrete value. Display the live number, scale and units next to the grip. Use [input math](interaction/physics.md) and the [paint layers](PAINT.md).

| Variant | Construction | Edge behavior |
| --- | --- | --- |
| Dial | 82 footprint, fixed 62 rim, 54 face, 3 pointer over radii 12–25, sweep 270° | Drag up or right. Hold the start as origin. Never spin the lighting |
| Fader | 32 target, 6 rubber bed, 20 × 25 ribbed grip, 10 center insets | Track hit sets position, thumb drag keeps offset |
| Stepper | Two square Metal keys with a quiet value field | Disable at corresponding endpoint. Keep minus and plus stationary |
| Interval | Two independently named grips sharing the bed. Mark the included span with a 2 line | Clamp start ≤ end. When overlapped choose focused grip first. Offer two numerical fields |
| Exact input | Mono entry with unit outside the text | Validate at commit and leave invalid text visible |

Capture through release. Supply arrows, endpoints and an exact alternative. Avoid easing a tracked value. Grow the grip target for touch and stack the value above the track on narrow surfaces.

**Check** Move from 40 by 42 logical units upward on 5–100 with step 5. Expect 65. Cancel a second drag and confirm 65 remains. The displayed number must equal the changed object.

---

# Reading and media

[Aluminum](reference/aluminum/content@2x.png) · [Steel](reference/steel/content@2x.png) · [Live specimen](reference/index.html#content)

Use the **content** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Let the toolbar or reading controls carry the tint. Leave the document, code, thread, captions, images and embedded surfaces untouched. As the toolbar hides, content can occupy the full frame. Increase text size and confirm no fastener, grain, light strip or reflection appears behind the reflowed text. See the [reading example](reference/index.html#contexts).

The material system lives around the work. Keep paper flat with 14 / 20 body, 16 between blocks, maximum prose width near 68 characters and a 22–24 / 30 object title. Let long lines reflow. Maintain a single readable left or logical start edge.

| Surface | Composition | Interaction |
| --- | --- | --- |
| Document | Paper with quiet margin and flat section headings | Native selection, search and text scaling. Preserve scroll anchor |
| Code | 13 mono with 20 line and optional gutter | Preserve indentation and copying. Offer wrap or horizontal scrolling |
| Media | Neutral well and controls outside the source image | Preserve intended color, aspect and zoom. Supply text equivalents or captions |
| Conversation | Name and time above message, 16 between turns, separate composer | Keep draft and manual scroll position. Offer jump to latest |
| Discovery | Aligned thumbnail and title with trailing metadata | Select by identity and restore browsing position on Back |

Use domain colors sparingly. Do not force information into glass readouts or card grids. Enlarge type and reduce margins on narrow screens before hiding content. Cover buffering, unavailable content, empty results and recovery without moving the owning command.

**Check** Copy multiline text, resize mid-read, enlarge text and switch finish. Preserve the selected content and reading position.

---

# Tables and trees

[Aluminum](reference/aluminum/data@2x.png) · [Steel](reference/steel/data@2x.png) · [Live specimen](reference/index.html#data)

Use the **data** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Place a tinted bank in a persistent filter or batch strip when useful. Keep column headers, cells, sort indicators and selection on neutral surfaces. Preserve the host’s data colors. Compare rows before and after changing the tint. Row heights, status marks, chart series and selection must stay identical.

Make values easy to compare. Keep paper continuous and use real column alignment. Use 30 rows, 32 plate headings, 8 cell padding and a 1 faint rule. Numeric columns align to the trailing edge in mono with common precision. Keep the unit in the heading when shared.

| Variant | Construction | Behavior |
| --- | --- | --- |
| List | One leading identity and one trailing state | Stable item IDs, keyboard traversal and incremental search |
| Table | Sticky heading and optional frozen identity | Named sort buttons expose ascending, descending or unsorted with a glyph and accessible state |
| Tree | 16 indentation per level and fixed disclosure area | Right opens or descends. Left closes or reaches parent. Announce level and expansion |
| Inspector | Labels and values with 8 gap, shared value start | Show mixed values explicitly during multi-edit. Preserve units |
| Selected row | 10% focus wash, 2 leading rule and check | Focus ring remains visible. Persist selection by ID through sorting |

Keep a semantic table for static data. Only interactive grids need cell-by-cell navigation. Enter edits and Escape rolls back a cell. Hide lower-priority columns in details before losing essential values. Support horizontal scroll for necessary comparisons. Never bevel every cell.

**Check** Sort a selected row, filter it out and restore the list. Verify identity, selection count and announced ordering.

---

# Readings and status

[Aluminum](reference/aluminum/feedback@2x.png) · [Steel](reference/steel/feedback@2x.png) · [Live specimen](reference/index.html#feedback)

Use the **glass, meter, feedback** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Use the optical variant for the primary instrument. Use a 1 rim, 36 digits at 1.2 line height and an 8 high horizontal meter inside the colored bezel. The dimensions below describe standalone glass. The optional right channel has ten segments above one fixed orange marker. Light the nearest count with halves rounded up. Update the reading, continuous fill and strip from one measurement. With an unknown range omit both scales and show the measured value or named stage. Announce once through the control or status. See the [linked example](reference/index.html#assembly).

For standalone feedback use a single inset Glass surface for related live information. Place a stage or unit above a right-aligned 38 / 46 reading and the progress track below. Preserve the reading width through sign and digit changes.

| Variant | Construction | Meaning |
| --- | --- | --- |
| Meter | 10 high, 25 segments, 2 gaps, Pilot fill clipped by actual fraction | Expose the value and bounds. An unknown total uses words only |
| Indicator | 8 recessed point plus label | Report the state of the named operation |
| Badge | 20 high flat well, 6 horizontal inset, mono count | Include its subject in the accessible name |
| Notice | 12 padding and 8 gap, text plus optional recovery | Announce once. Keep recovery reachable |
| Alert | Fault text and explicit cause, action adjacent | Interrupt only if continued work is unsafe |

Never invent completion percentages. A confirmation may last 320 ms while the result persists. Retain recent notifications when they contain information the user needs later. On small surfaces stack the unit above the value and preserve all significant digits.

**Check** Simulate unknown progress, completion, failure and retry. Confirm no duplicate commands or per-frame announcements.

---

# Text and numeric entry

[Aluminum](reference/aluminum/inputs@2x.png) · [Steel](reference/steel/inputs@2x.png) · [Live specimen](reference/index.html#inputs)

Use the **field** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Keep related fields on paper or a neutral plate. One persistent action bank can carry the shell tint. Preserve caret, selection, composing text, validation and focus while changing either appearance setting. Place units on an opaque backing and exclude hardware from editable areas, drop targets and error lines.

Use a quiet inset for freely editable content. Place a persistent 13 label above the input with a 4 gap. Minimum height 32, radius 4, padding 5 × 8, paper fill and a 1 rim. Paint the small inset shadow before text. Strengthen the rim to muted ink when needed. Show the focus outline independently of validation.

| Variant | Anatomy | Behavior |
| --- | --- | --- |
| Text | Single line with 13 text | Respect native selection, paste, autofill and composition |
| Search | Optional leading mark and a named clear action | Clear stays reachable when text exists. Escape dismisses suggestions first |
| Multiline | Three visible 20 lines minimum, vertically scrollable | Enter inserts a line. Provide explicit commit |
| Autocomplete | Trigger plus a paper list of 30 rows | Announce expansion and active option. Arrows inspect, Enter accepts, Escape preserves the typed query |
| Number | Right-align tabular digits with unit outside | Parse locale on commit. Preserve intermediate minus signs and decimals |
| Invalid | Fault-colored rim plus persistent message in reading order | Connect the error to the field, explain bounds, preserve attempted text |

Use a secure native field for secrets. Keep read-only values selectable and disabled values inert. Move suffix actions below a short field if necessary. Do not let an asynchronous refresh overwrite active edits.

**Check** Enter an invalid value, change theme, repair and submit from the keyboard. Ensure validation does not replace the label or shift the caret.

---

# Navigation

[Aluminum](reference/aluminum/navigation@2x.png) · [Steel](reference/steel/navigation@2x.png) · [Live specimen](reference/index.html#navigation)

Use the **navigation** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Use the short rail fade on the persistent tool edge or tint one bank. Keep repeated links, breadcrumbs and tab labels quiet. A tint has no navigation meaning. Indicate the current location with the existing selection treatment and explicit semantics. Verify that long destinations wrap without colliding with hardware or changing the active route.

Separate destinations from commands. Use a flat persistent rail for places, tabs for peers within one context and Metal keys for precision navigation. Keep the active location distinguishable during keyboard focus.

| Variant | Construction | Movement |
| --- | --- | --- |
| Rail | 216 wide plate, flat 32 rows, 8 inset and 2 selection bar | Named destinations, current marker, restore previous scroll |
| Tabs | Minimum 32, 12 horizontal pad, 2 focus-color underline | Roving focus, arrows and Home / End. Activate on focus only for instant content |
| Breadcrumb | One text line with 8 gaps and separators excluded from speech | Current item is text. Collapse middle ancestors first |
| Toolbar | 52 strip with 16 edge and 4 bank gaps | Preserve common commands, move rare ones to labeled overflow |
| Menu | Paper, 4 inset, 30 rows, 16 mark column | Up / Down, type ahead, Escape back to trigger |
| Pagination | Metal previous and next around mono current and total | Disable unavailable ends, announce changed range |

When the rail collapses, expose a named trigger and preserve system Back. Keep current status through resizing. Avoid multiple orange actions across destinations.

**Check** Reach the last destination using only keys, open an overflow action and escape. Confirm focus returns and the selected location stays obvious.

---

# Panels and separators

[Aluminum](reference/aluminum/organization@2x.png) · [Steel](reference/steel/organization@2x.png) · [Live specimen](reference/index.html#organization)

Use the **organization** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** A persistent inspector can use one common bed and fitted plates for distinct control groups. Indentations identify spare margin only. Splitters and drag handles retain their grab affordance, input behavior and full target. Remove decorative recesses near those handles and keep collapsible rows flat.

Structure according to the work. Adjacent panes share a seam. An independent scroll region needs a visible boundary and keyboard access. Keep the reading surface continuous within each region.

| Element | Geometry | Operation |
| --- | --- | --- |
| Panel | 16 edge inset, 16 between jobs, 8 within each job | Use headings aligned to controls and content |
| Divider | 1 dark edge with 1 light return | Inert and omitted from focus order |
| Splitter | 4 central grip in 12 hit band | Provide orientation, position and limits. Arrows step 4, Shift steps 16. Escape cancels |
| Disclosure | Minimum 32 summary row with a direction mark | Space or Enter toggles, move focus to summary before hiding focused children |
| Scrollbar | Prefer system scrolling. Custom rail 8 with visible thumb at least 24 long | Thumb position tracks offset. Support keys, wheel and touch |

Honor minimum readable pane widths. Replace a cramped split with a drawer. Provide a button to adjust when the drag target cannot expand to 44 on touch. Store split preference per layout, clamp it on restoration and preserve scroll anchor. Avoid draggable-looking ornament.

**Check** Collapse and restore a pane after resizing. A user can recover every region and no content is trapped off screen.

---

# Overlays

[Aluminum](reference/aluminum/overlays@2x.png) · [Steel](reference/steel/overlays@2x.png) · [Live specimen](reference/index.html#overlays)

Use the **overlay** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Inherit the surrounding finish. Keep transient menus, dialogs, prompts and tooltips on quiet opaque surfaces. Preserve focus and selected rows. Use a tinted command well only for a real group. Keep hardware and reflections away from decisions and notices. A temporary appearance preview changes its own subtree and writes neither preference.

Use the lightest interruption that completes the decision. Prefer a local explanation, then a popover, then a modal when underlying work must pause.

| Surface | Construction | Focus and dismissal |
| --- | --- | --- |
| Tooltip | Glass, 5 × 8 inset, one short label | Show on hover and focus, dismiss with Escape. No interactive children |
| Menu or context menu | Paper, 4 inset and radius, flat named rows | Anchor to trigger or pointer, flip inside window. Escape restores focus |
| Popover | 12 inset on deck, one seam and contextual heading | Outside click closes when no edits can be lost |
| Dialog | Width up to 480, plate title, 16 deck padding, trailing command bank | Name from heading, contain focus, restore on close. Use the safe choice first |
| Drawer or sheet | One edge seam, scroll body, safe-area footer | Nonmodal keeps work reachable. Modal follows dialog rules |

Use a 1 edge, black (2,8,20) shadow at .28 and modal-only black scrim at .26. Open immediately or use a single 160 ms surface change. Keep the close action visible at large text sizes. Avoid stacking decisions. On touch use explicit open and dismissal controls.

**Check** Open from the keyboard, Tab past both edges, cancel and verify focus restoration. Confirm the last action is reachable above a virtual keyboard.

---

# Selection

[Aluminum](reference/aluminum/selection@2x.png) · [Steel](reference/steel/selection@2x.png) · [Live specimen](reference/index.html#selection)

Use the **selection** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Place a named, single-choice shell tint group next to the finish picker. Use Blue, Rose, Graphite and Pearl from shellTint.choices. Retain the chosen pigment on the cap, add an outline and check, and display its name. Announce the selected state. Show names on every option in forced colors. Use 32 standard targets or at least 44 on touch. Persist each setting independently. Keep product material selections in their own group and state.

Choose by meaning. Checkboxes include items, radios pick exactly one, switches immediately change an independent setting. Use a segmented bank for frequent mode changes. Chips express removable filters.

| Variant | Geometry and painting | Input |
| --- | --- | --- |
| Check | 16 square paper well, radius 3, 1 muted rim, 8 label gap. Selected uses focus fill and contrasting tick. Mixed uses a horizontal dash | Space toggles. Mixed becomes checked |
| Radio | Same bounds with circular rim and 8 focus dot | Arrows move within a named group |
| Switch | 36 × 20 recessed track with 2 inset and 16 alloy thumb. Rubber to Signal, 16 travel | Activate anywhere in the label. State is immediately observable |
| Segment | Compact 28 keys in a common well, pressed resin and marked glyph | Toggle buttons use Tab and activation. A radio implementation follows radio keys |
| Chip | 24 min height, 8 horizontal inset and pill rim, flat paper | Show a check or remove mark, name its effect and preserve neighbor focus |

Disabled choices retain their label and selection. Apply the 125 ms thumb and 160 ms track transitions. Grow the label hit box to the active profile. Stack long options vertically. Avoid standalone colored dots as the only selection cue.

**Check** Confirm focus and selection remain distinct after switching finish. A second activation of an exclusive mode must leave one option selected.

---

# System states

[Aluminum](reference/aluminum/system-states@2x.png) · [Steel](reference/steel/system-states@2x.png) · [Live specimen](reference/index.html#system-states)

Use the **system** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** When idle, retain the shell only around available commands. Show an explicit pending stage while progress is unknown. Never run an ornamental strip or leave a stale fraction glowing. Show retry and cause on an opaque surface. Reconnect, retry and document reset keep both appearance settings.

Design the state surrounding the normal workflow. Retain the same rails and work bounds while data changes. Use a short heading, one explanatory sentence and a real next step within 360 width and a 12 gap. Never discard user input on a transient error.

| State | Surface and cue | Available action |
| --- | --- | --- |
| Empty | Unused canvas may use the empty grid. A filtered list stays on paper | Create, import or clear filters according to cause |
| Loading | Keep known data or 12 high flat placeholders with a stage name | Cancel when supported. Avoid fabricated progress |
| Error | Nearby persistent fault and attempted value | Fix input, retry or recover last valid result |
| Offline | Explicit last refresh and queue count | Work locally when supported, review unsent items |
| Onboarding | One actual task with optional hints | Skip hints or begin directly |
| Recovery | Identify local and saved revisions | Choose explicitly, preserve both until resolved |

Use a single polite live update for a stage change. Urgent problems can interrupt. On failure return focus to the relevant field when correction is required. When the surface is too small, keep the recovery path immediately after its explanation.

**Check** Simulate a failed retry followed by success, a stale delayed response and offline edits. Preserve the current selection, eliminate duplicate submissions and retain recovery until the result is confirmed.

---

# Charts, timelines and canvases

[Aluminum](reference/aluminum/visualization@2x.png) · [Steel](reference/steel/visualization@2x.png) · [Live specimen](reference/index.html#visualization)

Use the **visualization, draft** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](layout/density.md), [states](interaction/states.md), [timing](foundations/motion.md) and [accessible operation](foundations/accessibility.md) to every variant.

**[Shell treatment](foundations/shell.md)** Keep the tint in view tools and the primary inspector. Draw series, traces, selection and annotations with domain roles. Preserve scale and coordinate transforms across appearance changes. For 3D verify the grid by orbiting the camera. For 2D zoom and pan the drawing and its grid together. Spare inactive space around the visualization can host fittings only within actual control panels.

Use calibrated coordinates for meaningful marks. Reserve trace ink for the drafting plane, theme ink on paper and accessible domain colors for data. Separate measured content from decoration.

| View | Geometry | Behavior |
| --- | --- | --- |
| Chart | 2 primary trace, 1 guides, 11 mono tick labels | Use actual units and direct labels. Expose the underlying data in text or a table |
| Timeline | 32 lanes, 1 cursor, physical time origin | Scrub with pointer or arrows. Printable timecode follows the playhead |
| Node editor | 160 starting width, plate title, 8 ports with expanded hits | World coordinates and named connections. Provide keyboard connect and disconnect |
| 2D | Transform-aware grid and readable overlay | Zoom around pointer. Keep measured origin stable |
| 3D | Ground under model, filtered grid and contact shading | Share camera transforms, expose named views and Fit |

Follow [workspace math](layout/workspaces.md). The 2D CSS grid in the catalog demonstrates an empty canvas only. A 3D viewport must project the ground in world space. For small displays reduce tick count without changing measurements. Use a distinctive marker or dash alongside hue. Keep labels readable when traces cross.

**Check** Confirm that hiding decorative guides leaves all values unchanged. Zoom, pan and restore. Verify a non-drag path to each operation.

---

# Restyle an existing application

> Read DatumSpec/AGENTS.md and follow its linked guidance for this task. Use the project’s own technology and conventions. Restyle [scope] in the current application. Inventory its routes, inputs, state, shortcuts and tests. Preserve existing functionality. Centralize shared materials and controls in the host theme. Migrate the highest-use path and then every remaining surface in scope, including menus, dialogs, loading and recovery. Compare equivalent before and after states, fix regressions and report any uncovered screens. Classify each region using foundations/shell.md. Introduce fitted groups, optical windows and restrained rail color where earned. Remove decoration from content. Keep the existing finish preference, add the adjacent shell tint picker, and verify an Aluminum user with no tint starts in Aluminum with Blue. Check the same state in all eight finish and tint combinations. Test keyboard, pointer or touch, narrow layouts, reduced motion and forced colors. Identify missing evidence explicitly.

---

# Repair visual and interaction differences

> Read DatumSpec/AGENTS.md and follow its linked guidance for this task. Use the project’s own technology and conventions. Repair [findings or scope] in the host application. Reproduce the issues first. Correct shared tokens, material layers and controls before local exceptions. Compare matched component crops at the same scale. Exercise normal, focused, pressed, disabled and recovery states. Preserve working controls, system behavior and unsaved content. Return before and after evidence, remaining differences and test results. Use reference/shell/bounds.json and PAINT.md to isolate errors in silhouette, relief, tint, glass, light count and contrast. Check that repairs preserve quiet content, press travel, independent preference restoration and focus. Compare the repaired part across all finishes and tints. Check the same state in all eight finish and tint combinations. Test keyboard, pointer or touch, narrow layouts, reduced motion and forced colors. Identify missing evidence explicitly.

---

# Build a product

> Read DatumSpec/AGENTS.md and follow its linked guidance for this task. Use the project’s own technology and conventions. Build [product] for [user]. The primary workflow is [task, starting data, expected result and recovery]. Choose the implementation from the product requirements and host environment. Start with its usable work surface and select the applicable component families. Implement shared primitives, the full working flow, secondary actions and relevant failure states. Keep examples and specimen labels out of the product. Return source, launch steps, capture evidence and remaining deviations. Assign each region a treatment from foundations/shell.md. Protect the work. Fit real tools together and emphasize only the active instrument. Pair the finish and tint selectors. Start in Steel with Blue and restore each saved choice independently. Check the same state in all eight finish and tint combinations. Test keyboard, pointer or touch, narrow layouts, reduced motion and forced colors. Identify missing evidence explicitly.

---

# Add a workflow

> Read DatumSpec/AGENTS.md and follow its linked guidance for this task. Use the project’s own technology and conventions. Add [feature and acceptance criteria] to [existing screen]. Reuse existing Datum primitives. Place controls beside the object they affect. Keep the interaction reversible where possible. Account for loading, empty content, failure, and exact adjustment as relevant. Ensure other workflows, edits, theme and selection survive. Verify the acceptance criteria and report what changed. Use the existing finish and shell tint settings. Derive new controls from the same resolved roles and foundations/shell.md. Keep extra hardware out of rows and transient surfaces. Reuse the current primary plate. Verify that changing either appearance setting preserves the feature state. Check the same state in all eight finish and tint combinations. Test keyboard, pointer or touch, narrow layouts, reduced motion and forced colors. Identify missing evidence explicitly.

---

# Translate to another renderer

> Read DatumSpec/AGENTS.md and follow its linked guidance for this task. Use the project’s own technology and conventions. Implement the shared Datum controls needed by [workflow] in the host renderer. First create temporary matched samples of a 112 × 32 Signal key, Metal key states, a reading and an adjustment. Use the numerical paint recipes and local textures. Compare matched crops at 1× and 2×. Correct shared primitives, remove temporary samples from production and complete the workflow with live accessible controls. Report unavoidable differences by component. Resolve tokens[finish].semantic.shell[tint] independently of the underlying control materials. Include a fitted panel, fastener, optical window, fader index and live dial in the samples. Test zero, 64%, 65% and an unknown total. Compare to reference/shell/bounds.json. Use atlas.json when the host lacks the specified paint operations. Keep readings, input and semantics live. Check the same state in all eight finish and tint combinations. Test keyboard, pointer or touch, narrow layouts, reduced motion and forced colors. Identify missing evidence explicitly.

---

# Audit without editing

> Read DatumSpec/AGENTS.md and follow its linked guidance for this task. Use the project’s own technology and conventions. Audit [app or workflow] against the design contract, matching reference images and acceptance checks. Inspect the running product. Leave source files unchanged. Record each finding with priority, screen, state, reproduction steps, expected token or behavior and observed result. Separate shared control defects from product layout choices. Give a ranked repair plan and list checks you could not perform. Check foundations/shell.md region by region. Flag missing structural color, gratuitous hardware, tinted content, low contrast over sheen, fictitious telemetry and controls that look inert. Inspect adjacent preferences and independent restoration in a disposable profile. Keep the original profile intact. Check the same state in all eight finish and tint combinations. Test keyboard, pointer or touch, narrow layouts, reduced motion and forced colors. Identify missing evidence explicitly.

---

# Preflight for a new product

1. Place a screenshot beside an existing app in each finish. Confirm the same action, selection, status, focus and fault semantics.
2. Check the workspace share and remove low-frequency controls until the primary work has room. Verify long labels, narrow windows, touch and 200% zoom.
3. Complete one task using only a keyboard. Verify visible focus, cancellation, Undo, error recovery and the ability to operate any dial without dragging.
4. Repeat with sound off, reduced motion and high contrast. Verify contrast on rendered materials and test with a screen reader.
5. Watch someone start, pause, adjust and resume without coaching. Record where they hesitate. If they press an inert surface, flatten it. If they overlook a command, improve its placement and label before increasing its size.

## Appearance checks

- Launch with no preference and the device in light mode. Expect Steel and Blue before content appears and neither preference written.
- Select Aluminum, close and reopen. Expect Aluminum. Repeat for Steel. Switching the device appearance must leave the selected finish unchanged.
- Simulate each invalid preference and denied read separately. Expect the token default only for the affected field. Test an old Aluminum-only preference and a Rose-only preference. Deny writes and confirm that switching still works during the session.
- Verify that reset, navigation, exports and temporary preview overrides leave the saved choice untouched.
- Use the adjacent finish and tint selectors, then relaunch each of the eight combinations. Confirm no initial flash. Switching one preserves the other, the viewport, active edit, selected material and workflow. Names and a check remain available without hue.
- Test preview and document reset without saving. Verify that an unavailable storage service leaves both controls operable.

## Shell checks

- Compare a matched [instrument crop](reference/shell) or the applicable [quiet patterns](reference/steel/contexts@1x.png) in all eight pairs. Check the 1× and 2× geometry of parts used by the product. Keep layout, key materials, values, focus and status stable. Confirm that a reading surface stays free of grain and shell ornament.
- Confirm one emphasized group at most per active task and up to two inert fasteners per plate. Check for phantom controls by pointer, keyboard and accessibility tree. Remove hardware before it competes with enlarged or translated text.
- Where there is a bounded value, exercise the [light strip fixtures](verification/component-checks.json) including 0, 64%, 65%, full, overflow and missing bounds. Check the fixed marker separately. Verify that cancellation, retry and manual takeover update the whole task in the same frame.
- Measure small text at 4.5∶1 and focus and essential boundaries at 3∶1 or better over the actual painted background. Check the brightest reflection, both ends of a plate and every swatch. In forced colors retain visible names, selection, value, unit, bounds and focus.

## Acceptance checklist

- Capture identical initial and edited states in both finishes at 1280 × 800 and 960 × 720, plus 390 × 844 for phone layouts. Check 200% text scale, scroll, clipping, overlays and long data.
- Verify 32 high desktop sockets, 28 compact, 2 travel and zero neighbor displacement. At 1× compare silhouettes within one logical pixel. Sample solid base layers before texture. Match colors exactly there. Compare edges, shadows and text separately at final resolution.
- Try the principal task by keyboard alone, then pointer. Press, move outside, release. Confirm zero actions. Activate normally and confirm exactly one. Test switching finish mid-edit, retry on failure and reduced motion.
- Check simultaneous selected and focused states. Try a disabled command. Verify announced names and units, contrast, sound off by default and real progress. Verify the complete result is still available after feedback settles.

## Evidence

Record the version, platform, device scale, viewport, finish, tint, shell treatment, workflow, actions, observed outcome and deviations. Track pass, fail and unverified separately. A missing renderer or assistive device leaves that check unverified. Treat lost work, blocked input, duplicate commits and inaccessible primary actions as release blockers. Compare matched component crops, never unrelated full screens. Inspect remaining differences on the actual device.

---

# Matched comparisons

1. Capture a 112 × 32 key with the same label and finish as the [approved sheet](reference/Aluminum.png). Compare the [other finish](reference/Steel.png) in the identical state. At 2× these images are 1920 × 1284. Read [original bounds](reference/bounds.json) in logical units. Include shadow outsets.
2. Compare additional components with the matched family renders in [Aluminum](reference/aluminum) and [Steel](reference/steel). Read [1×](reference/states/bounds@1x.json) or [2×](reference/states/bounds@2x.json) coordinates relative to the section image. Multiply by the indicated scale. Floor left and top and ceil right and bottom. The bench section includes material, hover, pressed, focus, latched and disabled specimens.
3. Verify solid colors in the base layer, then silhouette, rim, face, lip, shadow and glyph separately. Require exact token colors before compositing and at most one logical pixel deviation on geometry. Record antialiasing, hinting and blur differences with matched crops. Never stretch a reference to force agreement.
4. Confirm focus and selection coexist. Hold a key to measure 2 travel with no neighbor movement. Verify that release outside produces zero commits, release inside one and reduced motion no animated travel. Confirm dial, fader and status agree.
5. For 3D, orbit and pan to verify the grid remains attached to real coordinates. For reading, remove all ornamental mesh. Judge the usable work bounds against the appropriate family. Report differences per control and workflow rather than a whole-screen score for unrelated products.

The reference catalog is an engineering fixture. Its explanatory text, navigation and fixed demonstration widths are specific to that viewer.

## Matched shell comparisons

For the eight independent palettes load reference/shell/{finish}-{tint}@{scale}x.png and [shared bounds](reference/shell/bounds.json). Use the order and scales from [component-checks](verification/component-checks.json). These are logical rectangles relative to the enclosure, independent of the catalog navigation. The full sections in reference/steel and reference/aluminum use Blue. Inspect assembly for the overall grouping, materials for the enlarged construction and contexts for the quiet alternative.

1. Set the same control state, scale and labels. Compare outer plate, bezel, protected label area, glass, channel, fastener, dial, thumb and grip separately where applicable. Match geometry within one logical unit. Keep geometry invariant across palette changes.
2. Check flat pigments against resolved values before compositing. Inspect relief, highlights and grain separately at native resolution. With text temporarily hidden and layout unchanged, sample the background under the actual glyph bounds. Check the foreground against the least favorable sample. Restore the text, exercise keyboard focus and confirm the figure remains legible.
3. Compare the same work area before and after a tint change. Crop out tools. Unchanged paper, content, scene and data colors are part of the expected result. Report captures, differences, fallback decisions and untested states by part.

## Maintainer regression check

The catalog test renders 112-wide keys at the original 960 × 642 sheet positions with display scale 2. The artifact test compares each isolated RGB crop with the approved sheet using rounded device coordinates, no registration adjustment and a mean absolute difference below 6 per 8-bit channel averaged over the socket. The compact sample is 28 high and the other samples are 32 high. Geometry, keyboard behavior and timing remain separate checks. This tolerance belongs to the reference regression test. A new platform still requires evaluation in its own context.

---

# Paint the shared parts

Use logical px, milliseconds, sRGB hex with alpha last, clockwise angles from twelve and a top-left origin. Scale once for the device. Align edges to the physical pixel grid. Interpret gradient arrays as angle followed by [fraction, color] stops, ordered front to back. Project the box onto the gradient axis from minimum to maximum extent. Use premultiplied alpha interpolation. A shadow is [inset, x, y, blur, color] with zero spread. Blur values use the CSS convention, roughly twice Gaussian sigma. Composite the first shadow on top. Resolve lip per material and topHighlight as white with the listed opacity.

## Planes

Paint deck or plate with the matching theme base, then its gradient and a repeating 140 × 140 tile of assets/textures/grain.png. The 2× tile already carries alpha. Keep grain stationary and at native opacity. Finish a horizontal seam with a 1 px inset bottom edge and a 1 px glint directly below. For sockets and wells use black inset (0,1,3) at .40 and a 1 px glint underneath. Keep paper untextured. Fields use theme.paper, theme.edge and black inset (0,1,2) at .13.

For an empty screen-space draft, start with theme.draft and the tile. Add an elliptical radial wash centered at 40% across and 35% down, #89C2FF17 to transparent at 70% of the farthest-corner radius. Draw 1 px theme.grid lines every 20 and theme.major over every fifth. Center the repeated tiles in the plane. Add inset (0,2,7) #07121F70. Use white focus on this plane. For spatial work use [workspace coordinates](layout/workspaces.md).

## Key construction

1. For width W and height H paint a fixed rounded socket using materials.socket. Use a 1 px glint at (0,1) and black at .27 at (0,−1), both blur 1. The outer box owns focus, hit testing and layout.
2. Face bounds are (1,1,W−2,H−4). Paint exterior rest shadows behind it. Fill with the material face, gradient layers, tile and inset shadows. The hard lip is the fourth rest shadow. Do not add a second wall.
3. Center the legend and optional 17 px icon on the face. Minimum width H. Allow 11 padding on either end of the content plus the socket inset, with 7 between icon and label. Use −.01 em letter spacing. Keep external markings fixed.
4. Hover brightens the composite. On down, replace rest shadows with down, multiply brightness by .91 and translate the whole face with its contents. Use the timings and return curve in components.json. A latched mode uses resin with the latched gradient and shadows, light text and a Pilot glyph. A selected material sample retains its own finish with a check and outline.
5. Disabled wins over input. Lower the face 1, omit exterior shadow, retain an inset white line at .40 and fade the whole key to .46. During press use down relief even for a latched key. Restore the prior state on cancellation, focus loss or release outside. Draw visible focus last. Reduced motion uses immediate shadow and state changes without animated displacement.

## Direct manipulation

- **Fader** in a 32 high hit region. Recess a rail with radius 3. Center the thumb at 10 + (width − 20) × normalized value. Radius 4. Repeat the three rib colors across 2, 1 and 1 px. Overlay white .60 at top fading by 22%, black .067 at 75% and .13 at the bottom. Center a 2 wide index at 90% grip height, marker to Signal from top to bottom. Outline 1 px #22222299, then shadows (1,2,0) #777777 and (1,4,4) #00000077.
- **Dial** in an 82 square. Tick ring spans radii 35–39. Mark 1.8° every 13.5° across the sweep. Draw a 62 diameter metal rim with alternating light and dark radial knurling every 3°. Add a 54 diameter grain face with the selected shell.dial base and 135° dialLight, then a recessed circle inset 12 with the etch shadow. Center the optional stationary 112 groove field behind the ticks. Rotate only the 3 wide pointer between radii 12 and 25. Angle = −135 + 270 × normalized value. Capture the drag. Add (deltaX − deltaY) × (max − min) / 170 to the starting value, then round to step and clamp. Expose exact entry or step controls. Arrow keys step and Home / End jump to bounds.
- **Switch** uses a pill well and a circular thumb with the fixed 24° alloy sweep. Use a 36 × 20 well with 2 inset, a 16 diameter thumb and 16 travel. Add a white 1 px top glint and (0,1,3) black .67 shadow. Use motion.change for the rail and motion.up for thumb travel. Label the whole hit area.
- **Plain glass** on a compact standalone reading uses primitives.colors.glass under the matching reflection, dots radius .6 at 3 pitch, rim from materials.glass and inset (0,2,5) black .80. Use an exterior 1 px dark outline and lower glint. Align digits right at −.05 em. Clip the Pilot fill to real progress across a 25-segment track. Use a labeled 8 px pilot light for binary state.

## Fitted shell construction

Use [placement rules](foundations/shell.md) first. In the active finish read S = semantic.shell[tint], M = materials.shell and C = components.shell. Gradient names below refer to M.gradients. See [token formats](tokens/README.md). Paint back to front as listed. A named shadow stack always gives the front shadow first. Keep all reflections fixed in screen space relative to their own part.

### Bed and plates

1. For a persistent rail fill with S.rail, then grain. A small action bank uses S.panel, radius 8, the socket shadow and 4 padding. Keep ordinary rail legends on the neutral end or use a flat S.labelBase patch with S.ink and S.secondary.
2. In an instrument group, fill the bed with a 157° gradient from S.bed to S.groove at .58 and back to S.bed. Overlay grain. Inset 4 and leave a 3 gap between flush plates. Use this joint instead of the ordinary seam.
3. Neutral plate corners are 6. Use theme.deck under wash and grain, then M.relief. Use 11 vertical and 14 horizontal padding. Fit related controls inside that space. Keep outer bounds fixed in every state.
4. For the primary group use C.plate.emphasisRadii, clockwise from top left, 8 / 8 / 16 / 8. Fill with S.panel and grain. Fade S.labelBase vertically from opaque through 12% to clear at 33%, stay clear through 69%, return to opaque at 90%. Add an inset 1 outline #FFFFFF22, inset (0,1,1) #FFFFFF5C and exterior (0,1,0) #010F1A. Set legends in S.ink or S.secondary on the protected ends. If wrapping or zoom moves a legend, extend the opaque backing beneath it. Use S.focus for focus on this surface.

### Optical window

1. Place an S.bezel gradient and grain inside corners 11 / 11 / 22 / 11. Use a 1 outline #0C212E80 and M.bezelEdge. Inset the bezelLight reflection by 2 with corners 10 / 9 / 20 / 10 and inset white lines of 33% at the top and 40% below. Keep the bezel fixed.
2. Inset the glass 6 on three sides and 19 on the right for the strip. With no strip use 6 all around. Use corners 6 / 6 / 12 / 6. Fill M.glass. Add white #FFFFFF08 dots of radius .6 fading to transparent by .9 on a 3 × 3 pitch. Add a top #FFFFFF12 fade to transparent at 14% and the 115° sheen. Draw a 1 M.rim border, 1 exterior #172434CC line and M.glassInset. Place the type above every reflection.
3. Inset content 8 vertically and 12 horizontally. Right-align 36 Plex Mono digits with line height 1.2, tracking −.05 em, with a separate unit. Keep label and exact value visible. Clip Pilot to the actual fraction on a 25-cell, 8 high track with 2 gaps. Never quantize this fill to the coarser light strip.
4. Cut the 6 wide channel 6 from the right, 10 down and 16 up from the bottom of the bezel. Use M.track and the socket shadow. Divide the height equally among a fixed M.marker at the bottom and ten segments above it with 1 gaps. The marker is a physical index and contributes zero to the reading. Count from the bottom. Lit segments use M.segmentOn and a clipped 5 blur M.glow. Others use M.segmentOff. No chasing or pulsing.

```text
if value, minimum and maximum are finite and maximum > minimum
    r = clamp((value - minimum) / (maximum - minimum), 0, 1)
    fill = r
    lit = floor(C.strip.segments * r + 0.5)
else
    omit both scales, report the actual state in words
```

Update in the same frame as the control and result. At 64% light six, at 65% light seven. At zero keep the marker alone. Suppress duplicate announcements. Retain the real value and range in the semantic control. Omit redundant lights first if the track cannot display all divisions.

### Fixed fittings

- **Fastener** · Draw an 8 circle with the centered angular alloy gradient. Use a .9 M.pinEdge outline, exterior (0,1.5,1) #FFFFFF9C and (0,−1,2) #000000BB, inset (−.8,−1,1) #00000077 and (1,1,1) #FFFFFFE0. Inset the core 1.7 and fill the [recess path](assets/hardware/fastener.svg) with pinCore from its center to the farthest corner.
- **Recess** · Draw a 42 × 6 capsule, or 24 × 5 short. Fade M.slotShade to #FFFFFF11 vertically and add M.etch. Keep both ends fully rounded.
- **Grille** · Repeat centered holes on a 6 square pitch within the available end strip. The sample is 96 × 18. Fill M.hole through radius 1, #161D2880 at 1.5 and clear by 1.8. Add a lower 1 glint. Keep only complete cells.
- **Dial grooves** · Center the 112 field on the 82 dial without enlarging its hit box. Repeat grooves every 3.4 radial units. Multiply opacity by .85 and a radial mask interpolated through 0 at 40, .6 at 41, 1 at 50 and 0 at 56. Omit where another control or text would intersect.
- **Swatch** · Use a key socket with 6 radius, 32 standard target and the selected sample as face pigment. Draw a white vertical fade from #FFFFFF54 to #FFFFFF02 at .31 and #00000011 at 1. Add a 127° glint through #FFFFFF44 at 0, transparent at .29, #FFFFFF21 at .51, #FFFFFF11 at .52, transparent at .65 and #00000011 at 1. Use the Metal shadow stack. Preserve the sample when selected. Add a contrasting check and 2 outline with 2 gap. Keyboard focus replaces the outline with its own ring and keeps the check. Provide names even without color.

## Static assets and exact sampling

Load fonts from assets/fonts/. Use Inter variable inter.woff2 and IBM Plex Mono Medium plex.woff2 where supported. For native text use regular.ttf for body, bold.ttf for emphasis and mono.ttf for values. Native Inter is pinned at 450 and 620. For intermediate weights use the nearest face or variable Inter when supported. Keep baselines stable. Use the supplied SVG paths with current foreground and round joins. Include the notices from licenses when distributing fonts.

For renderers without equivalent paint effects, use assets/skins/skins.png and atlas.json. The texture contains unlabeled parts at 2×. Use sRGB, straight alpha input and linear texture filtering. For zero-based cell n the logical center is (160 × (n mod 6) + 80, 110 × floor(n / 6) + 55). Add the source offsets below, multiply by 2, then normalize by texture dimensions for UVs. Use the base index for rest and the following index for down.

| Axis | Source cuts from center | Destination cuts in layout coordinates |
| --- | --- | --- |
| X | −65, −48, 48, 65 | left−9, left+8, right−8, right+9 |
| Y | −h−8, −h+8, h−8, h+13 | top−8, top+8, bottom−8, bottom+13 |

Use h = 20 for keys or 26 for glass. Draw the nine rectangles between cuts. Reserve shadow room outside layout. Blend between baked states without translating the whole texture. Move the live label with travel. Use the shell sheet below for the current dial and add its live pointer. Draw icons from centered 32 squares by assets/icons/order.json order and tint. Implement interaction and accessible semantics separately. Never bake in changing text.

The original Steel.png and Aluminum.png key sheets are 960 × 642 logical units at 2×. The six material keys each measure 112 × 32. Compare the same isolated parts against these images. Different text rasterizers can change antialiasing and hinting even with identical metrics.

Use [bounds.json](reference/bounds.json) for identical crops in either finish. Each rectangle is the outer layout box, excluding shadows. Multiply coordinates by two for PNG pixels. Round left and top down and right and bottom up. Include at least 9 logical px on the sides, 8 above and 13 below to inspect shadow falloff. The states row uses the label “Preview” on Metal. Use the same label, font, scale and background when comparing that row. Exclude glyphs from a material comparison when using different labels. The fader rectangle includes the entire hit region.

### Shell atlas

Use the separate shell descriptor in [atlas.json](atlas.json) and [transparent sheet](assets/skins/shell.png). It has four columns of 160 × 128 logical cells at 2×, with an upper-left origin, straight alpha and sRGB color. Use the same sampling convention as the key atlas. The vector alternatives live under [assets/hardware](assets/hardware).

1. For a shared part use parts[name].index. For a variant use rows[finish][tint] × columns + variants[name].column. All indices are zero-based. For example Steel / Blue bezel is cell 10.
2. Find center = (160 × (index mod 4) + 80, 128 × floor(index / 4) + 64). Subtract half the listed size for the layout origin. Expand all sides by outset to retain the shadow. Multiply by scale for physical pixels. The outset adds paint only.
3. Where inset is supplied, split each axis at −outset, inset, size − inset, size + outset relative to its layout origin. Use the same cuts with the destination size for the target. Preserve corners and keep a zero-length center unstretched. For a slot stretch only along its length. For other parts draw at native size. Repeat complete grille cells. Prefer procedural fills on large expanses to keep grain scale constant.
4. Center machining behind the dial variant. Draw the pointer over the face. Place the thumb and faderGrip at the live control position. Composite glass inside bezel, then draw all lettering, units, scales, selection and focus at runtime. Never sample adjacent cells or bake actions into the artwork.

Compare [the registered enclosure](reference/shell/bounds.json) with the appropriate 1× or 2× [finish and tint crop](reference/shell). Test all states with real input even when the renderer uses a static fallback.

---

# Token guide

Use [resolved.json](tokens/resolved.json) directly. All eight combinations are concrete. The two finishes have identical paths. There is no runtime dependency, alias resolver, build step or mandated preference API.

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

The policies in [environment.json](tokens/environment.json) default to Steel and Blue. Ignore OS light/dark changes. Honor accessibility preferences. Present the named tint choices next to the finish picker. On an explicit selection validate, rebind the shared theme, repaint without rebuilding the task and save only the selected field. Keep a failed save in memory. Leave absent values absent on startup. A temporary preview can override a field in memory without persisting it. A document reset leaves both preferences alone.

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
| theme.draft | Base for the appropriate [workspace](layout/workspaces.md) |

Use [the CSV](tokens/tokens.csv) for a direct comparison. Dot-separated numerical path segments index arrays from zero. The two columns describe the same property under the two finishes. Use JSON when type distinctions matter.

## Authoring

Seven JSON documents make up one object keyed by filename stem. [Schema](tokens/schema.json) validates this combined source. Primitives contain the palette and measurements. Themes select palette roles. Materials describe painting. Semantic binds purpose to color or material. Motion supplies timings and curves. Components describe geometry and input. Environment adapts density and accessibility.

A complete string in braces is an alias. For example `{semantic.primary.face}` resolves through the semantic role to the underlying material. The singular `theme` is the currently selected entry of themes. Traverse dot-separated object keys. Resolve intermediate aliases before descending. Cycles, missing keys and partial string interpolation are errors. The only material-local placeholders are `$lip` and `$topHighlight` in the shared rest shadows. Expand per key, using white with rounded 8-bit alpha for the latter. These are already expanded in materials.keys in the resolved export. The semantic role identifies the finish and base values. Read the corresponding materials.keys entry for composite layers.

Use sRGB hex with trailing alpha, logical pixels, milliseconds and clockwise degrees from twelve. Shadow arrays are [inset, dx, dy, blur, color]. A gradient layer begins with its angle followed by [fraction, color] pairs. Layers run front to back. See [paint](PAINT.md). Preserve units until the host boundary, then scale exactly once.

## Deriving the shell during authoring

Only maintainers or independent token compilers need this step. After resolving aliases, each entry in semantic.shell is a tint color from primitives.shellTints. Expand each to a record using the selected theme. Use the [paint order](PAINT.md) for drawing. All weights, angles and offsets below come from materials.shell.

- Let mix(A,B,w) mean the per-channel value floor(A × w + B × (1 − w) + 0.5) on opaque, encoded sRGB bytes. Keep evaluation order consistent. Use the resolved hex for pixel comparison.
- Copy tint. Set panel = mix(tint, theme.shellBase, .45). Steel uses labelBase = mix(#151b22, panel, .28). Aluminum uses labelBase = panel. For Steel / Blue these are #4b6d80 and #3c5666.
- Copy ink, secondary, focus, bed and groove from theme.shellInk, shellSecondary, shellFocus, shellBed and shellGroove respectively. Set dial = mix(tint, #081b29, .48).
- Build a 119° linear bezel from mix(tint, white, .74) at 0, mix(tint, theme.deck, .70) at .25, tint at .54 and dial at 1. Build the 114° rail from labelBase at 0 to theme.plate at .31 and hold the last color.
- Shell gradients have kind, angle and ordered stops. Linear uses the projected bounds, angular sweeps clockwise from angle, radial uses distance from center. Each stop is [fraction, color]. Extend the endpoint colors. Only grooves repeat, once per dial.pitch. Padding YX means vertical then horizontal. TRBL goes clockwise from top. Radii go clockwise from top left.

Use resolved.json for new integrations. The transition files expose shell palettes at tokens.json → shell → finish → tint, shared paint at surfaces.json → shell and geometry at components.json → shell.

## Update discipline

Product extensions live outside Datum. Maintainers edit the seven sources and corresponding schema, then [rebuild](tools/README.md). The resolved JSON, flat CSV, CSS variables, root compatibility exports, consolidated Markdown and manifest are generated. Do not edit those outputs by hand.

---

# Token sources

Each block below is one file. Resolve references according to the token guide.

---

## tokens/primitives.json

```json
{
  "colors": {
    "signal": "#ff601e",
    "resin": "#323337",
    "bone": "#e9e7e2",
    "metal": "#c5c8cb",
    "glass": "#16191d",
    "light": "#f6f7f8",
    "pilot": "#ff7c35",
    "silver": "#cad0d6",
    "graphite": "#4b505a",
    "marine": "#4fa4cd",
    "rose": "#eab8b9"
  },
  "size": {
    "unit": 4,
    "gap": 8,
    "gutter": 16,
    "key": 32,
    "compact": 28,
    "touch": 44,
    "corner": 5,
    "travel": 2,
    "type-label": 11,
    "type-control": 12,
    "type-body": 14,
    "type-title": 24,
    "type-display": 38,
    "mesh": 20,
    "inspector": 268
  },
  "palette": {
    "aluminum": {
      "deck": "#d5d6d5",
      "plate": "#e0e1df",
      "well": "#c4c6c6",
      "paper": "#e7e8e6",
      "ink": "#202225",
      "muted": "#505459",
      "edge": "#999c9d",
      "glint": "#ffffffaa",
      "focus": "#005bbc",
      "ok": "#126342",
      "fault": "#a52419",
      "draft": "#28578b",
      "grid": "#cdeaff18",
      "major": "#cdeaff23",
      "trace": "#e3f3ff",
      "shellBase": "#e0e1df",
      "shellBed": "#b6babc",
      "shellGroove": "#91979b",
      "shellInk": "#202225",
      "shellSecondary": "#34404a",
      "shellFocus": "#005bbc"
    },
    "steel": {
      "deck": "#393d42",
      "plate": "#454a50",
      "well": "#2d3035",
      "paper": "#32363b",
      "ink": "#f1f2f3",
      "muted": "#c1c5cb",
      "edge": "#202328",
      "glint": "#ffffff25",
      "focus": "#87cfff",
      "ok": "#77e7ac",
      "fault": "#ffaaa2",
      "draft": "#203f61",
      "grid": "#aed4fb14",
      "major": "#aed4fb20",
      "trace": "#d9ebff",
      "shellBase": "#373d43",
      "shellBed": "#23282e",
      "shellGroove": "#171c21",
      "shellInk": "#f6f7f8",
      "shellSecondary": "#e7edf4",
      "shellFocus": "#d9ebff"
    }
  },
  "shellTints": {
    "blue": "#64a7ca",
    "rose": "#e8b4bb",
    "graphite": "#94a1af",
    "pearl": "#d8d8d2"
  }
}
```

---

## tokens/motion.json

```json
{
  "down": 45,
  "up": 125,
  "change": 160,
  "confirm": 320,
  "releaseCurve": [
    0.16,
    0.9,
    0.23,
    1.22
  ],
  "ease": [
    0.25,
    0.1,
    0.25,
    1
  ],
  "travel": "{primitives.size.travel}",
  "soundDefault": false,
  "hapticsDefault": false,
  "segmentUpdate": 0
}
```

---

## tokens/themes.json

```json
{
  "aluminum": {
    "deck": "{primitives.palette.aluminum.deck}",
    "plate": "{primitives.palette.aluminum.plate}",
    "well": "{primitives.palette.aluminum.well}",
    "paper": "{primitives.palette.aluminum.paper}",
    "ink": "{primitives.palette.aluminum.ink}",
    "muted": "{primitives.palette.aluminum.muted}",
    "edge": "{primitives.palette.aluminum.edge}",
    "glint": "{primitives.palette.aluminum.glint}",
    "focus": "{primitives.palette.aluminum.focus}",
    "ok": "{primitives.palette.aluminum.ok}",
    "fault": "{primitives.palette.aluminum.fault}",
    "draft": "{primitives.palette.aluminum.draft}",
    "grid": "{primitives.palette.aluminum.grid}",
    "major": "{primitives.palette.aluminum.major}",
    "trace": "{primitives.palette.aluminum.trace}",
    "shellBase": "{primitives.palette.aluminum.shellBase}",
    "shellBed": "{primitives.palette.aluminum.shellBed}",
    "shellGroove": "{primitives.palette.aluminum.shellGroove}",
    "shellInk": "{primitives.palette.aluminum.shellInk}",
    "shellSecondary": "{primitives.palette.aluminum.shellSecondary}",
    "shellFocus": "{primitives.palette.aluminum.shellFocus}"
  },
  "steel": {
    "deck": "{primitives.palette.steel.deck}",
    "plate": "{primitives.palette.steel.plate}",
    "well": "{primitives.palette.steel.well}",
    "paper": "{primitives.palette.steel.paper}",
    "ink": "{primitives.palette.steel.ink}",
    "muted": "{primitives.palette.steel.muted}",
    "edge": "{primitives.palette.steel.edge}",
    "glint": "{primitives.palette.steel.glint}",
    "focus": "{primitives.palette.steel.focus}",
    "ok": "{primitives.palette.steel.ok}",
    "fault": "{primitives.palette.steel.fault}",
    "draft": "{primitives.palette.steel.draft}",
    "grid": "{primitives.palette.steel.grid}",
    "major": "{primitives.palette.steel.major}",
    "trace": "{primitives.palette.steel.trace}",
    "shellBase": "{primitives.palette.steel.shellBase}",
    "shellBed": "{primitives.palette.steel.shellBed}",
    "shellGroove": "{primitives.palette.steel.shellGroove}",
    "shellInk": "{primitives.palette.steel.shellInk}",
    "shellSecondary": "{primitives.palette.steel.shellSecondary}",
    "shellFocus": "{primitives.palette.steel.shellFocus}"
  }
}
```

---

## tokens/materials.json

```json
{
  "keys": {
    "bone": {
      "face": "{primitives.colors.bone}",
      "lip": "#85827e",
      "legend": "#242529",
      "topHighlight": 0.72,
      "finish": "plastic"
    },
    "resin": {
      "face": "{primitives.colors.resin}",
      "lip": "#16171a",
      "legend": "{primitives.colors.light}",
      "topHighlight": 0.32,
      "finish": "plastic"
    },
    "metal": {
      "face": "{primitives.colors.metal}",
      "lip": "#787c82",
      "legend": "#242529",
      "topHighlight": 0.72,
      "finish": "metal"
    },
    "signal": {
      "face": "{primitives.colors.signal}",
      "lip": "#ad3106",
      "legend": "#211709",
      "topHighlight": 0.72,
      "finish": "signal"
    },
    "marine": {
      "face": "{primitives.colors.marine}",
      "lip": "#206481",
      "legend": "#0d2032",
      "topHighlight": 0.72,
      "finish": "plastic"
    },
    "rose": {
      "face": "{primitives.colors.rose}",
      "lip": "#ab7275",
      "legend": "#242529",
      "topHighlight": 0.72,
      "finish": "plastic"
    }
  },
  "gradients": {
    "plastic": [
      [
        165,
        [
          0,
          "#ffffff24"
        ],
        [
          0.55,
          "#ffffff00"
        ],
        [
          1,
          "#0000000d"
        ]
      ]
    ],
    "metal": [
      [
        180,
        [
          0,
          "#ffffffeb"
        ],
        [
          0.13,
          "#ffffff00"
        ],
        [
          0.48,
          "#ffffff22"
        ],
        [
          0.94,
          "#00000011"
        ],
        [
          1,
          "#ffffff77"
        ]
      ],
      [
        107,
        [
          0,
          "#ffffff11"
        ],
        [
          0.42,
          "#ffffff66"
        ],
        [
          1,
          "#00000011"
        ]
      ]
    ],
    "signal": [
      [
        155,
        [
          0,
          "#ffac633f"
        ],
        [
          0.65,
          "#ffac6300"
        ],
        [
          1,
          "#c937002b"
        ]
      ]
    ],
    "deck": [
      [
        110,
        [
          0,
          "#ffffff11"
        ],
        [
          0.45,
          "#ffffff00"
        ],
        [
          1,
          "#00000008"
        ]
      ]
    ],
    "plate": [
      [
        172,
        [
          0,
          "#ffffff15"
        ],
        [
          0.75,
          "#ffffff00"
        ]
      ]
    ],
    "latched": [
      [
        180,
        [
          0,
          "#ffffff0d"
        ],
        [
          1,
          "#00000011"
        ]
      ]
    ],
    "glass": [
      [
        155,
        [
          0.08,
          "#ffffff0f"
        ],
        [
          0.4,
          "#ffffff00"
        ]
      ]
    ]
  },
  "socket": "#1c1d20",
  "shadowFields": [
    "inset",
    "dx",
    "dy",
    "blur",
    "color"
  ],
  "rest": [
    [
      true,
      0,
      1,
      1,
      "$topHighlight"
    ],
    [
      true,
      1,
      0,
      1,
      "#ffffff45"
    ],
    [
      true,
      -1,
      -1,
      2,
      "#00000033"
    ],
    [
      false,
      0,
      2,
      0,
      "$lip"
    ],
    [
      false,
      1,
      3,
      2,
      "#00000066"
    ],
    [
      false,
      2,
      5,
      6,
      "#00000044"
    ]
  ],
  "down": [
    [
      true,
      0,
      2,
      3,
      "#00000055"
    ],
    [
      true,
      0,
      0,
      0,
      "#00000033"
    ],
    [
      false,
      0,
      -1,
      1,
      "#00000088"
    ]
  ],
  "latched": [
    [
      true,
      0,
      1,
      0,
      "#ffffff36"
    ],
    [
      true,
      0,
      0,
      3,
      "#00000088"
    ],
    [
      false,
      0,
      1,
      0,
      "#151619"
    ]
  ],
  "downBrightness": 0.91,
  "grain": {
    "tile": 140,
    "octaves": 3,
    "frequency": 0.85,
    "opacity": 0.145,
    "monochrome": true,
    "stationary": true
  },
  "glass": {
    "rim": "#242629",
    "dot": "#ffffff08",
    "unlit": "#373a3d",
    "base": "{primitives.colors.glass}",
    "ink": "{primitives.colors.light}"
  },
  "switch": {
    "rail": "#55595d",
    "on": "{primitives.colors.signal}",
    "thumb": [
      "#fcfcfa",
      "#cecfcd"
    ]
  },
  "fader": {
    "rail": "#2a2c30",
    "ribPitch": 4,
    "ribs": [
      "#e8e9e9",
      "#a7a8a9",
      "#f9f9f8"
    ]
  },
  "dial": {
    "tickStepDegrees": 13.5,
    "pointer": [
      "{primitives.colors.pilot}",
      "{primitives.colors.signal}"
    ],
    "face": [
      "#53555a",
      "#28292c"
    ]
  },
  "planes": {
    "deck": {
      "base": "{theme.deck}",
      "ink": "{theme.ink}",
      "grain": true
    },
    "plate": {
      "base": "{theme.plate}",
      "ink": "{theme.ink}",
      "grain": true
    },
    "paper": {
      "base": "{theme.paper}",
      "ink": "{theme.ink}",
      "grain": false
    },
    "well": {
      "base": "{theme.well}",
      "ink": "{theme.ink}",
      "grain": false
    },
    "draft": {
      "base": "{theme.draft}",
      "ink": "{theme.trace}",
      "grain": true
    }
  },
  "rubber": {
    "base": "{materials.fader.rail}",
    "recess": [
      [
        true,
        0,
        1,
        3,
        "#00000066"
      ],
      [
        false,
        0,
        1,
        0,
        "{theme.glint}"
      ]
    ]
  },
  "shell": {
    "mix": {
      "panel": 0.45,
      "mid": 0.7,
      "light": 0.74,
      "deep": 0.48,
      "deepBase": "#081b29",
      "labelBase": "#151b22",
      "steelLabel": 0.28,
      "lightBase": "#ffffff"
    },
    "glass": "#111820",
    "rim": "#121920",
    "marker": "#ff672a",
    "segmentOn": "#f0ffff",
    "segmentOff": "#eeffff1a",
    "track": "#03141d88",
    "glow": "#faffff88",
    "pinEdge": "#171d24",
    "hole": "#090e13",
    "slotShade": "#00000022",
    "relief": [
      [
        true,
        0,
        1,
        1,
        "#ffffff47"
      ],
      [
        true,
        0,
        -1,
        1,
        "#00000022"
      ],
      [
        false,
        0,
        1,
        1,
        "#00000077"
      ],
      [
        false,
        0,
        2,
        1,
        "#ffffff22"
      ]
    ],
    "etch": [
      [
        true,
        0,
        1,
        1,
        "#00000055"
      ],
      [
        false,
        0,
        1,
        0,
        "#ffffff33"
      ]
    ],
    "glassInset": [
      [
        true,
        0,
        2,
        4,
        "#07080b"
      ],
      [
        false,
        0,
        1,
        1,
        "#ffffff88"
      ]
    ],
    "bezelEdge": [
      [
        true,
        1,
        1,
        2,
        "#ffffffc0"
      ],
      [
        true,
        -1,
        -2,
        2,
        "#00000044"
      ],
      [
        false,
        0,
        1,
        1,
        "#ffffff50"
      ]
    ],
    "gradients": {
      "alloy": {
        "kind": "angular",
        "angle": 24,
        "stops": [
          [
            0,
            "#9da4ad"
          ],
          [
            0.11,
            "#fefefe"
          ],
          [
            0.21,
            "#c0c6cb"
          ],
          [
            0.27,
            "#9da5ad"
          ],
          [
            0.42,
            "#f9fcff"
          ],
          [
            0.52,
            "#a0a7af"
          ],
          [
            0.63,
            "#f6f8fb"
          ],
          [
            0.74,
            "#acb5c0"
          ],
          [
            0.88,
            "#ecf0f4"
          ],
          [
            1,
            "#9da4ad"
          ]
        ]
      },
      "pinCore": {
        "kind": "radial",
        "angle": 0,
        "stops": [
          [
            0.32,
            "#080b11"
          ],
          [
            1,
            "#313a43"
          ]
        ]
      },
      "sheen": {
        "kind": "linear",
        "angle": 115,
        "stops": [
          [
            0.05,
            "#ffffff0b"
          ],
          [
            0.35,
            "#ffffff14"
          ],
          [
            0.355,
            "#ffffff07"
          ],
          [
            0.46,
            "#ffffff00"
          ]
        ]
      },
      "bezelLight": {
        "kind": "linear",
        "angle": 120,
        "stops": [
          [
            0.01,
            "#ffffff3a"
          ],
          [
            0.2,
            "#ffffff00"
          ],
          [
            0.51,
            "#ffffff32"
          ],
          [
            0.53,
            "#ffffff0e"
          ],
          [
            0.74,
            "#ffffff00"
          ],
          [
            1,
            "#ffffff1d"
          ]
        ]
      },
      "wash": {
        "kind": "linear",
        "angle": 116,
        "stops": [
          [
            0.11,
            "#ffffff10"
          ],
          [
            0.5,
            "#ffffff00"
          ],
          [
            0.92,
            "#0000000c"
          ]
        ]
      },
      "dialLight": {
        "kind": "linear",
        "angle": 135,
        "stops": [
          [
            0,
            "#ffffff57"
          ],
          [
            0.49,
            "#ffffff00"
          ],
          [
            1,
            "#00000033"
          ]
        ]
      },
      "grooves": {
        "kind": "radial",
        "angle": 0,
        "stops": [
          [
            0,
            "#ffffff00"
          ],
          [
            0.4412,
            "#ffffff00"
          ],
          [
            0.5882,
            "#040e1d70"
          ],
          [
            0.8824,
            "#ffffff38"
          ],
          [
            1,
            "#ffffff00"
          ]
        ]
      }
    },
    "bezelAngle": 119,
    "bezelStops": [
      0,
      0.25,
      0.54,
      1
    ],
    "railAngle": 114,
    "railFade": 0.31
  }
}
```

---

## tokens/semantic.json

```json
{
  "chassis": "{theme.deck}",
  "rail": "{theme.plate}",
  "socket": "{theme.well}",
  "content": "{theme.paper}",
  "label": "{theme.ink}",
  "secondaryLabel": "{theme.muted}",
  "selection": "{theme.focus}",
  "focus": "{theme.focus}",
  "success": "{theme.ok}",
  "error": "{theme.fault}",
  "drafting": "{theme.draft}",
  "annotation": "{theme.trace}",
  "separator": "{theme.edge}",
  "returnEdge": "{theme.glint}",
  "primary": "{materials.keys.signal}",
  "command": "{materials.keys.bone}",
  "precision": "{materials.keys.metal}",
  "transport": "{materials.keys.resin}",
  "channelA": "{materials.keys.marine}",
  "channelB": "{materials.keys.rose}",
  "pilot": "{primitives.colors.pilot}",
  "readout": "{materials.glass}",
  "selectionWash": 0.1,
  "shell": {
    "blue": "{primitives.shellTints.blue}",
    "rose": "{primitives.shellTints.rose}",
    "graphite": "{primitives.shellTints.graphite}",
    "pearl": "{primitives.shellTints.pearl}"
  }
}
```

---

## tokens/components.json

```json
{
  "units": {
    "size": "logical px",
    "motion": "ms",
    "angle": "degrees clockwise from twelve",
    "color": "sRGB #RRGGBB or #RRGGBBAA"
  },
  "key": {
    "height": "{primitives.size.key}",
    "compact": "{primitives.size.compact}",
    "touchTarget": "{primitives.size.touch}",
    "radius": "{primitives.size.corner}",
    "inset": 1,
    "lip": 2,
    "focusWidth": 2,
    "focusGap": 3,
    "materials": {
      "command": "{semantic.command}",
      "navigation": "{semantic.precision}",
      "transport": "{semantic.transport}",
      "primary": "{semantic.primary}",
      "channelA": "{semantic.channelA}",
      "channelB": "{semantic.channelB}"
    },
    "states": {
      "rest": {
        "travel": 0
      },
      "hover": {
        "brightness": 1.07
      },
      "down": {
        "travel": "{primitives.size.travel}",
        "time": "{motion.down}"
      },
      "release": {
        "travel": 0,
        "time": "{motion.up}",
        "curve": "{motion.releaseCurve}"
      },
      "latched": {
        "travel": 1,
        "face": "{semantic.transport.face}",
        "glyph": "{semantic.pilot}"
      },
      "disabled": {
        "opacity": 0.46,
        "interactive": false
      }
    },
    "activate": [
      "release-inside",
      "Enter",
      "Space"
    ],
    "cancel": [
      "release-outside",
      "pointer-cancel",
      "focus-loss"
    ],
    "faceRadius": 4,
    "paddingX": 11,
    "iconGap": 7
  },
  "dial": {
    "side": 82,
    "minAngle": -135,
    "sweep": 270,
    "dragSpan": 170,
    "pointer": [
      12,
      25,
      3
    ],
    "keys": [
      "ArrowLeft",
      "ArrowDown",
      "ArrowUp",
      "ArrowRight",
      "Home",
      "End"
    ]
  },
  "fader": {
    "rail": 6,
    "thumb": [
      20,
      25
    ],
    "inset": 10,
    "orientation": "horizontal",
    "clamp": true
  },
  "switch": {
    "width": 36,
    "height": 20,
    "thumb": 16,
    "inset": 2,
    "travel": 16,
    "time": "{motion.up}"
  },
  "meter": {
    "segments": 25,
    "gap": 2,
    "height": 10,
    "lit": "{semantic.pilot}",
    "surface": "{semantic.readout.base}"
  },
  "draft": {
    "pitch": "{primitives.size.mesh}",
    "majorEvery": 5,
    "line": 1,
    "origin": "center of a cell",
    "scope": "empty",
    "worldSteps": [
      1,
      2,
      5
    ],
    "fadeAtPixels": 3,
    "hideAtPixels": 1,
    "exampleMillimeters": 10
  },
  "layout": {
    "toolbar": 52,
    "status": 30,
    "inspector": "{primitives.size.inspector}",
    "minWorkspaceFraction": 0.6,
    "baseline": [
      1280,
      800
    ],
    "primaryPerGroup": 1,
    "compactAt": 1040,
    "stackAt": 760,
    "groupGap": 16,
    "keyGap": 4,
    "inset": 16,
    "row": 30,
    "field": 32,
    "scope": "desktop-editor"
  },
  "type": {
    "body": [
      "Inter",
      450,
      "{primitives.size.type-body}",
      20
    ],
    "action": [
      "Inter",
      560,
      "{primitives.size.type-control}",
      16
    ],
    "group": [
      "Inter",
      640,
      14,
      20
    ],
    "legend": [
      "IBM Plex Mono",
      500,
      "{primitives.size.type-label}",
      15
    ],
    "display": [
      "IBM Plex Mono",
      500,
      "{primitives.size.type-display}",
      46
    ],
    "title": [
      "Inter",
      560,
      "{primitives.size.type-title}",
      30
    ]
  },
  "reducedMotion": {
    "travel": 0,
    "transition": 0,
    "preserve": [
      "shadow",
      "text",
      "latched",
      "focus"
    ]
  },
  "sound": {
    "default": false,
    "requiresUserGesture": true
  },
  "field": {
    "radius": 4,
    "paddingYX": [
      5,
      8
    ],
    "border": 1,
    "font": 13,
    "background": "{semantic.content}"
  },
  "glass": {
    "radius": 7,
    "border": 2,
    "paddingYX": [
      12,
      14
    ],
    "dotPitch": 3
  },
  "selection": {
    "mark": 16,
    "gap": 8,
    "chip": 24,
    "selected": "{semantic.selection}"
  },
  "navigation": {
    "row": 32,
    "rail": 216,
    "tab": 32,
    "underline": 2,
    "indent": 16
  },
  "data": {
    "row": "{components.layout.row}",
    "cellPad": 8,
    "header": 32,
    "bar": 2
  },
  "feedback": {
    "badge": 20,
    "lamp": 8,
    "noticePad": 12,
    "noticeGap": 8
  },
  "overlay": {
    "dialogMax": 480,
    "menuPad": 4,
    "radius": 4,
    "scrim": "#00000042",
    "shadow": [
      2,
      8,
      20,
      "#00000047"
    ],
    "tooltipPad": [
      5,
      8
    ]
  },
  "organization": {
    "seam": 1,
    "splitHit": 12,
    "grip": 4,
    "scrollbar": 8
  },
  "content": {
    "proseCh": 68,
    "formMax": 560,
    "blockGap": 16,
    "codeSize": 13
  },
  "visualization": {
    "trace": 2,
    "nodeWidth": 160,
    "port": 8,
    "lane": 32
  },
  "system": {
    "emptyWidth": 360,
    "stateGap": 12,
    "placeholderHeight": 12
  },
  "shell": {
    "enclosure": {
      "inset": 4,
      "gap": 3
    },
    "plate": {
      "radius": 6,
      "paddingYX": [
        11,
        14
      ],
      "emphasisRadii": [
        8,
        8,
        16,
        8
      ]
    },
    "bezel": {
      "radii": [
        11,
        11,
        22,
        11
      ],
      "paddingTRBL": [
        6,
        19,
        6,
        6
      ],
      "glintInset": 2
    },
    "window": {
      "radii": [
        6,
        6,
        12,
        6
      ],
      "paddingYX": [
        8,
        12
      ],
      "border": 1,
      "digits": 36,
      "meter": 8
    },
    "fastener": {
      "diameter": 8,
      "coreInset": 1.7,
      "edge": 0.9,
      "clearance": 6,
      "maxPerPanel": 2
    },
    "slot": {
      "height": 6,
      "width": 42,
      "compactHeight": 5,
      "compactWidth": 24
    },
    "dial": {
      "field": 112,
      "pitch": 3.4,
      "innerRadius": 41,
      "fadeRadius": 50,
      "outerRadius": 56,
      "faceInset": 12
    },
    "grille": {
      "pitch": 6,
      "radius": 1.5,
      "clearance": 6
    },
    "strip": {
      "width": 6,
      "segments": 10,
      "markers": 1,
      "gap": 1,
      "top": 10,
      "right": 6,
      "bottom": 16,
      "glow": 5
    },
    "faderIndex": 2,
    "tintTarget": 32
  }
}
```

---

## tokens/environment.json

```json
{
  "appearance": {
    "default": "steel",
    "followSystem": false,
    "persistPreference": true,
    "allowSwitching": true
  },
  "profiles": {
    "compact": {
      "key": "{primitives.size.compact}",
      "row": 28,
      "hit": 28
    },
    "standard": {
      "key": "{primitives.size.key}",
      "row": "{components.data.row}",
      "hit": 32
    },
    "touch": {
      "key": "{primitives.size.touch}",
      "row": 44,
      "hit": "{primitives.size.touch}"
    }
  },
  "reducedMotion": "{components.reducedMotion}",
  "highContrast": {
    "removeGrain": true,
    "useSystemColors": true,
    "outline": 2
  },
  "icon": {
    "viewBox": 24,
    "size": 17,
    "stroke": 1.7
  },
  "densityUnit": "logical px",
  "shellTint": {
    "default": "blue",
    "choices": [
      "blue",
      "rose",
      "graphite",
      "pearl"
    ],
    "persistPreference": true,
    "allowSwitching": true
  }
}
```

---

## atlas.json

```json
{
  "texture": "assets/skins/skins.png",
  "scale": 2,
  "space": "sRGB",
  "alpha": "straight",
  "columns": 6,
  "cellLogical": [
    160,
    110
  ],
  "origin": "upper-left",
  "key": {
    "states": [
      "rest",
      "down"
    ],
    "baseIndex": {
      "bone": 0,
      "resin": 2,
      "signal": 4,
      "metal": 6,
      "marine": 8,
      "rose": 10,
      "latched": 12,
      "graphite": 14
    },
    "sourceFace": [
      112,
      40
    ],
    "sliceInset": 8,
    "shadowOutsetLTRB": [
      9,
      8,
      9,
      13
    ]
  },
  "dial": {
    "index": 16,
    "source": [
      92,
      92
    ],
    "outset": 5,
    "pointerIncluded": false
  },
  "glass": {
    "index": 17,
    "sourceFace": [
      112,
      52
    ],
    "sliceInset": 8,
    "shadowOutsetLTRB": [
      9,
      8,
      9,
      13
    ]
  },
  "icons": {
    "first": 18,
    "order": "assets/icons/order.json",
    "source": [
      32,
      32
    ],
    "defaultSize": 17,
    "tint": "current foreground"
  },
  "shell": {
    "texture": "assets/skins/shell.png",
    "scale": 2,
    "space": "sRGB",
    "alpha": "straight",
    "origin": "upper-left",
    "columns": 4,
    "cellLogical": [
      160,
      128
    ],
    "vector": {
      "fastener": "assets/hardware/fastener.svg",
      "indent": "assets/hardware/indent.svg",
      "grille": "assets/hardware/grille.svg",
      "grooves": "assets/hardware/grooves.svg"
    },
    "parts": {
      "fastener": {
        "index": 0,
        "size": [
          8,
          8
        ],
        "outset": 4
      },
      "indent": {
        "index": 1,
        "size": [
          42,
          6
        ],
        "outset": 2,
        "inset": 3
      },
      "perforation": {
        "index": 2,
        "size": [
          96,
          18
        ],
        "outset": 2,
        "pitch": 6
      },
      "machining": {
        "index": 3,
        "size": [
          112,
          112
        ],
        "outset": 0
      },
      "thumb": {
        "index": 4,
        "size": [
          16,
          16
        ],
        "outset": 5
      },
      "glass": {
        "index": 5,
        "size": [
          144,
          88
        ],
        "outset": 3,
        "inset": 13
      },
      "slotCompact": {
        "index": 6,
        "size": [
          24,
          5
        ],
        "outset": 2
      },
      "faderGrip": {
        "index": 7,
        "size": [
          20,
          25
        ],
        "outset": 10
      }
    },
    "rows": {
      "steel": {
        "blue": 2,
        "rose": 3,
        "graphite": 4,
        "pearl": 5
      },
      "aluminum": {
        "blue": 6,
        "rose": 7,
        "graphite": 8,
        "pearl": 9
      }
    },
    "variants": {
      "plate": {
        "column": 0,
        "size": [
          144,
          100
        ],
        "outset": 3,
        "inset": 7
      },
      "emphasis": {
        "column": 1,
        "size": [
          144,
          100
        ],
        "outset": 3,
        "inset": 17
      },
      "bezel": {
        "column": 2,
        "size": [
          144,
          100
        ],
        "outset": 3,
        "inset": 23
      },
      "dial": {
        "column": 3,
        "size": [
          82,
          82
        ],
        "outset": 8,
        "pointerIncluded": false
      }
    }
  }
}
```
