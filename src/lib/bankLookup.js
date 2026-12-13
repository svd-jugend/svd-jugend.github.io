// BIC und Bankname zu einer deutschen IBAN – ohne Online-Dienst:
// Die Tabelle stammt aus der Bankleitzahlendatei der Bundesbank (scripts/build-bic-table.mjs)
// und wird erst geladen, wenn jemand eine gültige IBAN eingibt. Die IBAN verlässt den Browser nicht.
import { isValidGermanIban, normalizeIban } from './antragHelpers'

export function blzFromIban(iban) {
  if (!isValidGermanIban(iban)) return null
  return normalizeIban(iban).slice(4, 12)
}

let tablePromise = null
const loadTable = () => {
  tablePromise ??= import('../data/bic-table.json').then((m) => (m.default ?? m).banks)
  return tablePromise
}

export async function lookupBank(iban) {
  const blz = blzFromIban(iban)
  if (!blz) return null
  const banks = await loadTable()
  const entry = banks[blz]
  return entry ? { bic: entry[0], name: entry[1] } : null
}
