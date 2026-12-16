# Datum

**A shared industrial design language for software.** Give a user the same tactile controls, materials and feedback wherever they work. Compose each screen around the task at hand.

[Open the offline catalog](reference/index.html) · [Design contract](DESIGN.md) · [Agent instructions](AGENTS.md) · [Task prompts](PROMPTS.md) · [Release notes](CHANGELOG.md)

| Aluminum | Steel |
| --- | --- |
| [![Light chassis and physical controls](reference/Aluminum.png)](reference/Aluminum.png) | [![Dark chassis and physical controls](reference/Steel.png)](reference/Steel.png) |

**Steel is the first-launch finish.** Restore a saved Steel or Aluminum choice before the first visible frame and remember explicit changes per app and user. The [appearance token](tokens/environment.json) controls the fallback independently of system appearance.

## Quick start

1. Check out Datum in your project, preferably at `DatumSpec/`. Choose one method below. The checkout is self-contained. No package install, application framework or running service is required.
2. Add the short instruction below to the host’s existing root instructions. A nested agent file may apply only inside its own directory. Keep any existing project instructions.
3. Open **reference/index.html** locally in a browser. Hold Start to seat the key, try a material, change finish and explore a component family. The catalog works directly from disk. On a Git hosting site, follow the PNG links or open the checked-out HTML locally.
4. Pick a [task prompt](PROMPTS.md). In an existing app start with the main workflow and shared primitives. In a new one identify the work surface and primary action before choosing tools. Verify both finishes, keyboard and touch where applicable.

### Pinned submodule

From a Git project's root, set `DATUM_URL` to the repository's clone URL. A developer on the same machine can also use a local clone path. For team use, choose a URL every teammate and build environment can access.

```sh
git submodule add "$DATUM_URL" DatumSpec
git -C DatumSpec checkout v2.1.0
git add .gitmodules DatumSpec
git commit -m "Pin Datum 2.1.0"
```

For a trusted local repository only, Git may restrict file-based submodule transfers. In that case use the following in place of the first command. It changes the setting for that invocation only. Keep local absolute paths out of shared projects.

```sh
git -c protocol.file.allow=always submodule add "$DATUM_URL" DatumSpec
```

When joining an existing project with this dependency already declared, run `git submodule update --init --recursive` after cloning or pulling. The parent project records a specific commit. The project can build offline once it has that checkout and its other dependencies.

### Standalone clone

For a non-Git project or a locally managed dependency, run the following from the project directory. A local filesystem path works directly as DATUM_URL. If the host is a Git repository and you choose this approach, ignore the nested checkout in the host and document its required version.

```sh
git clone --branch v2.1.0 "$DATUM_URL" DatumSpec
```

### Activate for coding agents

Append this to the project's root AGENTS.md or equivalent. Adjust the relative path if you renamed the checkout.

> This project uses Datum. Before designing, implementing or modifying any frontend, read DatumSpec/AGENTS.md and apply it across the host project. Start in Steel unless a valid saved preference exists. Remember explicit finish changes. Preserve the project’s technology and architecture. Follow Datum’s materials, tokens, component definitions, interaction physics and layout principles. Verify the result in both finishes against the supplied visual references.

## Choose a reading path

| You are | Start here | Then |
| --- | --- | --- |
| Designing a product | [Design contract](DESIGN.md) → [Principles](foundations/principles.md) | [Workspaces](layout/workspaces.md) → [Composition](layout/composition.md) → [Components](#component-index) |
| Implementing a theme | [Token guide](tokens/README.md) → [Resolved JSON](tokens/resolved.json) | [Paint](PAINT.md) → [Reference CSS](reference/css/datum.css) → [Checks](verification/acceptance.md) |
| Using a coding agent | [Instructions](AGENTS.md) → [Task prompts](PROMPTS.md) | Give it access to this checkout. For text-only transfer use [the complete guide](DATUM-COMPLETE.md) and supply local assets separately. |
| Maintaining Datum | [Maintenance](tools/README.md) | [Visual checks](verification/visual-checks.md) → [Release notes](CHANGELOG.md) |

## Repository map

| Directory | Contents |
| --- | --- |
| [foundations](foundations/) | Color, light, materials, geometry, lettering, motion, accessibility and icons |
| [layout](layout/) | Workspace choice, composition, responsive rules, density and structural patterns |
| [components](components/) | Twelve families with anatomy, behavior and matched images |
| [interaction](interaction/) | Gesture ownership, input math, state transitions and recovery |
| [tokens](tokens/) | Authoring sources, schema, resolved JSON and flat CSV |
| [reference](reference/) | Offline interactive catalog, optional scoped CSS, reference renders, states and crop coordinates |
| [assets](assets/) | Fonts, SVG symbols, repeating texture and optional 2× skin atlas |
| [licenses](licenses/) | Font distribution notices |
| [prompts](prompts/) | Six ready-to-paste tasks |
| [verification](verification/) | Behavioral fixtures, visual checks and acceptance guidance |
| [tools](tools/) | Maintenance-only generation and test tools |

## Component index

| Commands and input | Structure and content | Communication |
| --- | --- | --- |
| [Actions](components/actions.md) | [Navigation](components/navigation.md) | [Feedback](components/feedback.md) |
| [Selection](components/selection.md) | [Data](components/data.md) | [Overlays](components/overlays.md) |
| [Adjustment](components/adjustment.md) | [Organization](components/organization.md) | [Visualization](components/visualization.md) |
| [Inputs](components/inputs.md) | [Content](components/content.md) | [System states](components/system-states.md) |

## Integrate with any renderer

Read the active finish from [resolved.json](tokens/resolved.json). Map the semantic roles into your existing theme mechanism once. Use your platform's controls, accessibility and input events with custom material painting where practical. The [painting instructions](PAINT.md) describe the layer math. The [atlas](atlas.json) supports renderers with limited paint effects. For stylesheets, see [CSS usage](reference/README.md). Keep product-specific extensions in your project, for example a named chart series or an application-specific inspector width.

Ship only the assets used by your product and retain the appropriate [Inter](licenses/Inter.txt) and [Plex](licenses/Plex.txt) notices. Exclude reference images, the catalog, maintenance tools and instructions from application bundles unless explicitly needed.

## Update and roll back

Keep the checkout clean. Fetch tags with `git -C DatumSpec fetch --tags`, read the target release notes and set `DATUM_TAG` to the chosen release. Review and test the change in the host project.

```sh
git -C DatumSpec checkout "$DATUM_TAG"
git -C DatumSpec describe --tags --always
```

For a submodule commit the updated pointer with `git add DatumSpec` and `git commit -m "Update Datum pin"`. To discard an uncommitted pointer update in a clean checkout, run `git submodule update --init -- DatumSpec`. To roll back an already committed version, check out the prior tag, restore compatible host bindings and commit the prior pointer. Standalone clones use the same tag checkout without a parent commit.

**Release policy** Patch versions correct compatible behavior or documentation. Minor releases add compatible capabilities. Major releases may change token paths or shared appearance. Read the [migration notes](CHANGELOG.md) before crossing a major version.
