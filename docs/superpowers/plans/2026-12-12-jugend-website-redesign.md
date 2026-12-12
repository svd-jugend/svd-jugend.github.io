# Redesign Jugend-Website „Richtung B“ – Umsetzungsplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Die bestehende Vite/React-Seite bekommt auf allen Seiten den dunklen, verspielten Look „Richtung B“. Dazu gehören fluide Typografie, Merida-Figuren auf dem Brett und eine neue Startseite. Alle bestehenden Funktionen laufen weiter.

**Architecture:** Neuer Anstrich (Ansatz 1). Routen, Seiten und Komponenten bleiben. `src/index.css` wird durch ein kleines Designsystem in `src/styles/*.css` ersetzt, das über `@import` eingebunden wird. Das Brett wird aus `Home.jsx` in eine eigene Komponente `ChessBoard` gezogen. Die Spiellogik mit chess.js bleibt dabei gleich. Bootstrap fliegt raus, weil es nur über Klassenkollisionen (`.btn`, `.container`) wirkt.

**Tech Stack:** Vite 5, React 18, React Router 6, chess.js, react-leaflet, react-google-recaptcha, sweetalert2, eigenes CSS. Neu nur als devDependencies für Tests: Vitest 2, jsdom, Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-12-jugend-website-redesign-design.md`. Visuelle Referenz: Zeichenfläche „Richtung B – Dunkel & verspielt“ im Design-Canvas. Texte und Maße der Startseite in diesem Plan stammen aus dieser Zeichenfläche.

## Global Constraints

- Kein Tailwind, kein shadcn/ui, kein Next.js, kein Framework-Wechsel. Es bleibt bei Vite, React, React Router und eigenem CSS.
- Tokens: `--bg #0F1535`, `--surface #1A2250`, `--text #E8EAF6`, `--text-strong #FFFFFF`, `--muted #C3C7E0`, `--muted-2 #A9AECF`, `--lime #C8F560`, `--coral #FF6B57`, `--line rgba(255,255,255,.12)` (Varianten .10 bis .25 erlaubt).
- Hintergrund: `radial-gradient(circle at 85% 10%, rgba(200,245,96,.16), transparent 40%), radial-gradient(circle at 5% 70%, rgba(255,107,87,.14), transparent 45%)` auf `--bg`. Keine Blobs, kein `filter: blur`, keine lila Verläufe.
- Schriften: nur **Unbounded** (400/600/800) für Überschriften und Zahlen und **Manrope** (400/500/700) für Fließtext und Navigation, beide über Google Fonts. Cinzel, Instrument Serif und Plus Jakarta Sans dürfen nirgends mehr vorkommen.
- Fließtext `clamp(1.05rem, 0.5rem + 0.7vw, 1.3rem)` / `line-height 1.65`. H1 `clamp(3rem, 0.5rem + 5.4vw, 7.2rem)`, Unbounded 800, `line-height .95`, `letter-spacing -0.04em`. H2 `clamp(2rem, 1rem + 3vw, 4.2rem)`, Unbounded 800, `letter-spacing -0.03em`. H3 `1.4rem`, Unbounded 600. Eyebrow: Unbounded 600, `0.95rem`, uppercase, `letter-spacing .06em`.
- Container `max-width: 1400px`, Innenabstand seitlich `clamp(1.25rem, 4vw, 4rem)`, Abschnittsabstand `clamp(3rem, 6vw, 7rem)`.
- **Kein Text unter 14 px (0.875rem)**, auch nicht bei Leaflet-Attribution und Popups.
- Brett: helle Felder `#D3EBA6`, dunkle `#5E73B8`, letzter Zug hell `#F2F9B0` und dunkel `#9DB8E8`. Startet immer in der Grundstellung, „Brett zurücksetzen“ führt immer dorthin. Nicht gedreht.
- Merida-SVGs liegen lokal unter `assets/pieces/merida/` (Quelle `lichess-org/lila`, `public/piece/merida/`, GPLv2+, Armando Hernandez Marroquin) und werden nicht verlinkt. Quellenhinweis steht im Impressum.
- Dürfen nicht kaputtgehen: Kontaktformular (Endpunkt und Felder `name`, `email`, `nachricht` unverändert), reCAPTCHA-Sitekey `6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA` in Formular und E-Mail-Schutz, Leaflet-Karte, spielbares Brett mit Zurücksetzen, WhatsApp-Links, `public/staticwebapp.config.json` (unverändert).
- `prefers-reduced-motion: reduce` schaltet alle Animationen ab, Inhalte bleiben dabei sichtbar.
- Kontrast nach WCAG AA (≥ 4.5:1 für Text) für alle Text/Hintergrund-Paare.
- Arbeit auf dem Branch `redesign/richtung-b`, nicht auf `main`. Ein Push auf `main` deployt sofort.

## Review Focus

1. **Lange deutsche Wörter auf dem Handy (375 px):** „Datenschutzerklärung“ oder „Trainingszeiten“ in Unbounded 800 mit 3 rem sind breiter als der Bildschirm. Erwartet: keine horizontale Scrollleiste, die Überschrift trennt sauber (`hyphens: auto`, `overflow-wrap: break-word`). Abgedeckt durch den Overflow-Check in Task 7.
2. **Tastaturbedienung des Bretts:** Wer ohne Maus kommt, muss ziehen und zurücksetzen können. Erwartet: Felder sind fokussierbare Buttons mit sprechendem Namen („e2, weißer Bauer“) und sichtbarem Lime-Fokusring. Test in Task 2.
3. **Formular ohne gelöstes reCAPTCHA:** Nach dem Restyling darf kein Request an das Apps Script rausgehen, solange das reCAPTCHA nicht gelöst ist. Mit Token geht genau ein Request mit den drei Feldern raus. Tests in Task 6.
4. **Reduzierte Bewegung:** Bei `prefers-reduced-motion` dürfen Hero-Texte nicht unsichtbar bleiben (`opacity: 0` aus der Keyframe-Startposition). Guard-Test in Task 4.
5. **Direktaufruf von Unterseiten und Figuren-Dateien in Azure:** Ein Neuladen von `/kontakt` muss die App liefern, die SVGs dagegen nicht auf `index.html` umleiten. Guard-Test auf die Config in Task 1, Prüfung von `dist/` in Task 7.

