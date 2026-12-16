# Compose a product

Start with a sentence. “A person changes ___ using ___ and knows it worked when ___.” Put the first blank on the largest surface, the second within direct reach and the third next to the change. If there are several workflows, identify the active one through selection or navigation. A foreground dialog owns the active command while open.

## Pick the work surface

| Main activity | Composition | Where depth earns its place |
| --- | --- | --- |
| Draw, arrange, model or map | Full-bleed canvas, view tools in one edge bank, properties for selected object | Zoom, reset, manipulation mode and a live measurement. World grid follows transforms. |
| Write, code, converse or browse | Continuous paper pane, flat outline or history when needed, local find strip or composer | Send, run, navigation and editor commands. Keep text flat. Preserve external page colors. |
| Sort, compare, schedule or monitor | Table or timeline reaches edges, sticky headings, flat aligned rows, small filter strip | Batch command and filters. Use a glass window only for an actively changing quantity. |
| Inspect photos, play media or mix | Media gets a neutral well. Dock transport and scrubber below. Keep source colors untouched. | Graphite transport, metal grip, timecode and optional channel identities. |
| Configure, authenticate or check out | One reading column up to 560 wide. Align fields and labels. Keep errors beside edits. | Inset fields, independent switches and one commit command. Omit stage, status rail and meter when idle. |
| Read or discover content | Flat paper sections with clear headings and content-led imagery. Limit prose to about 68 characters per line. | One compact action bank at the decision point. Reserve chassis texture for navigation and tools. |

For hybrids, change the central content when the task changes. Retain common navigation and command positions. Never stack all six patterns. Give a single action Signal when it advances the user's work. Read-only screens may have none.

## Geometry in logical units

Start with a 52 high top plate, 16 horizontal insets and 32 high tools centered vertically. Within a bank leave 4 between sockets. Leave 8 between related items and 16 between groups. Align the document title left, frequent local tools together and the primary command at the trailing edge. Place rare actions in a named menu. On a reading screen the plate can be the only visible chrome.

For an editing window of width W and height H, set S to 30 when persistent status is useful, otherwise 0. Set I to 268 when a live inspector earns space, otherwise 0. Main work bounds are (0,52,W−I,H−52−S) in x,y,width,height order. The inspector starts at W−I with 16 padding and 16 between groups. Give it its own scroll when needed. A persistent navigator consumes additional width. Avoid simultaneous side rails if they squeeze the work. At 1280 × 800 with inspector and status the work is 1012 × 718, about 71% of the window. Count the usable document or table viewport including its internal margins. Exclude toolbars and panels.

- At 1040 wide or when labels collide, shorten low-priority tools first. Collapse an inspector to a named drawer before shrinking the work below 60% on desktop. Keep shortcuts and accessible names.
- At 760 or below, prioritize the object, primary verb and recovery. Dock adjustments below the object or in a dismissible sheet. Keep the active selection in view. On touch use 44 × 44 minimum targets and safe-area insets. At 390 wide use 16 gutters, leaving 358 for content before device insets.
- Respect intrinsic size, locale, text scale and right-to-left reading order. Never scale the entire interface to fit. Let long labels wrap and rows grow. Keep physical light direction fixed.

## Secondary surfaces

Use 30 high flat rows, 8 horizontal padding, 1 px faint edge separators and right-aligned numeric columns. Use a 2 px focus-colored leading bar, a check and a 10% focus-color wash on paper for selection. Keyboard focus adds its own outline. Keep row actions discoverable without hover. Reserve error color for recovery and pair it with words.

Menus use paper, 4 corners, 4 inner padding and the same rows. Anchor beside the trigger and constrain to the viewport. Dialogs use a plate heading, a continuous deck with 16 padding and a trailing command bank, maximum width 480 for a short decision. Use a 1 px edge and a black shadow at (2,8), blur 20, alpha .28. Dim the background with black at .26. Contain focus, support Escape where safe and return focus to the trigger. Keep reversible changes local with Undo. Put destructive actions apart from routine ones.

## Acceptance checklist

- Capture identical initial and edited states in both finishes at 1280 × 800 and 960 × 720, plus 390 × 844 for phone layouts. Check 200% text scale, scroll, clipping, overlays and long data.
- Verify 32 high desktop sockets, 28 compact, 2 travel and zero neighbor displacement. At 1× compare silhouettes within one logical pixel. Sample solid base layers before texture. Match colors exactly there. Compare edges, shadows and text separately at final resolution.
- Try the principal task by keyboard alone, then pointer. Press, move outside, release. Confirm zero actions. Activate normally and confirm exactly one. Test switching finish mid-edit, retry on failure and reduced motion.
- Check simultaneous selected and focused states. Try a disabled command. Verify announced names and units, contrast, sound off by default and real progress. Verify the complete result is still available after feedback settles.
