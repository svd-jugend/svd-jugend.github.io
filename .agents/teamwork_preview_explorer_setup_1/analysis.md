# Milestone 1: Project Setup & Backup — Analysis & Strategy

This document provides a detailed, step-by-step technical plan to execute Milestone 1: Project Setup & Backup for the SV Dettingen/Erms Jugend Website React Conversion.

---

## 1. Safe Vite + React Initialization Strategy
### The Challenge of Existing Files
The root folder `c:/Users/timwi/Documents/Github/svd-jugend.github.io` is currently not empty. It contains:
- Git metadata (`.git/`)
- Agent working directories (`.agents/`)
- Project tracking documents (`PROJECT.md`, `README.md`)
- Legacy static files (`index.html`, `kontakt.html`, etc.)

Running `npm create vite@latest .` directly in the root directory is dangerous because the Vite CLI will detect a non-empty directory and prompt to clear it or overwrite files. If a worker mistakenly agrees to clear the directory, the `.git/` history and `.agents/` progress will be permanently deleted.

### Proposed Solution: Scaffolding in a Temporary Directory
To ensure maximum safety, the Vite app must be scaffolded in a temporary sub-directory and then relocated to the root.

#### Step-by-Step Command Sequence:
1. Create a temporary folder and scaffold the Vite + React (JavaScript) project:
   ```powershell
   npm create vite@latest temp-vite-app -- --template react
   ```
2. Move only the scaffolded project files from `temp-vite-app/` up to the root folder:
   - `package.json`
   - `vite.config.js`
   - `index.html` (the newly generated Vite entry-point HTML)
   - `eslint.config.js` (if generated)
   - `src/` directory (containing `main.jsx`, `App.jsx`, `index.css`, and Vite assets)
3. Delete the temporary directory `temp-vite-app/`.
4. Run `npm install` at the root directory to generate the local `node_modules` and `package-lock.json`.

---

## 2. Legacy Backup Strategy
To prevent any loss of content or history, all legacy static site files and assets must be moved to a dedicated backup folder `_legacy_backup/` at the repository root *before* moving the Vite template files up.

### List of Files to Backup:
- `assets/` (the entire directory containing images, CSS, JS, and PDFs)
- `index.html` (legacy start page)
- `training.html`
- `ueber_uns.html`
- `warumschach.html`
- `kontakt.html`
- `datenschutz.html`
- `impressum.html`
- `404.html`
- `favicon.ico`

### PowerShell Script for Backup Execution:
The following commands should be executed in order:
```powershell
# 1. Create the backup directory
New-Item -ItemType Directory -Force -Path "_legacy_backup"

# 2. Move HTML files (excluding any newly created/scaffolded ones)
Move-Item -Path "404.html", "datenschutz.html", "impressum.html", "index.html", "kontakt.html", "training.html", "ueber_uns.html", "warumschach.html" -Destination "_legacy_backup"

# 3. Move the legacy assets folder
Move-Item -Path "assets" -Destination "_legacy_backup"

# 4. Move the favicon
Move-Item -Path "favicon.ico" -Destination "_legacy_backup"
```
*Note: Doing this step first ensures that the root is clear of name conflicts with the new Vite setup (especially `index.html` and `assets/`).*

---

## 3. Package Configuration (`package.json`)
The application requires several key libraries to support the interactive features (routing, mapping, forms, popups, reCAPTCHA).

### Required Dependencies
These packages must be added to the project:

1. **`react-router-dom`** (v6) — Single page routing.
2. **`leaflet`** & **`react-leaflet`** — Map engine and its React components.
3. **`react-google-recaptcha`** — Google reCAPTCHA v2 React wrapper.
4. **`sweetalert2`** — Modern popup alerts for form success/error states.
5. **`bootstrap`** (v4 or v5) — CSS only, to support the contact form classes used in the original layout.

### Commands to Install Dependencies:
```powershell
# Install routing, leaflet, recaptcha, sweetalert, and bootstrap
npm install react-router-dom leaflet react-leaflet react-google-recaptcha sweetalert2 bootstrap
```

