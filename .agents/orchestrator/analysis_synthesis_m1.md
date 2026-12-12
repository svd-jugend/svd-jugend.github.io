# Synthesis Report: Milestone 1 (Project Setup & Backup)

This report synthesizes the recommendations from the 3 Explorer subagents for Milestone 1.

## Consensus Findings
- **Vite Scaffolding Workaround**: All three explorers agree that running `npm create vite@latest .` directly in the root is dangerous/blocked because the directory is non-empty. They all recommend scaffolding Vite in a temporary directory (e.g., `temp-vite` or `vite-temp`) and then moving the generated files to the root, followed by deleting the temp directory.
- **Legacy Backup**: All existing `.html` files, `favicon.ico`, and the `assets/` directory must be moved to a `_legacy_backup/` directory.
- **Dependencies**: The required dependencies are identical across all reports:
  - `react-router-dom`
  - `leaflet`
  - `react-leaflet`
  - `react-google-recaptcha`
  - `sweetalert2`
  - `bootstrap`
- **Routing**: Use `HashRouter` to avoid direct link 404 errors on GitHub Pages.
- **Vite config base**: The repository is the root domain `svd-jugend.github.io`, so `base: '/'` is standard.

## Resolved Conflicts / Unique Findings
- **Style Import Order (Explorer 3)**: Explorer 3 pointed out that style cascading is important. We should import `bootstrap/dist/css/bootstrap.min.css` first, followed by Leaflet CSS, and finally the custom `index.css` to ensure our overrides are correctly applied.
- **Asset Separation (Explorer 3)**: Explorer 3 suggested placing static download files (like PDFs) under `public/` (e.g., `public/assets/downloads/`) to preserve direct download links, whereas images can go to `src/assets/`. This is a very good suggestion to avoid breaking download link paths.

## Final Plan of Action for Worker
1. Create `_legacy_backup/`.
2. Move legacy HTML files (`index.html`, `training.html`, `ueber_uns.html`, `warumschach.html`, `kontakt.html`, `datenschutz.html`, `impressum.html`, `404.html`), `favicon.ico`, and `assets/` directory to `_legacy_backup/`.
3. Scaffolding:
   - Create a temporary folder `temp-vite-app`.
   - Run `npm create vite@latest temp-vite-app -- --template react`.
   - Move all files from `temp-vite-app/` up to root.
   - Delete `temp-vite-app/`.
4. Install packages:
   - `npm install`
   - `npm install react-router-dom leaflet react-leaflet react-google-recaptcha sweetalert2 bootstrap`
5. Configure entry `index.html`:
   - Copy `favicon.ico` from legacy backup to `public/`.
   - Set title and add Google Fonts tags.
   - Set up root div.
6. Configure `src/main.jsx`:
   - Add CSS imports in priority order (Bootstrap CSS, Leaflet CSS, custom CSS).
7. Run `npm run build` to verify compilation.
