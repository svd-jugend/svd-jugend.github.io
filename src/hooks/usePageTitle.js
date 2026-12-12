import { useEffect } from 'react'

const SITE = 'SV Dettingen/Erms Jugend'

// Eigener Tab-Titel je Seite, z. B. „Training – SV Dettingen/Erms Jugend“.
// Ohne Angabe gilt der Titel der Startseite.
export function usePageTitle(page) {
  useEffect(() => {
    document.title = page ? `${page} – ${SITE}` : `${SITE} – Schach für Kinder und Jugendliche`
  }, [page])
}
