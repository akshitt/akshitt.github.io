# akshitt.github.io — Magic of AI (Royal Heritage Hub)

Zero-build static **Royal Heritage + Swiss Kinetic Poster** hub uniting all live apps under `akshitt.github.io` (vanilla HTML/CSS/JS, online-only PWA). Legacy Jekyll personal site lives on branch `legacy-site`.

## File Map
- `index.html` — Masthead, rotating mandala corners, category filter bar, flagship & secondary grids, gear popover, dock, command palette, app spotlight modal, scroll-to-top pill.
- `styles.css` — Dark Twilight + Gold default, Jaipur Warm Saffron-Cream Light mode (`#FDF1E4`), brass double-line borders, gold-foil shimmer, filter & spotlight styles.
- `app.js` — Declarative `APPS` registry (`11` apps incl. `AI 2026 Keynote`), `CATEGORIES` filter engine, Spotlight modal, 3D tilt, aura cross-fade, live `HEAD` probes, command palette, dock, PWA logic.
- `ai-2026/index.html` — Standalone self-contained **AI 2026 Family Keynote** (`613 KB`, live at `https://akshitt.github.io/ai-2026/`).
- `assets/icons/` — App icons incl. `ai-2026.png` (`256×256` Jaipur lotus jewel emblem).
- `manifest.webmanifest` / `sw.js` — Online-only PWA (network-only SW, zero data caching).

## Run / Preview (Windows)
```powershell
py -3.11 -m http.server 8765
# Open http://localhost:8765/
```

## Edit Recipes & Gotchas
- **Add/edit an app:** Update `APPS` & `APP_CAT_MAP` in `app.js` (`'exams' | 'media' | 'tools' | 'decks'`).
- **Keep UI clean:** Never print keyboard shortcut labels verbatim in HTML/JS UI copy.
- **PWA rule:** Keep `sw.js` strictly network-only (no `cache.addAll` or `cache.put`).
