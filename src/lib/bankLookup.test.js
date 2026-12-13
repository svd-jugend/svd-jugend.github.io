// @vitest-environment node
import { blzFromIban, lookupBank } from './bankLookup'

// Deutsche IBAN mit gültiger Prüfziffer bauen (für eine Bankleitzahl, die es nicht gibt)
function makeIban(blz, konto = '0000000000') {
  const bban = blz + konto
  const digits = bban + '131400' // D=13, E=14, Prüfziffer 00
  let rest = 0
  for (const d of digits) rest = (rest * 10 + Number(d)) % 97
  return `DE${String(98 - rest).padStart(2, '0')}${bban}`
}

test('Bankleitzahl steckt in den Stellen 5–12 einer gültigen deutschen IBAN', () => {
  expect(blzFromIban('DE02 1203 0000 0000 2020 51')).toBe('12030000')
  expect(blzFromIban('DE03120300000000202051')).toBeNull() // falsche Prüfziffer
  expect(blzFromIban('')).toBeNull()
})

test('BIC und Bankname kommen aus der Bundesbank-Tabelle', async () => {
  expect(await lookupBank('DE02120300000000202051')).toEqual({
    bic: 'BYLADEM1001',
    name: 'Deutsche Kreditbank Berlin',
  })
  expect(await lookupBank(makeIban('64050000'))).toEqual({
    bic: 'SOLADES1REU',
    name: 'Kreissparkasse Reutlingen',
  })
})

test('unbekannte Bankleitzahl oder ungültige IBAN liefert nichts', async () => {
  expect(await lookupBank(makeIban('99999999'))).toBeNull()
  expect(await lookupBank('DE03120300000000202051')).toBeNull()
})
