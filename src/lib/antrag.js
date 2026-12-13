// Online-Aufnahmeantrag: füllt den echten PDF-Antrag des Vereins im Browser aus.
// Es wird nichts verschickt und nichts gespeichert: Die Angaben landen nur in der PDF-Datei,
// die sich die Familie herunterlädt, ausdruckt und unterschreibt.
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import { normalizeIban, isValidGermanIban, ibanGroups, isMinor, formatDate } from './antragHelpers'

export { normalizeIban, isValidGermanIban, ibanGroups, isMinor, formatDate } from './antragHelpers'

/* ── Positionen im Antrag ────────────────────────────────────────── */
// Gemessen im Original-PDF (A4, 595 × 842 pt), Ursprung oben links.
// x0/x1: Anfang und Ende der Schreiblinie, y1: Unterkante der Zeile.
const PAGE_HEIGHT = 841.92

const LINES = {
  // Seite 1
  nachname: { page: 0, x0: 130.2, x1: 393.1, y1: 209.2 },
  vorname: { page: 0, x0: 121.7, x1: 384.6, y1: 223.7 },
  geburtsdatum: { page: 0, x0: 146.7, x1: 391.3, y1: 238.2 },
  strasse: { page: 0, x0: 200.5, x1: 396.1, y1: 252.7 },
  plzOrt: { page: 0, x0: 163.2, x1: 389.4, y1: 267.2 },
  mobil: { page: 0, x0: 124.1, x1: 387.0, y1: 281.9 },
  email: { page: 0, x0: 152.3, x1: 390.6, y1: 296.4 },
  geburtsort: { page: 0, x0: 129.0, x1: 391.9, y1: 310.9 },
  nationalitaet: { page: 0, x0: 132.1, x1: 394.9, y1: 325.4 },
  erziehungsberechtigter: { page: 0, x0: 254.2, x1: 425.4, y1: 360.6 },
  // Seite 2
  kontoinhaber: { page: 1, x0: 201.2, x1: 464.0, y1: 359.1 },
  kontoinhaberGeburtsdatum: { page: 1, x0: 241.5, x1: 455.4, y1: 373.7 },
  kreditinstitut: { page: 1, x0: 200.5, x1: 463.4, y1: 388.2 },
  bic: { page: 1, x0: 95.4, x1: 358.3, y1: 417.3 },
  // „Ort, Datum“ links auf den Unterschriftslinien, rechts bleibt Platz für die Unterschrift
  ortDatum1: { page: 1, x0: 73.9, x1: 240, y1: 496.4 },
  ortDatum2: { page: 1, x0: 70.8, x1: 240, y1: 537.6 },
}

// Kästchen „☐“: y0/y1 = Zeichenzelle. Das sichtbare Quadrat ist kleiner: etwa x 72–77 pt,
// Mitte 13,1 pt unter der Oberkante der Zeichenzelle (im Original nachgemessen).
const BOXES = {
  satzung: { page: 0, y0: 450.3, y1: 475.5 },
  datenschutz: { page: 0, y0: 487.6, y1: 512.8 },
  fotos: { page: 0, y0: 592.1, y1: 617.3 },
  kontoGleich: { page: 1, y0: 317.8, y1: 343.0 },
}
const BOX_CENTER_X = 74.65
const BOX_CENTER_DY = 13.1

const IBAN_BOXES = { page: 1, y1: 402.8, cells: [[127.0, 139.2], [148.2, 172.7], [181.6, 206.0], [215.1, 239.5], [248.4, 272.9], [281.9, 294.1]] }

/* ── PDF ausfüllen ───────────────────────────────────────────────── */

const INK = rgb(0.05, 0.1, 0.45) // dunkles Blau, damit man Eingetragenes vom Vordruck unterscheidet
const SIZE = 10.5
const MIN_SIZE = 6

export async function fillAntrag(templateBytes, data) {
  const doc = await PDFDocument.load(templateBytes)
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)
  const pages = doc.getPages()

  // Die Standardschrift kennt nur westeuropäische Zeichen; alles andere wird zu „?“
  const clean = (text) =>
    [...String(text ?? '').normalize('NFC').replace(/\s+/g, ' ').trim()]
      .map((ch) => {
        try {
          font.encodeText(ch)
          return ch
        } catch {
          return '?'
        }
      })
      .join('')

  const write = (key, value) => {
    const text = clean(value)
    if (!text) return
    const { page, x0, x1, y1 } = LINES[key]
    const maxWidth = x1 - x0 - 4
    let size = SIZE
    while (size > MIN_SIZE && font.widthOfTextAtSize(text, size) > maxWidth) size -= 0.5
    pages[page].drawText(text, { x: x0 + 2, y: PAGE_HEIGHT - y1 + 4.5, size, font, color: INK })
  }

  const tick = (key) => {
    const { page, y0 } = BOXES[key]
    const size = 7
    const w = bold.widthOfTextAtSize('X', size)
    const capHeight = bold.heightAtSize(size, { descender: false }) * 0.72
    pages[page].drawText('X', {
      x: BOX_CENTER_X - w / 2,
      y: PAGE_HEIGHT - (y0 + BOX_CENTER_DY) - capHeight / 2,
      size,
      font: bold,
      color: INK,
    })
  }

  // Seite 1
  write('nachname', data.nachname)
  write('vorname', data.vorname)
  write('geburtsdatum', formatDate(data.geburtsdatum))
  write('strasse', data.strasse)
  write('plzOrt', [data.plz, data.ort].filter(Boolean).join(' '))
  write('mobil', data.mobil)
  write('email', data.email)
  write('geburtsort', data.geburtsort)
  write('nationalitaet', data.nationalitaet)
  if (isMinor(data.geburtsdatum, data.datum)) write('erziehungsberechtigter', data.erziehungsberechtigter)
  if (data.satzung) tick('satzung')
  if (data.datenschutz) tick('datenschutz')
  if (data.fotos) tick('fotos')

  // Seite 2
  if (data.kontoGleich) {
    tick('kontoGleich')
  } else {
    write('kontoinhaber', data.kontoinhaber)
    write('kontoinhaberGeburtsdatum', formatDate(data.kontoinhaberGeburtsdatum))
  }
  write('kreditinstitut', data.kreditinstitut)
  write('bic', normalizeIban(data.bic))

  if (isValidGermanIban(data.iban)) {
    const { page, y1, cells } = IBAN_BOXES
    ibanGroups(data.iban).forEach((group, i) => {
      const [a, b] = cells[i]
      const w = font.widthOfTextAtSize(group, SIZE)
      pages[page].drawText(group, { x: (a + b) / 2 - w / 2, y: PAGE_HEIGHT - y1 + 4.5, size: SIZE, font, color: INK })
    })
  }

  const ortDatum = [clean(data.ort), formatDate(data.datum)].filter(Boolean).join(', ')
  write('ortDatum1', ortDatum)
  if (!data.kontoGleich) write('ortDatum2', ortDatum)

  return doc.save()
}
