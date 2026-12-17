# The design decisions

Build the smallest instrument that supports the job. Start with the work at full size. Add one narrow strip for frequent actions and one inspector only if there are live parameters. Every raised part spends attention. Give depth to controls that people can actually move.

The signature interaction is a **closed loop**. When the operator moves a fader, the thumb moves under the pointer, the nearby display reports position, and the part moves by the same amount. When a process takes over, the instrument tracks that process. Moving the fader again takes manual control. Preserve that relationship in every product.

## How much depth?

| Level | Use | Visual cue |
| --- | --- | --- |
| 0 | Words, numbers, media, table rows | Flat content, aligned edges |
| 1 | Deck, rail, chassis | One continuous material, a rail fade or [fitted plates](shell.md) in a shared bed |
| 2 | Field, track, socket, glass | Recess and inset shadow, localized sheen on optical glass |
| 3 | Pressable command or switch thumb | Edge glint, wall, contact shadow |
| 4 | Tunable instrument | Visible grip or ticks and direct manipulation |

Most pixels belong to levels 0 and 1. A blank rectangle with shadow implies an action. Remove the shadow if no action follows. When every tool looks primary, keep Signal on the next consequential step and return adjacent keys to Bone or Metal. Enduring destructive actions use a separate confirmation with precise words.

## Decide a new case

Identify the gesture and the information that must remain visible. A color picker, for example, pairs a flat continuous color field with a grip, inset numeric entries and a single Apply key when preview is reversible. A content tile stays flat even when selectable. Only the controls inside it need key travel. Record new domain semantics under the host’s namespace.
