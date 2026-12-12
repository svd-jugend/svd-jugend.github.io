import { useId, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import { pieceSrc, pieceName } from './pieces'

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1']
const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

const START_FOCUS = 52 // e2: der naheliegende erste Zug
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

export default function ChessBoard() {
  const [fen, setFen] = useState(START_FEN)
  const [selectedSquare, setSelectedSquare] = useState(null)
  const [lastMove, setLastMove] = useState(null)
  const [focusIndex, setFocusIndex] = useState(START_FOCUS)
  const [announcement, setAnnouncement] = useState('')
  const squareRefs = useRef([])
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
      const from = indexToSquare(selectedSquare)
      const to = indexToSquare(index)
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
      <p id={helpId} className="visually-hidden">
        Mit den Pfeiltasten über das Brett bewegen, mit Enter eine Figur wählen und ziehen.
      </p>
      <p className="visually-hidden" role="status">{announcement}</p>
      <button type="button" className="btn btn-secondary board-reset" onClick={resetBoard}>
        Brett zurücksetzen
      </button>
    </>
  )
}
