# Detailed Project Plan

This document outlines the detailed steps to execute the migration of the SV Dettingen/Erms Jugend website to Vite + React + React Router.

## Milestone 1: Project Setup & Backup
- **Objective**: Create the baseline Vite + React project, install dependencies, and move the static files out of the way.
- **Tasks**:
  - Run `npm create vite@latest . -- --template react` (or similar setup via subagent).
  - Install dependencies: `react-router-dom`, `leaflet`, `react-leaflet`, `react-google-recaptcha`, `sweetalert2` (or use matching React wrappers/CDN equivalents).
  - Move legacy `.html` files and old `assets/` to `_legacy_backup/`.
  - Configure `vite.config.js` to ensure proper builds and public assets handling.
- **Verification**: `npm install` and initial development server start checks.

## Milestone 2: Routing & Layout Setup
- **Objective**: Create the layout skeleton with responsive header navigation (with active states), footer, and Router configuration.
- **Tasks**:
  - Implement `src/App.jsx` with routes for all required pages and a 404 fallback page.
  - Implement `src/components/Header.jsx` with active navigation styling matching original.
  - Implement `src/components/Footer.jsx` with dynamic copyright year.
  - Port global CSS from `assets/styles.css` into `src/index.css`.
- **Verification**: Component compilation check and routing tests.

## Milestone 3: Static Pages Porting
- **Objective**: Port content and design of the static pages into React components.
- **Tasks**:
  - Create page components under `src/pages/`:
    - `Home.jsx`
    - `Training.jsx`
    - `UeberUns.jsx`
    - `WarumSchach.jsx`
    - `Datenschutz.jsx`
    - `Impressum.jsx`
  - Port assets (images, PDFs) from backup to `src/assets/` or `public/` as appropriate.
- **Verification**: Check pages content and layout responsiveness.

## Milestone 4: Interactive Features Porting
- **Objective**: Implement Leaflet map, verified contact form, and reCAPTCHA email protection.
- **Tasks**:
  - Create `src/components/LeafletMap.jsx` using `react-leaflet` or vanilla Leaflet to load the map and custom icon.
  - Create `src/components/ContactForm.jsx` with Bootstrap form styles, Google Apps Script POST request handling, SweetAlert popups, and reCAPTCHA verification.
  - Create `src/components/EmailProtection.jsx` which displays the email address only after resolving a reCAPTCHA challenge.
- **Verification**: Verify reCAPTCHA onload callbacks, form submission, and Leaflet rendering.

## Milestone 5: Verification & Production Build
- **Objective**: Clean production build and verify all acceptance criteria.
- **Tasks**:
  - Run `npm run build` to verify there are no compilation errors.
  - Verify all routing paths load correctly, active states are correct, features are functional, and all legacy HTML files are gone from the root.
- **Verification**: Final check-off of Acceptance Criteria.
