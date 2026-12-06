export interface OtpStepCopy {
  stepPhone: string;
  stepVerify: string;
  eyebrow: string;
  title: string;
  sentToPrefix: string;
  errorTitle: string;
  codeLabel: string;
  digitAria: (index: number) => string;
  verify: string;
  verifying: string;
  resendAvailableIn: (formatted: string) => string;
  didntReceive: string;
  resendCode: string;
  resending: string;
  changePhone: string;
}

interface Props {
  // International format, as sent to the backend (e.g. +201001234567).
  phoneNumber: string;
  otpValues: string[];
  error: string;
  notice: string;
  isVerifying: boolean;
  isResending: boolean;
  // Seconds until another code may be requested; 0 when resend is available.
  resendIn: number;
  copy: OtpStepCopy;
  onOtpChange: (value: string, index: number) => void;
  onOtpPaste: (text: string) => void;
  onVerify: () => void;
  onResend: () => void;
  onChangePhone: () => void;
}

const VISIBLE_DIGITS = 4;
// "+20" and the start of the number stay visible so the user can tell which number it was.
const VISIBLE_PREFIX = 3;

function maskPhone(phoneNumber: string): string {
  if (phoneNumber.length <= VISIBLE_PREFIX + VISIBLE_DIGITS) return phoneNumber;
  const hidden = phoneNumber.length - VISIBLE_PREFIX - VISIBLE_DIGITS;
  return `${phoneNumber.slice(0, VISIBLE_PREFIX)} ${'•'.repeat(hidden)}${phoneNumber.slice(-VISIBLE_DIGITS)}`;
}

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function OtpVerificationStep({
  phoneNumber,
  otpValues,
  error,
  notice,
  isVerifying,
  isResending,
  resendIn,
  copy,
  onOtpChange,
  onOtpPaste,
  onVerify,
  onResend,
  onChangePhone,
}: Props) {
  const maskedPhone = maskPhone(phoneNumber);

  return (
    <div className="otp-step">
      <div className="auth-progress">
        <div className="progress-step completed">
          <span className="progress-number">✓</span>
          <span>{copy.stepPhone}</span>
        </div>

        <div className="progress-line completed-line" />

        <div className="progress-step active">
          <span className="progress-number">2</span>
          <span>{copy.stepVerify}</span>
        </div>
      </div>

      <div className="auth-heading">
        <span className="auth-eyebrow">{copy.eyebrow}</span>
        <h2>{copy.title}</h2>
        <p>
          {copy.sentToPrefix}{' '}
          <strong className="masked-phone" dir="ltr">
            {maskedPhone}
          </strong>
          .
        </p>
      </div>

      {error && (
        <div className="otp-error-box" role="alert">
          <span className="otp-error-icon">!</span>
          <div>
            <p className="otp-error-title">{copy.errorTitle}</p>
            <p className="otp-error-description">{error}</p>
          </div>
        </div>
      )}

      {notice && !error && (
        <p className="otp-prototype-note" role="status">
          {notice}
        </p>
      )}

      <label className="otp-label">{copy.codeLabel}</label>

      <div className="otp-inputs" dir="ltr">
        {otpValues.map((digit, index) => (
          <input
            key={index}
            id={`otp-input-${index}`}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            aria-label={copy.digitAria(index + 1)}
            value={digit}
            disabled={isVerifying}
            onChange={(e) => onOtpChange(e.target.value, index)}
            onPaste={(e) => {
              e.preventDefault();
              onOtpPaste(e.clipboardData.getData('text'));
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onVerify();
                return;
              }
              if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
                document.getElementById(`otp-input-${index - 1}`)?.focus();
              }
            }}
            className={`otp-input ${error ? 'has-error' : ''}`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onVerify}
        disabled={isVerifying}
        aria-busy={isVerifying}
        className="send-code-button otp-verify-button"
      >
        <span>{isVerifying ? copy.verifying : copy.verify}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="rtl:-scale-x-100"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>

      {/* Figma 175:51852 resend pill bar */}
      <div className="otp-resend-bar">
        <span>
          {resendIn > 0
            ? copy.resendAvailableIn(formatCountdown(resendIn))
            : copy.didntReceive}
        </span>
        <button
          type="button"
          className="otp-resend-trigger"
          onClick={onResend}
          disabled={isVerifying || isResending || resendIn > 0}
        >
          {isResending ? copy.resending : copy.resendCode}
        </button>
      </div>

      <div className="otp-change-phone-wrap">
        <button
          type="button"
          className="otp-change-phone"
          onClick={onChangePhone}
          disabled={isVerifying}
        >
          {copy.changePhone}
        </button>
      </div>
    </div>
  );
}
