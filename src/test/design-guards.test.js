import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const read = (p) => readFileSync(join(root, p), 'utf8')

const cssFiles = () => {
  const dir = join(root, 'src/styles')
  const files = existsSync(dir)
    ? readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => `src/styles/${f}`)
    : []
  return [...files, 'src/index.css']
}

function luminance(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]
}

function contrastRatio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

test('index.html lädt nur Unbounded und Manrope', () => {
  const html = read('index.html')
  expect(html).toContain('family=Unbounded:wght@400;600;800')
  expect(html).toContain('family=Manrope:wght@400;500;700')
  expect(html).not.toMatch(/Cinzel|Instrument\+Serif|Plus\+Jakarta/)
})

test('CSS enthält keine alten Schriften und kein Gold', () => {
  for (const f of cssFiles()) {
    expect(read(f), f).not.toMatch(/Cinzel|Instrument Serif|Plus Jakarta|#D4AF37|--color-gold/i)
  }
})

test('keine Schriftgröße unter 14px', () => {
  const offenders = []
  const re = /(font-size|--fs-[\w-]+)\s*:\s*([^;}]+)/gi
  for (const f of cssFiles()) {
    const css = read(f).replace(/\/\*[\s\S]*?\*\//g, '')
    for (const m of css.matchAll(re)) {
      let value = m[2].trim()
      if (value.startsWith('var(')) continue
      const clamp = value.match(/^clamp\(\s*([^,]+),/i)
      if (clamp) value = clamp[1].trim()
      const num = value.match(/^([\d.]+)(rem|em|px)\b/i)
      if (!num) continue
      const px = num[2].toLowerCase() === 'px' ? parseFloat(num[1]) : parseFloat(num[1]) * 16
      if (px < 14) offenders.push(`${f}: ${m[1]}: ${m[2].trim()}`)
    }
  }
  expect(offenders).toEqual([])
})

test('Tokens haben die Werte aus der Spec', () => {
  const tokens = read('src/styles/tokens.css')
  for (const t of [
    '--bg: #0F1535',
    '--surface: #1A2250',
    '--text: #E8EAF6',
    '--lime: #C8F560',
    '--coral: #FF6B57',
    '--container: 1400px',
  ]) {
    expect(tokens).toContain(t)
  }
})

test('Kontraste erreichen WCAG AA', () => {
  const pairs = [
    ['E8EAF6', '0F1535'],
    ['E8EAF6', '1A2250'],
    ['A9AECF', '0F1535'],
    ['A9AECF', '1A2250'],
    ['C8F560', '0F1535'],
    ['C8F560', '1A2250'],
    ['FF6B57', '0F1535'],
    ['0F1535', 'C8F560'],
    ['0F1535', 'FF6B57'],
  ]
  for (const [a, b] of pairs) {
    expect(contrastRatio(a, b), `${a}/${b}`).toBeGreaterThanOrEqual(4.5)
  }
})

test('Bootstrap ist entfernt', () => {
  const pkg = JSON.parse(read('package.json'))
  expect(pkg.dependencies).not.toHaveProperty('bootstrap')
  expect(read('src/main.jsx')).not.toMatch(/bootstrap/i)
})

test('staticwebapp.config.json ist intakt', () => {
  const cfg = JSON.parse(read('public/staticwebapp.config.json'))
  expect(cfg.navigationFallback.rewrite).toBe('/index.html')
  const exclude = cfg.navigationFallback.exclude
  expect(exclude).toContain('/assets/*')
  expect(exclude.some((e) => e.includes('svg'))).toBe(true)
})

test('Merida-Figuren liegen lokal als SVG vor, samt Lizenzhinweis', () => {
  for (const c of ['w', 'b']) {
    for (const t of ['K', 'Q', 'R', 'B', 'N', 'P']) {
      const p = `assets/pieces/merida/${c}${t}.svg`
      expect(existsSync(join(root, p)), p).toBe(true)
      expect(read(p)).toContain('<svg')
    }
  }
  const license = read('assets/pieces/merida/LICENSE.md')
  expect(license).toContain('GPL')
  expect(license).toContain('Armando Hernandez Marroquin')
})

test('home.css: reduzierte Bewegung hält Hero-Texte sichtbar', () => {
  const css = read('src/styles/home.css')
  const m = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*)\}\s*$/)
  expect(css).toContain('prefers-reduced-motion')
  expect(m, 'reduced-motion block at end of file').not.toBeNull()
  const rule = m[1].match(/\.anim-in\s*\{([^}]*)\}/)
  expect(rule, '.anim-in in reduced-motion').not.toBeNull()
  expect(rule[1]).toMatch(/animation:\s*none/)
  expect(rule[1]).toMatch(/opacity:\s*1/)
})

function jsxFiles(dir) {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) => {
    const p = `${dir}/${e.name}`
    if (e.isDirectory()) return jsxFiles(p)
    return e.name.endsWith('.jsx') && !e.name.endsWith('.test.jsx') ? [p] : []
  })
}

test('keine Inline-Reste des alten Themes in src/**/*.jsx', () => {
  for (const f of jsxFiles('src')) {
    const src = read(f)
    for (const bad of ['var(--color-', 'var(--font-accent)', 'rgba(26, 20, 16', 'rgba(250, 248, 244', 'gold-divider']) {
      expect(src, `${f}: ${bad}`).not.toContain(bad)
    }
  }
})

