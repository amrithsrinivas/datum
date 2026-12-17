# Text and numeric entry

[Aluminum](../reference/aluminum/inputs@2x.png) · [Steel](../reference/steel/inputs@2x.png) · [Live specimen](../reference/index.html#inputs)

Use the **field** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](../layout/density.md), [states](../interaction/states.md), [timing](../foundations/motion.md) and [accessible operation](../foundations/accessibility.md) to every variant.

**[Shell treatment](../foundations/shell.md)** Keep related fields on paper or a neutral plate. One persistent action bank can carry the shell tint. Preserve caret, selection, composing text, validation and focus while changing either appearance setting. Place units on an opaque backing and exclude hardware from editable areas, drop targets and error lines.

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
