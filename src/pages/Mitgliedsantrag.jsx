import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import { isMinor, isValidGermanIban, normalizeIban } from '../lib/antragHelpers';
import { lookupBank } from '../lib/bankLookup';
import aufnahmeantragPdf from '../../assets/downloads/Aufnahmeantrag_SV_Dettingen.pdf';
import satzungPdf from '../../assets/downloads/Satzung_SV_Dettingen.pdf';

// Online-Aufnahmeantrag: Die Angaben werden im Browser in den echten PDF-Antrag eingetragen.
// Nichts wird verschickt oder gespeichert. pdf-lib wird erst beim Erstellen nachgeladen.

const EMPTY = {
  nachname: '',
  vorname: '',
  geburtsdatum: '',
  strasse: '',
  plz: '',
  ort: '',
  mobil: '',
  email: '',
  geburtsort: '',
  nationalitaet: '',
  erziehungsberechtigter: '',
  satzung: false,
  datenschutz: false,
  fotos: false,
  kontoinhaber: '',
  kontoinhaberGeburtsdatum: '',
  kreditinstitut: '',
  iban: '',
  bic: '',
};

function Field({ id, label, optional, error, className = '', ...props }) {
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={`form-group-floating ${className}`}>
      <input
        id={id}
        className="form-input-floating"
        placeholder=" "
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={errorId}
        {...props}
      />
      <label className="form-label-floating" htmlFor={id}>
        {label}
        {optional && <span className="antrag-optional"> (freiwillig)</span>}
      </label>
      {error && (
        <p className="antrag-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

const fileName = (data) => {
  const part = (s) => s.trim().replace(/[^\p{L}\p{N}-]+/gu, '_');
  const name = [part(data.nachname), part(data.vorname)].filter(Boolean).join('_');
  return `Aufnahmeantrag_${name || 'SV_Dettingen'}.pdf`;
};

function Mitgliedsantrag() {
  usePageTitle('Aufnahmeantrag');
  const uid = useId();
  const id = (name) => `${uid}-${name}`;
  const [data, setData] = useState(EMPTY);
  // null = noch nicht gewählt: bei Minderjährigen ist dann meist ein Elternteil Kontoinhaber
  const [kontoWahl, setKontoWahl] = useState(null);
  const [ibanTouched, setIbanTouched] = useState(false);
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const statusRef = useRef(null);

  const minor = isMinor(data.geburtsdatum);
  const kontoGleich = kontoWahl ?? !minor;
  const ibanError =
    ibanTouched && data.iban && !isValidGermanIban(data.iban)
      ? 'Die IBAN stimmt nicht. Bitte prüfe sie noch einmal (22 Zeichen, beginnt mit DE).'
      : '';

  // BIC und Bank aus der IBAN ergänzen. Selbst Eingetragenes bleibt stehen:
  // überschrieben wird nur ein leeres Feld oder ein Wert, den wir selbst eingesetzt haben.
  const autoBank = useRef({ bic: '', kreditinstitut: '' });
  useEffect(() => {
    if (!isValidGermanIban(data.iban)) return undefined;
    let cancelled = false;
    lookupBank(data.iban)
      .then((bank) => {
        if (cancelled || !bank) return;
        const before = autoBank.current;
        const next = { bic: bank.bic, kreditinstitut: bank.name };
        autoBank.current = next;
        setData((prev) => {
          const update = {};
          for (const key of ['bic', 'kreditinstitut']) {
            if (!prev[key] || prev[key] === before[key]) update[key] = next[key];
          }
          return { ...prev, ...update };
        });
      })
      .catch(() => {}); // ohne Tabelle trägt man BIC und Bank eben selbst ein
    return () => {
      cancelled = true;
    };
  }, [data.iban]);

  const set = (name) => (event) => {
    const { type, checked, value } = event.target;
    setData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const ibanOk = isValidGermanIban(data.iban);
    setIbanTouched(true);
    // Zuerst das erste leere Pflichtfeld zeigen, erst danach eine falsche IBAN
    if (!form.checkValidity()) {
      [...form.elements].find((el) => el.willValidate && !el.checkValidity())?.focus();
      form.reportValidity?.();
      return;
    }
    if (!ibanOk) {
      document.getElementById(id('iban'))?.focus();
      return;
    }

    setStatus({ state: 'working', message: 'Dein Antrag wird erstellt …' });
    try {
      const [{ fillAntrag }, template] = await Promise.all([
        import('../lib/antrag'),
        fetch(aufnahmeantragPdf).then((res) => {
          if (!res.ok) throw new Error(`Vorlage nicht geladen (${res.status})`);
          return res.arrayBuffer();
        }),
      ]);
      const bytes = await fillAntrag(template, {
        ...data,
        iban: normalizeIban(data.iban),
        erziehungsberechtigter: minor ? data.erziehungsberechtigter : '',
        kontoGleich,
        datum: new Date(),
      });

      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName(data);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);

      setStatus({
        state: 'done',
        message:
          'Fertig! Dein Antrag wurde heruntergeladen. Jetzt nur noch ausdrucken, unterschreiben und zum Training mitbringen.',
      });
    } catch (error) {
      console.error(error);
      setStatus({ state: 'error', message: '' });
    }
    statusRef.current?.focus();
  }

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow">Online-Aufnahmeantrag</p>
          <h1>Mitglied werden</h1>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="container antrag-page">
          <div className="antrag-intro">
            <p className="section-lead">
              Füll den Antrag hier aus, dann bekommst du ihn fertig ausgefüllt als PDF. Ausdrucken, unterschreiben und
              zum Training mitbringen – fertig.
            </p>
            <p className="antrag-privacy">
              <strong>Deine Angaben bleiben auf deinem Gerät.</strong> Das PDF entsteht direkt in deinem Browser, nichts
              wird an uns oder andere geschickt oder gespeichert. Mehr dazu in der{' '}
              <Link to="/datenschutz">Datenschutzerklärung</Link>.
            </p>
          </div>

          <form className="antrag-form" onSubmit={handleSubmit} noValidate>
            <fieldset className="antrag-fieldset">
              <legend>
                <span className="antrag-num">1</span> Persönliche Daten
              </legend>
              <p className="antrag-hint">Die Angaben zur Person, die Mitglied wird – bei Kindern also die des Kindes.</p>
              <div className="antrag-grid">
                <Field id={id('nachname')} label="Nachname" value={data.nachname} onChange={set('nachname')} required />
                <Field id={id('vorname')} label="Vorname" value={data.vorname} onChange={set('vorname')} required />
                <Field
                  id={id('geburtsdatum')}
                  label="Geburtsdatum"
                  type="date"
                  className="form-group-floating--fixed"
                  value={data.geburtsdatum}
                  onChange={set('geburtsdatum')}
                  max={new Date().toISOString().slice(0, 10)}
                  required
                />
                <Field
                  id={id('strasse')}
                  label="Straße und Hausnummer"
                  autoComplete="street-address"
                  value={data.strasse}
                  onChange={set('strasse')}
                  required
                />
                <Field
                  id={id('plz')}
                  label="PLZ"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  pattern="\d{5}"
                  maxLength={5}
                  value={data.plz}
                  onChange={set('plz')}
                  required
                />
                <Field
                  id={id('ort')}
                  label="Wohnort"
                  autoComplete="address-level2"
                  value={data.ort}
                  onChange={set('ort')}
                  required
                />
                <Field
                  id={id('mobil')}
                  label="Mobilfunk"
                  optional
                  type="tel"
                  autoComplete="tel"
                  value={data.mobil}
                  onChange={set('mobil')}
                />
                <Field
                  id={id('email')}
                  label="E-Mail-Adresse"
                  optional
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={data.email}
                  onChange={set('email')}
                />
                <Field id={id('geburtsort')} label="Geburtsort" optional value={data.geburtsort} onChange={set('geburtsort')} />
                <Field
                  id={id('nationalitaet')}
                  label="Nationalität"
                  optional
                  value={data.nationalitaet}
                  onChange={set('nationalitaet')}
                />
              </div>

              {minor && (
                <div className="antrag-minor">
                  <p className="antrag-hint">
                    Weil das neue Mitglied noch nicht 18 ist, unterschreibt ein Erziehungsberechtigter.
                  </p>
                  <Field
                    id={id('erziehungsberechtigter')}
                    label="Erziehungsberechtigte Person"
                    autoComplete="name"
                    value={data.erziehungsberechtigter}
                    onChange={set('erziehungsberechtigter')}
                    required
                  />
                </div>
              )}
            </fieldset>

            <fieldset className="antrag-fieldset">
              <legend>
                <span className="antrag-num">2</span> Mitgliedschaft und Datenschutz
              </legend>
              <p>
                Ich beantrage die Aufnahme in den Schachverein Dettingen/Erms e.V. zum nächstmöglichen Zeitpunkt.
              </p>
              <label className="antrag-check">
                <input type="checkbox" checked={data.satzung} onChange={set('satzung')} />
                <span>Ich bestätige, eine Kopie der Vereinssatzung erhalten zu haben und erkenne diese an.</span>
              </label>
              <p className="antrag-hint antrag-check-note">
                <a href={satzungPdf} target="_blank" rel="noopener noreferrer">
                  Vereinssatzung lesen (PDF, 1,2&nbsp;MB)
                </a>
              </p>
              <label className="antrag-check">
                <input type="checkbox" checked={data.datenschutz} onChange={set('datenschutz')} />
                <span>
                  Ich stimme zu, dass meine personenbezogenen Daten (wie Name, Adresse, Geburtsdatum, Kontaktdaten) vom
                  Schachverein Dettingen/Erms e.V. zur Verwaltung der Mitgliedschaft und zur Organisation des
                  Vereinsbetriebs gespeichert und verarbeitet werden dürfen. Ich habe zur Kenntnis genommen, dass ich diese
                  Einwilligung jederzeit widerrufen kann.
                </span>
              </label>
            </fieldset>

            <fieldset className="antrag-fieldset">
              <legend>
                <span className="antrag-num">3</span> Fotos und Videos <span className="antrag-optional">(freiwillig)</span>
              </legend>
              <label className="antrag-check">
                <input type="checkbox" checked={data.fotos} onChange={set('fotos')} />
                <span>
                  Ich willige ein, dass im Rahmen von Vereinsveranstaltungen, Trainings oder Wettkämpfen angefertigte Fotos
                  und Videos, auf denen ich (bzw. mein Kind) erkennbar bin, vom Schachverein Dettingen/Erms e.V. für folgende
                  Zwecke verwendet werden dürfen: Veröffentlichung auf der Vereinswebsite, Beiträge in sozialen Medien des
                  Vereins (z.&nbsp;B. Facebook, Instagram), vereinsinterne Publikationen (z.&nbsp;B. Rundbriefe, Aushänge)
                  und Presseberichte über Vereinsaktivitäten.
                </span>
              </label>
              <p className="antrag-hint">
                Diese Einwilligung ist freiwillig und kann jederzeit mit Wirkung für die Zukunft widerrufen werden.
              </p>
            </fieldset>

            <fieldset className="antrag-fieldset">
              <legend>
                <span className="antrag-num">4</span> Beitrag und Lastschrift
              </legend>
              <p>
                Der Jahresbeitrag beträgt <strong className="nowrap">45 €</strong> für Kinder, Jugendliche und Studenten,{' '}
                <strong className="nowrap">60 €</strong> für Erwachsene. Er wird einmal im Jahr per SEPA-Lastschrift
                eingezogen.
              </p>
              <p className="antrag-hint">
                Gläubiger-ID DE47ZZZ00001296207, die Mandatsreferenz vergibt der Verein. Mit der Unterschrift auf dem Antrag
                ermächtigt der Kontoinhaber den Verein, den Beitrag einzuziehen. Innerhalb von acht Wochen nach der Abbuchung
                kann er die Erstattung verlangen.
              </p>

              <div className="antrag-radios" role="radiogroup" aria-label="Wem gehört das Konto?">
                <label className="antrag-check">
                  <input
                    type="radio"
                    name="konto"
                    checked={kontoGleich}
                    onChange={() => setKontoWahl(true)}
                  />
                  <span>Das Konto gehört dem neuen Mitglied selbst</span>
                </label>
                <label className="antrag-check">
                  <input
                    type="radio"
                    name="konto"
                    checked={!kontoGleich}
                    onChange={() => setKontoWahl(false)}
                  />
                  <span>Das Konto gehört einer anderen Person (z.&nbsp;B. einem Elternteil)</span>
                </label>
              </div>

              <div className="antrag-grid">
                {!kontoGleich && (
                  <>
                    <Field
                      id={id('kontoinhaber')}
                      label="Name des Kontoinhabers"
                      autoComplete="name"
                      value={data.kontoinhaber}
                      onChange={set('kontoinhaber')}
                      required
                    />
                    <Field
                      id={id('kontoinhaberGeburtsdatum')}
                      label="Geburtsdatum Kontoinhaber"
                      type="date"
                      className="form-group-floating--fixed"
                      value={data.kontoinhaberGeburtsdatum}
                      onChange={set('kontoinhaberGeburtsdatum')}
                    />
                  </>
                )}
                <Field
                  id={id('iban')}
                  label="IBAN"
                  autoComplete="off"
                  spellCheck={false}
                  autoCapitalize="characters"
                  value={data.iban}
                  onChange={set('iban')}
                  onBlur={() => setIbanTouched(true)}
                  error={ibanError}
                  required
                />
                <Field
                  id={id('kreditinstitut')}
                  label="Bank"
                  optional
                  value={data.kreditinstitut}
                  onChange={set('kreditinstitut')}
                />
                <Field
                  id={id('bic')}
                  label="BIC"
                  optional
                  autoComplete="off"
                  spellCheck={false}
                  autoCapitalize="characters"
                  value={data.bic}
                  onChange={set('bic')}
                />
              </div>
            </fieldset>

            <div className="antrag-submit">
              <button type="submit" className="btn btn-primary" disabled={status.state === 'working'}>
                Antrag als PDF erstellen
              </button>
              <p className="antrag-hint">
                Ort und Datum tragen wir schon ein. Unterschreiben musst du auf Papier, das geht leider nicht online.
              </p>
            </div>

            <div
              className={`antrag-status antrag-status--${status.state}`}
              role="status"
              tabIndex={-1}
              ref={statusRef}
            >
              {status.state === 'error' ? (
                <>
                  Das hat leider nicht geklappt. Du kannst stattdessen den{' '}
                  <a href={aufnahmeantragPdf} download="Aufnahmeantrag_SV_Dettingen.pdf">
                    leeren Antrag herunterladen
                  </a>{' '}
                  und von Hand ausfüllen.
                </>
              ) : (
                status.message
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Mitgliedsantrag;