---

## Dateistruktur

| Datei | Zuständigkeit |
|---|---|
| `src/index.css` | nur noch `@import` der Dateien in `src/styles/` |
| `src/styles/tokens.css` | `:root`-Variablen (Farben, Schriften, Skala, Abstände, Easing) |
| `src/styles/base.css` | Reset, Body samt Hintergrund, Überschriften, Links, `.container`, `.section`, `.eyebrow`, `.btn*`, Fokus, `.reveal-element`, reduzierte Bewegung |
| `src/styles/chrome.css` | Header/Navigation, Footer, `.page-hero` (Seitenkopf der Unterseiten) |
| `src/styles/board.css` | Brett |
| `src/styles/home.css` | Hero, Info-Leiste, „In 3 Zügen dabei“, WhatsApp-Box, Lade-Animation |
| `src/styles/pages.css` | Training, Über uns, Warum Schach, 404 (editorial-grid, detail-table, Schach-Pfad, FAQ, numbered-grid, Bild) |
| `src/styles/contact.css` | Kartenrahmen, Leaflet-Overrides, Formular, reCAPTCHA, SweetAlert-Popup |
| `src/styles/legal.css` | Impressum/Datenschutz mit Lesebreite |
| `src/components/pieces.js` | Merida-URLs und deutsche Figurennamen |
| `src/components/ChessBoard.jsx` | spielbares Brett |
| `assets/pieces/merida/*.svg` + `LICENSE.md` | Figuren und Lizenzhinweis |
| `src/test/setup.js`, `src/test/*.test.js(x)` | Test-Setup und Guard-Tests, Komponententests liegen neben den Komponenten |

---

### Task 1: Fundament: Test-Setup, Tokens, Basis-CSS, Schriften, Bootstrap raus

**Files:**
- Modify: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/index.css` (komplett ersetzt)
- Create: `src/styles/tokens.css`, `src/styles/base.css`, `src/test/setup.js`, `src/test/design-guards.test.js`

**Interfaces:**
- Produces: CSS-Variablen `--container (1400px) --bg --surface --text --text-strong --muted --muted-2 --lime --coral --line --line-strong (rgba(255,255,255,.25)) --font-display ('Unbounded', system-ui, sans-serif) --font-body ('Manrope', system-ui, sans-serif) --fs-body --fs-h1 --fs-h2 --fs-h3 (1.4rem) --space-section --pad-x --radius-sm (.75rem) --radius-md (1rem) --radius-lg (1.5rem) --ease-out (cubic-bezier(.16,1,.3,1))`. Klassen `.container`, `.section`, `.eyebrow`, `.eyebrow--coral`, `.eyebrow--lime`, `.btn`, `.btn-primary`, `.btn-secondary`, `.reveal-element(.visible)`, `.visually-hidden`. Script `npm test` (= `vitest run`).
- Produces für Tests: `src/test/setup.js` stellt jest-dom bereit und einen `IntersectionObserver`-Stub (observe/unobserve/disconnect als No-ops).

- [ ] **Step 1: Branch anlegen**

Run: `git switch -c redesign/richtung-b`
Expected: `Switched to a new branch 'redesign/richtung-b'`

- [ ] **Step 2: Test-Werkzeuge installieren**

Run: `npm i -D vitest@^2.1 jsdom@^25 @testing-library/react@^16 @testing-library/dom@^10 @testing-library/jest-dom@^6 @testing-library/user-event@^14`
Danach in `package.json` `"test": "vitest run"` ergänzen. In `vite.config.js` kommt `test: { environment: 'jsdom', globals: true, setupFiles: './src/test/setup.js' }` dazu.

- [ ] **Step 3: Guard-Tests schreiben (`src/test/design-guards.test.js`)**

Liest Dateien mit `node:fs` und prüft:
```js
test('index.html lädt nur Unbounded und Manrope', () => {
  // html enthält 'family=Unbounded:wght@400;600;800' und 'family=Manrope:wght@400;500;700'
  // html enthält weder 'Cinzel' noch 'Instrument+Serif' noch 'Plus+Jakarta'
})
test('CSS enthält keine alten Schriften und kein Gold', () => {
  // alle Dateien in src/styles/*.css + src/index.css: kein /Cinzel|Instrument Serif|Plus Jakarta|#D4AF37|--color-gold/i
})
test('keine Schriftgröße unter 14px', () => {
  // jedes `font-size: <n>rem|em` mit n >= 0.875, jedes `<n>px` mit n >= 14,
  // bei clamp(...) gilt die Regel für das erste Argument
})
test('Tokens haben die Werte aus der Spec', () => {
  // tokens.css enthält '--bg: #0F1535', '--surface: #1A2250', '--text: #E8EAF6',
  // '--lime: #C8F560', '--coral: #FF6B57', '--container: 1400px'
})
test('Kontraste erreichen WCAG AA', () => {
  // contrastRatio(hexA, hexB) als kleine Hilfsfunktion im Test (relative Luminanz nach WCAG 2.x)
  // >= 4.5 für: E8EAF6/0F1535, E8EAF6/1A2250, A9AECF/0F1535, A9AECF/1A2250,
  //             C8F560/0F1535, C8F560/1A2250, FF6B57/0F1535, 0F1535/C8F560, 0F1535/FF6B57
})
test('Bootstrap ist entfernt', () => {
  // package.json dependencies ohne 'bootstrap'; src/main.jsx ohne 'bootstrap'
})
test('staticwebapp.config.json ist intakt', () => {
  // JSON.parse ok; navigationFallback.rewrite === '/index.html';
  // exclude enthält '/assets/*' und einen Eintrag mit 'svg'
})
```

- [ ] **Step 4: Tests laufen lassen, sie müssen fehlschlagen**

Run: `npm test`
Expected: FAIL bei Schriften, Gold, Tokens, Bootstrap und Schriftgröße. Der Config-Test und der Kontrasttest sind schon grün.

- [ ] **Step 5: Implementieren**

- `index.html`: Kommentar und Font-Link ersetzen durch `https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;800&family=Manrope:wght@400;500;700&display=swap`, dazu `<meta name="theme-color" content="#0F1535" />`.
- `src/main.jsx`: Bootstrap-Import entfernen. Die Leaflet-CSS bleibt vor `./index.css`. `npm uninstall bootstrap`.
- `src/index.css`: kompletter Inhalt wird zu `@import` von `styles/tokens.css, base.css, chrome.css, board.css, home.css, pages.css, contact.css, legal.css`. Die noch fehlenden Dateien werden als leere Dateien mit Kopfkommentar angelegt.
- `base.css`: `body` mit `display:flex; flex-direction:column; min-height:100vh`, `main { flex: 1 }`. `h1, h2` mit `hyphens: auto; overflow-wrap: break-word`. Links in `--lime`. `:focus-visible { outline: 3px solid var(--lime); outline-offset: 3px }`. `.btn` mit Radius `1rem`, Manrope 800, `1.1rem`, Padding `1.1rem 2rem`, `transition: transform .2s var(--ease-out)`, `:hover { transform: translateY(-3px) }`. `.btn-primary` mit lime Hintergrund und `--bg`-Text. `.btn-secondary` mit `rgba(255,255,255,.08)` und `1px solid var(--line-strong)`, Text `--text-strong`. `.reveal-element` mit `opacity: 0` und `translateY(16px)`, `.visible` hebt das auf. Ein `@media (prefers-reduced-motion: reduce)`-Block setzt `animation: none !important; transition: none !important` auf `*` und macht `.reveal-element` sofort sichtbar.

- [ ] **Step 6: Tests und Build**

Run: `npm test` → alle Guard-Tests PASS. Danach `npm run build` → `✓ built`.
Optisch sind die Unterseiten jetzt bis Task 5 und 6 unfertig. Das ist auf dem Branch so gewollt.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json vite.config.js index.html src/main.jsx src/index.css src/styles src/test
git commit -m "Redesign: Designsystem-Fundament, Test-Setup, Bootstrap entfernt"
```

