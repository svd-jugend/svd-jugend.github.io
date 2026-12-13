import React from 'react';
import { Link } from 'react-router-dom';
import ChessBoard from '../components/ChessBoard';
import qrJugendschach from '../../assets/qr-jugendschach.png';
import qrSchachkurse from '../../assets/qr-schachkurse.png';
import { useReveal } from '../hooks/useReveal';
import { usePageTitle } from '../hooks/usePageTitle';

const STEPS = [
  { move: 'e4', tone: 'lime', title: 'Vorbeikommen', text: 'Komm freitags ab 18 Uhr unverbindlich zur Schnupperstunde.' },
  { move: 'e5', tone: 'coral', title: 'Kennenlernen', text: 'Figuren und Regeln spielerisch lernen oder direkt Partien spielen.' },
  { move: 'Sf3', tone: 'lime', title: 'Mitspielen', text: 'In Jugendmannschaften antreten und Turniere spielen.' },
];

function Home() {
  usePageTitle();
  const infoRef = useReveal();
  const stepsRef = useReveal();
  const puzzleRef = useReveal();
  const waRef = useReveal();

  return (
    <>
      <section className="hero container" aria-labelledby="hero-heading">
        <div className="hero-text">
          <p className="eyebrow eyebrow--coral anim-in d1">Jugendschach · <span className="nowrap">SV Dettingen/Erms</span></p>
          <h1 id="hero-heading" className="anim-in d2">
            Dein Zug<span className="dot-lime">.</span> <br />Freitags <br />um 18&nbsp;Uhr<span className="dot-coral">.</span>
          </h1>
          <div className="anim-in d3">
            <p className="hero-lead">
              Schön, dass du hier bist! Lerne Schach von Grund auf, finde Freunde und spiel in unseren Jugendmannschaften – für alle von 7 bis 18.
            </p>
            <div className="hero-buttons">
              <Link to="/training" className="btn btn-primary">
                Probetraining
                <svg className="btn-arrow" aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
                  <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link to="/kontakt" className="btn btn-secondary">
                Anfahrt
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-board anim-in d3">
          <ChessBoard hint="Probier selbst einen Zug!" />
        </div>
      </section>

      <section className="container home-section reveal-element" ref={infoRef} aria-label="Auf einen Blick">
        <dl className="info-grid">
          <div className="info-box">
            <dt>Wann</dt>
            <dd>Freitags <span className="nowrap">18:00 – 19:30</span><br /><span className="info-sub">außer in den Schulferien</span></dd>
          </div>
          <div className="info-box">
            <dt>Wo</dt>
            <dd>Altes Rathaus<br /><span className="info-sub">Hülbener Straße 1, Dettingen/Erms</span></dd>
          </div>
          <div className="info-box">
            <dt>Wer</dt>
            <dd>Alle von <span className="nowrap">7 bis 18</span><br /><span className="info-sub">Einsteiger und Turnierspieler</span></dd>
          </div>
        </dl>
      </section>

      <section className="container home-section reveal-element" ref={stepsRef} aria-labelledby="steps-heading">
        <h2 id="steps-heading">In 3 Zügen dabei</h2>
        <ol className="steps" role="list">
          {STEPS.map((s) => (
            <li key={s.move} className={`step step--${s.tone}`}>
              <span className="step-move">{s.move}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container home-section reveal-element" ref={puzzleRef} aria-labelledby="puzzle-heading">
        <div className="feature-box puzzle-box">
          <div className="feature-text">
            <p className="eyebrow eyebrow--lime">Jeden Tag neu</p>
            <h2 id="puzzle-heading">Rätsel des Tages<span className="dot-coral">.</span></h2>
            <p>
              Findest du den besten Zug? Die Aufgabe kommt von Lichess, der kostenlosen Schachplattform. Klick aufs Brett,
              um sie auf lichess.org zu lösen.
            </p>
          </div>
          <div className="puzzle-frame">
            <iframe
              src="https://lichess.org/training/frame?theme=blue&bg=dark"
              title="Rätsel des Tages von Lichess"
              loading="lazy"
              width="400"
              height="444"
            />
          </div>
        </div>
      </section>

      <section className="container home-section reveal-element" ref={waRef} aria-labelledby="wa-heading">
        <div className="whatsapp-box">
          <div className="whatsapp-text">
            <p className="eyebrow eyebrow--lime">WhatsApp</p>
            <h2 id="wa-heading">Nichts mehr verpassen<span className="dot-coral">.</span></h2>
            <p>Tritt unseren WhatsApp-Kanälen bei und bekomm Termine und Neuigkeiten direkt aufs Handy.</p>
          </div>
          <div className="whatsapp-qrs">
            <a className="qr-link" href="https://whatsapp.com/channel/0029VaswjkC8PgsFsFQNHB3G" target="_blank" rel="noopener noreferrer">
              <img src={qrJugendschach} alt="" width="150" height="150" loading="lazy" />
              <span>Jugendschach</span>
            </a>
            <a className="qr-link" href="https://whatsapp.com/channel/0029VbAt84O4tRryIvqp7V2t" target="_blank" rel="noopener noreferrer">
              <img src={qrSchachkurse} alt="" width="150" height="150" loading="lazy" />
              <span>Schach-Kurse</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
