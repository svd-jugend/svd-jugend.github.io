import React from 'react';
import SchachInfografik from '../../assets/SchachInfografik.webp';
import brochurePdf from '../../assets/downloads/SchachMachtSchlau.pdf';
import { useReveal } from '../hooks/useReveal';
import { usePageTitle } from '../hooks/usePageTitle';

function WarumSchach() {
  usePageTitle('Warum Schach?');
  const s1 = useReveal();
  const s2 = useReveal();
  const s3 = useReveal();
  const s4 = useReveal();

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow">Das königliche Spiel</p>
          <h1>Warum Schach?</h1>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="container">

          {/* ── Sektion 1: Einleitung ── */}
          <section id="schach-erklaerung" className="content-section reveal-element" ref={s1}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Mehr als nur ein Spiel</h2>
                <div className="section-rule" />
              </div>
              <div className="grid-right">
                <p className="lead">
                  Schach ist eine faszinierende Mischung aus Sport, Wissenschaft und Kunst. 
                  Es schult den Verstand, fordert die Kreativität und hat zahlreiche wissenschaftlich nachgewiesene 
                  Vorteile für die Entwicklung von Kindern und Jugendlichen.
                </p>
                <p>
                  Beim SV Dettingen/Erms legen wir Wert darauf, diese Eigenschaften spielerisch, 
                  strukturiert und mit hohem gemeinschaftlichem Spaßfaktor zu vermitteln.
                </p>
              </div>
            </div>
          </section>

          <div className="editorial-divider reveal-element" ref={useReveal()} />

          {/* ── Sektion 2: Infografik ── */}
          <section id="schach-intro-bild" className="content-section reveal-element" ref={s2}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Auf einen Blick</h2>
                <div className="section-rule" />
                <p className="eyebrow">Infografik</p>
              </div>
              <div className="grid-right">
                <div className="reveal-image-wrapper springer-reveal reveal-element" ref={useReveal()}>
                  <img
                    src={SchachInfografik}
                    alt="Infografik: Vorteile des Schachspiels für Kinder und Jugendliche"
                    className="content-image"
                    width="1130"
                    height="753"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </section>

          <div className="editorial-divider reveal-element" ref={useReveal()} />

          {/* ── Sektion 3: Vorteile ── */}
          <section id="schach-vorteile" className="content-section reveal-element" ref={s3}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Was Schach bewirkt</h2>
                <div className="section-rule" />
                <p className="eyebrow">Eigenschaften</p>
              </div>
              <div className="grid-right">
                <div className="numbered-grid">
                  
                  <div className="numbered-item">
                    <div className="numbered-num">01</div>
                    <div className="numbered-content">
                      <h3>Konzentration &amp; Fokus</h3>
                      <p>
                        Schach erfordert absolute Aufmerksamkeit. Kinder lernen spielerisch, 
                        Ablenkungen auszublenden und sich über längere Phasen hinweg zu fokussieren.
                      </p>
                    </div>
                  </div>

                  <div className="numbered-item">
                    <div className="numbered-num">02</div>
                    <div className="numbered-content">
                      <h3>Problem&shy;lösungs&shy;kompetenz</h3>
                      <p>
                        Jede Stellung ist ein komplexes Rätsel. Das Erkennen von Mustern und das 
                        Suchen nach kreativen Lösungen schulen das logische Denken.
                      </p>
                    </div>
                  </div>

                  <div className="numbered-item">
                    <div className="numbered-num">03</div>
                    <div className="numbered-content">
                      <h3>Vorausplanung &amp; Strategie</h3>
                      <p>
                        Wer zieht, muss die Konsequenzen bedenken. Schach lehrt das Abwägen von Optionen 
                        und das Entwickeln strategischer Pläne im Voraus.
                      </p>
                    </div>
                  </div>

                  <div className="numbered-item">
                    <div className="numbered-num">04</div>
                    <div className="numbered-content">
                      <h3>Emotionale Resilienz</h3>
                      <p>
                        Der Umgang mit Siegen und Niederlagen ist eine Lebensschule. Fairplay und der 
                        gegenseitige Respekt stehen im Training an oberster Stelle.
                      </p>
                    </div>
                  </div>

                  <div className="numbered-item numbered-item--wide">
                    <div className="numbered-num">05</div>
                    <div className="numbered-content">
                      <h3>Sozialer Zusammenhalt</h3>
                      <p>
                        Im Verein treffen Kinder auf Gleichgesinnte, schließen Freundschaften und lernen 
                        als Team bei Jugendmeisterschaften füreinander einzustehen.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </section>

          <div className="editorial-divider reveal-element" ref={useReveal()} />

          {/* ── Sektion 4: Broschüre ── */}
          <section id="broschuere-download" className="content-section reveal-element" ref={s4}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Broschüre</h2>
                <div className="section-rule" />
              </div>
              <div className="grid-right">
                <p>
                  Der Deutsche Schachbund fasst die wissenschaftlichen Vorteile von Schach für Schule, 
                  Entwicklung und Charakter in der offiziellen Broschüre „Schach macht schlau“ zusammen. 
                  Lade dir das PDF hier direkt herunter:
                </p>
                <a
                  href={brochurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  download="Warum_Schach_SV_Dettingen.pdf"
                >
                  Broschüre herunterladen (PDF)
                </a>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}

export default WarumSchach;
