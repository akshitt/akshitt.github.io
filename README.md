# akshitt.github.io — App Studio Hub

Zero-build static **Bold Swiss Kinetic Poster** hub uniting all live web apps under `akshitt.github.io` (vanilla HTML/CSS/JS, online-only PWA). Legacy Jekyll personal site is preserved on branch `legacy-site`.

## File Map
- `index.html` — Masthead, hero poster, bento & secondary grids, gear popover, dock, command palette, update toast.
- `styles.css` — Light/Dark tint-slider CSS tokens (`--light-hue`, `--dark-hue`), 22px dot-grid, ambient aura, 3D card & dock styles.
- `app.js` — Declarative `APPS` registry, rAF 3D tilt/sheen, aura cross-fade, live `HEAD` status probes, fuzzy palette, dock, launch ripple, theme/PWA logic.
- `manifest.webmanifest` / `sw.js` — Online-only PWA (network-only SW purges legacy caches, zero data caching).
- `assets/icons/` — `magic-of-ai.png`, `magic-of-ai-title.webp`, `pyq-vault.png`, `ca-vault.png`, `mp-prelims.png`, `cinespace.png`, `up-special-atlas.svg`, `taigatv.png`, `omnicontrol.png`, plus hub PWA icons (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`).
- `.nojekyll` — Serves raw static files directly on GitHub Pages.

## Data / Schema
All app entries live in `APPS` inside `app.js`:
`{ id, index, tier: 'featured'|'secondary', span?, name, subtitle, url, repo, icon?, glyph?, accent, tags[] }`

## Run / Preview (Windows)
```powershell
py -3.11 -m http.server 8765
# Open http://localhost:8765/
```

## Edit Recipes & Gotchas
- **Add/edit an app:** Update `APPS` in `app.js` (featured cards need `icon` + `span-7`/`span-5`; secondary cards use inline SVG `glyph`).
- **Keep UI clean:** Never print keyboard shortcut labels verbatim in HTML/JS UI copy.
- **PWA rule:** Keep `sw.js` strictly network-only (no `cache.addAll` or `cache.put`).
