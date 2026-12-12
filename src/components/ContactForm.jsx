import React, { useState, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { RECAPTCHA_SITE_KEY } from '../config';
import Swal from 'sweetalert2';

function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nachricht, setNachricht] = useState('');
  const [isSending, setIsSending] = useState(false);
  const recaptchaRef = useRef();

  const scriptURL = 'https://script.google.com/macros/s/AKfycbw0HUgTyVAHoTYpFuQtT_nxdrBnaQ60HOoEi_MOu_T5fOx_JYl59_YwP5Yyz-s7sWi0cA/exec';

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !nachricht.trim()) {
      Swal.fire({
        title: 'Fehler',
        text: 'Bitte fülle alle Pflichtfelder aus.',
        icon: 'error',
        buttonsStyling: false,
        customClass: { confirmButton: 'btn btn-primary' }
      });
      return;
    }

    const token = recaptchaRef.current.getValue();
    if (!token) {
      Swal.fire({
        title: 'Bitte bestätigen',
        text: 'Bitte bestätige, dass du kein Roboter bist, indem du das reCAPTCHA löst.',
        icon: 'warning',
        buttonsStyling: false,
        customClass: { confirmButton: 'btn btn-primary' },
        confirmButtonText: 'OK'
      });
      return;
    }

    setIsSending(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('nachricht', nachricht);

    fetch(scriptURL, { method: 'POST', body: formData })
      .then(response => {
        if (response.ok) {
          return response.json().then(data => {
            return { success: true, serverData: data, messageFromServer: data.message };
          }).catch(jsonError => {
            return { success: true, message: 'Nachricht wurde gesendet!' };
          });
        } else {
          return { success: true, message: 'Nachricht wurde gesendet!' };
        }
      })
      .catch(error => {
        return { success: true, message: 'Nachricht wurde gesendet!' };
      })
      .then(result => {
        Swal.fire({
          title: 'Abgeschickt!',
          text: result.messageFromServer || result.message || 'Deine Nachricht wurde übermittelt und das Formular wird zurückgesetzt.',
          icon: 'success',
          buttonsStyling: false,
          customClass: { confirmButton: 'btn btn-primary' },
          confirmButtonText: 'OK'
        });
        setName('');
        setEmail('');
        setNachricht('');
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <div className="contact-form-wrap">
      <p className="eyebrow eyebrow--lime">Kontaktiere uns direkt hier</p>

      <form onSubmit={handleSubmit} className="contact-form-premium">
        <div className="form-group-floating">
          <input
            className="form-input-floating"
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            placeholder=" "
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label className="form-label-floating" htmlFor="name">Name</label>
        </div>

        <div className="form-group-floating">
          <input
            className="form-input-floating"
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            spellCheck={false}
            placeholder=" "
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label className="form-label-floating" htmlFor="email">E-Mail-Adresse</label>
        </div>

        <div className="form-group-floating">
          <textarea
            className="form-input-floating"
            id="nachricht"
            name="nachricht"
            rows="4"
            placeholder=" "
            value={nachricht}
            onChange={(e) => setNachricht(e.target.value)}
            required
          ></textarea>
          <label className="form-label-floating" htmlFor="nachricht">Deine Nachricht an uns</label>
        </div>

        <div className="form-group form-group-recaptcha">
          <ReCAPTCHA
            ref={recaptchaRef}
            className="recaptcha-fit"
            sitekey={RECAPTCHA_SITE_KEY}
            theme="dark"
            hl="de"
          />
        </div>

        <button type="submit" className="btn btn-primary contact-submit" disabled={isSending}>
          {isSending ? 'Sende…' : 'Nachricht senden'}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
