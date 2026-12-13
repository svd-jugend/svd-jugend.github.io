import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import UeberUns from './UeberUns';

const future = { v7_startTransition: true, v7_relativeSplatPath: true };

test('Kinderschutz: Ansprechperson, Kontakt und Hilfe außerhalb des Vereins', () => {
  const { container } = render(
    <MemoryRouter future={future}>
      <UeberUns />
    </MemoryRouter>
  );
  const section = screen.getByRole('heading', { level: 2, name: 'Kinderschutz' }).closest('section');
  expect(section).toHaveTextContent('Tim Winterstein');
  expect(section.querySelector('a[href="mailto:jugend@schach-dettingen.de"]')).not.toBeNull();
  expect(section).toHaveTextContent('116 111');
  expect(container).not.toHaveTextContent('Führungszeugnis');
});
