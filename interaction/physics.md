# Control mechanics

Targets own interaction. The face and its glyph move. The socket, external legend, focus and neighboring targets stay fixed. Sample the current pose on reversal, start immediate feedback and finish at the correct rest or latched position. Never queue decorative transitions behind rapid edits. Follow the [timing table](../foundations/motion.md).

For a bounded value let u = clamp((value − min) / (max − min), 0, 1). Disable the range and print its fixed value if max ≤ min. Clamp the raw input, round to the nearest step from min, then clamp again. Use integer ticks for decimals. Expose exact endpoints even if the last interval is shorter. Resolve ties toward the larger step.

For a fader set u from (pointerX − left − 10) / (width − 20). Preserve the initial pointer-to-thumb offset during grip drags. For a dial add (deltaX − deltaY) × span / 170 to the original value. Render the pointer at −135° + 270° × u. Keep lighting and fixed ticks still. Show input, number and affected object from one value in one update.
