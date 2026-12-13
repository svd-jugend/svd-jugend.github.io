import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { pieceSrc } from '../components/pieces';
import aufnahmeantragPdf from '../../assets/downloads/Aufnahmeantrag_SV_Dettingen.pdf';
import { usePageTitle } from '../hooks/usePageTitle';

function Training() {
  usePageTitle('Training');
  const s1 = useReveal();
  const s2 = useReveal();
  const s3 = useReveal();

  // State für den interaktiven Schach-Pfad
  const [activeLevel, setActiveLevel] = useState(0);

  // State für FAQ-Akkordeon
  const [openFaq, setOpenFaq] = useState(null);

  const levels = [
    {
      piece: 'p',
      title: 'Stufe 1: Bauer (Grundlagen)',
      badge: 'ANFÄNGER',
      description: 'Wir erlernen die Schachregeln systematisch von Grund auf. Von den Gangarten der Figuren über Sonderregeln (Rochade, en passant) bis hin zu einfachen Mattmustern. Das Ziel ist die Spielfähigkeit.',
      focus: 'Spielfähigkeit, Brettgeometrie, einfache Mattbilder',
    },
    {
      piece: 'n',
      title: 'Stufe 2: Springer (Erste Taktiken)',
      badge: 'FORTGESCHRITTEN I',
      description: 'Hier steigen wir tiefer ein: Fesselungen, Doppelangriffe (Gabeln), Abzugsschach und Spießmotive stehen im Mittelpunkt. Das selbstständige Lösen von Taktikrätseln beginnt hier.',
      focus: 'Mittelspiel-Taktik, Gabelangriffe, Fesselungen',
    },
    {
      piece: 'r',
      title: 'Stufe 3: Turm (Eröffnung & Endspiel)',
      badge: 'FORTGESCHRITTEN II',
      description: 'Wir analysieren klassische Eröffnungskonzepte (z. B. das Zentrumsspiel) und widmen uns den Gesetzmäßigkeiten elementarer Endspiele (Bauernstrukturen und Turmendspiele).',
      focus: 'Eröffnungstheorie, Bauernstrukturen, Endspielpraxis',
    },
    {
      piece: 'q',
      title: 'Stufe 4: Dame (Turniervorbereitung)',
      badge: 'WETTKAMPF I',
      description: 'Vorbereitung auf das Spielen unter Turnierbedingungen: Umgang mit der Schachuhr, Mitschreiben der Züge (Notation) und die Entwicklung mittelfristiger strategischer Pläne.',
      focus: 'Partienotation, Schachuhr-Handling, Strategie',
    },
    {
      piece: 'k',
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
      answer: 'Nein, überhaupt nicht. In unserer Stufe 1 (Bauer) fangen wir komplett bei null an. Wir erklären jede Figur einzeln und spielerisch. Kinder, die bereits die Regeln beherrschen, steigen direkt in Stufe 2 oder 3 ein.',
    },
    {
      question: 'Was kostet die Mitgliedschaft?',
      answer: 'Das Probetraining ist kostenlos, du kannst also in Ruhe ausprobieren, ob es Spaß macht. Wer danach dabeibleiben möchte, wird Mitglied im SV Dettingen/Erms e.V. Der Mitgliedsbeitrag beträgt 45 € im Jahr.',
    },
    {
      question: 'Wie läuft eine Schnupperstunde ab?',
      answer: 'Das Kind schaut einfach unverbindlich beim Freitags-Training vorbei. Wir setzen uns gemeinsam an ein Brett, testen den aktuellen Wissensstand aus und integrieren das Kind spielerisch in die passende Partnergruppe. Eltern dürfen gerne zuschauen.',
    },
    {
      question: 'Gibt es spezielle Schachkurse mit Zertifikat?',
      answer: 'Ja, wir trainieren nach etablierten Lehrmethoden. Kinder können bei uns offizielle Schachdiplome (Bauerndiplom, Springerdiplom, Läuferdiplom) erwerben. Am Ende einer Kursstufe gibt es eine kleine, spielerische Prüfung und eine Urkunde.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow">Ausbildung &amp; Zeiten</p>
          <h1>Trainings&shy;zeiten &amp; Ort</h1>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="container">

          {/* ── Sektion 1: Wann und wo (Steckbrief-Tabelle) ── */}
          <section id="wann-und-wo" className="content-section reveal-element" ref={s1}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Trainings&shy;daten</h2>
                <div className="section-rule" />
              </div>
              <div className="grid-right">
                <p className="section-lead">
                  Unser Jugendtraining findet wöchentlich statt und ist der ideale Ort, um in die Welt des Schachs einzusteigen oder deine Fähigkeiten zu vertiefen.
                </p>

                <div className="detail-table">
                  <div className="detail-row">
                    <div className="detail-label">Uhrzeit</div>
                    <div className="detail-value">
                      <strong>Freitags</strong>, <span className="nowrap">18:00 – 19:30 Uhr</span> (außer in den Schulferien)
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
                      <strong>Altes Rathaus</strong>, Hülbener Straße 1, 72581 Dettingen/Erms (Vereinsheim des SV Dettingen/Erms e.V.)
                    </div>
                  </div>
                  <div className="detail-row">
                    <div className="detail-label">Kosten</div>
                    <div className="detail-value">
                      Probetraining kostenlos, danach Mitgliedsbeitrag von <strong className="nowrap">45 € im Jahr</strong>
                    </div>
                  </div>
                  <div className="detail-row">
                    <div className="detail-label">Probetraining</div>
                    <div className="detail-value">
                      Ein Schnuppertraining ist <strong>jederzeit kostenlos</strong> möglich! Komm einfach freitags vorbei oder melde dich kurz über das{' '}
                      <Link to="/kontakt">
                        Kontaktformular
                      </Link> an.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="editorial-divider reveal-element" ref={useReveal()} />

          {/* ── Mitglied werden ── */}
          <section id="mitglied-werden" className="content-section reveal-element" ref={useReveal()}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Mitglied werden</h2>
                <div className="section-rule" />
                <p className="eyebrow">In 3 Schritten</p>
              </div>
              <div className="grid-right">
                <p className="section-lead">
                  Hat es dir beim Probetraining gefallen? Dann werde Mitglied im SV Dettingen/Erms e.V. Der Jahresbeitrag
                  beträgt <strong className="nowrap">45 € für Kinder und Jugendliche</strong>.
                </p>

                <div className="numbered-grid membership-steps">
                  <div className="numbered-item">
                    <div className="numbered-num">01</div>
                    <div className="numbered-content">
                      <h3>Ausprobieren</h3>
                      <p>Komm freitags zum kostenlosen Probetraining und schau, ob es dir Spaß macht.</p>
                    </div>
                  </div>
                  <div className="numbered-item">
                    <div className="numbered-num">02</div>
                    <div className="numbered-content">
                      <h3>Antrag ausfüllen</h3>
                      <p>Füll den Aufnahmeantrag online aus oder lade ihn leer herunter. Bei Kindern und Jugendlichen unterschreibt ein Elternteil.</p>
                    </div>
                  </div>
                  <div className="numbered-item numbered-item--wide">
                    <div className="numbered-num">03</div>
                    <div className="numbered-content">
                      <h3>Abgeben und loslegen</h3>
                      <p>Bring den Antrag einfach zum Training mit. Der Beitrag wird einmal im Jahr per Lastschrift eingezogen.</p>
                    </div>
                  </div>
                </div>

                <div className="membership-actions">
                  <Link to="/mitgliedsantrag" className="btn btn-primary">
                    Antrag online ausfüllen
                  </Link>
                  <a
                    href={aufnahmeantragPdf}
                    className="btn btn-secondary"
                    download="Aufnahmeantrag_SV_Dettingen.pdf"
                  >
                    Leeren Aufnahmeantrag herunterladen (PDF)
                  </a>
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
                <div className="section-rule" />
                <p className="eyebrow">Lernstufen</p>
              </div>
              <div className="grid-right">
                <p className="section-lead">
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
                        type="button"
                        aria-pressed={activeLevel === index}
                        className={`chess-path-step ${activeLevel === index ? 'active' : ''}`}
                        onClick={() => setActiveLevel(index)}
                        aria-controls="chess-level-content"
                        aria-label={`Schach-Stufe ${lvl.title} anzeigen`}
                      >
                        <div className="chess-path-icon"><img src={pieceSrc('w', lvl.piece)} alt="" width="44" height="44" /></div>
                        <span className="chess-path-label">{lvl.title.split(' ')[2]}</span>
                      </button>
                    ))}
                  </div>

                  {/* Level Details Box */}
                  <div className="chess-level-content" id="chess-level-content">
                    <div className="chess-level-header" aria-live="polite">
                      <h3>{levels[activeLevel].title}</h3>
                      <span className="chess-level-badge">{levels[activeLevel].badge}</span>
                    </div>

                    <div className="chess-level-grid">
                      <div>
                        <h4 className="level-label">AUSBILDUNGSINHALTE</h4>
                        <p>
                          {levels[activeLevel].description}
                        </p>
                      </div>
                      <div>
                        <h4 className="level-label">FOKUS-THEMEN</h4>
                        <p className="level-focus">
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
                <div className="section-rule" />
                <p className="eyebrow">Eltern-Info</p>
              </div>
              <div className="grid-right">
                <p className="section-lead">
                  Antworten auf die häufigsten Fragen rund um den Einstieg in unsere Schachjugend:
                </p>

                <div className="faq-accordion-wrap">
                  {faqs.map((faq, index) => (
                    <div key={index} className="faq-item">
                      <button
                        type="button"
                        className={`faq-trigger ${openFaq === index ? 'open' : ''}`}
                        onClick={() => toggleFaq(index)}
                        aria-expanded={openFaq === index}
                        aria-controls={`faq-answer-${index}`}
                      >
                        <span className="faq-question">{faq.question}</span>
                        <svg className="faq-icon" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
                          <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                        </svg>
                      </button>
                      <div
                        id={`faq-answer-${index}`}
                        className={`faq-collapse ${openFaq === index ? 'open' : ''}`}
                      >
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
