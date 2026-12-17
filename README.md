# The Line Home

Anvitha's interactive study site. GitHub Pages serves the site from the repository root, so keep `index.html` and `sw.js` here.

## Project layout

- `index.html` — app entry point and script/style references
- `sw.js` — service worker and offline app shell
- `scripts/` — app logic, subject content, learning journeys, and sync
- `styles/` — app stylesheet
- `assets/` — photos and app icons
- `PRODUCT.md`, `DESIGN.md` — product and visual design references

When adding or moving a browser-loaded file, update its path in `index.html` or `manifest.webmanifest` as applicable, and include it in the `SHELL` list in `sw.js` so it is available offline.
