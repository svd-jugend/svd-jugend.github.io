import React from 'react';
import { Link } from 'react-router-dom';
// verkleinerte Kopie (208 px) von logo.png; angezeigt wird es mit 48–68 px
import logo from '../../assets/logo-208.png';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <Link
          to="/"
          className="logo-badge logo-badge--small"
          aria-label="Startseite – Schachverein Dettingen/Erms e.V."
        >
          <img src={logo} alt="Logo Schachverein Dettingen/Erms e.V." width="48" height="48" loading="lazy" />
        </Link>
        <nav aria-label="Weitere Seiten" className="footer-links">
          <Link to="/kontakt">Kontakt</Link>
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
        </nav>
        <p className="footer-copy">
          &copy; {currentYear} Schachverein Dettingen/Erms e.V.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
