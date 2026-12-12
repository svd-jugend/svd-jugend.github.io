# Analysis & Strategy Report: Milestone 1 (Project Setup & Backup)

This report outlines the recommended strategy for initializing the Vite + React app, backing up the legacy website files, and configuring dependencies for the SV Dettingen/Erms Jugend website migration.

---

## 1. Vite + React Initialization Strategy

Running `npm create vite@latest .` directly in the root directory can be problematic because the directory is not empty (contains `.git`, `.agents`, `PROJECT.md`, etc.). Vite will prompt the user to either clear the directory or cancel, which can hang or cause issues in automated/non-interactive shell environments, and carries the risk of deleting important workspace files.

### Recommended Workaround
Initialize the project in a temporary subdirectory and then move the generated files to the root:
1. Initialize Vite in `vite-temp` subdirectory:
   ```powershell
   npm create vite@latest vite-temp -- --template react
   ```
2. Move all generated files and folders from `vite-temp` up to the root directory.
3. Delete the empty `vite-temp` subdirectory.
4. Append Vite's `.gitignore` contents to the root `.gitignore` (or create it if it doesn't exist).

---

## 2. Legacy Backup Strategy

To ensure no legacy code or assets are lost, all existing static HTML files and the `assets/` folder must be moved to `_legacy_backup/` before starting any development.

### Legacy Files to Move
- `404.html`
- `datenschutz.html`
- `impressum.html`
- `index.html`
- `kontakt.html`
- `training.html`
- `ueber_uns.html`
- `warumschach.html`
- `favicon.ico`
- `assets/` (directory)

### PowerShell Commands to Move Legacy Files
```powershell
# Create the backup directory
New-Item -ItemType Directory -Force -Path _legacy_backup

# Move individual static HTML files
Move-Item -Path 404.html, datenschutz.html, impressum.html, index.html, kontakt.html, training.html, ueber_uns.html, warumschach.html -Destination _legacy_backup

# Move the legacy favicon
Move-Item -Path favicon.ico -Destination _legacy_backup

# Move the entire legacy assets directory
Move-Item -Path assets -Destination _legacy_backup
```

---

## 3. Dependency & Package Configuration

### Required Packages
The project requires several packages to reproduce the legacy features (routing, mapping, validated contact form, reCAPTCHA, and popups).

| Package | Purpose | Installation Command |
|---|---|---|
| `react-router-dom` | Client-side routing for multi-page behavior | `npm install react-router-dom` |
| `leaflet` | Mapping library to display the training location | `npm install leaflet` |
| `react-leaflet` | React wrapper components for Leaflet | `npm install react-leaflet` |
| `react-google-recaptcha` | React component for Google reCAPTCHA v2 | `npm install react-google-recaptcha` |
| `sweetalert2` | Modern, responsive popup dialogues for contact form submission feedback | `npm install sweetalert2` |
| `bootstrap` | Bootstrap CSS classes for form styling and grid layouts | `npm install bootstrap` |

### Special Configuration & Setup Details

1. **Routing Setup (GitHub Pages Compatibility)**
   - The repository name `svd-jugend.github.io` indicates it will be hosted on GitHub Pages.
   - **Recommendation**: Use `HashRouter` instead of `BrowserRouter` in `src/App.jsx`. Under `BrowserRouter`, direct navigation to routes (e.g., `/training`) or refreshing the page will cause a GitHub Pages 404 server error. `HashRouter` uses hash-based URLs (e.g. `/#/training`), which are parsed client-side and avoid server-side routing issues.
   - Alternatively, if `BrowserRouter` is preferred, a fallback `404.html` SPA redirect trick must be set up. `HashRouter` is the simplest, most robust option for standard GitHub Pages hosting.

2. **Leaflet Map Integration & Styles**
   - Leaflet requires its CSS stylesheet to be imported. If omitted, map tiles will render misaligned or disjointed.
   - **Recommendation**: Import the Leaflet CSS file in the map component or `src/main.jsx`:
     ```javascript
     import 'leaflet/dist/leaflet.css';
     ```
   - In `Kontakt.html`, a custom marker icon (`assets/logo_keintext.png`) is used. Ensure the custom icon is copied from `_legacy_backup/assets/logo_keintext.png` to the new project structure. We recommend importing it in the map component or loading it from the `public/` directory (e.g., `public/logo_keintext.png`).

