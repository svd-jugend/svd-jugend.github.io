import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from './Footer';

function renderFooter() {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Footer />
    </MemoryRouter>
  );
}

test('Footer-Links', () => {
  renderFooter();
  expect(screen.getByRole('link', { name: 'Kontakt' })).toHaveAttribute('href', '/kontakt');
  expect(screen.getByRole('link', { name: 'Impressum' })).toHaveAttribute('href', '/impressum');
  expect(screen.getByRole('link', { name: 'Datenschutz' })).toHaveAttribute('href', '/datenschutz');
});

test('Copyright mit aktuellem Jahr', () => {
  renderFooter();
  expect(
    screen.getByText(`© ${new Date().getFullYear()} Schachverein Dettingen/Erms e.V.`)
  ).toBeInTheDocument();
});
