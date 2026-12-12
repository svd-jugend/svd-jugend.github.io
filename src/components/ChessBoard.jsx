import { useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Chess } from 'chess.js'
import { pieceSrc, pieceName } from './pieces'

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1']
const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

const START_FOCUS = 52 // e2: der naheliegende erste Zug
// Ab so vielen Pixeln Bewegung wird aus Antippen ein Ziehen
const DRAG_THRESHOLD = 6
const indexToSquare = (index) => FILES[index % 8] + RANKS[Math.floor(index / 8)]
const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1)
// „schwarzer Bauer“ → „schwarzen Bauer“ (Akkusativ); „schwarze Dame“ bleibt
const accusative = (name) => name.replace(/er /, 'en ')

// Pfeiltasten, Pos1 und Ende bewegen den Fokus innerhalb des Bretts.
function nextIndex(key, index) {
  const row = Math.floor(index / 8)
  const col = index % 8
  switch (key) {
    case 'ArrowUp': return row > 0 ? index - 8 : index
    case 'ArrowDown': return row < 7 ? index + 8 : index
    case 'ArrowLeft': return col > 0 ? index - 1 : index
    case 'ArrowRight': return col < 7 ? index + 1 : index
    case 'Home': return row * 8
    case 'End': return row * 8 + 7
    default: return null
  }
}