3. **Bootstrap CSS Integration**
   - The original contact form utilizes Bootstrap v4 utility and form classes (e.g., `form-control`, `form-group`, `btn-block`).
   - **Recommendation**: Install `bootstrap` package and import its stylesheet in `src/main.jsx` to support these styling classes natively without loading external CSS from CDNs:
     ```javascript
     import 'bootstrap/dist/css/bootstrap.min.css';
     ```

4. **HTML Head Metadata & Google Fonts**
   - The default Vite template creates a basic `<head>` in `index.html`.
   - **Recommendation**: Merge the legacy head details into `index.html`:
     - Keep the viewport and charset meta tags.
     - Add the Google Fonts preconnect and font stylesheet links:
       ```html
       <link rel="preconnect" href="https://fonts.googleapis.com" />
       <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
       <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" />
       ```
     - Copy `favicon.ico` from the legacy backup to `public/` directory and update the link tag in `index.html`:
       ```html
       <link rel="icon" href="/favicon.ico" type="image/x-icon">
       ```

5. **`package.json` Scripts & Config**
   - Standard scripts generated by Vite:
     ```json
     "scripts": {
       "dev": "vite",
       "build": "vite build",
       "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
       "preview": "vite preview"
     }
     ```
   - No special configuration is required for `vite.config.js` unless custom path aliases are preferred.

---

## 4. Step-by-Step Checklist for the Worker

The following checklist should be executed sequentially by the implementing worker:

### Step 1: Backup Legacy Files
- [ ] Create `_legacy_backup/` directory.
- [ ] Move `index.html`, `training.html`, `ueber_uns.html`, `warumschach.html`, `kontakt.html`, `datenschutz.html`, `impressum.html`, `404.html`, and `favicon.ico` to `_legacy_backup/`.
- [ ] Move `assets/` directory to `_legacy_backup/`.
- [ ] Verify that the root directory is clean and contains only `.git/`, `.agents/`, `PROJECT.md`, `README.md`, and `_legacy_backup/`.

### Step 2: Initialize Vite + React Application
- [ ] Run `npm create vite@latest vite-temp -- --template react` in the root folder.
- [ ] Move all files from `vite-temp/` to the root directory (including `.gitignore`, `package.json`, `vite.config.js`, `index.html`, `src/`, `public/`).
- [ ] Delete the empty `vite-temp/` folder.
- [ ] Append the contents of the generated `.gitignore` to the root `.gitignore` (if one exists, otherwise keep the moved `.gitignore`).

### Step 3: Install Required Dependencies
- [ ] Run `npm install` to install core Vite + React dependencies.
- [ ] Run `npm install react-router-dom leaflet react-leaflet react-google-recaptcha sweetalert2 bootstrap` to install feature dependencies.
- [ ] Verify that all dependencies are recorded in `package.json`.

### Step 4: Configure entry HTML & Assets
- [ ] Copy the legacy `favicon.ico` from `_legacy_backup/` to the new `public/` directory.
- [ ] Open the new root `index.html` and:
  - [ ] Set `<title>SV Dettingen/Erms Jugend</title>`.
  - [ ] Add the Google Fonts links in the `<head>`.
  - [ ] Update the favicon link tag to `<link rel="icon" href="/favicon.ico" type="image/x-icon">`.
- [ ] Verify the `<div id="root"></div>` is intact and points to `/src/main.jsx`.

### Step 5: Configure Entry Imports
- [ ] Open `src/main.jsx` and add the following imports at the top:
  ```javascript
  import 'bootstrap/dist/css/bootstrap.min.css';
  import 'leaflet/dist/leaflet.css';
  ```

### Step 6: Initial Build & Launch Verification
- [ ] Start the local development server: `npm run dev`.
- [ ] Access the local URL (usually `http://localhost:5173`) in a browser and verify that the default Vite + React welcome page displays without errors.
- [ ] Run a test production build: `npm run build`.
- [ ] Verify that the build succeeds and generates a `dist/` directory with no errors.
