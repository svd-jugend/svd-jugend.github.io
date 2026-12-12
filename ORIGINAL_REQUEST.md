# Original User Request

## Initial Request — 2026-06-15T17:08:26+02:00

Umwandlung der bestehenden statischen HTML/CSS-Website des Schachclubs SV Dettingen/Erms Jugend in eine moderne, responsive React-Website unter Verwendung von Vite und React Router.

Working directory: c:/Users/timwi/Documents/Github/svd-jugend.github.io
Integrity mode: benchmark

## Requirements

### R1. Projekt-Initialisierung & Strukturierung
- Initialisiere ein neues React-Projekt mit Vite in der aktuellen Arbeitsumgebung (`c:/Users/timwi/Documents/Github/svd-jugend.github.io`).
- Archiviere alle bestehenden statischen `.html`-Dateien sowie ungenutzte Altdaten in ein Backup-Verzeichnis namens `_legacy_backup/`, um Konflikte im Stammverzeichnis zu vermeiden.

### R2. Routing & Seiten-Migration
- Verwende `react-router-dom` (oder einen vergleichbaren Router), um die Navigation zwischen den Seiten abzubilden.
- Die Routen müssen folgende Seiten abdecken:
  - `/` oder `/index.html` (Startseite)
  - `/training` (Training)
  - `/ueber_uns` (Über Uns)
  - `/warumschach` (Warum Schach?)
  - `/kontakt` (Kontakt)
  - `/datenschutz` (Datenschutz)
  - `/impressum` (Impressum)
- Richte eine passende 404-Route ein, die bei unbekannten Pfaden geladen wird.

### R3. Komponenten & Funktionalitäten
- Portiere das Design, die Navigationsleiste (mit dynamischem Active-Link-Zustand), die Buttons und das Farbschema (Dunkelrot, Gold/Gelb, Grau) getreu dem Original.
- Portiere die interaktiven Funktionen:
  - **Leaflet-Karte** auf der Kontaktseite mit korrekten Koordinaten und dem Vereins-Icon als Marker.
  - **Kontaktformular** mit Validierung, Google reCAPTCHA v2-Einbindung und Weiterleitung an den bestehenden Google Apps Script Endpunkt.
  - **E-Mail-Schutz** via reCAPTCHA, welcher die Mail-Adresse erst nach erfolgreicher verifizierung anzeigt.
  - **Social Links / WhatsApp QR-Codes** mit den entsprechenden funktionierenden Links.

### R4. Assets & Styling
- Portiere alle Assets (Bilder, Symbole, PDFs für Downloads) in den React-Asset-Ordner (z. B. `src/assets/` oder `public/`).
- Übertrage die CSS-Klassen und -Stile strukturiert, idealerweise aufgeteilt in eine globale CSS-Datei (`index.css` / `App.css`) oder separate Komponenten-Styles.

## Acceptance Criteria

### Code-Qualität & Build
- [ ] Der Produktions-Build (`npm run build`) läuft fehlerfrei durch.
- [ ] Es gibt keine verbleibenden ungenutzten oder ungelösten statischen HTML-Konflikte im Hauptverzeichnis (außer der von Vite generierten `index.html`).

### Navigation & Routing
- [ ] Alle Pfade (`/`, `/training`, `/ueber_uns`, `/warumschach`, `/kontakt`, `/datenschutz`, `/impressum`) lassen sich direkt ansteuern und laden die korrekten Inhalte.
- [ ] Unbekannte Pfade führen zur 404-Komponente.
- [ ] Die Navigationslinks zeigen den jeweils aktiven Zustand farblich hervorgehoben an.

### UI & Features
- [ ] Das Layout, das Logo, die Farben und die Typografie entsprechen dem ursprünglichen Design auf allen gängigen Bildschirmgrößen (Desktop, Tablet, Mobil).
- [ ] Die Leaflet-Karte wird geladen, ist interaktiv und zeigt das benutzerdefinierte Marker-Icon an der richtigen Position.
- [ ] Das Kontaktformular und der E-Mail-Schutz binden Google reCAPTCHA v2 ein und verhalten sich identisch zum Original.
- [ ] Download-Links (z.B. das PDF zur Broschüre) funktionieren weiterhin.

## Verification Plan

### Automated Verification
- Führe `npm run build` aus, um die Kompilierung zu verifizieren.

### Agent-as-Judge
- Ein unabhängiger Agent prüft die generierten Routen und Code-Dateien im Quellcode auf Vollständigkeit.
- Ein unabhängiger Agent prüft, ob die reCAPTCHA-Einbindungen und die Leaflet-Karten-Logik strukturell korrekt portiert wurden.

## Follow-up — 2026-06-15T15:28:02Z

Hallo Team, der Benutzer hat uns mitgeteilt, dass die Website nicht über GitHub Pages, sondern selbst auf einem Webserver bei Wintglobal gehostet wird. Bitte stellt daher das Routing von HashRouter auf BrowserRouter (normale, saubere Pfade ohne '#' in der URL) um. Danke!
