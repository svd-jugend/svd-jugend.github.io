import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Training from './pages/Training';
import UeberUns from './pages/UeberUns';
import WarumSchach from './pages/WarumSchach';
import Datenschutz from './pages/Datenschutz';
import Impressum from './pages/Impressum';
import Mitgliedsantrag from './pages/Mitgliedsantrag';
import NotFound from './pages/NotFound';

// Kontakt bringt Leaflet, reCAPTCHA und SweetAlert mit: erst laden, wenn die Seite aufgerufen wird
const Kontakt = lazy(() => import('./pages/Kontakt'));

// Nach einem neuen Deployment gibt es alte Chunk-Dateien nicht mehr. Schlägt das
// Nachladen fehl, zeigen wir einen Hinweis statt einer leeren Seite.
export class ChunkErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="page-hero">
        <div className="container">
          <h1>Seite konnte nicht geladen werden</h1>
          <p className="notfound-text">
            Wahrscheinlich wurde die Website gerade aktualisiert. Lade die Seite neu, dann klappt es.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Seite neu laden
          </button>
        </div>
      </div>
    );
  }
}

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <a className="skip-link" href="#main">Zum Inhalt springen</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Home />} />
          <Route path="/training" element={<Training />} />
          <Route path="/ueber_uns" element={<UeberUns />} />
          <Route path="/warumschach" element={<WarumSchach />} />
          <Route
            path="/kontakt"
            element={
              <ChunkErrorBoundary>
                <Suspense fallback={<div className="page-hero" aria-busy="true" />}>
                  <Kontakt />
                </Suspense>
              </ChunkErrorBoundary>
            }
          />
          <Route path="/mitgliedsantrag" element={<Mitgliedsantrag />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
