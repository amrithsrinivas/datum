# Reference rendering

Open [index.html](index.html) locally. The [assembly](index.html#assembly) is a working 2D elevation. Move Stroke, run and pause the actuator, set Velocity, then change the housing material. Use the adjacent finish and tint controls above. The housing, drawing and chosen settings have independent state. Reset affects only the model. Inspect [material layers](index.html#materials) and [application patterns](index.html#contexts) for a comparison with a reader and a touch checklist.

Use the left navigation or narrow-screen selector to open a family. Every interactive specimen uses local state. The material keys recolor the demonstration. The second row of Preview keys is an inert comparison of states. Sound is optional. The sample audio is a locally synthesized tone.

## Optional CSS implementation

Load css/datum.css. Preserve its sibling tokens.css and the relative paths to fonts and grain in assets. Add the class dt to an ancestor. The generated CSS defaults to Steel and Blue. Set data-theme and data-tint on the same dt root before painting. Use both attributes on an independent nested dt root to preview another palette without saving. For a body root with class dt, the optional appearance.js helper reads the generated default and restores a preference. Load it as the first child of body with a unique data-preference attribute, such as data-preference="my-app.theme". Preserve the existing key for the finish. The tint uses that key with .tint appended. Read DatumAppearance.current and DatumAppearance.tint for the restored identifiers. On an explicit user command call DatumAppearance.choose or DatumAppearance.chooseTint with a lowercase identifier. Synchronize the accessible selected state and label with each setting. In other hosts use the platform preference API. Scope your own layout classes separately. The host supplies its content, state and accessible control names.

```html
<link rel="stylesheet" href="DatumSpec/reference/css/datum.css">
<div class="dt">
  <div class="deck panel">
    <button type="button" class="key signal"><span>Apply</span></button>
  </div>
</div>
```

The span owns face travel. For a Metal key use metal. Graphite resin uses black, Marine uses blue, Rose uses pink and Bone is the default. State is conveyed by aria-pressed, aria-selected, disabled and focus. Use field, check, switch, slider, dial, display and meter as in the catalog markup. Use --level as a percentage. Optional datum.js supplies relative dial tracking and sound. Call Datum.mount(root) once after initial markup. Dispatch input or sync after changing a dial value in code. Disable repeat on commands and use a single native click handler. Controls added later require initialization of their dial tracking.

### Structural layers

Use shell-rail on a persistent tool edge and shell-bank on a small well. Group fitted plates inside enclosure. Add emphasis to one at most. A shell-label gives wrapped text a protected backing. The optional hardware classes fastener, indent, indent short, perforation and machining are decorative. Mark them aria-hidden. Use a key swatch with --sample, an accessible name, aria-pressed and an adjacent selected name. Keep the actual control separate from its ornamental layers.

```html
<div class="dt" data-theme="steel" data-tint="blue">
  <div class="enclosure">
    <div class="fitted emphasis">
      <div class="bezel" id="measurement">
        <div class="display optical">
          <label for="position">Position in mm</label>
          <output class="readout" for="position" aria-live="off">64</output>
          <div class="meter" aria-hidden="true"></div>
        </div>
        <div class="light-strip" aria-hidden="true"></div>
      </div>
      <input id="position" class="slider" type="range" min="0" max="100" value="64">
    </div>
  </div>
</div>
```

Load datum.js, then connect the model and call this on initial render and each subsequent update. For a nonzero minimum pass the distance above it and the interval length. Pass null for unavailable measurements and update the text to the actual stage.

```js
const windowPart = document.querySelector('#measurement');
const position = document.querySelector('#position');
function renderPosition() {
  windowPart.querySelector('output').value = position.value;
  Datum.level(windowPart, position.valueAsNumber, Number(position.max));
}
position.addEventListener('input', renderPosition);
renderPosition();
```

The demonstration's assembly.js, catalog.css and catalog.js implement the reference viewer. They do not define an app shell. Native and custom renderers should follow the [paint guide](../PAINT.md) and match measured crops. The illustrated cutaway is enlarged to show construction. It does not specify literal displacement.

## Compare registered parts

The [enclosure crops](shell/) cover each finish and tint at 1× and 2×. Use [the same logical bounds](shell/bounds.json) for all. See [paint](../PAINT.md) for the transparent atlas fallback.

## Compare isolated keys

The [Aluminum](states/aluminum/) and [Steel](states/steel/) folders contain isolated 2× socket crops for the six materials and six control variants. Use the full section renders for the focus halo and exterior shadow. [Measured bounds](../verification/visual-checks.md) explain how to compare a port.
