import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import UeberUns from './UeberUns';

const future = { v7_startTransition: true, v7_relativeSplatPath: true };

test('Kinderschutz: Ansprechperson und Kontakt, ohne externe Hilfsangebote', () => {
  const { container } = render(
    <MemoryRouter future={future}>
      <UeberUns />
    </MemoryRouter>
  );
  const section = screen.getByRole('heading', { level: 2, name: 'Kinderschutz' }).closest('section');
  expect(section).toHaveTextContent('Tim Winterstein');
  expect(section.querySelector('a[href="mailto:jugend@schach-dettingen.de"]')).not.toBeNull();
  expect(section).not.toHaveTextContent('116 111');
  expect(section).not.toHaveTextContent('Nummer gegen Kummer');
  expect(container).not.toHaveTextContent('Führungszeugnis');
});
