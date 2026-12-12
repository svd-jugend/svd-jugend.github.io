import React from 'react';
import { useReveal } from '../hooks/useReveal';

function UeberUns() {
  const s1 = useReveal();
  const s2 = useReveal();
  const s3 = useReveal();

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow" style={{ color: 'var(--color-gold)' }}>Wer wir sind</p>
          <h1>Die Schachjugend des SV Dettingen/Erms</h1>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="container">

          {/* ── Sektion 1: Philosophie ── */}
          <section id="philosophy" className="content-section reveal-element" ref={s1}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Philosophie</h2>
                <div className="gold-divider" />
              </div>
              <div className="grid-right">
                <p style={{ fontSize: '1.15rem', lineHeight: '1.8', marginBottom: '1rem', color: 'var(--color-dark)' }}>
                  Schach macht Spaß! Beim SV Dettingen/Erms e.V. legen wir großen Wert auf eine
                  spielerische und altersgerechte Heranführung an das königliche Spiel.
                </p>
                <p style={{ color: 'rgba(26, 20, 16, 0.75)' }}>
                  Unser Ziel ist es, eine positive und unterstützende Umgebung zu schaffen,
                  in der junge Talente wachsen, ihr strategisches Denken schärfen und vor allem
                  Werte wie{' '}
                  <a
                    href="https://www.deutsche-schachjugend.de/fileadmin/dsj_image/wir/FAIRPLAY/FAIRPLAY-Kodex_WERTE-des-SchachSPORTS_DSJ.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'none' }}
                  >
                    Fairplay, gegenseitigen Respekt und Teamgeist
                  </a>{' '}
                  verinnerlichen.
                </p>
                <p style={{ marginTop: '1rem', color: 'rgba(26, 20, 16, 0.75)' }}>
                  Schach trainiert spielerisch Schlüsselkompetenzen wie Konzentration, logische Analyse
                  und kreative Problemlösung – Fähigkeiten, die Kinder und Jugendliche auch in der Schule
                  und im Alltag nachhaltig stärken.
                </p>
              </div>
            </div>
          </section>

          <div className="editorial-divider reveal-element" ref={useReveal()} />

          {/* ── Sektion 2: Der Verein ── */}
          <section id="club-info" className="content-section reveal-element" ref={s2}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Der Verein</h2>
                <div className="gold-divider" />
              </div>
              <div className="grid-right">
                <p style={{ marginBottom: '1rem', color: 'rgba(26, 20, 16, 0.75)' }}>
                  Unsere Jugendabteilung ist ein lebendiger und fest integrierter Teil des 
                  <strong> SV Dettingen/Erms e.V.</strong> Neben dem wöchentlichen Training nehmen
                  wir aktiv an regionalen Meisterschaften und Jugendturnieren teil.
                </p>
                <p style={{ color: 'rgba(26, 20, 16, 0.75)' }}>
                  Wir schätzen den Austausch über Generationen hinweg: Im Vereinsheim kommen
                  Jung und Alt zusammen, um voneinander zu lernen und die Begeisterung für
                  Schach zu teilen.
                </p>
                <p style={{ marginTop: '1rem' }}>
                  Erfahre mehr über den{' '}
                  <a
                    href="https://svdettingen.schachvereine.de/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'none' }}
                  >
                    Gesamtverein SV Dettingen/Erms
                  </a>.
                </p>
              </div>
            </div>
          </section>

          <div className="editorial-divider reveal-element" ref={useReveal()} />

          {/* ── Sektion 3: Trainer-Team ── */}
          <section id="team" className="content-section reveal-element" ref={s3}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Das Trainerteam</h2>
                <div className="gold-divider" />
              </div>
              <div className="grid-right">
                <p style={{ marginBottom: '2rem', color: 'rgba(26, 20, 16, 0.75)' }}>
                  Unsere erfahrenen Jugendtrainer leiten das Training mit viel Engagement, Fachwissen und Freude:
                </p>

                <div className="detail-table">
                  <div className="detail-row">
                    <div className="detail-label" style={{ textTransform: 'none', letterSpacing: '0' }}>
                      <strong style={{ fontSize: '1.1rem', color: 'var(--color-dark)' }}>Tim Winterstein</strong>
                      <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-accent)', color: 'var(--color-gold)', marginTop: '0.2rem' }}>Hauptjugendtrainer &amp; Jugendleiter</div>
                    </div>
                    <div className="detail-value">
                      Organisiert die Jugendabteilung, leitet das wöchentliche Training und betreut unsere Jugendlichen bei Turnieren und Meisterschaften.
                    </div>
                  </div>

                  <div className="detail-row">
                    <div className="detail-label" style={{ textTransform: 'none', letterSpacing: '0' }}>
                      <strong style={{ fontSize: '1.1rem', color: 'var(--color-dark)' }}>Sebastian Wezel</strong>
                      <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-accent)', color: 'var(--color-gold)', marginTop: '0.2rem' }}>Co-Trainer</div>
                    </div>
                    <div className="detail-value">
                      Unterstützt das Training, fördert gezielt die Anfängergruppen und hilft bei der individuellen Betreuung während der Übungsabende.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}

export default UeberUns;
