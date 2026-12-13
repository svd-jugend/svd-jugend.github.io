import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Training from './Training';

// kleine SVGs bettet Vite als data:-URL ein: deshalb mit den Merida-Dateien selbst vergleichen
const merida = import.meta.glob('../../assets/pieces/merida/*.svg', { eager: true, query: '?url', import: 'default' });
const meridaSrc = (name) => merida[`../../assets/pieces/merida/${name}.svg`];


function renderTraining() {
  return render(
    <MemoryRouter>
      <Training />
    </MemoryRouter>
  );
}

test('Schach-Pfad zeigt Stufe 1 und wechselt per Klick', async () => {
  renderTraining();
  expect(screen.getByRole('heading', { level: 3, name: 'Stufe 1: Bauer (Grundlagen)' })).toBeInTheDocument();
  await userEvent.click(
    screen.getByRole('button', { name: 'Schach-Stufe Stufe 3: Turm (Eröffnung & Endspiel) anzeigen' })
  );
  expect(screen.getByRole('heading', { level: 3, name: 'Stufe 3: Turm (Eröffnung & Endspiel)' })).toBeInTheDocument();
});

test('Stufen-Icons sind Merida-Bilder', () => {
  const { container } = renderTraining();
  const imgs = container.querySelectorAll('.chess-path-icon img');
  expect(imgs).toHaveLength(5);
  ['wP', 'wN', 'wR', 'wQ', 'wK'].forEach((p, i) => {
    expect(meridaSrc(p)).toBeTruthy();
    expect(imgs[i].getAttribute('src')).toBe(meridaSrc(p));
  });
});

test('FAQ klappt auf', async () => {
  renderTraining();
  const first = screen.getByRole('button', { name: /Ab welchem Alter/ });
  expect(first).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(first);
  expect(first).toHaveAttribute('aria-expanded', 'true');
});

test('FAQ-Knopf steuert seine Antwort (aria-controls)', () => {
  renderTraining();
  const first = screen.getByRole('button', { name: /Ab welchem Alter/ });
  const panel = document.getElementById(first.getAttribute('aria-controls'));
  expect(panel).not.toBeNull();
  expect(panel).toHaveTextContent(/Mitmachen kann man ab 7 Jahren/);
});

test('Stufenwechsel wird angesagt (aria-live)', () => {
  renderTraining();
  const heading = screen.getByRole('heading', { level: 3, name: 'Stufe 1: Bauer (Grundlagen)' });
  expect(heading.closest('[aria-live="polite"]')).not.toBeNull();
});

test('Kosten stehen in der Übersicht: Probetraining kostenlos, danach 45 € im Jahr', () => {
  const { container } = renderTraining();
  const row = [...container.querySelectorAll('.detail-row')].find(
    (r) => r.querySelector('.detail-label')?.textContent === 'Kosten'
  );
  expect(row).toBeDefined();
  expect(row).toHaveTextContent('Probetraining kostenlos');
  expect(row).toHaveTextContent('45 € im Jahr');
});

test('Elternfrage zu den Kosten', async () => {
  renderTraining();
  const q = screen.getByRole('button', { name: 'Was kostet die Mitgliedschaft?' });
  await userEvent.click(q);
  expect(document.getElementById(q.getAttribute('aria-controls'))).toHaveTextContent('45 € im Jahr');
});

test('Mitglied werden: drei Schritte und Aufnahmeantrag zum Herunterladen', () => {
  renderTraining();
  expect(screen.getByRole('heading', { level: 2, name: 'Mitglied werden' })).toBeInTheDocument();
  const link = screen.getByRole('link', { name: /Aufnahmeantrag herunterladen/ });
  expect(link.getAttribute('href')).toMatch(/Aufnahmeantrag.*\.pdf$/);
  expect(link).toHaveAttribute('download');
  expect(screen.getByText(/45 € für Kinder und Jugendliche/)).toBeInTheDocument();
});

test('Mitglied werden: Antrag kann online ausgefüllt werden', () => {
  renderTraining();
  const online = screen.getByRole('link', { name: /Antrag online ausfüllen/ });
  expect(online).toHaveAttribute('href', '/mitgliedsantrag');
});
