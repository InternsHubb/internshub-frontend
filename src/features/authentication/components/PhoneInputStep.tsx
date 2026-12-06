import React from 'react';
import arrowRightWhiteIcon from '@/assets/auth/arrow-right-white.svg';
import chevronDownIcon from '@/assets/auth/chevron-down-navy.svg';
import shieldCheckBlueIcon from '@/assets/auth/shield-check-blue.svg';

export type PhoneAuthMode = 'login' | 'signup';

export interface PhoneInputCopy {
  stepPhone: string;
  stepVerify: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  phoneLabel: string;
  countryAriaLabel: string;
  sendCode: string;
  sendingCode: string;
  backLabel: string;
  privacyNote: string;
}

interface Props {
  phoneNumber: string;
  setPhoneNumber: (value: string) => void;
  countryCode: string;
  setCountryCode: (value: string) => void;
  error: string;
  isSending: boolean;
  copy: PhoneInputCopy;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onBack: () => void;
}

export default function PhoneInputStep({
  phoneNumber,
  setPhoneNumber,
  countryCode,
  setCountryCode,
  error,
  isSending,
  copy,
  onSubmit,
  onBack,
}: Props) {
  return (
    <>
      <div className="auth-progress">
        <div className="progress-step active">
          <span className="progress-number">1</span>
          <span>{copy.stepPhone}</span>
        </div>

        <div className="progress-line" />

        <div className="progress-step inactive">
          <span className="progress-number">2</span>
          <span>{copy.stepVerify}</span>
        </div>
      </div>

      <div className="auth-heading">
        <span className="auth-eyebrow">{copy.eyebrow}</span>
        <h2>{copy.title}</h2>
        <p>{copy.subtitle}</p>
      </div>

      <form className="phone-login-form" onSubmit={onSubmit} noValidate>
        <label htmlFor="phone-number">{copy.phoneLabel}</label>

        <div className={`phone-input-wrapper ${error ? 'has-error' : ''}`}>
          <div className="country-select-wrapper">
            <select
              aria-label={copy.countryAriaLabel}
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
            >
              <option value="+20">Egypt (+20)</option>
              <option value="+966">Saudi Arabia (+966)</option>
              <option value="+971">UAE (+971)</option>
              <option value="+1">USA (+1)</option>
              <option value="+44">UK (+44)</option>
            </select>

            <img src={chevronDownIcon} alt="" aria-hidden="true" width={10} height={6} />
          </div>

          <span className="input-divider" />

          <input
            id="phone-number"
            type="tel"
            dir="ltr"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10 1234 5678"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'phone-error' : undefined}
          />
        </div>

        {error && (
          <p id="phone-error" className="phone-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="send-code-button" disabled={isSending} aria-busy={isSending}>
          <span>{isSending ? copy.sendingCode : copy.sendCode}</span>
          <img
            src={arrowRightWhiteIcon}
            alt=""
            aria-hidden="true"
            width={20}
            height={20}
            className="rtl:-scale-x-100"
          />
        </button>
      </form>

      <button type="button" className="back-to-login" onClick={onBack}>
        <span className="back-to-login-arrow rtl:rotate-180" aria-hidden="true">←</span>
        <span>{copy.backLabel}</span>
      </button>

      <div className="privacy-note">
        <img src={shieldCheckBlueIcon} alt="" aria-hidden="true" width={17} height={20} />
        <p>{copy.privacyNote}</p>
      </div>
    </>
  );
}
