import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Chess } from 'chess.js';
import logoKeinText from '../../assets/logo_keintext.png';
import waswirbieten from '../../assets/waswirbieten.png';
import qrJugendschach from '../../assets/qr-jugendschach.png';
import qrSchachkurse from '../../assets/qr-schachkurse.png';
import { useReveal } from '../hooks/useReveal';

const indexToSquare = (index) => {
  const r = Math.floor(index / 8);
  const c = index % 8;
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
  return files[c] + ranks[r];
};

const symbolMap = {
  p: '♟',
  r: '♜',
  n: '♞',
  b: '♝',
  q: '♛',
  k: '♚'
};

const colorMap = {
  w: 'white',
  b: 'black'
};

function Home() {
  const heroRef = useReveal({ rootMargin: '0px' });
  const s1 = useReveal();
  const s2 = useReveal();
  const s3 = useReveal();
  const s4 = useReveal();

  const [fen, setFen] = useState('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  const [selectedSquare, setSelectedSquare] = useState(null);

  const game = new Chess(fen);
  const board = game.board();
  const flatBoard = board.flat();

  const getLegalDestinations = () => {
    if (selectedSquare === null) return [];
    const fromSquare = indexToSquare(selectedSquare);
    const moves = game.moves({ square: fromSquare, verbose: true });
    return moves.map(m => m.to);
  };
  const legalDestinations = getLegalDestinations();

  const handleSquareClick = (index) => {
    const squareName = indexToSquare(index);
    const piece = flatBoard[index];
    
    if (selectedSquare === null) {
      if (piece && piece.color === game.turn()) {
        setSelectedSquare(index);
      }
    } else {
      const fromSquare = indexToSquare(selectedSquare);
      
      if (selectedSquare === index) {
        setSelectedSquare(null);
      } else if (piece && piece.color === game.turn()) {
        setSelectedSquare(index);
      } else {
        try {
          const moveResult = game.move({
            from: fromSquare,
            to: squareName,
            promotion: 'q'
          });
          if (moveResult) {
            setFen(game.fen());
          }
        } catch (e) {
          console.warn("Illegal move:", e.message);
        }
        setSelectedSquare(null);
      }
    }
  };

  const resetBoard = () => {
    const newGame = new Chess();
    setFen(newGame.fen());
    setSelectedSquare(null);
  };

  return (
    <>
      {/* ── 1. Hero Section mit interaktivem Schachbrett ── */}
      <section className="hero-dark-custom" aria-labelledby="hero-heading">
        {/* Interaktives Vektor-Schachbrett-Dekor */}
        <div className="chessboard-backdrop" aria-hidden="true">
          {flatBoard.map((piece, i) => {
            const r = Math.floor(i / 8);
            const c = i % 8;
            const isDark = (r + c) % 2 === 1;
            const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
            const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
            const squareName = files[c] + ranks[r];
            const isLegalDest = legalDestinations.includes(squareName);
            const hasPiece = piece !== null;

            return (
              <div
                key={i}
                onClick={() => handleSquareClick(i)}
                className={`board-square ${isDark ? 'square-dark' : 'square-light'} ${selectedSquare === i ? 'selected' : ''} ${isLegalDest ? 'legal-dest' : ''} ${hasPiece ? 'has-piece' : ''}`}
              >
                {piece && (
                  <span className={`board-piece ${colorMap[piece.color]}`}>
                    {symbolMap[piece.type]}
                  </span>
                )}
                {r === 7 && (
                  <span className="board-coord file">{files[c]}</span>
                )}
                {c === 0 && (
                  <span className="board-coord rank">{ranks[r]}</span>
                )}
              </div>
            );
          })}
          
          <button
            onClick={resetBoard}
            className="chess-reset-button-abs"
            title="Setzt die Schachfiguren in die Startformation zurück"
          >
            <span>↺</span> Brett zurücksetzen
          </button>
        </div>

        <div className="container">
          <div className="hero-content-wrap reveal-element" ref={heroRef}>
            <p className="eyebrow" style={{ color: 'var(--color-gold)', marginBottom: '1.25rem' }}>
              Jugendschach · SV Dettingen/Erms
            </p>

            <h1 id="hero-heading">
              Schön, dass<br />
              du hier <em>bist!</em>
            </h1>

            <p className="hero-subtitle">
              Entdecke die Welt des Schachs mit uns. Lernen, wachsen und
              Freundschaften schließen – in einer Gemeinschaft, die das
              königliche Spiel liebt.
            </p>

            <div className="hero-quick-meta">
              <span>⏱ <strong>Freitags</strong> 18:00 – 19:30 Uhr</span>
              <span>📍 <strong>Altes Rathaus 1</strong>, Dettingen/Erms</span>
            </div>

            <div className="hero-buttons">
              <Link to="/training" className="btn btn-primary">
                Zum Training
              </Link>
              <Link to="/kontakt" className="btn btn-ghost">
                Kontakt aufnehmen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Vision Quote Sektion ── */}
      <section className="tactical-section reveal-element" ref={s1}>
        <div className="container">
          <div className="editorial-grid">
            <div className="grid-left">
              <p className="eyebrow">Leitbild</p>
              <div className="grid-line-x reveal-element visible" style={{ marginTop: '1rem' }} />
            </div>
            <div className="grid-right">
              <blockquote className="editorial-quote">
                "Schach ist kein Spiel, sondern ein Kampf, bei dem die Vernunft über den Zufall siegt."
                <span className="editorial-quote-author">Wilhelm Steinitz, 1. Schachweltmeister</span>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Bento Grid Showcase ── */}
      <section className="tactical-section reveal-element" ref={s2}>
        <div className="container">
          <p className="eyebrow">Das Angebot</p>
          <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginTop: '0.5rem', marginBottom: '1rem' }}>
            Tradition trifft <em>Spielfreude</em>
          </h2>
          <p style={{ maxWidth: '600px', color: 'rgba(26, 20, 16, 0.75)', fontSize: '0.98rem' }}>
            Wir bieten Kindern und Jugendlichen den idealen Rahmen, um Schach von Grund auf zu lernen oder strategische Feinheiten zu meistern.
          </p>

          <div className="bento-showcase">
            <div className="bento-card">
              <div className="bento-card-top">
                <img src={logoKeinText} alt="" className="bento-card-icon" aria-hidden="true" />
                <h3>Über uns</h3>
                <p>
                  Als Jugendabteilung des Schachvereins Dettingen/Erms e.V. fördern wir junge Denker. Bei uns steht die Gemeinschaft und die Freude am gemeinsamen Lernen im Vordergrund.
                </p>
              </div>
              <Link to="/ueber_uns" className="btn btn-secondary">
                Mehr erfahren
              </Link>
            </div>

            <div className="bento-card">
              <div className="bento-card-top">
                <img src={waswirbieten} alt="" className="bento-card-icon" aria-hidden="true" />
                <h3>Was wir bieten</h3>
                <p>
                  Regelmäßiges wöchentliches Training, Turnierteilnahmen und die Ausbildung in Taktik und Strategie. Perfekt, um logisches Denken spielerisch zu schärfen.
                </p>
              </div>
              <Link to="/training" className="btn btn-secondary">
                Trainingszeiten
              </Link>
            </div>

            <div className="bento-card">
              <div className="bento-card-top">
                <div style={{ fontSize: '2.5rem', lineHeight: '1', marginBottom: '1.5rem', color: 'var(--color-gold)' }} aria-hidden="true">♛</div>
                <h3>Wann &amp; Wo</h3>
                <p>
                  Jeden Freitag (außer in den Schulferien) von 18:00 – 19:30 Uhr im Alten Rathaus 1 in Dettingen. Komme ganz unkompliziert für ein Probetraining vorbei!
                </p>
              </div>
              <Link to="/kontakt" className="btn btn-secondary">
                Anfahrt &amp; Kontakt
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Visual Steps Section ── */}
      <section className="tactical-section reveal-element" ref={s3}>
        <div className="container">
          <div className="editorial-grid">
            <div className="grid-left">
              <h2>Dein Weg zu uns</h2>
              <div className="grid-line-x reveal-element visible" style={{ marginTop: '1rem' }} />
              <p className="eyebrow" style={{ marginTop: '1.5rem' }}>Einfach Reinschnuppern</p>
            </div>
            <div className="grid-right">
              <p style={{ color: 'rgba(26, 20, 16, 0.75)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                Schach lernen ist ganz einfach. In drei Schritten wirst du Teil unserer aktiven Vereinsjugend:
              </p>

              <div className="steps-container">
                <div className="step-card">
                  <div className="step-card-number">I</div>
                  <div className="step-card-content">
                    <h3>Vorbeikommen</h3>
                    <p>Besuche uns freitags ab 18:00 Uhr ganz unverbindlich zu einer Schnupperstunde im Alten Rathaus.</p>
                  </div>
                </div>

                <div className="step-card">
                  <div className="step-card-number">II</div>
                  <div className="step-card-content">
                    <h3>Kennenlernen</h3>
                    <p>Lerne die Figuren und Regeln spielerisch kennen oder spiele direkt Partien mit Gleichaltrigen.</p>
                  </div>
                </div>

                <div className="step-card">
                  <div className="step-card-number">III</div>
                  <div className="step-card-content">
                    <h3>Mitspielen</h3>
                    <p>Werte deine Taktiken auf, spiele in unseren Jugendmannschaften und nimm an Turnieren teil.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. WhatsApp Info Hub ── */}
      <section className="tactical-section reveal-element" ref={s4} style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="editorial-grid">
            <div className="grid-left">
              <h2>Infokanäle</h2>
              <div className="grid-line-x reveal-element visible" style={{ marginTop: '1rem' }} />
              <p className="eyebrow" style={{ marginTop: '1.5rem' }}>WhatsApp-Updates</p>
            </div>
            <div className="grid-right">
              <p style={{ color: 'rgba(26, 20, 16, 0.75)', marginBottom: '2.5rem', fontSize: '1.05rem', lineHeight: '1.7' }}>
                Tritt unseren WhatsApp-Kanälen bei, um wichtige Updates und Termine direkt auf dein Smartphone zu erhalten:
              </p>

              <div className="qr-codes-container" style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
                <div className="qr-code-item" style={{ flex: '1 1 200px' }}>
                  <a
                    href="https://whatsapp.com/channel/0029VaswjkC8PgsFsFQNHB3G"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Kanal Jugendschach öffnen"
                  >
                    <img
                      src={qrJugendschach}
                      alt="QR-Code für den WhatsApp Kanal Jugendschach"
                      className="qr-code-image"
                      style={{ border: '0.5px solid var(--color-cream-border)', padding: '0.5rem', background: '#fff', width: '130px', height: '130px', display: 'block' }}
                    />
                  </a>
                  <p style={{ marginTop: '1rem', marginBottom: '0.25rem' }}>
                    <strong>
                      <a
                        href="https://whatsapp.com/channel/0029VaswjkC8PgsFsFQNHB3G"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--color-dark)', textDecoration: 'none', fontFamily: 'var(--font-accent)', fontSize: '0.85rem', letterSpacing: '0.05rem' }}
                      >
                        JUGENDSCHACH
                      </a>
                    </strong>
                  </p>
                  <p className="qr-description" style={{ fontSize: '0.88rem', color: 'rgba(26, 20, 16, 0.7)' }}>
                    Neuigkeiten, Ankündigungen &amp; Berichte
                  </p>
                </div>

                <div className="qr-code-item" style={{ flex: '1 1 200px' }}>
                  <a
                    href="https://whatsapp.com/channel/0029VbAt84O4tRryIvqp7V2t"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Kanal Schachkurse öffnen"
                  >
                    <img
                      src={qrSchachkurse}
                      alt="QR-Code für den WhatsApp Kanal Schachkurse"
                      className="qr-code-image"
                      style={{ border: '0.5px solid var(--color-cream-border)', padding: '0.5rem', background: '#fff', width: '130px', height: '130px', display: 'block' }}
                    />
                  </a>
                  <p style={{ marginTop: '1rem', marginBottom: '0.25rem' }}>
                    <strong>
                      <a
                        href="https://whatsapp.com/channel/0029VbAt84O4tRryIvqp7V2t"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--color-dark)', textDecoration: 'none', fontFamily: 'var(--font-accent)', fontSize: '0.85rem', letterSpacing: '0.05rem' }}
                      >
                        SCHACHKURSE
                      </a>
                    </strong>
                  </p>
                  <p className="qr-description" style={{ fontSize: '0.88rem', color: 'rgba(26, 20, 16, 0.7)' }}>
                    News zu unseren Diplomschachkursen
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
