## 2026-06-15T15:20:14Z

You are teamwork_preview_worker_m2.
Your working directory is: c:\Users\timwi\Documents\Github\svd-jugend.github.io\.agents\teamwork_preview_worker_m2.
Your task is to implement the React components, routing, and all pages for the website (Milestones 2, 3, and 4).
You must write these files using write_to_file.

Here are the details and requirements for each file:

1. Routing and Layout (src/App.jsx and src/main.jsx):
   - Use HashRouter from react-router-dom to wrap the routes in src/App.jsx. This ensures the routes (/training, /ueber_uns, etc.) work correctly on GitHub Pages on direct navigation/reload.
   - Configure paths for:
     - / or /index.html -> Home page
     - /training -> Training page
     - /ueber_uns -> About page
     - /warumschach -> Why Chess page
     - /kontakt -> Contact page
     - /datenschutz -> Datenschutz page
     - /impressum -> Impressum page
     - * (any other path) -> NotFound (404) page
   - Provide a shared layout wrapping all pages containing the <Header />, the main content section (<main>), and the <Footer />.

2. Common Components (src/components/):
   - Header.jsx:
     - Navigation links: 'Startseite' (/), 'Training' (/training), 'Über Uns' (/ueber_uns), 'Warum Schach?' (/warumschach), 'Kontakt' (/kontakt), 'Datenschutz' (/datenschutz), 'Impressum' (/impressum).
     - Highlight active navigation link: Use NavLink from react-router-dom with the active className when active, matching the original CSS styling (e.g. text color or background highlight).
     - Header design, logo, title matching original. Note that the logo image file is located at assets/logo.png. Import it in Header: import logo from '../assets/logo.png'; or use relative pathing.
   - Footer.jsx:
     - Copyright notice matching original: '© [Current Year] Schachclub SV Dettingen/Erms Jugend'.
     - Calculate the current year dynamically in Javascript.

3. Pages Content Porting (src/pages/):
   - Read content from legacy files in _legacy_backup/ and port them verbatim to React components:
     - Home.jsx -> _legacy_backup/index.html
     - Training.jsx -> _legacy_backup/training.html
     - UeberUns.jsx -> _legacy_backup/ueber_uns.html
     - WarumSchach.jsx -> _legacy_backup/warumschach.html
     - Datenschutz.jsx -> _legacy_backup/datenschutz.html
     - Impressum.jsx -> _legacy_backup/impressum.html
     - NotFound.jsx -> _legacy_backup/404.html
   - For all images (e.g., logo_keintext.png, qr-jugendschach.png, qr-schachkurse.png, waswirbieten.png, SchachInfografik.png), import them using relative path imports (e.g., import logoKeinText from '../assets/logo_keintext.png').
   - For the download brochure in WarumSchach.jsx, import it: import brochurePdf from '../assets/downloads/SchachMachtSchlau.pdf' and use it in the download link href.

4. Styles (src/index.css):
   - Read _legacy_backup/assets/styles.css and write it to src/index.css.
   - Ensure variables (e.g., --color-primary: #a6292d;) and fonts are correctly defined.

5. Interactive Features (src/components/ & src/pages/Kontakt.jsx):
   - Leaflet Map (src/components/LeafletMap.jsx):
     - Integrate a Leaflet map. Since leaflet and react-leaflet are in package.json, use them:
       import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
       import L from 'leaflet';
     - Resolve custom marker icon issue: Since Leaflet default markers might not load images properly, define a custom icon using our local image assets/logo_keintext.png. Import it in the component:
       import logoKeinText from '../assets/logo_keintext.png';
       const customIcon = new L.Icon({
           iconUrl: logoKeinText,
           iconSize: [51, 51],
           iconAnchor: [12, 41],
           popupAnchor: [10, -40],
           shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
           shadowSize: [41, 41]
       });
     - Map coordinates: [48.52977, 9.3471]. Set appropriate zoom.
     - Add marker pointing to the coordinates with custom icon and popup: '<b>Schachverein Dettingen/Erms e.V.</b><br>Altes Rathaus (Großer Versammlungsraum)'.
   - Contact Form (src/components/ContactForm.jsx):
     - Port the Bootstrap form.
     - Validate input fields (name, email, message are required).
     - Integrate Google reCAPTCHA v2 using react-google-recaptcha (Site Key: 6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA).
     - On submit:
       - Verify reCAPTCHA token is present. Show a SweetAlert warning if not: 'Bitte bestätige, dass du kein Roboter bist, indem du das reCAPTCHA löst.' using sweetalert2.
       - Send a POST request with the form data as FormData to the Google Apps Script endpoint: https://script.google.com/macros/s/AKfycbw0HUgTyVAHoTYpFuQtT_nxdrBnaQ60HOoEi_MOu_T5fOx_JYl59_YwP5Yyz-s7sWi0cA/exec.
       - Disable submit button and show 'Sende...' during sending.
       - On success/error: show SweetAlert popup with success message, reset form and reset reCAPTCHA.
   - Email Protection (src/components/EmailProtection.jsx):
     - Integrate Google reCAPTCHA v2 (Site Key: 6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA).
     - Display the reCAPTCHA widget.
     - Upon successful verification, hide the reCAPTCHA and display the email link: svd.jugendschach@gmail.com.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A Forensic Auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.
