import React, { forwardRef, useImperativeHandle } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Swal from 'sweetalert2';
import ContactForm from './ContactForm';
import { RECAPTCHA_SITE_KEY as SITEKEY } from '../config';
const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw0HUgTyVAHoTYpFuQtT_nxdrBnaQ60HOoEi_MOu_T5fOx_JYl59_YwP5Yyz-s7sWi0cA/exec';

const recaptcha = vi.hoisted(() => ({ token: '', props: null, reset: null }));

vi.mock('react-google-recaptcha', () => ({
  default: forwardRef(function MockRecaptcha(props, ref) {
    recaptcha.props = props;
    useImperativeHandle(ref, () => ({
      getValue: () => recaptcha.token,
      reset: () => recaptcha.reset(),
    }));
    return <div data-testid="recaptcha" />;
  }),
}));

vi.mock('sweetalert2', () => ({
  default: { fire: vi.fn().mockResolvedValue({}) },
}));

let fetchMock;

beforeEach(() => {
  recaptcha.token = '';
  recaptcha.props = null;
  recaptcha.reset = vi.fn();
  Swal.fire.mockClear();
  fetchMock = vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({}) });
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

async function fillForm() {
  await userEvent.type(screen.getByLabelText('Name'), 'Max');
  await userEvent.type(screen.getByLabelText('E-Mail-Adresse'), 'max@example.org');
  await userEvent.type(screen.getByLabelText('Deine Nachricht an uns'), 'Hallo zusammen');
}

test('ohne reCAPTCHA-Token kein Request', async () => {
  render(<ContactForm />);
  await fillForm();
  await userEvent.click(screen.getByRole('button', { name: 'Nachricht senden' }));
  expect(fetchMock).not.toHaveBeenCalled();
  expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ title: 'Bitte bestätigen' }));
});

test('mit Token genau ein Request', async () => {
  recaptcha.token = 'tok';
  render(<ContactForm />);
  await fillForm();
  await userEvent.click(screen.getByRole('button', { name: 'Nachricht senden' }));
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  const [url, options] = fetchMock.mock.calls[0];
  expect(url).toBe(SCRIPT_URL);
  expect(options.method).toBe('POST');
  expect(options.body).toBeInstanceOf(FormData);
  expect(options.body.get('name')).toBe('Max');
  expect(options.body.get('email')).toBe('max@example.org');
  expect(options.body.get('nachricht')).toBe('Hallo zusammen');
  await waitFor(() => expect(screen.getByLabelText('Name')).toHaveValue(''));
  expect(screen.getByLabelText('E-Mail-Adresse')).toHaveValue('');
  expect(screen.getByLabelText('Deine Nachricht an uns')).toHaveValue('');
  expect(recaptcha.reset).toHaveBeenCalled();
});

test('Popups nutzen die Button-Klassen des neuen Looks', async () => {
  const { container } = render(<ContactForm />);
  const submit = screen.getByRole('button', { name: 'Nachricht senden' });

  // 1. leere Felder → „Fehler“ (required umgehen, damit onSubmit läuft)
  fireEvent.submit(container.querySelector('form'));
  // 2. ausgefüllt ohne reCAPTCHA → „Bitte bestätigen“
  await fillForm();
  await userEvent.click(submit);
  // 3. mit Token → „Abgeschickt!“
  recaptcha.token = 'tok';
  await userEvent.click(submit);
  await waitFor(() => expect(Swal.fire).toHaveBeenCalledTimes(3));

  const titles = Swal.fire.mock.calls.map(([opts]) => opts.title);
  expect(titles).toEqual(['Fehler', 'Bitte bestätigen', 'Abgeschickt!']);
  for (const [opts] of Swal.fire.mock.calls) {
    expect(opts.buttonsStyling).toBe(false);
    expect(opts.customClass.confirmButton).toBe('btn btn-primary');
    expect(opts).not.toHaveProperty('confirmButtonColor');
  }
});

test('reCAPTCHA nutzt Sitekey und dunkles Theme', () => {
  render(<ContactForm />);
  expect(recaptcha.props.sitekey).toBe(SITEKEY);
  expect(recaptcha.props.theme).toBe('dark');
  expect(recaptcha.props.className).toBe('recaptcha-fit');
  expect(recaptcha.props.hl).toBe('de');
});

test('Felder bleiben erreichbar', () => {
  render(<ContactForm />);
  expect(screen.getByLabelText('Name')).toBeInTheDocument();
  expect(screen.getByLabelText('E-Mail-Adresse')).toBeInTheDocument();
  expect(screen.getByLabelText('Deine Nachricht an uns')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Nachricht senden' })).toBeInTheDocument();
  expect(screen.getByText('Kontaktiere uns direkt hier')).toHaveClass('eyebrow');
});