---

### Task 2: Merida-Figuren und ChessBoard-Komponente

**Files:**
- Create: `assets/pieces/merida/{wK,wQ,wR,wB,wN,wP,bK,bQ,bR,bB,bN,bP}.svg`, `assets/pieces/merida/LICENSE.md`, `src/components/pieces.js`, `src/components/ChessBoard.jsx`, `src/components/ChessBoard.test.jsx`
- Modify: `src/styles/board.css`, `src/test/design-guards.test.js`

**Interfaces:**
- Produces: `pieceSrc(color: 'w'|'b', type: 'p'|'n'|'b'|'r'|'q'|'k'): string` und `pieceName(color, type): string` (z. B. „weißer Bauer“, „schwarze Dame“) aus `src/components/pieces.js`.
- Produces: `export default function ChessBoard()` ohne Props. Rendert `.board-frame > .board-grid` mit 64 `<button type="button" class="square square-light|square-dark [selected] [legal-dest] [has-piece] [last-move]" data-square="e2" aria-label="e2, weißer Bauer" | "e4, leer">`. Darunter ein `<button class="btn btn-secondary board-reset">Brett zurücksetzen</button>`.

- [ ] **Step 1: Figuren herunterladen**

Alle 12 Dateien von `https://raw.githubusercontent.com/lichess-org/lila/master/public/piece/merida/<Name>.svg` nach `assets/pieces/merida/` (curl-Schleife). Dann `LICENSE.md` mit Quelle (Repo-URL und Pfad), Urheber Armando Hernandez Marroquin, Lizenz GPLv2 oder später, Link `https://www.gnu.org/licenses/old-licenses/gpl-2.0.html` und Abrufdatum.

- [ ] **Step 2: Guard-Test ergänzen und fehlgeschlagene Tests schreiben**

In `design-guards.test.js`: Alle 12 Dateien existieren und enthalten `<svg`. `LICENSE.md` enthält „GPL“ und „Armando Hernandez Marroquin“.

`ChessBoard.test.jsx` (mit `userEvent`):
```js
test('Grundstellung: 64 Felder, 32 Figuren', ...)          // 64 Buttons mit /^[a-h][1-8], /; 32 ohne ', leer'
test('Felder sind benannt und eingefärbt', ...)            // a1 = 'a1, weißer Turm', e8 = 'e8, schwarzer König',
                                                           // d1 = 'd1, weiße Dame'; a8 hat square-light, h8 square-dark
test('Figurenbild kommt aus Merida', ...)                  // img in e1 hat src mit 'wK'
test('Klick e2 zeigt legale Ziele', ...)                   // e2 selected; e3 und e4 legal-dest
test('Zug e2-e4 wird gespielt und markiert', ...)          // e4 'e4, weißer Bauer', e2 'e2, leer';
                                                           // genau e2 und e4 haben last-move
test('nur der letzte Zug ist markiert', ...)               // danach e7-e5: genau e7 und e5 haben last-move
test('illegaler Zug ändert nichts', ...)                   // e2 dann e5: Stellung gleich, kein last-move
test('Figur der falschen Farbe lässt sich nicht wählen', ...) // Klick e7 zu Beginn: keine selected-Klasse
test('Zurücksetzen führt zur Grundstellung', ...)          // nach e2-e4, e7-e5 und Auswahl g1: Reset ⇒ e2 weißer Bauer,
                                                           // kein last-move, kein selected
test('Brett ist per Tastatur spielbar', ...)               // Tab auf e2, Enter, Fokus auf e4, Enter ⇒ Zug gespielt
```

