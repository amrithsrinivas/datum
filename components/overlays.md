# Overlays

[Aluminum](../reference/aluminum/overlays@2x.png) · [Steel](../reference/steel/overlays@2x.png) · [Live specimen](../reference/index.html#overlays)

Use the **overlay** groups under components in the resolved finish. Values below are logical units at standard density. Apply [density](../layout/density.md), [states](../interaction/states.md), [timing](../foundations/motion.md) and [accessible operation](../foundations/accessibility.md) to every variant.

**[Shell treatment](../foundations/shell.md)** Inherit the surrounding finish. Keep transient menus, dialogs, prompts and tooltips on quiet opaque surfaces. Preserve focus and selected rows. Use a tinted command well only for a real group. Keep hardware and reflections away from decisions and notices. A temporary appearance preview changes its own subtree and writes neither preference.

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
