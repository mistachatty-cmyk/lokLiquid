# lok-fluid embed

`mountFluid(hostElement, options)` puts a LokFluid canvas behind any element.

- Autoplay ambient motion, no wiring needed. `interactive: true` adds pointer strokes.
- Pauses off screen and when the tab is hidden. Prefers-reduced-motion gives one still frame, no loop.
- Theme: set `--lok-fluid-1`, `--lok-fluid-2`, `--lok-fluid-3` (hex) on the host.
- No WebGL2: plain gradient fallback. A WebGPU path is a later addition; nothing is removed.
- No sound. Canvas is aria-hidden. Same seed gives the same look.

Status 2026-12-14: written and syntax-checked only. Not yet run in a real browser or on a phone; check frame time and the still frame before it goes in the component library.
Next: UMD/ESM build step, five presets named, docs demo page, then a catalog entry in Lok Motion.
