# Milestone 1: Project Setup & Backup Analysis & Recommendations

This report outlines the detailed strategy and step-by-step checklist for initializing the Vite + React app, backing up existing legacy files, and configuring dependencies for the **SV Dettingen/Erms Jugend** website migration.

---

## 1. Vite + React Initialization Strategy

### The Challenge
The current working directory (`c:/Users/timwi/Documents/Github/svd-jugend.github.io`) is **not empty**. It contains version control files (`.git/`), agent metadata (`.agents/`), and crucial configuration/request files (`PROJECT.md`, `README.md`, `ORIGINAL_REQUEST.md`). 
Running the standard initialization command:
```bash
npm create vite@latest . -- --template react
```
will trigger a prompt asking to remove existing files. If the developer selects **Yes**, Vite will wipe the entire directory (including the `.git` folder and all agent directories), causing irreversible loss of version history and workspace data.

### The Solution (Subdirectory Initialization)
To initialize the app safely, the worker must:
1. Create the Vite + React project in a temporary subdirectory (e.g., `_tmp_vite`).
2. Move the generated files up to the root directory.
3. Clean up the temporary directory.

This avoids the directory-empty prompt entirely and preserves version control and configuration metadata.

---

## 2. Legacy Backup Strategy

All existing static files and assets must be moved to a `_legacy_backup/` folder to keep the workspace clean and prepare it for the React migration. 

### Legacy Files to Move
The following 9 root files and 1 directory must be backed up:
* **HTML Files**: `index.html`, `training.html`, `ueber_uns.html`, `warumschach.html`, `kontakt.html`, `datenschutz.html`, `impressum.html`, `404.html`
* **Favicon**: `favicon.ico`
* **Assets Directory**: `assets/` (containing `styles.css`, `script.js`, images, and downloads)

### Safe File Transfer (PowerShell Script)
The backup should be completed before initializing the Vite project. In PowerShell:
```powershell
# 1. Create the backup directory
New-Item -ItemType Directory -Force -Path _legacy_backup

# 2. Move HTML files and favicon
Move-Item -Path index.html, training.html, ueber_uns.html, warumschach.html, kontakt.html, datenschutz.html, impressum.html, 404.html, favicon.ico -Destination _legacy_backup/ -ErrorAction SilentlyContinue

# 3. Move the assets folder
Move-Item -Path assets -Destination _legacy_backup/
```

---

## 3. Dependency & Configuration Strategy

### Recommended Packages (`package.json`)
The React application needs the following dependencies to replicate the original functionality:

| Package Name | Purpose | Installation Command |
|--------------|---------|----------------------|
| `react-router-dom` | Router management for single-page routing | `npm install react-router-dom` |
| `leaflet` | Core Leaflet library for map rendering | `npm install leaflet` |
| `react-leaflet` | React wrapper components for Leaflet | `npm install react-leaflet` |
| `react-google-recaptcha` | React component for Google reCAPTCHA v2 | `npm install react-google-recaptcha` |
| `sweetalert2` | Modern, responsive popup alerts (replaces CDN swal) | `npm install sweetalert2` |
| `bootstrap` | Bootstrap CSS framework for existing classes (e.g., `form-control`) | `npm install bootstrap` |

### Special Configuration & Asset Organization

#### 1. Importing External Stylesheets
To ensure that Leaflet maps render properly and Bootstrap classes style components correctly:
- Bootstrap and Leaflet CSS must be imported in the React entry point (`src/main.jsx`).
- The custom CSS (`styles.css` from legacy) must be loaded *after* Bootstrap CSS to preserve the CSS cascade and allow custom styles to override Bootstrap.

