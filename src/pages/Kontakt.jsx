import React from 'react';
import EmailProtection from '../components/EmailProtection';
import LeafletMap from '../components/LeafletMap';
import ContactForm from '../components/ContactForm';
import { useReveal } from '../hooks/useReveal';
import { usePageTitle } from '../hooks/usePageTitle';

function Kontakt() {
  usePageTitle('Kontakt');
  const s1 = useReveal();
  const mapRef = useReveal();

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow">Wir sind für dich da</p>
          <h1>Kontakt &amp; Ansprech&shy;partner</h1>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="container">

          <section id="contact-info" className="content-section reveal-element" ref={s1}>
            <div className="editorial-grid">
              <div className="grid-left">
                <h2>Schreib uns oder komm vorbei!</h2>
                <div className="section-rule" />

                <p className="eyebrow eyebrow--lime contact-label">Jugendleiter</p>
                <p>Tim Winterstein</p>

                <p className="eyebrow eyebrow--lime contact-label">E-Mail</p>
                <div id="email-container" className="email-container">
                  <EmailProtection />
                </div>

                <p className="eyebrow eyebrow--lime contact-label">Trainingslokal</p>
                <address className="contact-address">
                  Altes Rathaus, Hülbener Straße 1<br />
                  72581 Dettingen/Erms
                </address>
              </div>

              <div className="grid-right">
                <div className="map-frame reveal-element" ref={mapRef}>
                  <LeafletMap />
                </div>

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
