// Baut aus der Bankleitzahlendatei der Deutschen Bundesbank eine kompakte Tabelle
// Bankleitzahl → [BIC, Bankname] für den Online-Aufnahmeantrag.
//
// Aktualisieren (die Bundesbank veröffentlicht vierteljährlich eine neue Datei):
//   1. „Bankleitzahlendatei“ im TXT-Format herunterladen:
//      https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/serviceangebot/bankleitzahlen/download-bankleitzahlen-602592
//   2. node scripts/build-bic-table.mjs <Pfad zur blz-aktuell-txt-data.txt>
//
// Format laut Bundesbank: feste Spaltenbreiten, ISO-8859-1, eine Zeile je Bankstelle.
//   Zeichen 1–8 Bankleitzahl, 9 Merkmal (1 = Hauptstelle), 10–67 Bezeichnung, 140–150 BIC

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const input = process.argv[2]
if (!input) {
  console.error('Aufruf: node scripts/build-bic-table.mjs <blz-aktuell-txt-data.txt>')
  process.exit(1)
}

const text = new TextDecoder('latin1').decode(readFileSync(input))
const banks = {}
let lines = 0

for (const line of text.split(/\r?\n/)) {
  if (line.length < 150) continue
  lines++
  const blz = line.slice(0, 8)
  const hauptstelle = line[8] === '1'
  const name = line.slice(9, 67).trim().replace(/\s+/g, ' ')
  const bic = line.slice(139, 150).trim()
  if (!/^\d{8}$/.test(blz) || !hauptstelle || !/^[A-Z0-9]{8}([A-Z0-9]{3})?$/.test(bic)) continue
  banks[blz] = [bic, name]
}

const count = Object.keys(banks).length
if (count < 1000) {
  console.error(`Nur ${count} Banken mit BIC gefunden – ist das die richtige Datei?`)
  process.exit(1)
}

const sorted = Object.fromEntries(Object.entries(banks).sort(([a], [b]) => a.localeCompare(b)))
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'bic-table.json')
writeFileSync(out, JSON.stringify({ stand: new Date().toISOString().slice(0, 10), banks: sorted }) + '\n')
console.log(`${count} Banken mit BIC aus ${lines} Zeilen → ${out}`)
