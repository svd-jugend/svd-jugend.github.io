import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ChessBoard from './ChessBoard'
import meridaWK from '../../assets/pieces/merida/wK.svg?url'

const sq = (name) => document.querySelector(`[data-square="${name}"]`)
const lastMoves = () =>
  [...document.querySelectorAll('.last-move')].map((e) => e.dataset.square).sort()

async function play(user, from, to) {
  await user.click(sq(from))
  await user.click(sq(to))
}

test('Grundstellung: 64 Felder, 32 Figuren', () => {
  render(<ChessBoard />)
  const all = screen.getAllByRole('button', { name: /^[a-h][1-8], / })
  expect(all).toHaveLength(64)
  expect(all.filter((b) => !b.getAttribute('aria-label').endsWith(', leer'))).toHaveLength(32)
})

test('Felder sind benannt und eingefärbt', () => {
  render(<ChessBoard />)
  expect(sq('a1')).toHaveAccessibleName('a1, weißer Turm')
  expect(sq('e8')).toHaveAccessibleName('e8, schwarzer König')
  expect(sq('d1')).toHaveAccessibleName('d1, weiße Dame')
  expect(sq('a8')).toHaveClass('square-light')
  expect(sq('h8')).toHaveClass('square-dark')
})

test('Figurenbild kommt aus Merida', () => {
  render(<ChessBoard />)
  // kleine SVGs bettet Vite als data:-URL ein: deshalb mit der Merida-Datei selbst vergleichen
  expect(sq('e1').querySelector('img').getAttribute('src')).toBe(meridaWK)
})

test('Klick e2 zeigt legale Ziele', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  await user.click(sq('e2'))
  expect(sq('e2')).toHaveClass('selected')
  expect(sq('e3')).toHaveClass('legal-dest')
  expect(sq('e4')).toHaveClass('legal-dest')
})

test('Zug e2-e4 wird gespielt und markiert', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  await play(user, 'e2', 'e4')
  expect(sq('e4')).toHaveAccessibleName('e4, weißer Bauer')
  expect(sq('e2')).toHaveAccessibleName('e2, leer')
  expect(lastMoves()).toEqual(['e2', 'e4'])
})

test('nur der letzte Zug ist markiert', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  await play(user, 'e2', 'e4')
  await play(user, 'e7', 'e5')
  expect(lastMoves()).toEqual(['e5', 'e7'])
})

test('illegaler Zug ändert nichts', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  await play(user, 'e2', 'e5')
  expect(sq('e2')).toHaveAccessibleName('e2, weißer Bauer')
  expect(sq('e5')).toHaveAccessibleName('e5, leer')
  expect(lastMoves()).toEqual([])
})

test('Figur der falschen Farbe lässt sich nicht wählen', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  await user.click(sq('e7'))
  expect(document.querySelector('.selected')).toBeNull()
})

test('Zurücksetzen führt zur Grundstellung', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  await play(user, 'e2', 'e4')
  await play(user, 'e7', 'e5')
  await user.click(sq('g1'))
  await user.click(screen.getByRole('button', { name: 'Brett zurücksetzen' }))
  expect(sq('e2')).toHaveAccessibleName('e2, weißer Bauer')
  expect(lastMoves()).toEqual([])
  expect(document.querySelector('.selected')).toBeNull()
})

test('Brett ist per Tastatur spielbar', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  act(() => sq('e2').focus())
  await user.keyboard('{Enter}')
  expect(sq('e2')).toHaveClass('selected')
  act(() => sq('e4').focus())
  await user.keyboard('{Enter}')
  expect(sq('e4')).toHaveAccessibleName('e4, weißer Bauer')
  expect(sq('e2')).toHaveAccessibleName('e2, leer')
})

test('Brett hat nur einen Tab-Stopp (Roving Tabindex)', () => {
  render(<ChessBoard />)
  const tabbable = [...document.querySelectorAll('[data-square]')].filter((b) => b.tabIndex === 0)
  expect(tabbable).toHaveLength(1)
  expect(tabbable[0].dataset.square).toBe('e2')
})

test('Pfeiltasten bewegen den Fokus über das Brett', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  act(() => sq('e2').focus())
  await user.keyboard('{ArrowUp}')
  expect(sq('e3')).toHaveFocus()
  await user.keyboard('{ArrowRight}')
  expect(sq('f3')).toHaveFocus()
  expect(sq('f3').tabIndex).toBe(0)
  expect(sq('e2').tabIndex).toBe(-1)
  await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
  expect(sq('f1')).toHaveFocus()
  await user.keyboard('{ArrowLeft}{Home}')
  expect(sq('a1')).toHaveFocus()
  await user.keyboard('{End}')
  expect(sq('h1')).toHaveFocus()
})

test('Pfeiltasten und Enter spielen einen Zug', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  act(() => sq('e2').focus())
  await user.keyboard('{Enter}{ArrowUp}{ArrowUp}{Enter}')
  expect(sq('e4')).toHaveAccessibleName('e4, weißer Bauer')
})

test('Zug wird für Screenreader angesagt', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  const status = screen.getByRole('status')
  expect(status).toHaveTextContent('')
  await play(user, 'g1', 'f3')
  expect(status).toHaveTextContent('Weißer Springer von g1 nach f3')
  await user.click(screen.getByRole('button', { name: 'Brett zurücksetzen' }))
  expect(status).toHaveTextContent('Brett zurückgesetzt')
})

