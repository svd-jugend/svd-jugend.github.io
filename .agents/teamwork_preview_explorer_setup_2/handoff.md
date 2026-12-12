# Handoff Report - Setup & Backup Strategy (Milestone 1)

This handoff report summarizes the observations, logical reasoning, caveats, recommendations, and verification methods for Milestone 1: Project Setup & Backup.

---

## 1. Observation

Direct investigation of the repository contents revealed the following:
* **Legacy Files**: The repository root currently contains the static HTML files:
  - `404.html`
  - `datenschutz.html`
  - `impressum.html`
  - `index.html`
  - `kontakt.html`
  - `training.html`
  - `ueber_uns.html`
  - `warumschach.html`
  - `favicon.ico`
  - `assets/` (containing `SchachInfografik.png`, `apple-touch-icon.png`, `downloads/SchachMachtSchlau.pdf`, `logo.png`, `logo_keintext.png`, `qr-jugendschach.png`, `qr-schachkurse.png`, `script.js`, `styles.css`, `waswirbieten.png`).
* **External Integrations**:
  - **Leaflet Map**: `kontakt.html` (lines 208-227) uses Leaflet loaded via CDN:
    ```javascript
    var map = L.map('map').setView([48.52977, 9.3471], 25);
    var customIcon = L.icon({ iconUrl: 'assets/logo_keintext.png', ... });
    ```
  - **reCAPTCHA**: `kontakt.html` (lines 143, 180) uses Google reCAPTCHA v2 checkbox with Site Key `6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA`.
  - **SweetAlert2**: `kontakt.html` (line 263, 325-331) uses SweetAlert CDN for form submission popups:
    ```javascript
    swal({ title: 'Abgeschickt!', ..., type: 'success', ... });
    ```
  - **Bootstrap Styling**: `kontakt.html` (lines 22, 163-187) uses Bootstrap v4 classes (e.g. `form-control`, `form-group`, `btn-block`) for form structure.
  - **Fonts**: `index.html` (lines 9-12) imports Roboto and Open Sans from Google Fonts.

---

## 2. Logic Chain

1. **Non-Empty Directory Initialization**: Running `npm create vite@latest .` inside the existing directory will prompt for interactive confirmation (`Directory not empty. Continue?`) and can risk files deletion. Creating in a temporary directory `vite-temp` and moving the resulting configuration files prevents interactive hangs and avoids any risk of unintended file deletion.
2. **Client-Side Routing on GitHub Pages**: Since the repository is `svd-jugend.github.io` (a user page for GitHub Pages), direct URL navigation under `BrowserRouter` (e.g. refreshing `/training`) will cause GitHub's servers to return a 404. Using `HashRouter` (hash-based routing) keeps routing strictly client-side and guarantees pages load correctly under direct navigation and page refresh.
3. **Packaging Strategy**:
   - **Leaflet**: Maps must render seamlessly without external script tags. `leaflet` and `react-leaflet` are standard npm wrappers that achieve this.
   - **reCAPTCHA**: The `react-google-recaptcha` package wraps reCAPTCHA v2 and provides state-friendly callbacks for form validation and email reveal.
   - **Form Feedback**: `sweetalert2` is the npm equivalent of the CDN SweetAlert libraries used in the legacy form.
   - **Grid & Form styling**: The bootstrap css must be available. Installing the `bootstrap` npm package and importing its stylesheet `bootstrap/dist/css/bootstrap.min.css` allows native usage of bootstrap classes without CDN dependency.
4. **Style Resolution**: Leaflet maps display incorrectly (tiles misaligned) unless the Leaflet CSS is imported. Including `import 'leaflet/dist/leaflet.css';` in the main script file solves this.

---

## 3. Caveats

* **Repository Base Path**: We assume the repository is served as a user/organization root page (`https://svd-jugend.github.io/`). If it's a project page (e.g. `https://svd-jugend.github.io/repo/`), the base path `base` property in `vite.config.js` would need to be updated to the repo name.
* **Node Environment**: The workflow assumes standard Node.js (v18+) and npm are pre-installed on the machine executing the setup.

---

## 4. Conclusion

Milestone 1 can be safely and effectively executed by:
1. Moving all 9 legacy HTML/icon files and the `assets/` directory to `_legacy_backup/` via PowerShell.
2. Initializing Vite + React using the temporary directory workaround to avoid interactive prompt halts.
3. Installing dependencies: `react-router-dom`, `leaflet`, `react-leaflet`, `react-google-recaptcha`, `sweetalert2`, and `bootstrap`.
4. Merging the fonts and favicon metadata into Vite's `index.html`.
5. Importing `bootstrap/dist/css/bootstrap.min.css` and `leaflet/dist/leaflet.css` in `src/main.jsx`.
6. Confirming the local development server starts and compiles clean.

---

## 5. Verification Method

To independently verify that the milestone has been executed successfully:
1. **Check Backup Structure**: Verify that the folder `_legacy_backup/` exists and contains:
   - `404.html`, `datenschutz.html`, `impressum.html`, `index.html`, `kontakt.html`, `training.html`, `ueber_uns.html`, `warumschach.html`, `favicon.ico`
   - `assets/` directory (with its contents)
2. **Check Package Config**: Inspect `package.json` to confirm the presence of dependencies:
   - `"react-router-dom"`, `"leaflet"`, `"react-leaflet"`, `"react-google-recaptcha"`, `"sweetalert2"`, `"bootstrap"`.
3. **Inspect Entry Points**:
   - `index.html`: Check that Google Fonts links are present in the `<head>` and the favicon path is `/favicon.ico`.
   - `src/main.jsx`: Verify that Bootstrap CSS and Leaflet CSS are imported.
4. **Build and Development Execution**:
   - Run `npm run dev` to start the development server. Ensure it runs with no console errors.
   - Run `npm run build` to verify the project builds compile cleanly into a `dist/` folder.
