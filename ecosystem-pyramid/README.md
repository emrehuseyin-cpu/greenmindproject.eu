# GreenMind Ecosystem Pyramid (Learning Tool 3)

Interactive Erasmus+ KA210-ADU learning tool for **GreenMind: Philosophical Approaches to Sustainability** (Project no. `2025-1-DE02-KA210-ADU-000364296`).

Shows how six human pressures and five protective actions ripple through three European ecosystems:
- **Forest · Germany** (Central European beech and oak forest)
- **Ocean · Madeira** (Atlantic waters around Madeira)
- **Steppe and wetland · Türkiye** (Anatolian steppe and wetland, as around Eskişehir)

## How to open & host
- **Offline:** Double-click `index.html` in any modern browser — no build step, server or internet connection required (Google Fonts gracefully fall back to system serif/sans-serif offline).
- **Hosted (GitHub Pages / Netlify / cPanel):** Upload the `ecosystem-pyramid/` folder (containing `index.html` and `assets/`).
- **Partner logos:** Placed in `assets/` as `gyu.png` (GreenYOUnion e.V.), `ram.png` (Associação Ramifica) and `mda.png` (Modern Gelişim Derneği).

## How to edit species, pressures or scenarios
All data lives in plain JavaScript arrays right at the top of the `<script>` tag in `index.html`:
- `PRESSURES` — names, descriptions, thinkers, works and discussion questions
- `ACTIONS` — protective action reduction percentages and producer bonuses
- `ECOSYSTEMS` — species lists, trophic levels (`0` producers to `3` top predators), 6-value sensitivity arrays `[pest, hab, clim, harv, poll, inv]`, diets, predators, facts and decomposers
- `SCENARIOS` — preset pressure vectors and active actions
