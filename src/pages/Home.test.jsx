import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';

const future = { v7_startTransition: true, v7_relativeSplatPath: true };

function renderHome() {
  return render(
    <MemoryRouter future={future}>
      <Home />
    </MemoryRouter>
  );
}

test('Hero-Überschrift', () => {
  renderHome();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Dein Zug. Freitags um 18 Uhr.');
});

test('Hero-Text', () => {
  renderHome();
  expect(
    screen.getByText(
      'Schön, dass du hier bist! Lerne Schach von Grund auf, finde Freunde und spiel in unseren Jugendmannschaften – für alle von 6 bis 18.'
    )
  ).toBeInTheDocument();
});

test('Buttons', () => {
  renderHome();
  expect(screen.getByRole('link', { name: /Probetraining/ })).toHaveAttribute('href', '/training');
  expect(screen.getByRole('link', { name: 'Anfahrt' })).toHaveAttribute('href', '/kontakt');
});

test('Brett und Hinweis', () => {
  renderHome();
  const squares = screen.getAllByRole('button').filter((b) => /^[a-h][1-8],/.test(b.getAttribute('aria-label') || ''));
  expect(squares).toHaveLength(64);
  expect(screen.getByText('Probier selbst einen Zug!')).toBeInTheDocument();
});

test('Hinweis steht in einer Zeile mit „Brett zurücksetzen“ direkt unter dem Brett', () => {
  renderHome();
  const hint = screen.getByText('Probier selbst einen Zug!');
  const reset = screen.getByRole('button', { name: 'Brett zurücksetzen' });
  expect(hint.parentElement).toBe(reset.parentElement);
  expect(hint.parentElement).toHaveClass('board-actions');
});

test('„SV Dettingen/Erms“ bricht in der Dachzeile nicht um', () => {
  renderHome();
  expect(screen.getByText('SV Dettingen/Erms')).toHaveClass('nowrap');
});

test('Info-Leiste', () => {
  const { container } = renderHome();
  const dl = container.querySelector('dl');
  for (const t of [
    'Wann', 'Freitags 18:00 – 19:30', 'außer in den Schulferien',
    'Wo', 'Altes Rathaus', 'Hülbener Straße 1, Dettingen/Erms',
    'Wer', 'Alle von 6 bis 18', 'Einsteiger und Turnierspieler',
  ]) {
    expect(dl).toHaveTextContent(t);
  }
});

test('In 3 Zügen dabei', () => {
  renderHome();
  expect(screen.getByRole('heading', { level: 2, name: 'In 3 Zügen dabei' })).toBeInTheDocument();
  // list-style: none nimmt Safari/VoiceOver die Listensemantik, darum role="list"
  expect(screen.getByRole('list')).toHaveAttribute('role', 'list');
  for (const m of ['e4', 'e5', 'Sf3']) expect(screen.getByText(m)).toBeInTheDocument();
  for (const h of ['Vorbeikommen', 'Kennenlernen', 'Mitspielen']) {
    expect(screen.getByRole('heading', { level: 3, name: h })).toBeInTheDocument();
  }
});

test('WhatsApp-Box', () => {
  renderHome();
  const h2s = screen.getAllByRole('heading', { level: 2 });
  expect(h2s.some((h) => h.textContent === 'Nichts mehr verpassen.')).toBe(true);
  const jugend = screen.getByRole('link', { name: 'Jugendschach' });
  const kurse = screen.getByRole('link', { name: 'Schach-Kurse' });
  expect(jugend).toHaveAttribute('href', 'https://whatsapp.com/channel/0029VaswjkC8PgsFsFQNHB3G');
  expect(kurse).toHaveAttribute('href', 'https://whatsapp.com/channel/0029VbAt84O4tRryIvqp7V2t');
  for (const l of [jugend, kurse]) {
    expect(l).toHaveAttribute('target', '_blank');
    expect(l.getAttribute('rel')).toContain('noopener');
  }
});

test('entfernte Inhalte', () => {
  renderHome();
  expect(screen.queryByText(/Steinitz/)).toBeNull();
  expect(screen.queryByText(/Leitbild/)).toBeNull();
  expect(screen.queryByText(/Was wir bieten/)).toBeNull();
});

test('alle drei Info-Boxen sehen gleich aus, keine rot hinterlegt', () => {
  const { container } = renderHome();
  const boxes = [...container.querySelectorAll('.info-grid > div')];
  expect(boxes).toHaveLength(3);
  for (const box of boxes) expect(box.className).toBe('info-box');
});

test('Rätsel des Tages von Lichess ist eingebunden', () => {
  renderHome();
  expect(screen.getByRole('heading', { level: 2, name: /Rätsel des Tages/ })).toBeInTheDocument();
  const frame = screen.getByTitle('Rätsel des Tages von Lichess');
  expect(frame.tagName).toBe('IFRAME');
  expect(frame.getAttribute('src')).toMatch(/^https:\/\/lichess\.org\/training\/frame\?/);
});