- [ ] **Step 3: Tests laufen lassen, sie müssen fehlschlagen**

Run: `npm test -- ChessBoard` → FAIL („Failed to resolve import ./ChessBoard“)

- [ ] **Step 4: Implementieren**

- `pieces.js`: `import.meta.glob('../../assets/pieces/merida/*.svg', { eager: true, query: '?url', import: 'default' })`. Die Map ist nach Dateinamen geschlüsselt (`wK` …). Namen: p Bauer, n Springer, b Läufer, r Turm, q Dame, k König. Bei der Dame lautet das Adjektiv „weiße/schwarze“, sonst „weißer/schwarzer“.
- `ChessBoard.jsx`: Die Logik kommt aus `Home.jsx` (FEN-State, `indexToSquare`, Auswahl, Promotion `'q'`). Neu ist der State `lastMove: { from, to } | null`. Er wird bei erfolgreichem Zug gesetzt und beim Reset auf `null` zurückgesetzt. Der Reset setzt auch `selectedSquare` auf `null`. Das `<img>` ist `alt=""` und `draggable={false}`, weil der Name am Button hängt. Koordinaten-Beschriftungen entfallen, wie im Entwurf.
- `board.css`: `.board-frame` mit `width: min(100%, 540px)`, `padding: .75rem`, `border-radius: 1.25rem`, `background: var(--surface)`, `border: 1px solid var(--line)`, `box-shadow: 0 30px 70px -25px rgba(0,0,0,.6)`. `.board-grid` mit `grid-template-columns: repeat(8, minmax(0,1fr))`, `border-radius: .75rem`, `overflow: hidden`. `.square` mit `aspect-ratio: 1`, randlos, Figur 88 %. Feldfarben und `last-move`-Farben wie in den Global Constraints. `.selected` mit `box-shadow: inset 0 0 0 4px rgba(15,21,53,.55)`. `.legal-dest::after` als Punkt mit 28 % Durchmesser in `rgba(15,21,53,.35)`, bei `.has-piece` ein Ring mit 4 px. `.square:focus-visible` mit `outline: 3px solid var(--lime); outline-offset: -3px`. Hover hebt die Figur leicht an (`translateY(-2px)`), aber nur bei `(hover: hover)`.

- [ ] **Step 5: Tests laufen lassen**

Run: `npm test` → PASS

- [ ] **Step 6: Commit**

```bash
git add assets/pieces src/components/pieces.js src/components/ChessBoard.jsx src/components/ChessBoard.test.jsx src/styles/board.css src/test/design-guards.test.js
git commit -m "Brett als Komponente mit Merida-Figuren und Markierung des letzten Zugs"
```

---

### Task 3: Navigation, Footer, Seitenkopf

**Files:**
- Modify: `src/components/Header.jsx`, `src/components/Footer.jsx`, `src/styles/chrome.css`
- Create: `src/components/Header.test.jsx`, `src/components/Footer.test.jsx`

**Interfaces:**
- Consumes: `.container`, Tokens aus Task 1.
- Produces: `.page-hero > .container > .eyebrow + h1` als Seitenkopf-Muster für Task 5 und 6. Das Markup existiert schon in allen Unterseiten.

- [ ] **Step 1: Fehlgeschlagene Tests schreiben** (mit `MemoryRouter`)

```js
// Header, initialEntries ['/training']
test('Navigation hat genau Start, Training, Über uns, Warum Schach?, Kontakt', ...)
  // within(getByRole('navigation', {name:'Hauptnavigation'})).getAllByRole('link') → Texte in dieser Reihenfolge
test('aktive Seite ist markiert', ...)        // Link 'Training' hat aria-current="page" und Klasse active
test('Kontakt ist die Pill', ...)             // Link 'Kontakt' hat Klasse nav-cta
test('Logo führt zur Startseite', ...)        // Link mit Namen 'Startseite – Schachverein Dettingen/Erms e.V.' → href '/',
                                              // enthält img alt 'Logo Schachverein Dettingen/Erms e.V.'
test('Header enthält keine H1', ...)          // queryByRole('heading', {level:1}) === null
// Footer
test('Footer-Links', ...)                     // Kontakt → /kontakt, Impressum → /impressum, Datenschutz → /datenschutz
test('Copyright mit aktuellem Jahr', ...)     // `© ${new Date().getFullYear()} Schachverein Dettingen/Erms e.V.`
```

- [ ] **Step 2: Tests laufen lassen, sie müssen fehlschlagen**

Run: `npm test -- Header Footer` → FAIL (alte Linktexte, H1 vorhanden)

- [ ] **Step 3: Implementieren**

