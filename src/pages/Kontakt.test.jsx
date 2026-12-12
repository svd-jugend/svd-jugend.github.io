import { forwardRef } from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Kontakt from './Kontakt';

vi.mock('../components/LeafletMap', () => ({ default: () => <div data-testid="map" /> }));
vi.mock('react-google-recaptcha', () => ({
  default: forwardRef(function MockRecaptcha(props, ref) {
    return <div data-testid="recaptcha" ref={ref} />;
  }),
}));

const future = { v7_startTransition: true, v7_relativeSplatPath: true };

function renderKontakt() {
  return render(
    <MemoryRouter future={future}>
      <Kontakt />
    </MemoryRouter>
  );
}

test('Karte im Rahmen, keine Mini-Koordinaten', () => {
  const { container } = renderKontakt();
  expect(screen.getByTestId('map').closest('.map-frame')).not.toBeNull();
  expect(container.querySelector('.map-frame-wrap')).toBeNull();
  expect(screen.queryByText('SVD // DETTINGEN')).toBeNull();
  expect(screen.queryByText(/B2 \/\/ TRAINING/)).toBeNull();
});

test('Adresse und Jugendleiter bleiben', () => {
  renderKontakt();
  expect(screen.getByText('Tim Winterstein')).toBeInTheDocument();
  expect(screen.getByText(/Altes Rathaus, Hülbener Straße 1/)).toBeInTheDocument();
  expect(screen.getByText('Jugendleiter')).toHaveClass('eyebrow--lime');
});

test('Kontakt setzt einen eigenen Tab-Titel', () => {
  renderKontakt();
  expect(document.title).toBe('Kontakt – SV Dettingen/Erms Jugend');
});