test('Inline-Styles nur für den dynamischen Fortschrittsbalken im Schach-Pfad', () => {
  const offenders = []
  for (const f of jsxFiles('src')) {
    for (const line of read(f).split('\n')) {
      if (/style=\{/.test(line) && !line.includes('activeLevel')) offenders.push(`${f}: ${line.trim()}`)
    }
  }
  expect(offenders).toEqual([])
})

test('contact.css: .leaflet-container hat lesbare Schriftgröße', () => {
  const css = read('src/styles/contact.css')
  const m = css.match(/\.leaflet-container\s*\{([^}]*)\}/)
  expect(m, '.leaflet-container rule').not.toBeNull()
  const fs = m[1].match(/font-size:\s*([\d.]+)rem/)
  expect(fs, 'font-size in rem').not.toBeNull()
  expect(parseFloat(fs[1]) * 16).toBeGreaterThanOrEqual(14)
})

test('alte Gmail-Adresse kommt im Quellcode nicht mehr vor', () => {
  const files = jsxFiles('src').filter((f) => !f.endsWith('.test.jsx'))
  const hits = files.filter((f) => read(f).includes('svd.jugendschach@gmail.com'))
  expect(hits).toEqual([])
})

test('reCAPTCHA-Websiteschlüssel steht nur in src/config.js', () => {
  const keyPattern = /6L[A-Za-z0-9_-]{38}/
  const hits = jsxFiles('src').filter((f) => keyPattern.test(read(f)))
  expect(hits).toEqual([])
  expect(read('src/config.js')).toMatch(keyPattern)
})

test('reCAPTCHA schrumpft auf schmalen Handys statt zu scrollen', () => {
  const css = read('src/styles/contact.css')
  expect(css).toMatch(/\.recaptcha-fit\s*\{[^}]*container-type:\s*inline-size/)
  expect(css).toMatch(/@container\s*\(max-width:\s*301/)
  expect(read('src/components/EmailProtection.jsx')).toContain('className="recaptcha-fit"')
})

test('reCAPTCHA zeigt nur die dunkle Box ohne hellen Iframe-Rand, auf Deutsch', () => {
  const css = read('src/styles/contact.css')
  expect(css).toMatch(/\.recaptcha-fit > div > div\s*\{[^}]*width:\s*302px[^}]*height:\s*76px[^}]*overflow:\s*hidden/)
  expect(read('src/components/EmailProtection.jsx')).toContain('hl="de"')
})

test('bekannte Schreibfehler kommen in den Seiten nicht mehr vor', () => {
  const pages = jsxFiles('src/pages').filter((f) => !f.endsWith('.test.jsx')).map(read).join('\n');
  for (const typo of ['Bauerndiplo,', 'Name, Age,', 'verstoßt', '" is jeder', 'bei Null an', 'Abs.1 ', 'E-Mailversand', 'entsprechend\n            informieren', 'z.B.']) {
    expect(pages, typo).not.toContain(typo);
  }
});

test('Trainingsort heißt überall „Altes Rathaus, Hülbener Straße 1“', () => {
  const all = [...jsxFiles('src/pages'), ...jsxFiles('src/components')].map(read).join('\n');
  expect(all).not.toMatch(/Altes Rathaus 1/);
  expect(read('src/pages/Home.jsx')).toContain('Hülbener Straße 1');
  expect(read('src/pages/Training.jsx')).toContain('Hülbener Straße 1');
});

describe('Technik rund um die Seite', () => {
  const html = read('index.html')

  test('Favicon und iPhone-Symbol werden mit ausgeliefert', () => {
    expect(existsSync(join(root, 'public/favicon.ico'))).toBe(true)
    expect(existsSync(join(root, 'public/apple-touch-icon.png'))).toBe(true)
    expect(html).toContain('href="/favicon.ico"')
    expect(html).toMatch(/<link rel="apple-touch-icon"[^>]*href="\/apple-touch-icon.png"/)
  })

  test('Beschreibung und Vorschau beim Teilen (WhatsApp, Google)', () => {
    expect(html).toMatch(/<meta name="description" content="[^"]{60,160}"/)
    for (const prop of ['og:type', 'og:locale', 'og:site_name', 'og:title', 'og:description', 'og:image', 'og:url', 'og:image:type']) {
      expect(html, prop).toContain(`property="${prop}"`)
    }
    expect(html).toMatch(/property="og:image" content="https:\/\/[^"]+\/og-image.png"/)
    expect(existsSync(join(root, 'public/og-image.png'))).toBe(true)
  })

  test('keine alten HTML-Seiten mehr neben index.html', () => {
    const stray = readdirSync(root).filter((f) => f.endsWith('.html') && f !== 'index.html')
    expect(stray).toEqual([])
    expect(existsSync(join(root, '_legacy_backup'))).toBe(false)
  })

  test('Deploy nutzt actions/checkout@v7', () => {
    const wf = read('.github/workflows/azure-static-web-apps-nice-hill-048c58f10.yml')
    expect(wf).toContain('actions/checkout@v7')
    expect(wf).not.toContain('actions/checkout@v3')
  })
})
