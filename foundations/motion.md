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
