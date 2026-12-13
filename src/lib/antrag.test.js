// @vitest-environment node
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PDFDocument } from 'pdf-lib'
import {
  isValidGermanIban,
  normalizeIban,
  ibanGroups,
  isMinor,
  formatDate,
  fillAntrag,
} from './antrag'

const template = () => readFileSync(join(process.cwd(), 'assets/downloads/Aufnahmeantrag_SV_Dettingen.pdf'))

// Offizielle Beispiel-IBAN der Bundesbank (gültige Prüfsumme, kein echtes Konto)
const TEST_IBAN = 'DE02120300000000202051'

test('IBAN: deutsche IBAN mit gültiger Prüfsumme wird akzeptiert, auch mit Leerzeichen', () => {
  expect(isValidGermanIban(TEST_IBAN)).toBe(true)
  expect(isValidGermanIban('de02 1203 0000 0000 2020 51')).toBe(true)
})

test('IBAN: falsche Prüfziffer, falsche Länge und andere Länder werden abgelehnt', () => {
  expect(isValidGermanIban('DE03120300000000202051')).toBe(false)
  expect(isValidGermanIban('DE0212030000000020205')).toBe(false)
  expect(isValidGermanIban('AT611904300234573201')).toBe(false)
  expect(isValidGermanIban('')).toBe(false)
})

test('IBAN wird für die Kästchen im Antrag aufgeteilt (ohne „DE“)', () => {
  expect(normalizeIban(' de02 1203 0000 0000 2020 51 ')).toBe(TEST_IBAN)
  expect(ibanGroups(TEST_IBAN)).toEqual(['02', '1203', '0000', '0000', '2020', '51'])
})

test('Minderjährig wird am Stichtag richtig berechnet', () => {
  const today = new Date(2026, 11, 13)
  expect(isMinor('2008-12-14', today)).toBe(true) // wird morgen 18
  expect(isMinor('2008-12-13', today)).toBe(false) // heute 18 geworden
  expect(isMinor('2015-05-01', today)).toBe(true)
  expect(isMinor('', today)).toBe(false)
})

test('Datum wird deutsch geschrieben', () => {
  expect(formatDate('2015-05-01')).toBe('01.05.2015')
  expect(formatDate(new Date(2026, 11, 13))).toBe('13.12.2026')
  expect(formatDate('')).toBe('')
})

test('fillAntrag liefert den zweiseitigen Antrag als PDF, auch mit Umlauten', async () => {
  const bytes = await fillAntrag(template(), {
    nachname: 'Müller-Lüdenscheidt',
    vorname: 'Jörg',
    geburtsdatum: '2015-05-01',
    strasse: 'Hülbener Straße 1',
    plz: '72581',
    ort: 'Dettingen an der Erms',
    mobil: '0170 1234567',
    email: 'test@example.org',
    geburtsort: 'Bad Urach',
    nationalitaet: 'deutsch',
    erziehungsberechtigter: 'Anna Müller-Lüdenscheidt',
    satzung: true,
    datenschutz: true,
    fotos: false,
    kontoGleich: false,
    kontoinhaber: 'Anna Müller-Lüdenscheidt',
    kontoinhaberGeburtsdatum: '1980-02-29',
    kreditinstitut: 'Kreissparkasse Reutlingen',
    iban: TEST_IBAN,
    bic: '',
    datum: new Date(2026, 11, 13),
  })
  expect(Buffer.from(bytes.slice(0, 5)).toString()).toBe('%PDF-')
  const doc = await PDFDocument.load(bytes)
  expect(doc.getPageCount()).toBe(2)
  expect(bytes.length).toBeGreaterThan(template().length)
})
