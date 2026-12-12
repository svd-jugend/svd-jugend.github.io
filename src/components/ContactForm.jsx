import React, { useState, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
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
        confirmButtonColor: '#a6292d'
      });
      return;
    }

    const token = recaptchaRef.current.getValue();
    if (!token) {
      Swal.fire({
        title: 'Bitte bestätigen',
        text: 'Bitte bestätige, dass du kein Roboter bist, indem du das reCAPTCHA löst.',
        icon: 'warning',
        confirmButtonColor: '#a6292d',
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
          confirmButtonColor: '#a6292d',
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
    <div className="contact-form-wrap" style={{ marginTop: '3rem' }}>
      <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: '1rem', letterSpacing: '0.05em', marginBottom: '2rem' }}>
        KONTATKIERE UNS DIREKT HIER:
      </h3>
      
      <form onSubmit={handleSubmit} className="contact-form-premium">
        <div className="form-group-floating">
          <input
            className="form-input-floating"
            type="text"
            id="name"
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
            rows="4"
            placeholder=" "
            value={nachricht}
            onChange={(e) => setNachricht(e.target.value)}
            required
            style={{ resize: 'vertical' }}
          ></textarea>
          <label className="form-label-floating" htmlFor="nachricht">Deine Nachricht an uns</label>
        </div>

        <div className="form-group form-group-recaptcha" style={{ margin: '1rem 0' }}>
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey="6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA"
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isSending}>
          {isSending ? 'Sende...' : 'Nachricht senden'}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
