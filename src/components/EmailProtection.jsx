import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { RECAPTCHA_SITE_KEY } from '../config';

function EmailProtection() {
  const [isVerified, setIsVerified] = useState(false);

  const handleCaptchaChange = (token) => {
    if (token) {
      setIsVerified(true);
    }
  };

  return (
    <span className="email-protection">
      {!isVerified ? (
        <ReCAPTCHA
          className="recaptcha-fit"
          sitekey={RECAPTCHA_SITE_KEY}
          theme="dark"
          hl="de"
          onChange={handleCaptchaChange}
        />
      ) : (
        <a href="mailto:jugend@schach-dettingen.de">jugend@schach-dettingen.de</a>
      )}
    </span>
  );
}

export default EmailProtection;
