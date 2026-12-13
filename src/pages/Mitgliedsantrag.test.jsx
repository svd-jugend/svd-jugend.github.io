import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Mitgliedsantrag from './Mitgliedsantrag';
import { fillAntrag } from '../lib/antrag';

vi.mock('../lib/antrag', () => ({
  fillAntrag: vi.fn(async () => new Uint8Array([37, 80, 68, 70])),
}));
vi.mock('../lib/bankLookup', () => ({
  lookupBank: vi.fn(async (iban) =>
    ({
      DE02120300000000202051: { bic: 'BYLADEM1001', name: 'Deutsche Kreditbank Berlin' },
      DE11640500000000000000: { bic: 'SOLADES1REU', name: 'Kreissparkasse Reutlingen' },
    })[iban.replace(/\s/g, '')] ?? null
  ),
}));

const future = { v7_startTransition: true, v7_relativeSplatPath: true };
const TEST_IBAN = 'DE02120300000000202051';

beforeEach(() => {
  fillAntrag.mockClear();
  globalThis.fetch = vi.fn(async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(4) }));
  URL.createObjectURL = vi.fn(() => 'blob:antrag');
  URL.revokeObjectURL = vi.fn();
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
});

function renderPage() {
  return render(
    <MemoryRouter future={future}>
      <Mitgliedsantrag />
    </MemoryRouter>
  );
}

async function fillRequired(user, { geburtsdatum = '1990-04-02' } = {}) {
  await user.type(screen.getByLabelText('Nachname'), 'Muster');
  await user.type(screen.getByLabelText('Vorname'), 'Max');
  fireEvent.change(screen.getByLabelText('Geburtsdatum'), { target: { value: geburtsdatum } });
  await user.type(screen.getByLabelText('Straße und Hausnummer'), 'Lessingweg 3');
  await user.type(screen.getByLabelText('PLZ'), '72581');
  await user.type(screen.getByLabelText('Wohnort'), 'Dettingen');
  await user.type(screen.getByLabelText('IBAN'), TEST_IBAN);
}

test('Seite erklärt, dass die Angaben auf dem Gerät bleiben', () => {
  renderPage();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Mitglied werden');
  expect(screen.getByText('Online-Aufnahmeantrag')).toBeInTheDocument();
  expect(screen.getByText(/bleiben auf deinem Gerät/)).toBeInTheDocument();
  expect(document.title).toBe('Aufnahmeantrag – SV Dettingen/Erms Jugend');
});

test('Vereinssatzung ist beim Häkchen verlinkt', () => {
  renderPage();
  const link = screen.getByRole('link', { name: /Vereinssatzung lesen/ });
  expect(link.getAttribute('href')).toMatch(/Satzung.*\.pdf$/);
  expect(link).toHaveAttribute('target', '_blank');
});

test('Erziehungsberechtigte erscheinen nur bei Minderjährigen, Kontoinhaber dann vorausgewählt als andere Person', async () => {
  renderPage();
  expect(screen.queryByLabelText('Erziehungsberechtigte Person')).toBeNull();
  expect(screen.queryByLabelText('Name des Kontoinhabers')).toBeNull();

  fireEvent.change(screen.getByLabelText('Geburtsdatum'), { target: { value: '2015-05-01' } });

  expect(screen.getByLabelText('Erziehungsberechtigte Person')).toBeRequired();
  expect(screen.getByRole('radio', { name: /anderen Person/ })).toBeChecked();
  expect(screen.getByLabelText('Name des Kontoinhabers')).toBeRequired();
});

test('ungültige IBAN wird nach dem Verlassen des Felds markiert', async () => {
  const user = userEvent.setup();
  renderPage();
  const iban = screen.getByLabelText('IBAN');
  await user.type(iban, 'DE03120300000000202051');
  await user.tab();
  expect(iban).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByText(/IBAN stimmt nicht/)).toBeInTheDocument();
});

test('ohne Pflichtangaben wird kein PDF erstellt', async () => {
  const user = userEvent.setup();
  renderPage();
  await user.click(screen.getByRole('button', { name: /Antrag als PDF erstellen/ }));
  expect(fillAntrag).not.toHaveBeenCalled();
  expect(screen.getByLabelText('Nachname')).toHaveFocus();
});

test('mit gültigen Angaben wird der Antrag ausgefüllt und heruntergeladen', async () => {
  const user = userEvent.setup();
  renderPage();
  await fillRequired(user);
  await user.click(screen.getByRole('checkbox', { name: /Vereinssatzung/ }));
  await user.click(screen.getByRole('button', { name: /Antrag als PDF erstellen/ }));

  await waitFor(() => expect(fillAntrag).toHaveBeenCalledTimes(1));
  const data = fillAntrag.mock.calls[0][1];
  expect(data).toMatchObject({
    nachname: 'Muster',
    vorname: 'Max',
    geburtsdatum: '1990-04-02',
    plz: '72581',
    ort: 'Dettingen',
    iban: TEST_IBAN,
    satzung: true,
    fotos: false,
    kontoGleich: true,
  });
  expect(data.datum).toBeInstanceOf(Date);
  expect(URL.createObjectURL).toHaveBeenCalled();
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/ausdrucken, unterschreiben/i));
});

test('BIC und Bank werden nach gültiger IBAN automatisch ausgefüllt', async () => {
  const user = userEvent.setup();
  renderPage();
  await user.type(screen.getByLabelText('IBAN'), 'DE02 1203 0000 0000 2020 51');
  await waitFor(() => expect(screen.getByLabelText(/^BIC/)).toHaveValue('BYLADEM1001'));
  expect(screen.getByLabelText(/^Bank/)).toHaveValue('Deutsche Kreditbank Berlin');
});

test('selbst eingetragene BIC und Bank werden nicht überschrieben', async () => {
  const user = userEvent.setup();
  renderPage();
  await user.type(screen.getByLabelText(/^BIC/), 'EIGENEBIC');
  await user.type(screen.getByLabelText(/^Bank/), 'Meine Bank');
  await user.type(screen.getByLabelText('IBAN'), TEST_IBAN);
  await new Promise((r) => setTimeout(r, 50));
  expect(screen.getByLabelText(/^BIC/)).toHaveValue('EIGENEBIC');
  expect(screen.getByLabelText(/^Bank/)).toHaveValue('Meine Bank');
});

test('neue IBAN einer anderen Bank ersetzt die automatisch eingetragenen Werte', async () => {
  const user = userEvent.setup();
  renderPage();
  const iban = screen.getByLabelText('IBAN');
  await user.type(iban, TEST_IBAN);
  await waitFor(() => expect(screen.getByLabelText(/^BIC/)).toHaveValue('BYLADEM1001'));
  await user.clear(iban);
  await user.type(iban, 'DE11640500000000000000');
  await waitFor(() => expect(screen.getByLabelText(/^BIC/)).toHaveValue('SOLADES1REU'));
  expect(screen.getByLabelText(/^Bank/)).toHaveValue('Kreissparkasse Reutlingen');
});
