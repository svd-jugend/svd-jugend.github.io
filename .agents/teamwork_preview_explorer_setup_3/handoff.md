# Handoff Report — Milestone 1: Project Setup & Backup

This handoff report summarizes the observations, logic, conclusions, and verification methods for the project initialization and backup strategy of the SV Dettingen/Erms Jugend site conversion.

---

## 1. Observation

Direct observations made during the repository scan:
- **Workspace Layout**:
  Running `list_dir` on `c:\Users\timwi\Documents\Github\svd-jugend.github.io` returned:
  ```json
  {"name":".agents", "isDir":true}
  {"name":".git", "isDir":true}
  {"name":"404.html", "sizeBytes":"1506"}
  {"name":"PROJECT.md", "sizeBytes":"2662"}
  {"name":"assets", "isDir":true}
  {"name":"index.html", "sizeBytes":"6074"}
  {"name":"kontakt.html", "sizeBytes":"14475"}
  ...
  ```
- **Static Assets**:
  `assets` contains standard image types (`logo.png`, `logo_keintext.png`, etc.) and a PDF download located at `assets/downloads/SchachMachtSchlau.pdf` (size 147,386 bytes).
- **Embedded External Scripts and CSS**:
  `kontakt.html` references the following CDN resources:
  - Line 19: `<link rel="stylesheet" href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css" />`
  - Line 22: `<link href="https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css" rel="stylesheet" />`
  - Line 25: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/sweetalert2@7.12.15/dist/sweetalert2.min.css">`
  - Line 201: `<script src="https://www.google.com/recaptcha/api.js?onload=onloadCallback&render=explicit" async defer></script>`
  - Line 204: `<script src="https://unpkg.com/leaflet@1.7.1/dist/leaflet.js"></script>`
- **Routing & Base URL**:
  The repository name is `svd-jugend.github.io`, indicating it is a User/Organization page hosted at the root path of the GitHub Pages domain.

---

## 2. Logic Chain

1. **Safety of Directory Initialization**:
   - *Observation*: The workspace contains `.git/` and `.agents/`.
   - *Reasoning*: Running `npm create vite@latest .` directly in a non-empty directory requires selecting "Yes" to remove existing files or "Cancel" to abort. Selecting "Yes" wipes out `.git/` and `.agents/`.
   - *Conclusion*: Wiping these directories causes project state and version control loss. Therefore, we must initialize in a temporary sub-directory `_tmp_vite` and manually move config, public, and source directories to the root.

2. **Asset Migration and Distribution**:
   - *Observation*: Core images (like `logo.png`) are referenced inside HTML content. The brochure PDF is placed in `assets/downloads/SchachMachtSchlau.pdf`.
   - *Reasoning*: Core images should be imported in React components so Vite can resolve, bundle, and optimize them. However, standard downloadable files like PDFs should maintain their exact paths (e.g. `/assets/downloads/SchachMachtSchlau.pdf`) to avoid breaking links or bookmark paths.
   - *Conclusion*: Place React-referenced images in `src/assets/`, but put `favicon.ico` in `public/` and `SchachMachtSchlau.pdf` in `public/assets/downloads/SchachMachtSchlau.pdf`.

3. **Styling and Dependencies**:
   - *Observation*: The project relies on Bootstrap classes (e.g., `form-control` in `kontakt.html`) and custom styles in `styles.css`.
   - *Reasoning*: Import order determines stylesheet precedence. To preserve the original styles, the custom style rules (which override Bootstrap) must be imported after Bootstrap.
   - *Conclusion*: Install the `bootstrap` npm package, and import it first in `src/main.jsx`, followed by Leaflet's CSS, and then the custom `index.css`.

---

## 3. Caveats

- **GitHub Pages Routing**: Standard URL routing (BrowserRouter) will result in 404s on direct subpage reloads on GitHub Pages unless `HashRouter` is used or the SPA redirect hack is applied. The worker checklist lists both options, but if standard BrowserRouter is desired, a custom `404.html` must be placed in `public/` alongside redirection code in `index.html`.
- **reCAPTCHA Testing**: reCAPTCHA keys (`6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA`) are locked to the target domain (`svd-jugend.github.io` or `localhost`). Local validation must be tested on `localhost` or the specific domain configured for that key.

---

## 4. Conclusion

Milestone 1 can be successfully executed without data loss by performing a subdirectory Vite setup, migrating static assets to standard Vite paths (with downloadable PDFs protected in the `public/` directory), and configuring `package.json` with appropriate libraries (`react-router-dom`, `leaflet`, `react-leaflet`, `react-google-recaptcha`, `sweetalert2`, `bootstrap`) while importing them in the correct sequence.

---

## 5. Verification Method

To verify the setup:
1. Ensure `_legacy_backup/` contains all 8 legacy HTML files, `favicon.ico`, and the `assets/` directory.
2. Ensure `.git/` history and `.agents/` folder remain fully intact in the root.
3. Run `npm install` and verify `package.json` contains the requested dependencies.
4. Run `npm run build` and ensure Vite successfully builds the application to the `dist/` directory without syntax or pathing errors.
5. Inspect the generated `dist/` directory:
   - Check that `dist/favicon.ico` exists.
   - Check that `dist/assets/downloads/SchachMachtSchlau.pdf` exists.