In `src/main.jsx`:
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css' // Load first
import 'leaflet/dist/leaflet.css'             // Load second
import './index.css'                           // Load third (contains legacy styles.css)
```

#### 2. Splitting Assets (Bundled vs. Static)
* **Bundled Assets (Place in `src/assets/`)**: 
  - Standard images used within React components (e.g., `logo.png`, `logo_keintext.png`, `waswirbieten.png`, QR codes, and infographic).
  - These should be imported directly in JSX files (e.g., `import logo from '../assets/logo.png'`) so Vite can optimize and resolve their paths at build time.
* **Static Assets (Place in `public/`)**:
  - `favicon.ico` should go in `public/favicon.ico`.
  - Static downloads like the PDF brochure `SchachMachtSchlau.pdf` should go in `public/assets/downloads/SchachMachtSchlau.pdf`. Putting it in the `public/` directory preserves the exact path, allowing users to download it via `/assets/downloads/SchachMachtSchlau.pdf` without Vite hashing or altering the URL.

#### 3. GitHub Pages Routing Considerations
Since GitHub Pages is a static hosting provider, directly accessing routes (e.g., `/training`) will return a GitHub Pages 404 page because the server does not rewrite requests to `index.html`. 
There are two strategies to solve this:
- **Option A (Recommended & Simplest)**: Use **`HashRouter`** (`react-router-dom`) instead of `BrowserRouter`. This routes using the URL hash (e.g., `/#/training`), which does not trigger server-side 404s.
- **Option B (Clean URLs with 404 Redirection)**: Use **`BrowserRouter`** combined with the SPA GitHub Pages hack. A custom `404.html` (placed in the `public/` folder) redirects the page path to `index.html` as a query parameter, which is then parsed by `index.html` to load the correct route.

---

## 4. Step-by-Step Checklist for the Worker

Here is the exact checklist the worker should execute to implement Milestone 1:

- [ ] **Step 1: Backup Legacy Code**
  - [ ] Open a shell in the project root `c:/Users/timwi/Documents/Github/svd-jugend.github.io`.
  - [ ] Create a folder called `_legacy_backup`.
  - [ ] Move files: `index.html`, `training.html`, `ueber_uns.html`, `warumschach.html`, `kontakt.html`, `datenschutz.html`, `impressum.html`, `404.html`, and `favicon.ico` into `_legacy_backup/`.
  - [ ] Move the `assets/` directory into `_legacy_backup/`.

- [ ] **Step 2: Initialize Vite Project**
  - [ ] Run `npm create vite@latest _tmp_vite -- --template react` in the root folder.
  - [ ] Move all files and folders (including hidden files like `.gitignore`) from `_tmp_vite/` to the root directory.
  - [ ] Delete the now empty `_tmp_vite/` directory.

- [ ] **Step 3: Setup Dependencies**
  - [ ] Run `npm install` to install core Vite/React dependencies.
  - [ ] Install required additional libraries:
    ```bash
    npm install react-router-dom leaflet react-leaflet react-google-recaptcha sweetalert2 bootstrap
    ```

- [ ] **Step 4: Distribute Legacy Assets**
  - [ ] Copy all images from `_legacy_backup/assets/` (excluding `styles.css`, `script.js`, and `downloads/` folder) to `src/assets/`.
  - [ ] Copy `_legacy_backup/favicon.ico` to `public/favicon.ico` (overwriting the default Vite favicon).
  - [ ] Copy the PDF brochure from `_legacy_backup/assets/downloads/SchachMachtSchlau.pdf` to `public/assets/downloads/SchachMachtSchlau.pdf` (create directories if needed).
  - [ ] Copy `_legacy_backup/assets/styles.css` to `src/index.css` (overwriting the default Vite CSS).

- [ ] **Step 5: Configure CSS Imports**
  - [ ] Edit `src/main.jsx` and add the imports for Bootstrap and Leaflet CSS *before* the import of `./index.css`.
  - [ ] Verify there are no unused default styles (such as the default styles inside `src/App.css` or default boilerplate styling in `src/index.css` that doesn't belong to the legacy site). Clear `src/App.css` if necessary.

- [ ] **Step 6: Build Verification**
  - [ ] Run `npm run dev` to verify that the local dev server starts without errors.
  - [ ] Run `npm run build` to verify that the production build completes successfully.
