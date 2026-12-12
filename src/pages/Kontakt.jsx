import React from 'react';
import EmailProtection from '../components/EmailProtection';
import LeafletMap from '../components/LeafletMap';
import ContactForm from '../components/ContactForm';
import { useReveal } from '../hooks/useReveal';

function Kontakt() {
  const s1 = useReveal();

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow" style={{ color: 'var(--color-gold)' }}>Wir sind für dich da</p>
          <h1>Kontakt &amp; Ansprechpartner</h1>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="container">

          <section id="contact-info" className="content-section reveal-element" ref={s1}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Schreib uns oder komm vorbei!</h2>
                <div className="gold-divider" />
                
                <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>
                  <strong>JUGENDLEITER:</strong>
                </p>
                <p style={{ color: 'var(--color-dark)' }}>Tim Winterstein</p>

                <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>
                  <strong>E-MAIL:</strong>
                </p>
                <div id="email-container" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <EmailProtection />
                </div>

                <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>
                  <strong>TRAININGSLOKAL ADRESSE:</strong>
                </p>
                <address style={{ fontStyle: 'normal', color: 'rgba(26, 20, 16, 0.75)', lineHeight: '1.6' }}>
                  Altes Rathaus, Hülbener Straße 1<br />
                  72581 Dettingen/Erms
                </address>
              </div>

              <div className="grid-right">
                {/* Map with Coordinates Frame */}
                <div className="map-frame-wrap reveal-element" ref={useReveal()}>
                  <div className="map-coord-tl">N 48° 31' 47"</div>
                  <div className="map-coord-tr">O 9° 20' 50"</div>
                  <LeafletMap />
                  <div className="map-coord-bl">SVD // DETTINGEN</div>
                  <div className="map-coord-br">B2 // TRAINING</div>
                </div>

                {/* Premium Contact Form */}
                <ContactForm />
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}

export default Kontakt;
