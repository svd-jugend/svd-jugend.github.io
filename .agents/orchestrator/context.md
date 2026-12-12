# Project Context

This file maintains the system context, architecture notes, and state information during the migration.

## Current System State
- Root directory contains legacy static `.html` files:
  - `404.html`
  - `datenschutz.html`
  - `impressum.html`
  - `index.html`
  - `kontakt.html`
  - `training.html`
  - `ueber_uns.html`
  - `warumschach.html`
- A legacy `assets` folder with logo, stylesheet, scripts, and downloads.
- No Node.js project or `package.json` exists in the root yet.

## Target Architecture Notes
- **Vite & React**: Standard structure, SPA router.
- **Routing**: `react-router-dom` using HashRouter or BrowserRouter. Since this page might be hosted on GitHub Pages (judging by the repo name `svd-jugend.github.io`), a **HashRouter** or proper routing fallbacks for GitHub Pages is crucial to ensure direct page access works and doesn't return 404 on page reload. Wait, the prompt says:
  "Alle Pfade (/, /training, /ueber_uns, /warumschach, /kontakt, /datenschutz, /impressum) lassen sich direkt ansteuern und laden die korrekten Inhalte."
  If it's GitHub Pages, routing to `/training` directly can return a 404 from GitHub unless HashRouter is used or a fallback `404.html` redirect is set up. Let's make sure the routing is robust or standard React Router is used and works correctly. Let's check how the worker implements it. HashRouter is a solid choice for GitHub Pages, but standard BrowserRouter works if `index.html` is served. Let's let the Explorer analyze and suggest.
- **Styling**: `assets/styles.css` is about 19KB. It uses CSS variables like `--color-primary: #a6292d` (dark red), `--color-secondary: #d4af37` (gold/yellow), etc.
- **Interactive Map**: Leaflet map loaded on contact page centered at `[48.52977, 9.3471]` with custom icon `assets/logo_keintext.png`.
- **Form Integration**:
  - Endpoint: `https://script.google.com/macros/s/AKfycbw0HUgTyVAHoTYpFuQtT_nxdrBnaQ60HOoEi_MOu_T5fOx_JYl59_YwP5Yyz-s7sWi0cA/exec`
  - Form fields: `name`, `email`, `nachricht`
- **reCAPTCHA**:
  - Google reCAPTCHA v2 checkbox.
  - Site key: `6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA`
  - Used for both form submission validation and revealing the contact email.
