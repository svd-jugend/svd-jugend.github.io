import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <>
      <div className="page-hero" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <p className="eyebrow">Fehler 404</p>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', letterSpacing: '-0.03em' }}>
            Nicht gefunden.
          </h1>
          <p style={{ color: 'var(--color-text-subtle)', marginTop: '1.25rem', marginBottom: '2rem', maxWidth: '480px' }}>
            Die gesuchte Seite konnte nicht gefunden werden. Überprüfe die URL
            oder kehre zur Startseite zurück.
          </p>
          <Link to="/" className="btn btn-secondary">
            Zurück zur Startseite
          </Link>
        </div>
      </div>
    </>
  );
}

export default NotFound;