### Proposed `package.json` Dependencies block:
Once installed, the dependencies block in `package.json` should resemble:
```json
  "dependencies": {
    "bootstrap": "^4.6.2",
    "leaflet": "^1.9.4",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-google-recaptcha": "^3.1.0",
    "react-leaflet": "^4.2.1",
    "react-router-dom": "^6.23.1",
    "sweetalert2": "^11.11.0"
  }
```

---

## 4. Vite & Deployment Configuration

### 4.1. Vite Base URL (`vite.config.js`)
Because the repository is named `svd-jugend.github.io`, it is a **User/Organization Page** on GitHub Pages. This means the site is hosted at the root domain `https://svd-jugend.github.io/` rather than a subdirectory.
Therefore, the `base` property in `vite.config.js` must be set to `'/'` (which is the default).
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
})
```

### 4.2. Routing Strategy on GitHub Pages (Critical Consideration)
On GitHub Pages, client-side routing using `BrowserRouter` will result in `404 Not Found` errors if a user refreshes or direct-links to any path other than the root (e.g., `/training` or `/kontakt`). GitHub Pages doesn't support fallback routing to `index.html` automatically.

**Recommended Solutions:**
- **Option A (Highly Recommended - Zero Config): `HashRouter`**
  Modify routing to use `HashRouter` instead of `BrowserRouter` in `src/App.jsx`.
  URLs will look like `https://svd-jugend.github.io/#/training`. This prevents 404s completely because the browser only requests the root `index.html` and handles the hash route client-side.
- **Option B (Clean URLs - Custom 404 Hack): `BrowserRouter` + 404 Redirect**
  If clean URLs are required, include a custom `404.html` in the public directory that contains a redirect script, and a matching parsing script in `index.html` (e.g., the SPA Github Pages redirect pattern).

We recommend **Option A (`HashRouter`)** due to its absolute reliability, lack of server-side dependencies, and ease of implementation.

### 4.3. Leaflet Setup Compatibility
To ensure Leaflet displays correctly inside the React application:
1. Import Leaflet's CSS globally in `src/main.jsx`:
   ```javascript
   import 'leaflet/dist/leaflet.css';
   ```
2. Be aware that Leaflet default marker icons (marker-icon.png, marker-shadow.png) can fail to resolve in Vite builds. The legacy code uses a custom marker icon (`assets/logo_keintext.png`), which solves this problem as long as the icon is defined properly using React-imported assets.

---

## 5. Step-by-Step Implementation Checklist for Worker

This checklist is designed for the implementer to copy and follow:

- [ ] **Step 1: Backup Legacy Static Files**
  - Create the `_legacy_backup/` directory.
  - Move `404.html`, `datenschutz.html`, `impressum.html`, `index.html`, `kontakt.html`, `training.html`, `ueber_uns.html`, `warumschach.html`, `favicon.ico` and the `assets/` folder into `_legacy_backup/`.
  - Verify that the root folder contains no static HTML files or legacy assets.

- [ ] **Step 2: Scaffold Vite App**
  - Run `npm create vite@latest temp-vite-app -- --template react` in the root workspace.
  - Move the following files/folders from `temp-vite-app/` to the root:
    - `package.json`
    - `vite.config.js`
    - `index.html`
    - `eslint.config.js` (if created)
    - `src/` (the entire folder)
  - Delete the empty `temp-vite-app` folder.

- [ ] **Step 3: Install Core Dependencies**
  - Run the installation command:
    `npm install react-router-dom leaflet react-leaflet react-google-recaptcha sweetalert2 bootstrap`
  - Verify that `package.json` has been updated with the correct packages.

- [ ] **Step 4: Configure Vite and Project Base**
  - Verify `vite.config.js` is set up with `base: '/'`.
  - Create a basic placeholder structure inside `src/` to match the target layout specified in `PROJECT.md`:
    - Create `src/components/`
    - Create `src/pages/`
  - Move Vite's default assets (if any) or delete unused starter template files inside `src/` that won't be used (e.g. `src/assets/react.svg`).

- [ ] **Step 5: Verify Setup Runs & Builds Locally**
  - Run `npm install` (if not done) and then `npm run dev` to verify the local dev server starts without issues.
  - Run `npm run build` to verify the Vite compilation finishes with zero errors.
  - Ensure the output `dist/` directory is created. Add `/dist` to `.gitignore` (scaffolded project should do this automatically).
