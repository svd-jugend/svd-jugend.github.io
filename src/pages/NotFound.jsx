import React from 'react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

function NotFound() {
  usePageTitle('Seite nicht gefunden');
  return (
    <>
      <div className="page-hero page-hero--tall">
        <div className="container">
          <p className="eyebrow">Fehler 404</p>
          <h1>
            Nicht gefunden.
          </h1>
          <p className="notfound-text">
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
