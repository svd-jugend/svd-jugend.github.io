import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../pages/Home'
import Training from '../pages/Training'
import UeberUns from '../pages/UeberUns'
import WarumSchach from '../pages/WarumSchach'
import Impressum from '../pages/Impressum'
import Datenschutz from '../pages/Datenschutz'
import NotFound from '../pages/NotFound'

const future = { v7_startTransition: true, v7_relativeSplatPath: true }

test.each([
  [Home, 'SV Dettingen/Erms Jugend – Schach für Kinder und Jugendliche'],
  [Training, 'Training – SV Dettingen/Erms Jugend'],
  [UeberUns, 'Über uns – SV Dettingen/Erms Jugend'],
  [WarumSchach, 'Warum Schach? – SV Dettingen/Erms Jugend'],
  [Impressum, 'Impressum – SV Dettingen/Erms Jugend'],
  [Datenschutz, 'Datenschutz – SV Dettingen/Erms Jugend'],
  [NotFound, 'Seite nicht gefunden – SV Dettingen/Erms Jugend'],
])('%o setzt einen eigenen Tab-Titel', (Page, title) => {
  document.title = ''
  render(
    <MemoryRouter future={future}>
      <Page />
    </MemoryRouter>
  )
  expect(document.title).toBe(title)
})
