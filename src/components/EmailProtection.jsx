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
    <span style={{ display: 'inline-block', verticalAlign: 'middle', marginLeft: '5px' }}>
      {!isVerified ? (
        <ReCAPTCHA
          sitekey="6Lf8alMrAAAAABxmzBloUpWH334Vue_LKxZnnLEA"
          onChange={handleCaptchaChange}
        />
      ) : (
        <a href="mailto:svd.jugendschach@gmail.com">svd.jugendschach@gmail.com</a>
      )}
    </span>
  );
}

export default EmailProtection;
