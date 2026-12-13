import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Datenschutz from './Datenschutz';

const future = { v7_startTransition: true, v7_relativeSplatPath: true };

test('Datenschutz: Verantwortlicher vollständig, neue Adresse, kein Gmail mehr', () => {
  const { container } = render(
    <MemoryRouter future={future}>
      <Datenschutz />
    </MemoryRouter>
  );
  const text = container.textContent;
  expect(text).not.toMatch(/\[[^\]]*\]/);
  expect(text).not.toMatch(/gmail/i);
  expect(text).not.toContain('Jusistraße');
  expect(text).toContain('als E-Mail an kontakt@schach-dettingen.de gesendet');
  expect(text).toContain('Lessingweg 3');
  expect(text).toContain('wint.global GmbH, In der Steele 35, 40599 Düsseldorf');
  expect(screen.getByRole('link', { name: 'https://wint.global/datenschutzerklaerung/' })).toHaveAttribute(
    'href',
    'https://wint.global/datenschutzerklaerung/'
  );
  expect(screen.getByRole('link', { name: 'jugend@schach-dettingen.de' })).toHaveAttribute(
    'href',
    'mailto:jugend@schach-dettingen.de'
  );
});

test('Datenschutz beschreibt den aktuellen Stand: Azure statt GitHub Pages, keine CDNs, kein Einwilligungs-Häkchen', () => {
  const { container } = render(
    <MemoryRouter future={future}>
      <Datenschutz />
    </MemoryRouter>
  );
  const text = container.textContent;
  expect(text).not.toMatch(/GitHub Pages/);
  expect(text).toContain('Microsoft Azure Static Web Apps');
  expect(text).toContain('Microsoft Ireland Operations Limited');
  expect(text).not.toMatch(/jQuery|Popper|Bootstrap|CDN/);
  expect(text).not.toContain('Bestätigung der Datenschutzhinweise');
  expect(text).toContain('Stand: 13. Dezember 2026');
  expect(text).toContain('chess.js): Die von uns verwendeten');
  expect(text).toContain('40599 Düsseldorf; Datenschutzerklärung:');
  expect(screen.getByRole('link', { name: 'Datenschutzerklärung von Microsoft' })).toHaveAttribute(
    'href',
    'https://www.microsoft.com/de-de/privacy/privacystatement'
  );
});

test('Datenschutz nennt das eingebundene Lichess-Rätsel', () => {
  const { container } = render(
    <MemoryRouter future={future}>
      <Datenschutz />
    </MemoryRouter>
  );
  expect(container).toHaveTextContent('350 Chemin du Pré Neuf, 38350 La Mure, Frankreich');
  expect(container.querySelector('a[href="https://lichess.org/privacy"]')).not.toBeNull();
});

test('Online-Aufnahmeantrag: Angaben werden nicht übertragen', () => {
  render(
    <MemoryRouter future={future}>
      <Datenschutz />
    </MemoryRouter>
  );
  const heading = screen.getByRole('heading', { name: /Online-Aufnahmeantrag/ });
  const section = heading.closest('section');
  expect(section).toHaveTextContent(/direkt in Ihrem Browser/);
  expect(section).toHaveTextContent(/nicht an uns oder Dritte übertragen/);
});
