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
