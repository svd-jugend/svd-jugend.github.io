# Project: SV Dettingen/Erms Jugend Website React Conversion

## Architecture
We are converting a static HTML/CSS site into a modern Vite + React + React Router single page application.

- **Frontend Framework**: Vite + React
- **Routing**: React Router DOM (`/`, `/training`, `/ueber_uns`, `/warumschach`, `/kontakt`, `/datenschutz`, `/impressum`)
- **Key Modules**:
  - `Layout`: Custom navigation bar with dynamic active-link status and footer.
  - `LeafletMap`: React component utilizing Leaflet to display the training location.
  - `ContactForm`: A validated contact form integrated with Google reCAPTCHA v2 and communicating with the existing Google Apps Script endpoint.
  - `EmailProtection`: Component hiding the email address until reCAPTCHA is verified.

## Code Layout
- `src/`
  - `main.jsx` — Entry point
  - `App.jsx` — Router setup and root component
  - `index.css` — Global CSS styles
  - `components/` — Shared UI elements
    - `Header.jsx` — Navigation bar
    - `Footer.jsx` — Footer with dynamic copyright year
    - `LeafletMap.jsx` — Contact page map
    - `ContactForm.jsx` — Contact form with reCAPTCHA
    - `EmailProtection.jsx` — Email protection with reCAPTCHA
  - `pages/` — Page components
    - `Home.jsx`
    - `Training.jsx`
    - `UeberUns.jsx`
    - `WarumSchach.jsx`
    - `Kontakt.jsx`
    - `Datenschutz.jsx`
    - `Impressum.jsx`
    - `NotFound.jsx`
  - `assets/` — Images, QR codes, icons, downloads

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | Setup & Backup | Initialize Vite/React, configure package.json/dependencies, move old HTML/CSS to `_legacy_backup/` | None | DONE |
| 2 | Component & Route Setup | Set up React Router, Navbar, Footer, global CSS, and page stubs | M1 | DONE |
| 3 | Static Pages Port | Migrate content from HTML files for Home, Training, Über Uns, Warum Schach, Impressum, Datenschutz | M2 | DONE |
| 4 | Interactive Features Port | Port Leaflet map, ContactForm, Google Apps Script integration, and reCAPTCHA email protection | M3 | DONE |
| 5 | Verification & Build | Verify responsive design, reCAPTCHA, and ensure `npm run build` runs clean | M4 | DONE |

## Interface Contracts
### `ContactForm` ↔ Google Apps Script
- Method: `POST`
- Content-Type: `multipart/form-data` or `application/json`
- Fields: `name`, `email`, `nachricht`
- Endpoint: `https://script.google.com/macros/s/AKfycbw0HUgTyVAHoTYpFuQtT_nxdrBnaQ60HOoEi_MOu_T5fOx_JYl59_YwP5Yyz-s7sWi0cA/exec`

### `EmailProtection` & `ContactForm` ↔ Google reCAPTCHA v2
- Site Key: `6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA`
