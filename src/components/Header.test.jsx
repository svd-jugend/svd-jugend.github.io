import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';

const future = { v7_startTransition: true, v7_relativeSplatPath: true };

function renderHeader(path = '/training') {
  return render(
    <MemoryRouter initialEntries={[path]} future={future}>
      <Header />
    </MemoryRouter>
  );
}

const nav = () => screen.getByRole('navigation', { name: 'Hauptnavigation' });

test('Navigation hat genau Start, Training, Über uns, Warum Schach?, Kontakt', () => {
  renderHeader();
  const texts = within(nav()).getAllByRole('link').map((a) => a.textContent);
  expect(texts).toEqual(['Start', 'Training', 'Über uns', 'Warum Schach?', 'Kontakt']);
});

test('aktive Seite ist markiert', () => {
  renderHeader();
  const link = within(nav()).getByRole('link', { name: 'Training' });
  expect(link).toHaveAttribute('aria-current', 'page');
  expect(link).toHaveClass('active');
  expect(within(nav()).getByRole('link', { name: 'Start' })).not.toHaveAttribute('aria-current');
});

test('Kontakt ist die Pill', () => {
  renderHeader();
  expect(within(nav()).getByRole('link', { name: 'Kontakt' })).toHaveClass('nav-cta');
});

test('Logo führt zur Startseite', () => {
  renderHeader();
  const link = screen.getByRole('link', { name: 'Startseite – Schachverein Dettingen/Erms e.V.' });
  expect(link).toHaveAttribute('href', '/');
  expect(within(link).getByAltText('Logo Schachverein Dettingen/Erms e.V.')).toBeInTheDocument();
});

test('Header enthält keine H1', () => {
  renderHeader();
  expect(screen.queryByRole('heading', { level: 1 })).toBeNull();
});
