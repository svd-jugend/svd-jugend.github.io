# Handoff Report — Milestone 1: Project Setup & Backup

## 1. Observation
- **Legacy Files and Folders**: Running `list_dir` on `c:\Users\timwi\Documents\Github\svd-jugend.github.io` revealed the presence of:
  - Static HTML files: `404.html`, `datenschutz.html`, `impressum.html`, `index.html`, `kontakt.html`, `training.html`, `ueber_uns.html`, `warumschach.html`
  - Asset directories: `assets/` (containing `styles.css`, `script.js`, and images) and `favicon.ico`
  - Critical repo metadata: `.git/`, `.agents/`, `PROJECT.md`, `README.md`
- **Legacy Dependencies (from `kontakt.html`)**:
  - Leaflet CSS: `https://unpkg.com/leaflet@1.7.1/dist/leaflet.css`
  - Leaflet JS: `https://unpkg.com/leaflet@1.7.1/dist/leaflet.js`
  - Bootstrap CSS: `https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css`
  - SweetAlert2 CSS: `https://cdn.jsdelivr.net/npm/sweetalert2@7.12.15/dist/sweetalert2.min.css`
  - SweetAlert2 JS: `https://cdn.jsdelivr.net/npm/sweetalert2@7.12.15/dist/sweetalert2.all.min.js`
  - Google reCAPTCHA v2 API: `https://www.google.com/recaptcha/api.js?onload=onloadCallback&render=explicit`
- **Project Scope (from `PROJECT.md`)**:
  - URL paths for pages: `/`, `/training`, `/ueber_uns`, `/warumschach`, `/kontakt`, `/datenschutz`, `/impressum`
  - Target structure: Single Page Application utilizing Vite + React + React Router.

## 2. Logic Chain
- **Vite Initialization Safety**: Because the root contains `.git/`, `.agents/`, and tracking files, running `npm create vite@latest .` directly is unsafe. The Vite CLI prompts to clear the directory, which would delete history/metadata. Therefore, scaffolding inside a temporary subfolder `temp-vite-app` and moving configuration/source files up to the root is the safest initialization method.
- **Legacy Backup**: Because Vite scaffolds generate an `index.html` and other template files, legacy HTML/assets must be moved to `_legacy_backup/` *before* relocating Vite's template files to avoid file name collisions or accidental overwriting of legacy content.
- **GitHub Pages Routing**: The site will be hosted as a user page at `https://svd-jugend.github.io/` (meaning Vite `base: '/'`). Because GitHub Pages serves static files and does not route non-root URLs (e.g. `/training`) to `index.html`, using `HashRouter` is the most robust, zero-configuration way to handle routing. If clean URLs are required, a custom `404.html` redirect script must be added.
- **Package Selection**: To match legacy functionality:
  - `react-router-dom` is required for navigation.
  - `leaflet` and `react-leaflet` are required to replace the CDN map scripts.
  - `react-google-recaptcha` is required to wrap the legacy reCAPTCHA site-key `6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA`.
  - `sweetalert2` is required to display form submission popups.
  - `bootstrap` is required to preserve the layout structure of the contact form.

## 3. Caveats
- Since this is a read-only investigation, the scaffolding and package installation commands were not executed. We assume the environment has Node.js and npm installed.
- We assume that the user will deploy the single page application via a branch or GitHub Actions workflow that handles compiling the `dist` folder.

## 4. Conclusion
We recommend:
1. Moving all legacy HTML/assets to `_legacy_backup/` first using the provided PowerShell commands.
2. Scaffolding Vite + React in a temporary directory `temp-vite-app` and moving the generated files up to the root to protect `.git` and `.agents` directories.
3. Adding and installing the required packages (`react-router-dom`, `leaflet`, `react-leaflet`, `react-google-recaptcha`, `sweetalert2`, `bootstrap`) to `package.json`.
4. Using `HashRouter` for zero-config routing on GitHub Pages or preparing a custom `404.html` script.

## 5. Verification Method
After setup is executed by the implementer, verification can be achieved by:
1. Verifying that the `.git/` folder and `.agents/` folder still exist and history is intact.
2. Verifying that `_legacy_backup/` contains all 8 HTML files, `favicon.ico`, and `assets/`.
3. Running `npm run dev` and verifying the Vite + React dev server starts.
4. Running `npm run build` and verifying that the compilation succeeds, outputting a clean bundle inside `dist/`.
