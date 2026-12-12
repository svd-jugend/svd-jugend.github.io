import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';

function Training() {
  const s1 = useReveal();
  const s2 = useReveal();
  const s3 = useReveal();

  // State für den interaktiven Schach-Pfad
  const [activeLevel, setActiveLevel] = useState(0);

  // State für FAQ-Akkordeon
  const [openFaq, setOpenFaq] = useState(null);

  const levels = [
    {
      icon: '♟',
      title: 'Stufe 1: Bauer (Grundlagen)',
      badge: 'ANFÄNGER',
      description: 'Wir erlernen die Schachregeln systematisch von Grund auf. Von den Gangarten der Figuren über Sonderregeln (Rochade, en passant) bis hin zu einfachen Mattmustern. Das Ziel ist die Spielfähigkeit.',
      focus: 'Spielfähigkeit, Brettgeometrie, einfache Mattbilder',
    },
    {
      icon: '♞',
      title: 'Stufe 2: Springer (Erste Taktiken)',
      badge: 'FORTGESCHRITTEN I',
      description: 'Hier steigen wir tiefer ein: Fesselungen, Doppelangriffe (Gabeln), Abzugsschach und Spießmotive stehen im Mittelpunkt. Das selbstständige Lösen von Taktikrätseln beginnt hier.',
      focus: 'Mittelspiel-Taktik, Gabelangriffe, Fesselungen',
    },
    {
      icon: '♜',
      title: 'Stufe 3: Turm (Eröffnung & Endspiel)',
      badge: 'FORTGESCHRITTEN II',
      description: 'Wir analysieren klassische Eröffnungskonzepte (z.B. das Zentrumsspiel) und widmen uns den Gesetzmäßigkeiten elementarer Endspiele (Bauernstrukturen und Turmendspiele).',
      focus: 'Eröffnungstheorie, Bauernstrukturen, Endspielpraxis',
    },
    {
      icon: '♛',
      title: 'Stufe 4: Dame (Turniervorbereitung)',
      badge: 'WETTKAMPF I',
      description: 'Vorbereitung auf das Spielen unter Turnierbedingungen: Umgang mit der Schachuhr, Mitschreiben der Züge (Notation) und die Entwicklung mittelfristiger strategischer Pläne.',
      focus: 'Partienotation, Schachuhr-Handling, Strategie',
    },
    {
      icon: '♚',
      title: 'Stufe 5: König (Turnierspieler)',
      badge: 'WETTKAMPF II',
      description: 'Teilnahme an offiziellen Vereinsmeisterschaften und Verbandsspielen. Individuelle Analyse der eigenen Partien zur Identifikation von Stärken und Verbesserungspotenzialen.',
      focus: 'Turnierschach, Eröffnungsrepertoire, Computeranalyse',
    },
  ];

  const faqs = [
    {
      question: 'Ab welchem Alter kann mein Kind mitmachen?',
      answer: 'Ein Einstieg ist typischerweise ab ca. 6 bis 7 Jahren sinnvoll. Sobald Kinder die Zahlen 1 bis 8 und die Buchstaben A bis H lesen können und sich 15 bis 20 Minuten am Stück konzentrieren können, steht den ersten Zügen nichts im Weg.',
    },
    {
      question: 'Muss mein Kind bereits Vorkenntnisse haben?',
      answer: 'Nein, überhaupt nicht. In unserer Stufe 1 (Bauer) fangen wir komplett bei Null an. Wir erklären jede Figur einzeln und spielerisch. Kinder, die bereits die Regeln beherrschen, steigen direkt in Stufe 2 oder 3 ein.',
    },
    {
      question: 'Wie läuft eine Schnupperstunde ab?',
      answer: 'Das Kind schaut einfach unverbindlich beim Freitags-Training vorbei. Wir setzen uns gemeinsam an ein Brett, testen den aktuellen Wissensstand aus und integrieren das Kind spielerisch in die passende Partnergruppe. Eltern dürfen gerne zuschauen.',
    },
    {
      question: 'Gibt es spezielle Schachkurse mit Zertifikat?',
      answer: 'Ja, wir trainieren nach etablierten Lehrmethoden. Kinder können bei uns offizielle Schachdiplome (Bauerndiplo, Springerdiplom, Läuferdiplom) erwerben. Am Ende einer Kursstufe gibt es eine kleine, spielerische Prüfung und eine Urkunde.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow" style={{ color: 'var(--color-gold)' }}>Ausbildung &amp; Zeiten</p>
          <h1>Trainingszeiten &amp; Ort</h1>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="container">

          {/* ── Sektion 1: Wann und wo (Steckbrief-Tabelle) ── */}
          <section id="wann-und-wo" className="content-section reveal-element" ref={s1}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Trainingsdaten</h2>
                <div className="gold-divider" />
              </div>
              <div className="grid-right">
                <p style={{ marginBottom: '1.5rem', fontSize: '1.05rem', color: 'rgba(26, 20, 16, 0.75)' }}>
                  Unser Jugendtraining findet wöchentlich statt und ist der ideale Ort, um in die Welt des Schachs einzusteigen oder deine Fähigkeiten zu vertiefen.
                </p>

                <div className="detail-table">
                  <div className="detail-row">
                    <div className="detail-label">Uhrzeit</div>
                    <div className="detail-value">
                      <strong>Freitags</strong>, 18:00 – 19:30 Uhr (außer in den Schulferien)
                    </div>
                  </div>
                  <div className="detail-row">
                    <div className="detail-label">Zielgruppe</div>
                    <div className="detail-value">
                      Kinder und Jugendliche von 6 bis 18 Jahren. Sowohl absolute Einsteiger als auch erfahrene Turnierspieler.
                    </div>
                  </div>
                  <div className="detail-row">
                    <div className="detail-label">Ort</div>
                    <div className="detail-value">
                      <strong>Altes Rathaus 1</strong>, Hülbener Straße 1, 72581 Dettingen/Erms (Vereinsheim des SV Dettingen/Erms e.V.)
                    </div>
                  </div>
                  <div className="detail-row">
                    <div className="detail-label">Probetraining</div>
                    <div className="detail-value">
                      Ein Schnuppertraining ist <strong>jederzeit kostenlos</strong> möglich! Komm einfach freitags vorbei oder melde dich kurz über das{' '}
                      <Link to="/kontakt" style={{ color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'none' }}>
                        Kontaktformular
                      </Link> an.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="editorial-divider reveal-element" ref={useReveal()} />

          {/* ── Sektion 2: Interaktiver Schach-Pfad (Stufen) ── */}
          <section id="schach-pfad" className="content-section reveal-element" ref={s2}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Der Schach-Pfad</h2>
                <div className="gold-divider" />
                <p className="eyebrow" style={{ marginTop: '0.5rem' }}>Lernstufen</p>
              </div>
              <div className="grid-right">
                <p style={{ marginBottom: '2.5rem', color: 'rgba(26, 20, 16, 0.75)' }}>
                  Unser Ausbildungssystem orientiert sich an fünf aufeinander aufbauenden Entwicklungsstufen. Klicke auf die jeweilige Figur, um Details zur Stufe anzuzeigen:
                </p>

                <div className="chess-path-wrap">
                  <div className="chess-path-steps">
                    {/* Linien-Hintergrund */}
                    <div className="chess-path-line" />
                    <div
                      className="chess-path-line-active"
                      style={{ width: `${activeLevel * 22.5 + 5}%` }}
                    />

                    {levels.map((lvl, index) => (
                      <button
                        key={index}
                        className={`chess-path-step ${activeLevel === index ? 'active' : ''}`}
                        onClick={() => setActiveLevel(index)}
                        aria-label={`Schach-Stufe ${lvl.title} anzeigen`}
                      >
                        <div className="chess-path-icon">{lvl.icon}</div>
                        <span className="chess-path-label">{lvl.title.split(' ')[2]}</span>
                      </button>
                    ))}
                  </div>

                  {/* Level Details Box */}
                  <div className="chess-level-content">
                    <div className="chess-level-header">
                      <h3>{levels[activeLevel].title}</h3>
                      <span className="chess-level-badge">{levels[activeLevel].badge}</span>
                    </div>

                    <div className="chess-level-grid">
                      <div>
                        <h4 style={{ fontSize: '0.75rem', fontFamily: 'var(--font-accent)', color: 'var(--color-gold)', marginBottom: '0.5rem' }}>AUSBILDUNGSINHALTE</h4>
                        <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'rgba(26, 20, 16, 0.8)' }}>
                          {levels[activeLevel].description}
                        </p>
                      </div>
                      <div>
                        <h4 style={{ fontSize: '0.75rem', fontFamily: 'var(--font-accent)', color: 'var(--color-gold)', marginBottom: '0.5rem' }}>FOKUS-THEMEN</h4>
                        <p style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--color-dark)' }}>
                          {levels[activeLevel].focus}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          <div className="editorial-divider reveal-element" ref={useReveal()} />

          {/* ── Sektion 3: FAQ Akkordeon ── */}
          <section id="faq-akkordeon" className="content-section reveal-element" ref={s3}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Häufige Fragen</h2>
                <div className="gold-divider" />
                <p className="eyebrow" style={{ marginTop: '0.5rem' }}>Eltern-Info</p>
              </div>
              <div className="grid-right">
                <p style={{ marginBottom: '1.5rem', color: 'rgba(26, 20, 16, 0.75)' }}>
                  Antworten auf die häufigsten Fragen rund um den Einstieg in unsere Schachjugend:
                </p>

                <div className="faq-accordion-wrap">
                  {faqs.map((faq, index) => (
                    <div key={index} className="faq-item">
                      <button
                        className={`faq-trigger ${openFaq === index ? 'open' : ''}`}
                        onClick={() => toggleFaq(index)}
                        aria-expanded={openFaq === index}
                      >
                        <span className="faq-question">{faq.question}</span>
                        <span className="faq-icon-crown">♛</span>
                      </button>
                      <div className={`faq-collapse ${openFaq === index ? 'open' : ''}`}>
                        <div className="faq-content">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}

export default Training;
