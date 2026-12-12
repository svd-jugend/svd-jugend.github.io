import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';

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
          sitekey="6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA"
          theme="dark"
          onChange={handleCaptchaChange}
        />
      ) : (
        <a href="mailto:jugend@schach-dettingen.de">jugend@schach-dettingen.de</a>
      )}
    </span>
  );
}

export default EmailProtection;