- `Header.jsx`: `<header class="site-header"><div class="container site-header-inner">`. Darin das Logo als `<Link to="/" class="logo-badge">` mit `assets/logo.png` (68 px, unter 760 px Breite 56 px) und `<nav aria-label="Hauptnavigation" class="site-nav">` mit fünf `NavLink`s. „Start“ bekommt `end`, „Kontakt“ zusätzlich `nav-cta`. Datenschutz und Impressum wandern in den Footer. Der Willkommens-Block mit H1 entfällt.
- `Footer.jsx`: Logo 48 px in `.logo-badge.logo-badge--small`, Links Kontakt/Impressum/Datenschutz, Copyright mit dynamischem Jahr.
- `chrome.css`: `.logo-badge` mit weißem Grund, `border-radius: 1rem`, `padding: .4rem` (klein: `.8rem` / `.3rem`). Header-Padding `1.6rem var(--pad-x)`. Die Nav nutzt Manrope 700 mit `1.05rem`, `gap: clamp(1rem, 2vw, 2rem)`, Links in `--text-strong`, `.active` in `--lime`. `.nav-cta` mit `2px solid var(--lime)`, Text lime, `border-radius: 999px`, `padding: .6rem 1.2rem`. Unter 760 px bricht die Nav in eine zweite Zeile um, jedes Linkziel ist mindestens 44 px hoch. Footer: `border-top: 1px solid var(--line)`, Text `--muted-2`, `1rem`, Flex mit Umbruch. `.page-hero` mit `padding-block: clamp(3rem, 6vw, 6rem) clamp(2rem, 4vw, 4rem)`, ohne eigene Fläche, damit der Nachtblau-Hintergrund durchscheint. Eyebrow in Koralle, `h1` mit `--fs-h1` und `max-width: 18ch`.

- [ ] **Step 4: Tests laufen lassen**

