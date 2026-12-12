## 2026-06-15T15:10:32Z
You are teamwork_preview_worker_setup.
Your working directory is: c:\Users\timwi\Documents\Github\svd-jugend.github.io\.agents\teamwork_preview_worker_setup.
Your task is to implement Milestone 1: Project Setup & Backup.
Please follow the synthesis report at: c:\Users\timwi\Documents\Github\svd-jugend.github.io\.agents\orchestrator\analysis_synthesis_m1.md and complete the steps:
1. Create _legacy_backup/.
2. Move legacy HTML files (index.html, training.html, ueber_uns.html, warumschach.html, kontakt.html, datenschutz.html, impressum.html, 404.html), favicon.ico, and assets/ directory to _legacy_backup/.
3. Scaffolding:
   - Create a temporary folder temp-vite-app.
   - Run npm create vite@latest temp-vite-app -- --template react.
   - Move all files from temp-vite-app/ up to root.
   - Delete temp-vite-app/.
4. Install packages:
   - npm install
   - npm install react-router-dom leaflet react-leaflet react-google-recaptcha sweetalert2 bootstrap
5. Configure entry index.html:
   - Copy favicon.ico from legacy backup to public/.
   - Set title to SV Dettingen/Erms Jugend and add Google Fonts tags in <head>.
   - Ensure the standard React root structure is correct.
6. Configure src/main.jsx:
   - Add CSS imports in priority order (Bootstrap CSS first, Leaflet CSS second, and custom/default CSS third).
7. Run npm run build to verify compilation.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A Forensic Auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Write your completion report to handoff.md in your working directory, detailing the commands run and results, and send a message back to the orchestrator (conversation ID: ad50852a-6c28-4f84-ae25-63a4d89b3a95) when done.