export default function ChessBoard({ hint }) {
  const [fen, setFen] = useState(START_FEN)
  const [selectedSquare, setSelectedSquare] = useState(null)
  const [lastMove, setLastMove] = useState(null)
  const [focusIndex, setFocusIndex] = useState(START_FOCUS)
  const [announcement, setAnnouncement] = useState('')
  const [dragFrom, setDragFrom] = useState(null)
  const squareRefs = useRef([])
  const ghostRef = useRef(null)
  const pointer = useRef(null) // { index, pointerId, x, y, dragging }
  const swallowClick = useRef(false)
  const helpId = useId()

  // Gleicher Text zweimal hintereinander würde nicht erneut angesagt:
  // dann ein geschütztes Leerzeichen anhängen, damit sich der Inhalt ändert.
  const announce = (message) =>
    setAnnouncement((previous) => (previous === message ? message + '\u00A0' : message))

  const game = new Chess(fen)
  const flatBoard = game.board().flat()

  const legalDestinations =
    selectedSquare === null
      ? []
      : game.moves({ square: indexToSquare(selectedSquare), verbose: true }).map((m) => m.to)

  const handleSquareClick = (index) => {
    // Nach dem Loslassen einer gezogenen Figur schickt der Browser noch einen Klick
    if (swallowClick.current) {
      swallowClick.current = false
      return
    }
    const piece = flatBoard[index]
    const ownPiece = piece && piece.color === game.turn()

    const select = () => {
      setSelectedSquare(index)
      announce(`${capitalize(pieceName(piece.color, piece.type))} auf ${indexToSquare(index)} gewählt`)
    }

    if (selectedSquare === null) {
      if (ownPiece) select()
      return
    }
    if (selectedSquare === index) {
      setSelectedSquare(null)
      announce('Auswahl aufgehoben')
    } else if (ownPiece) {
      select()
    } else {
      tryMove(selectedSquare, index)
    }
  }

  const tryMove = (fromIndex, toIndex) => {
    const from = indexToSquare(fromIndex)
    const to = indexToSquare(toIndex)
    try {
      const move = game.move({ from, to, promotion: 'q' })
      if (move) {
        setFen(game.fen())
        setLastMove({ from, to })
        const parts = [`${capitalize(pieceName(move.color, move.piece))} von ${from} nach ${to}`]
        if (move.captured) {
          const victim = move.color === 'w' ? 'b' : 'w'
          parts.push(`schlägt ${accusative(pieceName(victim, move.captured))}`)
        }
        if (move.promotion) parts.push('wird zur Dame')
        if (game.isCheckmate()) parts.push('Schachmatt')
        else if (game.isCheck()) parts.push('Schach')
        announce(parts.join(', '))
      }
    } catch {
      // illegaler Zug: Stellung bleibt unverändert
      announce('Zug nicht möglich')
    }
    setSelectedSquare(null)
  }

  const isOwnPiece = (index) => {
    const piece = flatBoard[index]
    return Boolean(piece && piece.color === game.turn())
  }

  const moveGhost = (x, y) => {
    const ghost = ghostRef.current
    if (ghost) ghost.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
  }

  const handlePointerDown = (event, index) => {
    swallowClick.current = false
    if (event.button !== 0 || !isOwnPiece(index)) return
    pointer.current = { index, pointerId: event.pointerId, x: event.clientX, y: event.clientY, dragging: false }
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = (event) => {
    const p = pointer.current
    if (!p || event.pointerId !== p.pointerId) return
    if (!p.dragging) {
      if (Math.hypot(event.clientX - p.x, event.clientY - p.y) < DRAG_THRESHOLD) return
      p.dragging = true
      const size = squareRefs.current[p.index]?.getBoundingClientRect().width || 0
      p.size = size
      setDragFrom(p.index)
      if (selectedSquare !== p.index) {
        const piece = flatBoard[p.index]
        setSelectedSquare(p.index)
        announce(`${capitalize(pieceName(piece.color, piece.type))} auf ${indexToSquare(p.index)} gewählt`)
      }
    }
    p.lastX = event.clientX
    p.lastY = event.clientY
    moveGhost(p.lastX, p.lastY)
  }

  const endDrag = () => {
    pointer.current = null
    setDragFrom(null)
  }

  const handlePointerUp = (event) => {
    const p = pointer.current
    if (!p || event.pointerId !== p.pointerId) return
    if (p.dragging) {
      // Maus: Danach folgt ein Klick auf das Startfeld, den wir schlucken.
      // Finger: Da kommt keiner, also die Sperre gleich wieder lösen.
      swallowClick.current = true
      setTimeout(() => { swallowClick.current = false }, 0)
      const target = document.elementFromPoint?.(event.clientX, event.clientY)?.closest('[data-square]')
      const toIndex = target ? squareRefs.current.indexOf(target) : -1
      // Zurück aufs Startfeld oder neben das Brett: Figur bleibt gewählt
      if (toIndex >= 0 && toIndex !== p.index) tryMove(p.index, toIndex)
    }
    endDrag()
  }

  const resetBoard = () => {
    setFen(START_FEN)
    setSelectedSquare(null)
    setLastMove(null)
    announce('Brett zurückgesetzt')
  }

  const handleKeyDown = (event, index) => {
    const target = nextIndex(event.key, index)
    if (target === null) return
    event.preventDefault()
    setFocusIndex(target)
    squareRefs.current[target]?.focus()
  }

  return (
    <>
      <div className="board-frame">
        <div
          className="board-grid"
          role="group"
          aria-label="Schachbrett"
          aria-describedby={helpId}
        >
          {flatBoard.map((piece, i) => {
            const name = indexToSquare(i)
            const isDark = (Math.floor(i / 8) + (i % 8)) % 2 === 1
            const classes = [
              'square',
              isDark ? 'square-dark' : 'square-light',
              selectedSquare === i && 'selected',
              legalDestinations.includes(name) && 'legal-dest',
              piece && 'has-piece',
              isOwnPiece(i) && 'draggable',
              dragFrom === i && 'drag-origin',
              lastMove && (lastMove.from === name || lastMove.to === name) && 'last-move',
            ]
              .filter(Boolean)
              .join(' ')
            return (
              <button
                key={name}
                ref={(el) => { squareRefs.current[i] = el }}
                type="button"
                className={classes}
                data-square={name}
                aria-label={`${name}, ${piece ? pieceName(piece.color, piece.type) : 'leer'}${
                  legalDestinations.includes(name) ? ', möglicher Zug' : ''
                }`}
                aria-pressed={selectedSquare === i}
                tabIndex={i === focusIndex ? 0 : -1}
                onClick={() => handleSquareClick(i)}
                onPointerDown={(event) => handlePointerDown(event, i)}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={endDrag}
                onFocus={() => setFocusIndex(i)}
                onKeyDown={(event) => handleKeyDown(event, i)}
              >
                {piece && (
                  <img src={pieceSrc(piece.color, piece.type)} alt="" draggable={false} />
                )}
              </button>
            )
          })}
        </div>
      </div>
      {/* direkt in <body>: Die Einblend-Animation um das Brett würde position:fixed sonst verschieben */}
      {dragFrom !== null && flatBoard[dragFrom] && createPortal(
        <img
          ref={(el) => {
            ghostRef.current = el
            const p = pointer.current
            if (el && p) {
              el.style.width = `${p.size}px`
              el.style.height = `${p.size}px`
              moveGhost(p.lastX, p.lastY)
            }
          }}
          className="drag-ghost"
          src={pieceSrc(flatBoard[dragFrom].color, flatBoard[dragFrom].type)}
          alt=""
          draggable={false}
        />,
        document.body,
      )}
      <p id={helpId} className="visually-hidden">
        Figuren ziehen oder antippen. Mit den Pfeiltasten über das Brett bewegen, mit Enter eine Figur wählen und ziehen.
      </p>
      <p className="visually-hidden" role="status">{announcement}</p>
      <div className="board-actions">
        {hint && <p className="board-hint">{hint}</p>}
        <button type="button" className="btn btn-secondary board-reset" onClick={resetBoard}>
          Brett zurücksetzen
        </button>
      </div>
    </>
  )
}