Run: `npm test` → PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/Header.jsx src/components/Footer.jsx src/components/*.test.jsx src/styles/chrome.css
git commit -m "Navigation, Footer und Seitenkopf im neuen Look"
```

---

### Task 4: Startseite

**Files:**
- Modify: `src/pages/Home.jsx` (Inhalt nach Entwurf neu, Brett über `ChessBoard`), `src/styles/home.css`, `src/test/design-guards.test.js`
- Create: `src/pages/Home.test.jsx`

**Interfaces:**
- Consumes: `ChessBoard` (Task 2), `.btn-primary/.btn-secondary`, `.eyebrow--coral/--lime` (Task 1), `useReveal` (bestehend).

- [ ] **Step 1: Fehlgeschlagene Tests schreiben**

```js
test('Hero-Überschrift', ...)      // heading level 1 toHaveTextContent('Dein Zug. Freitags um 18 Uhr.')
test('Hero-Text', ...)             // 'Schön, dass du hier bist! Lerne Schach von Grund auf, finde Freunde und spiel in unseren Jugendmannschaften – für alle von 6 bis 18.'
test('Buttons', ...)               // link /Probetraining/ → '/training'; link 'Anfahrt' → '/kontakt'
test('Brett und Hinweis', ...)     // 64 Feld-Buttons; Text 'Probier selbst einen Zug!'
test('Info-Leiste', ...)           // die <dl> hat toHaveTextContent für jeden dieser Teile (wegen <br> nicht per exaktem getByText):
                                   // 'Wann','Freitags 18:00 – 19:30','außer in den Schulferien','Wo','Altes Rathaus 1','Dettingen/Erms',
                                   // 'Wer','Alle von 6 bis 18','Einsteiger und Turnierspieler'
test('In 3 Zügen dabei', ...)      // heading level 2 'In 3 Zügen dabei'; 'e4','e5','Sf3'; h3 Vorbeikommen, Kennenlernen, Mitspielen
test('WhatsApp-Box', ...)          // h2 'Nichts mehr verpassen.'; link 'Jugendschach' → https://whatsapp.com/channel/0029VaswjkC8PgsFsFQNHB3G;
                                   // link 'Schach-Kurse' → https://whatsapp.com/channel/0029VbAt84O4tRryIvqp7V2t; beide target=_blank, rel enthält noopener
test('entfernte Inhalte', ...)     // queryByText(/Steinitz/), /Leitbild/, /Was wir bieten/ sind null
```
In `design-guards.test.js`: `home.css` enthält `prefers-reduced-motion` und darin `.anim-in` mit `animation: none` und `opacity: 1`.

- [ ] **Step 2: Tests laufen lassen, sie müssen fehlschlagen**

Run: `npm test -- Home` → FAIL

- [ ] **Step 3: Implementieren**

Struktur und Texte folgen der Zeichenfläche „Richtung B“:
- **Hero** `section.hero.container` als Flex mit Umbruch, `gap: clamp(2.5rem, 5vw, 5rem)`. Textspalte `flex: 1 1 560px`, Brettspalte `flex: 1 1 420px`, beide mit `min-width: 0`. Die Brettspalte bricht auf schmalen Schirmen unter den Text. Eyebrow `.eyebrow--coral` „Jugendschach · SV Dettingen/Erms“, Großbuchstaben per CSS. H1 als `Dein Zug<span class="dot-lime">.</span> <br />Freitags <br />um 18 Uhr<span class="dot-coral">.</span>`. Text in `--muted` mit `max-width: 34rem` und `font-size: 1.1em`. Buttons `Probetraining <span aria-hidden="true">→</span>` und `Anfahrt`. Rechts `<ChessBoard />` und `<p class="board-hint">Probier selbst einen Zug!</p>` in `--muted-2`, `0.95rem`.
- **Lade-Animation:** `@keyframes pop { from { opacity: 0; transform: translateY(20px) scale(.96) } }`. `.anim-in { animation: pop .7s var(--ease-out) both }`, `.d2` mit 150 ms Verzögerung, `.d3` mit 300 ms. Eyebrow d1, H1 d2, Text/Buttons und Brett d3. Bei reduzierter Bewegung gilt `animation: none; opacity: 1; transform: none`.
- **Info-Leiste** als `<dl class="info-grid">` mit drei `div.info-box`, `grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))`, `gap: 1.25rem`. Box-Stil: `--surface`, `1px solid rgba(255,255,255,.1)`, Radius `1.5rem`, Padding `2rem`. `dt` in Unbounded `0.9rem`, lime, Großbuchstaben. `dd` in Unbounded 600, `1.6rem`, weiß. Der Zusatz steht als `<span class="info-sub">` in `--muted-2` mit `0.95rem`. Die dritte Box `.info-box--coral` hat Koralle als Hintergrund, `dt`/`dd`/Zusatz sind dort `--bg`, `dd` in 800.
- **„In 3 Zügen dabei“:** H2 und darunter ein `ol.steps` mit gleichem Raster (min 300 px). Jedes `li.step--lime|--coral` hat `border-top: 3px solid currentColor`-Farbe des Zugs. Der Zug steht in `.step-move` (Unbounded 800, `3rem`, Zugfarbe), dann `h3` und `p` in `--muted`. Texte: „Komm freitags ab 18 Uhr unverbindlich zur Schnupperstunde.“ / „Figuren und Regeln spielerisch lernen oder direkt Partien spielen.“ / „In Jugendmannschaften antreten und Turniere spielen.“
- **WhatsApp-Box** `.whatsapp-box`: `--surface`, Radius `1.5rem`, Padding `clamp(2rem, 4vw, 3.5rem)`, Flex mit Umbruch. Eyebrow `.eyebrow--lime` „WhatsApp“, H2 `clamp(1.8rem, 1rem + 2vw, 3rem)` als „Nichts mehr verpassen<span class="dot-coral">.</span>“. Text: „Tritt unseren WhatsApp-Kanälen bei und bekomm Termine und Neuigkeiten direkt aufs Handy.“ Die QR-Links sind Spalten mit dem Bild (150 px, weißer Grund, `padding .5rem`, Radius `.8rem`, Alt-Text „QR-Code für den WhatsApp-Kanal Jugendschach“ bzw. „… Schach-Kurse“) und der Beschriftung in Manrope 700.
- Die drei unteren Abschnitte bekommen `reveal-element` mit `useReveal()`. Die Imports von `logo_keintext.png`, `waswirbieten.png` und `chess.js` verschwinden aus `Home.jsx`.

- [ ] **Step 4: Tests laufen lassen**

Run: `npm test` → PASS

- [ ] **Step 5: Commit**

```bash
git add src/pages/Home.jsx src/pages/Home.test.jsx src/styles/home.css src/test/design-guards.test.js
git commit -m "Startseite nach Entwurf Richtung B"
```

---

### Task 5: Training, Über uns, Warum Schach, 404

**Files:**
- Modify: `src/pages/Training.jsx`, `src/pages/UeberUns.jsx`, `src/pages/WarumSchach.jsx`, `src/pages/NotFound.jsx`, `src/styles/pages.css`, `src/test/design-guards.test.js`
- Create: `src/pages/Training.test.jsx`

**Interfaces:**
- Consumes: `pieceSrc` (Task 2), `.page-hero` (Task 3), `.btn*`, `.eyebrow*` (Task 1).

- [ ] **Step 1: Fehlgeschlagene Tests schreiben**

Guard in `design-guards.test.js`, vorerst nur für diese vier Dateien: Kein `var(--color-`, `var(--font-accent)`, `rgba(26, 20, 16`, `rgba(250, 248, 244` und kein `gold-divider`.

`Training.test.jsx` sichert das bestehende Verhalten:
```js
test('Schach-Pfad zeigt Stufe 1 und wechselt per Klick', ...)   // h3 'Stufe 1: Bauer (Grundlagen)'; Klick auf Button 'Schach-Stufe Stufe 3: Turm … anzeigen' ⇒ h3 'Stufe 3: Turm (Eröffnung & Endspiel)'
test('Stufen-Icons sind Merida-Bilder', ...)                   // 5 img in .chess-path-icon, src enthält wP, wN, wR, wQ, wK
test('FAQ klappt auf', ...)                                    // erster FAQ-Button aria-expanded false ⇒ Klick ⇒ true
```

- [ ] **Step 2: Tests laufen lassen, sie müssen fehlschlagen**

Run: `npm test -- Training design-guards` → FAIL

- [ ] **Step 3: Implementieren**

- Inline-Styles mit alten Farben, Schriften oder Größen entfernen. Was davon Layout war (Abstände), wird zu Klassen in `pages.css`. Erlaubt bleibt nur die dynamische Breite `chess-path-line-active`. Die Eyebrows der Seitenköpfe verlieren ihr Inline-`color`.
- `gold-divider` heißt jetzt `section-rule` (3 px, lime, 3 rem breit).
- Training: `levels[].icon` (Unicode) wird zu `piece: 'p'|'n'|'r'|'q'|'k'`, gerendert als `<img src={pieceSrc('w', piece)} alt="" />`. Das FAQ-Kronen-Symbol ♛ wird zu einem `+` (`aria-hidden`), das sich beim Öffnen per CSS um 45° dreht. Texte bleiben unverändert.
- `pages.css`: `.page-wrapper` mit Abstand `--space-section`. `.content-section + .content-section` als Abschnittsfolge, `.editorial-divider` als `1px var(--line)`. `.editorial-grid` zweispaltig (`minmax(0,1fr) minmax(0,2fr)`), unter 900 px einspaltig. `.detail-table`/`.detail-row` mit Linien in `--line`, Labels als Unbounded-Eyebrow (≥ .875rem, lime). Der Schach-Pfad bekommt eine Linie in `--line`, die aktive Linie in lime, Icons in 64-px-Kreisen auf `--surface` und aktiv einen lime Ring. `.chess-level-content` als Karte auf `--surface` mit Radius `1.5rem`, Badge in Koralle mit `--bg`-Text. FAQ-Trigger in voller Breite, Manrope 700, Linien in `--line`. `.numbered-num` in Unbounded 800, lime. `.content-image` mit Radius `1.25rem`. Das alte Gold-Border entfällt, die `springer-reveal`-Animation bleibt. Keine Kachel-Raster mit bunten Flächen: Karten nur auf `--surface`.
- 404: Eyebrow „Fehler 404“, H1 „Nicht gefunden.“, Text in `--muted`, Button `btn btn-secondary`. Die Inline-Styles entfallen.

- [ ] **Step 4: Tests laufen lassen**

Run: `npm test` → PASS

- [ ] **Step 5: Commit**

```bash
git add src/pages/Training.jsx src/pages/Training.test.jsx src/pages/UeberUns.jsx src/pages/WarumSchach.jsx src/pages/NotFound.jsx src/styles/pages.css src/test/design-guards.test.js
git commit -m "Unterseiten Training, Über uns, Warum Schach und 404 im neuen Look"
```

---

### Task 6: Kontakt (Formular, reCAPTCHA, Karte) und Rechtsseiten samt Merida-Hinweis

**Files:**
- Modify: `src/pages/Kontakt.jsx`, `src/components/ContactForm.jsx`, `src/components/EmailProtection.jsx`, `src/components/LeafletMap.jsx` (nur falls nötig, siehe unten), `src/pages/Impressum.jsx`, `src/pages/Datenschutz.jsx` (nur Klassen), `src/styles/contact.css`, `src/styles/legal.css`, `src/test/design-guards.test.js`
- Create: `src/components/ContactForm.test.jsx`, `src/pages/Kontakt.test.jsx`, `src/pages/Impressum.test.jsx`

**Interfaces:**
- Consumes: `.btn-primary` (Task 1), `.page-hero` (Task 3).

- [ ] **Step 1: Fehlgeschlagene Tests schreiben**

`ContactForm.test.jsx`: `react-google-recaptcha` wird mit `vi.mock` zu einer `forwardRef`-Komponente, die `getValue()` (Rückgabe steuerbar) und `reset()` bereitstellt. `sweetalert2` wird gemockt (`Swal.fire` als `vi.fn().mockResolvedValue({})`). `fetch` per `vi.stubGlobal`.
```js
test('ohne reCAPTCHA-Token kein Request', ...)    // Felder füllen, Submit ⇒ fetch nicht aufgerufen; Swal.fire mit title 'Bitte bestätigen'
test('mit Token genau ein Request', ...)          // getValue ⇒ 'tok'; Submit ⇒ fetch 1× mit der Apps-Script-URL aus ContactForm,
                                                  // method 'POST', body FormData mit name/email/nachricht; danach Felder leer
test('reCAPTCHA nutzt Sitekey und dunkles Theme', ...) // Mock erhält sitekey '6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA', theme 'dark'
test('Felder bleiben erreichbar', ...)            // getByLabelText('Name'), ('E-Mail-Adresse'), ('Deine Nachricht an uns'); Button 'Nachricht senden'
```
`Kontakt.test.jsx` (mit `vi.mock('../components/LeafletMap', () => ({ default: () => <div data-testid="map" /> }))`):
```js
test('Karte im Rahmen, keine Mini-Koordinaten', ...)  // getByTestId('map') in .map-frame; queryByText('SVD // DETTINGEN') null
test('Adresse und Jugendleiter bleiben', ...)        // 'Tim Winterstein', 'Altes Rathaus, Hülbener Straße 1'
```
`Impressum.test.jsx`:
```js
test('Quellenhinweis Merida', ...)  // Text enthält 'Merida', 'Armando Hernandez Marroquin', 'GPL';
                                    // Link auf 'https://github.com/lichess-org/lila'
```
Guard in `design-guards.test.js`: Der Inline-Style-Check aus Task 5 gilt jetzt für **alle** Dateien `src/**/*.jsx`. `contact.css` enthält eine Regel für `.leaflet-container` mit `font-size` ≥ .875rem. Die Schriftgrößen-Regel aus Task 1 deckt das ab.

- [ ] **Step 2: Tests laufen lassen, sie müssen fehlschlagen**

Run: `npm test` → FAIL (theme, Koordinaten, Impressum, Inline-Styles)

- [ ] **Step 3: Implementieren**

- `ContactForm.jsx`: `<ReCAPTCHA theme="dark" …>`. Alle `Swal.fire`-Aufrufe bekommen `buttonsStyling: false, customClass: { confirmButton: 'btn btn-primary' }`, das alte `confirmButtonColor` entfällt. Inline-Styles werden zu Klassen. Die Überschrift wird zur Eyebrow „Kontaktiere uns direkt hier“ (Tippfehler „KONTATKIERE“ korrigiert). Logik, Endpunkt und Feldnamen bleiben unverändert.
- `EmailProtection.jsx`: `theme="dark"`, das Inline-Style wird zur Klasse `.email-protection`.
- `Kontakt.jsx`: Die vier `map-coord-*`-Divs entfallen, `map-frame-wrap` heißt jetzt `map-frame`. Inline-Styles werden zu Klassen, Labels „Jugendleiter“, „E-Mail“, „Trainingslokal“ als `.eyebrow--lime`. Texte bleiben.
- `contact.css`: `.map-frame` mit `--surface`, `1px solid var(--line)`, Radius `1.25rem`, Padding `.75rem`. `#map` mit `height: clamp(320px, 40vw, 480px)` und Radius `.75rem`. Heute fehlt diese Höhe im CSS, im Browser prüfen. `.leaflet-container { font-size: .875rem; font-family: var(--font-body) }`, `.leaflet-popup-content { font-size: 1rem }`. Formular: Felder mit `rgba(255,255,255,.06)`, `1px solid var(--line-strong)`, Radius `.75rem`, Padding `1.4rem 1rem .6rem`, Text `--text-strong`. Das Floating-Label sitzt innen, liegt im Ruhezustand in `--muted` und schwebt mit `.875rem` in lime nach oben. `:focus` mit `box-shadow: 0 0 0 3px var(--lime)`. Senden-Button in voller Breite. `.swal2-popup` mit `--surface`, `--text` und Radius `1.5rem`, Titel in Unbounded.
- `Impressum.jsx`: Neuer Abschnitt vor dem Generator-Hinweis. `<h2>Bildnachweis Schachfiguren</h2>` und der Text: „Die Schachfiguren auf dieser Website sind der Figurensatz „Merida“ von Armando Hernandez Marroquin, übernommen aus dem Open-Source-Projekt Lichess (<a href="https://github.com/lichess-org/lila">github.com/lichess-org/lila</a>). Sie stehen unter der GNU General Public License, Version 2 oder später (<a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html">GPLv2+</a>).“
- `legal.css`: Textinhalt von `.legal-page` mit `max-width: 70ch`. `h2` als `clamp(1.5rem, 1rem + 1.2vw, 2.2rem)`, Unbounded 600. `h3` mit 1.2 rem. Absätze und Listen in `--text`. `dl/dt/dd` sauber abgesetzt (`dt` als lime Eyebrow). Links in lime und unterstrichen, `.index` als zweispaltige Liste ab 900 px. `.seal` und `.generator-hinweis` in `--muted-2` mit `.95rem`. Die Rechtstexte selbst ändern sich nicht.

- [ ] **Step 4: Tests laufen lassen**

Run: `npm test` → PASS

- [ ] **Step 5: Commit**

```bash
git add src/pages/Kontakt.jsx src/pages/Kontakt.test.jsx src/components/ContactForm.jsx src/components/ContactForm.test.jsx src/components/EmailProtection.jsx src/pages/Impressum.jsx src/pages/Impressum.test.jsx src/pages/Datenschutz.jsx src/styles/contact.css src/styles/legal.css src/test/design-guards.test.js
git commit -m "Kontakt, Formular, Karte und Rechtsseiten im neuen Look, Merida-Quellenhinweis"
```

---

### Task 7: Prüfung im Browser, Build, Audit

**Files:**
- Modify: nur Korrekturen aus den Prüfungen (`src/styles/*.css`, betroffene `.jsx`)

- [ ] **Step 1: Build und Ausgabe prüfen**

Run: `npm test` → alle PASS. Danach `npm run build` → `✓ built`.
Dann prüfen: `dist/staticwebapp.config.json` existiert und ist identisch mit `public/`. In `dist/assets/` liegen 12 gehashte Merida-SVGs. `grep -r "fonts.googleapis.com/css2?family=Unbounded" dist/index.html` findet einen Treffer.

- [ ] **Step 2: Im eingebauten Browser prüfen (`npm run dev`, Breiten 1920, 1440, 768, 375)**

Auf jeder Route (`/`, `/training`, `/ueber_uns`, `/warumschach`, `/kontakt`, `/impressum`, `/datenschutz`, `/gibtsnicht`):
- `document.documentElement.scrollWidth <= innerWidth` → kein horizontaler Überlauf (Review Focus 1).
- Kein sichtbares Textelement mit berechneter `font-size` unter 14 px. Das reCAPTCHA-iframe ist ausgenommen.
- Bei 1920 px ist der Fließtext ≥ 1.25 rem berechnet und der Container 1400 px breit.
- `/`: Zug e2–e4 per Klick und per Tastatur, Markierung des letzten Zugs, Zurücksetzen. Unter 900 px steht das Brett unter dem Text.
- `/kontakt`: Karte sichtbar mit Höhe > 300 px und geladenen Kacheln, Marker-Popup lesbar. reCAPTCHA im Formular und im E-Mail-Schutz wird dunkel gerendert. Das Formular wird **nicht** abgeschickt, damit keine echte Mail rausgeht.
- Neuladen auf `/kontakt` im Preview-Build (`npm run preview`) liefert die Seite.
- Screenshots von `/` bei 1440 und 375 px gegen die Zeichenfläche „Richtung B“ legen.

- [ ] **Step 3: Audit gegen KI-Optik und Barrierefreiheit**

Skills `web-design-guidelines` und `impeccable` (Audit) über die geänderten Dateien laufen lassen. Befunde beheben, wenn sie in den Rahmen der Spec fallen: keine neuen Funktionen, keine Inhaltsänderungen. Den Rest als Notiz an den Nutzer.

- [ ] **Step 4: Tests und Build erneut, dann Commit**

Run: `npm test` und `npm run build` → PASS / `✓ built`

```bash
git add -A src
git commit -m "Feinschliff nach Browser-Prüfung und Audit"
```

Danach `superpowers:finishing-a-development-branch`. Gemergt oder auf `main` gepusht wird nur nach Freigabe durch den Nutzer, denn `main` deployt sofort nach Azure.

---

## Nicht in diesem Plan (aus Spec 10 oder bewusst ausgelassen)

- GitHub Pages abschalten und `.agents/` sowie `ORIGINAL_REQUEST.md` aus dem Repo nehmen: nur nach Rücksprache, eigener Schritt.
- `npm run lint` hat keine ESLint-Konfiguration und bricht heute schon ab. Das gehört nicht zum Redesign.
- `waswirbieten.png`, `logo_keintext.png` (wird von der Karte weiter genutzt) und die alten Root-HTML-Dateien bleiben liegen.
- Der Marker-Schatten der Karte kommt weiter von cdnjs (bestehend, unverändert).
