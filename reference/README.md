# Reference rendering

Open [index.html](index.html) locally. Use the left navigation or narrow-screen selector to open a family. Every interactive specimen uses local state. The material keys recolor the demonstration. The second row of Preview keys is an inert comparison of states. Sound is optional. The sample audio is a locally synthesized tone.

## Optional CSS implementation

Load css/datum.css. Preserve its sibling tokens.css and the relative paths to fonts and grain in assets. Add the class dt to an ancestor. The generated CSS defaults to Steel. Set data-theme to the restored finish before painting. For a body root with class dt, the optional appearance.js helper reads the generated default and restores a preference. Load it as the first child of body with a unique data-preference attribute, such as data-preference="my-app.theme". On a user command call DatumAppearance.choose with the lowercase finish name. In other hosts use the platform preference API. Scope your own layout classes separately. The host supplies its content, state and accessible control names.

```html
<link rel="stylesheet" href="DatumSpec/reference/css/datum.css">
<div class="dt">
  <div class="deck panel">
    <button type="button" class="key signal"><span>Apply</span></button>
  </div>
</div>
```

The span owns face travel. For a Metal key use metal. Graphite resin uses black, Marine uses blue, Rose uses pink and Bone is the default. State is conveyed by aria-pressed, aria-selected, disabled and focus. Use field, check, switch, slider, dial, display and meter as in the catalog markup. Use --level as a percentage. Optional datum.js supplies relative dial tracking and sound. Call Datum.mount(root) once after initial markup. Dispatch input or sync after changing a dial value in code. Disable repeat on commands and use a single native click handler. Controls added later require initialization of their dial tracking.

The demonstration's catalog.css and catalog.js implement the reference viewer. They do not define an app shell. Native and custom renderers should follow the [paint guide](../PAINT.md) and match measured crops. The illustrated cutaway is enlarged to show construction. It does not specify literal displacement.

## Compare isolated keys

The [Aluminum](states/aluminum/) and [Steel](states/steel/) folders contain isolated 2× socket crops for the six materials and six control variants. Use the full section renders for the focus halo and exterior shadow. [Measured bounds](../verification/visual-checks.md) explain how to compare a port.
