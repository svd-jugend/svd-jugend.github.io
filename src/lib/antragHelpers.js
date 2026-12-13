// Kleine Helfer für den Online-Aufnahmeantrag, ohne pdf-lib:
// Die Formularseite braucht sie sofort, die PDF-Bibliothek erst beim Erstellen.

export const normalizeIban = (value) => String(value || '').replace(/\s+/g, '').toUpperCase()

// Der Antrag hat ein fest gedrucktes „DE“, also nur deutsche IBANs (22 Zeichen, Prüfsumme mod 97).
export function isValidGermanIban(value) {
  const iban = normalizeIban(value)
  if (!/^DE\d{20}$/.test(iban)) return false
  const rearranged = iban.slice(4) + iban.slice(0, 4)
  const digits = rearranged.replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55))
  let rest = 0
  for (const d of digits) rest = (rest * 10 + Number(d)) % 97
  return rest === 1
}

// Für die Kästchen „DE | __ | ____ | ____ | ____ | ____ | __“
export function ibanGroups(value) {
  const rest = normalizeIban(value).slice(2)
  return [rest.slice(0, 2), rest.slice(2, 6), rest.slice(6, 10), rest.slice(10, 14), rest.slice(14, 18), rest.slice(18, 20)]
}

const parseDate = (value) => {
  if (value instanceof Date) return value
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '')
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null
}

export function isMinor(birthdate, today = new Date()) {
  const born = parseDate(birthdate)
  if (!born) return false
  const eighteenth = new Date(born.getFullYear() + 18, born.getMonth(), born.getDate())
  return today < eighteenth
}

export function formatDate(value) {
  const d = parseDate(value)
  if (!d) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`
}
