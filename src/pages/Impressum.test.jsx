import { render, screen } from '@testing-library/react';
import Impressum from './Impressum';

test('Quellenhinweis Merida', () => {
  render(<Impressum />);
  const heading = screen.getByRole('heading', { level: 2, name: 'Bildnachweis Schachfiguren' });
  const section = heading.closest('section');
  expect(section.textContent).toContain('Merida');
  expect(section.textContent).toContain('Armando Hernandez Marroquin');
  expect(section.textContent).toContain('GPL');
  expect(screen.getByRole('link', { name: 'github.com/lichess-org/lila' })).toHaveAttribute(
    'href',
    'https://github.com/lichess-org/lila'
  );
});

test('Impressum enthält keine Platzhalter oder Bearbeitungshinweise mehr', () => {
  const { container } = render(<Impressum />);
  const text = container.textContent;
  expect(text).not.toMatch(/\[[^\]]*\]/);
  expect(text).not.toContain('Hinweis: Klären');
  expect(text).not.toContain('bitte für euren Verein prüfen');
  expect(text).not.toContain('Umsatzsteuer');
  expect(text).not.toContain('ec.europa.eu/consumers/odr');
  expect(text).not.toContain('Haftung is jedoch');
});

test('Impressum nennt Anschrift, Vorstand, Register und Kontakt', () => {
  const { container } = render(<Impressum />);
  const text = container.textContent;
  expect(text).toContain('Lessingweg 3');
  expect(text).toContain('Philipp Schmid (1. Vorsitzender)');
  expect(text).not.toContain('Phillip');
  expect(text).toContain('Amtsgericht Stuttgart');
  expect(text).toContain('VR 360520');
  expect(screen.getByRole('link', { name: 'jugend@schach-dettingen.de' })).toHaveAttribute('href', 'mailto:jugend@schach-dettingen.de');
  expect(screen.getByRole('link', { name: 'info@schach-dettingen.de' })).toHaveAttribute('href', 'mailto:info@schach-dettingen.de');
});