test('Auswahl ist für Screenreader erkennbar', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  await user.click(sq('e2'))
  expect(sq('e2')).toHaveAttribute('aria-pressed', 'true')
  expect(sq('e4')).toHaveAccessibleName('e4, leer, möglicher Zug')
  expect(screen.getByRole('status')).toHaveTextContent('Weißer Bauer auf e2 gewählt')
})

test('Schlagen, Schach und Schachmatt werden angesagt', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  const status = screen.getByRole('status')
  await play(user, 'e2', 'e4')
  await play(user, 'd7', 'd5')
  await play(user, 'e4', 'd5')
  expect(status).toHaveTextContent('Weißer Bauer von e4 nach d5, schlägt schwarzen Bauer')
  await play(user, 'f7', 'f6')
  await play(user, 'f1', 'b5')
  expect(status).toHaveTextContent('Weißer Läufer von f1 nach b5, Schach')
})

test('Schachmatt wird angesagt', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  await play(user, 'f2', 'f3')
  await play(user, 'e7', 'e5')
  await play(user, 'g2', 'g4')
  await play(user, 'd8', 'h4')
  expect(screen.getByRole('status')).toHaveTextContent('Schwarze Dame von d8 nach h4, Schachmatt')
})

test('Erneutes Zurücksetzen wird erneut angesagt', async () => {
  const user = userEvent.setup()
  render(<ChessBoard />)
  const status = screen.getByRole('status')
  const reset = screen.getByRole('button', { name: 'Brett zurücksetzen' })
  await user.click(reset)
  const first = status.textContent
  await user.click(reset)
  expect(status.textContent).not.toBe(first)
  expect(status).toHaveTextContent('Brett zurückgesetzt')
})

// --- Ziehen mit Finger oder Maus -------------------------------------------
// jsdom kennt weder PointerEvent noch elementFromPoint: beides hier nachbilden.
if (!window.PointerEvent) {
  window.PointerEvent = class PointerEvent extends MouseEvent {
    constructor(type, init = {}) {
      super(type, init)
      this.pointerId = init.pointerId ?? 1
    }
  }
}

function drag(from, to, { distance = 40 } = {}) {
  const origElementFromPoint = document.elementFromPoint
  document.elementFromPoint = () => sq(to)
  fireEvent.pointerDown(sq(from), { clientX: 100, clientY: 100, button: 0, pointerId: 1 })
  fireEvent.pointerMove(sq(from), { clientX: 100 + distance, clientY: 100 - distance, pointerId: 1 })
  fireEvent.pointerUp(sq(from), { clientX: 100 + distance, clientY: 100 - distance, pointerId: 1 })
  // Der Browser schickt nach dem Loslassen noch einen Klick auf das Startfeld.
  fireEvent.click(sq(from))
  document.elementFromPoint = origElementFromPoint
}

test('Figur lässt sich auf das Zielfeld ziehen', () => {
  render(<ChessBoard />)
  drag('e2', 'e4')
  expect(sq('e4')).toHaveAccessibleName('e4, weißer Bauer')
  expect(sq('e2')).toHaveAccessibleName('e2, leer')
  expect(sq('e2')).not.toHaveClass('selected')
  expect(lastMoves()).toEqual(['e2', 'e4'])
})

test('Ziehen auf ein unerlaubtes Feld lässt die Figur stehen', () => {
  render(<ChessBoard />)
  drag('e2', 'e5')
  expect(sq('e2')).toHaveAccessibleName(/^e2, weißer Bauer/)
  expect(sq('e5')).toHaveAccessibleName(/^e5, leer/)
})

test('kurzes Wackeln beim Antippen zählt nicht als Ziehen', () => {
  render(<ChessBoard />)
  drag('e2', 'e4', { distance: 2 })
  expect(sq('e2')).toHaveClass('selected')
  expect(sq('e4')).toHaveAccessibleName(/^e4, leer/)
})

test('nur Figuren am Zug sind greifbar', () => {
  render(<ChessBoard />)
  expect(sq('e2')).toHaveClass('draggable')
  expect(sq('e7')).not.toHaveClass('draggable')
  expect(sq('e4')).not.toHaveClass('draggable')
})

test('nach einem Fingerzug ohne Klick reagiert das nächste Antippen', async () => {
  vi.useFakeTimers()
  render(<ChessBoard />)
  const origElementFromPoint = document.elementFromPoint
  document.elementFromPoint = () => sq('e4')
  fireEvent.pointerDown(sq('e2'), { clientX: 100, clientY: 100, button: 0, pointerId: 1 })
  fireEvent.pointerMove(sq('e2'), { clientX: 100, clientY: 40, pointerId: 1 })
  fireEvent.pointerUp(sq('e2'), { clientX: 100, clientY: 40, pointerId: 1 })
  document.elementFromPoint = origElementFromPoint
  act(() => { vi.runAllTimers() })
  vi.useRealTimers()
  // Kein Klick vom Handy; jetzt Schwarz antippen
  fireEvent.click(sq('e7'))
  expect(sq('e7')).toHaveClass('selected')
})
