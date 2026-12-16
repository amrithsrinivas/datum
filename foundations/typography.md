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
