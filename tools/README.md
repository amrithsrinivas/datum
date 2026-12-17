# Maintain the reference

Consumers can skip these tools. Run commands from the repository root. For maintenance use Python 3.10+ with jsonschema 4.18+ and Pillow, and Node 20+ with Playwright and a locally installed Chrome. Install development dependencies in an isolated environment. Use CHROME_CHANNEL to select another installed channel. The actual catalog runs offline without these packages.

```sh
python3 tools/build.py --write
node tools/catalog.cjs --capture
python3 tools/build.py --write
python3 tools/build.py
python3 tools/test.py
node tools/catalog.cjs
```

The first build updates generated values. Re-capture only after reviewing intended changes. The second build updates file checksums. The read-only build compares every generated artifact and checks the manifest. The browser test exercises local file loading, measurement, activation, cancellation and theme changes across both finishes. The capture pass also writes the transparent 2× shell atlas, eight 1× and 2× enclosure pairs, common bounds, the assembly, material layers and application patterns. The normal pass checks every pair, rendered contrast beneath instrument labels, linked measurements, preference failures, forced colors and the original key regression crops. Compare captures on the same OS and browser build. Native media controls and font rasterization can vary. Keep the original material sheets unchanged until an intentional visual revision.

Read the source files from tokens/ using their filename stems as the seven top-level keys. Update the schema alongside any new properties. Revise the matching component chapter and catalog example together. The manifest records SHA-256 checksums of distributed files excluding itself, hidden files, installed packages and caches. Use a clean checkout for release validation.

Before tagging a release, update VERSION, release notes, catalog and onboarding version labels. Re-run the suite, review the diff, commit and tag the same version with a leading v. Verify a clean clone and a submodule checkout. Publish only to the intended Git remote with explicit authorization.
