import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer-custom">
      <div className="container">
        <div className="footer-custom-content">
          
          <div className="footer-top-custom">
            {/* Brand Column */}
            <div className="footer-brand-custom">
              <h3>SV Dettingen/Erms</h3>
              <p style={{ fontSize: '0.85rem', color: 'rgba(250, 248, 244, 0.6)', marginTop: '0.5rem' }}>
                Jugendschachabteilung — Logik, Konzentration und starke Gemeinschaft im Alten Rathaus.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="footer-links-column-custom">
              <h4>RECHTLICHES</h4>
              <ul>
                <li><Link to="/impressum">Impressum</Link></li>
                <li><Link to="/datenschutz">Datenschutzerklärung</Link></li>
              </ul>
            </div>

            {/* Quick Info Column */}
            <div className="footer-links-column-custom">
              <h4>TRAINING</h4>
              <p style={{ fontSize: '0.85rem', color: 'rgba(250, 248, 244, 0.6)' }}>
                Freitags 18:00 – 19:30 Uhr<br />
                Altes Rathaus, Dettingen
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom-custom">
            <span style={{ fontSize: '0.75rem' }}>
              &copy; {currentYear} SV Dettingen/Erms e.V. Jugendabteilung Schach. Alle Rechte vorbehalten.
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
