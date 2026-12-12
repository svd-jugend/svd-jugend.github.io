# Redesign Jugend-Website SV Dettingen/Erms – Design

Stand: 12.12.2026 · Visueller Entwurf: Design-Canvas „SVD Jugend Website – Redesign-Entwurf“, Zeichenfläche **„Richtung B – Dunkel & verspielt“** (https://claude.ai/artifact/RviKXAuTp7ASTDzaBLU2KV)

## 1. Warum

Die Jugend-Website (Vite + React, gehostet auf Azure Static Web Apps) funktioniert, wirkt aber **altbacken und klassisch**: Cinzel-Großbuchstaben, Serifen-Überschriften, Cremeweiß und Gold erinnern eher an einen Traditionsverein als an eine Jugendabteilung. Außerdem sind die **Schriften auf einem PC im Vollbild zu klein**. Der Inhalt ist auf 1200 px begrenzt, der Fließtext bleibt immer bei 16 px, und viele Beschriftungen liegen bei 9–11 px. Es gibt nur Media Queries für kleine Bildschirme.

Ziel: Die Seite soll **jünger und frischer** wirken und auf großen Bildschirmen **großzügig und gut lesbar** sein. Zielgruppe sind Kinder und Jugendliche von 6–18 Jahren und ihre Eltern.

## 2. Ziele, Nicht-Ziele, Anti-Ziele

**Ziele**
- Neuer Look nach „Richtung B“ auf **allen** Seiten: Start, Training, Über uns, Warum Schach?, Kontakt, Impressum, Datenschutz, 404.
- Fluide Typografie und Abstände, die auf großen Bildschirmen mitwachsen. Kein Text kleiner als 14 px.
- Das spielbare Schachbrett bleibt, mit Merida-Figuren und neuen Feldfarben.

**Nicht-Ziele**
- Keine inhaltlichen Umbauten der Unterseiten und keine neuen Funktionen. Einzige inhaltliche Änderung: Auf der Startseite entfallen Steinitz-Zitat und die Teaser „Über uns“ / „Was wir bieten“, und die Hero-Überschrift ist neu (siehe 5.4).
- Kein Wechsel des Frameworks: kein Next.js, kein Tailwind, kein shadcn/ui. Es bleibt bei Vite, React, React Router und eigenem CSS.

**Anti-Ziele** (gilt als Fehlschlag, auch wenn es technisch funktioniert)
- **„KI-Optik“**: bunte, abgerundete Kachel-Raster als Hauptgestaltungsmittel, weichgezeichnete Farbkreise/Blobs, lila Verläufe, Emoji als Icons. Der Nutzer hat „Richtung A“ genau deshalb verworfen („sieht ziemlich KI-generiert aus“).
- Rückfall in den alten Look: Cinzel, Gold, Cremeweiß, Serifen-Überschriften.
- Kaputte bestehende Funktionen (siehe 3).

## 3. Rahmenbedingungen

- Stack: Vite 5, React 18, React Router 6, `chess.js`, `react-leaflet`, `react-google-recaptcha`, `sweetalert2`. `bootstrap` ist installiert, wird aber kaum genutzt. Das gesamte Styling steckt in `src/index.css` (~30 KB, Kopfkommentar „Tactical Grid & Editorial Asymmetry“).
- Hosting: Azure Static Web App `svd-jugend-website`. Der Build läuft per GitHub Action `.github/workflows/azure-static-web-apps-nice-hill-048c58f10.yml` bei jedem Push auf `main` und veröffentlicht `dist`. `public/staticwebapp.config.json` leitet alle Routen auf `index.html` um und muss erhalten bleiben.
- Diese Funktionen müssen weiter laufen:
  - das Kontaktformular (Google-Apps-Script-Endpunkt und reCAPTCHA v2, siehe `PROJECT.md`)
  - der E-Mail-Schutz per reCAPTCHA
  - die Leaflet-Karte
  - das spielbare Brett inklusive „Brett zurücksetzen“
  - die WhatsApp-Links
- Merida-Figuren: aus Lichess (`lichess-org/lila`, `public/piece/merida/*.svg`), Lizenz **GPLv2+**, Urheber Armando Hernandez Marroquin. Die Dateien liegen lokal im Projekt, also nicht per Hotlink, und im Impressum steht ein Quellenhinweis.
- Schriften kommen über Google Fonts. Der Link wird in `index.html` ersetzt.

## 4. Ansätze

1. **Neuer Anstrich für die bestehende Seite (gewählt, Empfehlung).** Struktur, Komponenten und Inhalte bleiben. Designsystem und CSS werden ersetzt, das Brett bekommt neue Figuren und Farben. Das ist risikoarm, und alle Seiten werden schnell einheitlich.
2. Kompletter Neuaufbau nach Entwurf. Mehr Layout-Freiheit, aber deutlich mehr Aufwand und das Risiko, Inhalte oder Funktionen (Formular, Datenschutz) zu verlieren. Verworfen.
3. Übergabe: Das Design wird hier festgehalten, die Umsetzung macht **Claude Code** auf dem PC des Nutzers mit zusätzlichen Skills. **Vom Nutzer gewählt.** Umgesetzt wird nach Ansatz 1.

## 5. Designentscheidungen (vom Nutzer bestätigt)

### 5.1 Farben
| Token | Wert | Verwendung |
|---|---|---|
| `--bg` | `#0F1535` | Seitenhintergrund (Nachtblau) |
| `--surface` | `#1A2250` | Karten, Info-Boxen, Brettrahmen |
| `--text` | `#E8EAF6` | Fließtext |
| `--text-strong` | `#FFFFFF` | Überschriften |
| `--muted` | `#C3C7E0` / `#A9AECF` | Nebentexte, Footer |
| `--lime` | `#C8F560` | Hauptakzent, Primär-Button, Hervorhebungen |
| `--coral` | `#FF6B57` | Zweitakzent |
| `--line` | `rgba(255,255,255,.10–.25)` | Rahmen, Trennlinien |

Hintergrund-Atmosphäre: zwei sehr dezente radiale Verläufe, Limette oben rechts und Koralle links unten, je ca. 15 % Deckkraft. Keine Blobs mit Weichzeichner.

### 5.2 Schriften
- Überschriften und Zahlen: **Unbounded** (400/600/800)
- Fließtext und Navigation: **Manrope** (400/500/700)
- Cinzel, Instrument Serif und Plus Jakarta Sans werden entfernt.

### 5.3 Typografie- und Layout-Skala
- Fließtext: `clamp(1.05rem, 0.5rem + 0.7vw, 1.3rem)`, `line-height: 1.65`
- H1: `clamp(3rem, 0.5rem + 5.4vw, 7.2rem)`, Unbounded 800, `line-height: .95`, `letter-spacing: -0.04em`
- H2: `clamp(2rem, 1rem + 3vw, 4.2rem)`, Unbounded 800, `letter-spacing: -0.03em`
- H3: ca. `1.4–1.6rem`, Unbounded 600
- Labels/Eyebrows: Unbounded 600, ≥ `0.9rem`, Großbuchstaben, `letter-spacing: .06em`, in Lime oder Koralle
- Container: `max-width: 1400px`, seitlicher Innenabstand `clamp(1.25rem, 4vw, 4rem)`
- Abschnittsabstände: `clamp(3rem, 6vw, 7rem)`
- Kein Text unter 14 px. Die alten 0.55–0.72rem-Labels und die Kartenkoordinaten verschwinden oder werden vergrößert.

### 5.4 Startseite (Reihenfolge wie im Entwurf)
1. **Navigation:** links das **bestehende Vereinslogo** (`assets/logo.png`), keine Wortmarke. Weil das Logo graue Elemente auf transparentem Grund hat, sitzt es auf einer kleinen weißen, abgerundeten Fläche (Entscheidung des Entwerfers, damit es auf Nachtblau lesbar bleibt). Rechts Start, Training, Über uns, Warum Schach? und „Kontakt“ als Lime-Outline-Pill. Die aktive Seite ist lime.
2. **Hero, zweispaltig:**
   - links Eyebrow „JUGENDSCHACH · SV DETTINGEN/ERMS“ (Koralle), darunter die H1 „Dein Zug**.** Freitags um 18 Uhr**.**“ (erster Punkt lime, zweiter koralle)
   - darunter der Text „Schön, dass du hier bist! Lerne Schach von Grund auf, finde Freunde und spiel in unseren Jugendmannschaften – für alle von 6 bis 18.“
   - Buttons „Probetraining →“ (primär: lime, Text in Nachtblau, Radius 1rem, führt zu `/training`) und „Anfahrt“ (sekundär: halbtransparent mit heller Linie, führt zu `/kontakt`)
   - rechts das **spielbare Brett** (5.5), darunter „Probier selbst einen Zug!“
3. **Info-Leiste mit 3 Boxen:** WANN „Freitags 18:00 – 19:30“ (außer in den Schulferien) · WO „Altes Rathaus 1, Dettingen/Erms“ · WER „Alle von 6 bis 18“ (diese Box in Koralle mit nachtblauem Text, die beiden anderen auf `--surface`).
4. **„In 3 Zügen dabei“:** drei Spalten mit 3 px Linie oben. Die Züge stehen als große Zahlen in Unbounded:
   - **e4** in Lime: Vorbeikommen
   - **e5** in Koralle: Kennenlernen
   - **Sf3** in Lime: Mitspielen

   Die Linie hat jeweils dieselbe Farbe wie der Zug.
5. **WhatsApp-Box** auf `--surface`: Eyebrow „WHATSAPP“, H2 „Nichts mehr verpassen.“ und ein Satz Text. Rechts zwei QR-Codes auf weißem Grund (`assets/qr-jugendschach.png`, `assets/qr-schachkurse.png`) mit den Beschriftungen **„Jugendschach“** und **„Schach-Kurse“**, beide als Links zu den bestehenden Kanälen.
6. **Footer:** Vereinslogo (klein, auf weißer Fläche), Links zu Kontakt, Impressum und Datenschutz, „© 2026 Schachverein Dettingen/Erms e.V.“ Die Jahreszahl bleibt dynamisch.

### 5.5 Schachbrett
- Figurensatz **Merida** (SVG)
- **Helle Felder hellgrün `#D3EBA6`, dunkle Felder blau `#5E73B8`**
- Letzter Zug hervorgehoben: helles Feld `#F2F9B0`, dunkles Feld `#9DB8E8`
- Rahmen `--surface`, Innenabstand .75rem, Radius 1.25rem, weicher dunkler Schatten. Das Brett ist **nicht** gedreht.
- Das Brett startet **immer in der Grundstellung**, und „Brett zurücksetzen“ führt **immer zur Grundstellung** (vom Nutzer bestätigt). Die Hervorhebung zeigt nur den jeweils letzten gespielten Zug. Die bestehende Spiellogik (chess.js, Klick zum Ziehen, Zurücksetzen) bleibt.

### 5.6 Bewegung
- Beim Laden: ein gestaffeltes Einblenden von Eyebrow, H1 und Text/Brett mit leichtem Hochgleiten und Skalieren, ca. 0,7 s, Versatz je 150 ms. Der bestehende `useReveal`-Hook kann für Abschnitte weiter genutzt werden.
- Hover: Buttons heben sich um 3 px.
- `prefers-reduced-motion` wird respektiert.

## 6. Unterseiten

Training, Über uns, Warum Schach?, Kontakt, Impressum, Datenschutz und 404 übernehmen Tokens, Schriften, Skala, Navigation und Footer. Jede Unterseite bekommt einen Seitenkopf aus Eyebrow und großer H1 auf Nachtblau. Inhalte und Reihenfolge bleiben. Die Leaflet-Karte bekommt einen dunklen Rahmen im `--surface`-Stil, die Formularfelder dunkle Flächen, helle Labels und einen Lime-Fokusring. Lange Rechtstexte (Datenschutz, Impressum) bekommen eine angenehme Lesebreite von max. ca. 70 Zeichen.

## 7. Entscheidungen des Entwerfers (vom Nutzer nicht ausdrücklich bestätigt)
- Umsetzung als neuer Anstrich, also Ansatz 1 innerhalb der Übergabe.
- Das Logo sitzt in Navigation und Footer auf einer weißen, abgerundeten Fläche.
- Seitenkopf-Muster für die Unterseiten wie in 6.
- Quellenhinweis für die Merida-Figuren im Impressum.

## 8. Offene Punkte
Keine. Vom Nutzer entschieden: Das **Steinitz-Zitat („Leitbild“)** und die Teaser **„Über uns“ / „Was wir bieten“** werden von der Startseite **entfernt**. Die Unterseiten „Über uns“ und „Warum Schach?“ bleiben über die Navigation erreichbar.

## 9. Dem Umsetzer überlassen
- genaue Abstände, Hover-Details und Breakpoints für Tablet und Handy (Hero stapelt sich, das Brett steht dann unter dem Text)
- Kontrastprüfung nach WCAG AA für alle Text/Hintergrund-Paare
- Aufräumen von nicht mehr genutztem CSS und der Bootstrap-Abhängigkeit, falls sie ungenutzt ist
- Empfohlene Skills in Claude Code: **Impeccable** (Audit/Polish gegen KI-Optik), **Emil Kowalski** (Animationen) und **Web Design Guidelines** aus `vercel-labs/agent-skills` (Barrierefreiheits-Check)

## 10. Nebenbei erledigen
- GitHub Pages für `svd-jugend.github.io` ausschalten (Settings → Pages). Es zeigt sonst das ungebaute Repo an.
- `.agents/` und `ORIGINAL_REQUEST.md` in die `.gitignore` aufnehmen und aus dem Repo entfernen, nur nach Rücksprache.
