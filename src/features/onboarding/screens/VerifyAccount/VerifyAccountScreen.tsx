import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, Info } from 'lucide-react';
import { ROUTES } from '@/app/routes';
import { Modal } from '@/shared/components/ui';
import { cn } from '@/shared/utils/cn';
import {
  OnboardingActions,
  OnboardingCard,
  OnboardingChip,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { OnboardingPreviewServiceError } from '@/features/onboarding/services/onboarding.mock.service';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';
import { OTP_LENGTH, validateEmailAddress, validatePhoneNumber } from '@/features/onboarding/utils/validation';

const RESEND_SECONDS = 24;

function OtpDigitsGroup({
  legend,
  digits,
  onChange,
  hasError,
}: {
  legend: string;
  digits: string[];
  onChange: (next: string[]) => void;
  hasError: boolean;
}) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleDigitChange = (idx: number, raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = clean;
    onChange(next);
    if (clean && idx < OTP_LENGTH - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length: OTP_LENGTH }, (_, i) => pasted[i] ?? '');
    onChange(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  return (
    <fieldset className="mt-3" dir="ltr">
      <legend className="sr-only">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: OTP_LENGTH }, (_, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={idx === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            value={digits[idx] ?? ''}
            onChange={(e) => handleDigitChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            aria-label={`${legend} ${idx + 1}`}
            placeholder="–"
            className={cn(
              'h-12 w-10 rounded-[8px] border text-center text-[18px] font-bold text-[var(--ob-navy)] outline-none transition sm:w-11',
              'focus:ring-2 focus:ring-[var(--ob-blue-700)] focus:border-[var(--ob-blue-700)]',
              hasError ? 'border-[var(--ob-red-500)] bg-[var(--ob-red-100)]/30' : 'border-[var(--ob-navy)] bg-white',
            )}
          />
        ))}
      </div>
    </fieldset>
  );
}

export function VerifyAccountScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { state, service, gates, updateVerification, goToScreen } = useOnboarding();
  const { verification } = state;

  const activeMethod: 'email' | 'phone' | 'nationalId' | 'done' = !verification.emailVerified
    ? 'email'
    : !verification.phoneVerified
      ? 'phone'
      : !verification.nationalIdVerified
        ? 'nationalId'
        : 'done';

  const completedCount =
    Number(verification.emailVerified) +
    Number(verification.phoneVerified) +
    Number(verification.nationalIdVerified);

  const [emailDigits, setEmailDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [phoneDigits, setPhoneDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [nationalIdInput, setNationalIdInput] = useState('');

  const [timerSeconds, setTimerSeconds] = useState(RESEND_SECONDS);
  const [submitting, setSubmitting] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  const [changeEmailOpen, setChangeEmailOpen] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [emailDialogError, setEmailDialogError] = useState<string | null>(null);

  const [changePhoneOpen, setChangePhoneOpen] = useState(false);
  const [newPhone, setNewPhone] = useState('');
  const [phoneDialogError, setPhoneDialogError] = useState<string | null>(null);

  useEffect(() => {
    if (activeMethod === 'done' || activeMethod === 'nationalId') return;
    if (timerSeconds <= 0) return;
    const id = window.setTimeout(() => setTimerSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearTimeout(id);
  }, [activeMethod, timerSeconds]);

  const handleResend = async () => {
    if (timerSeconds > 0 || submitting) return;
    setErrorKey(null);
    setResendMessage(null);
    setTimerSeconds(RESEND_SECONDS);
    setResendMessage(t('onboarding.verify.previewResent'));
  };

  const handleVerifyEmail = async () => {
    setErrorKey(null);
    setResendMessage(null);
    setSubmitting(true);
    try {
      await service.verifyEmailOtp(emailDigits.join(''));
      updateVerification({ emailVerified: true });
      setTimerSeconds(RESEND_SECONDS);
    } catch (err) {
      setErrorKey(
        err instanceof OnboardingPreviewServiceError
          ? err.code
          : 'onboarding.verify.errors.invalidCode',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyPhone = async () => {
    setErrorKey(null);
    setResendMessage(null);
    setSubmitting(true);
    try {
      await service.verifyPhoneOtp(phoneDigits.join(''));
      updateVerification({ phoneVerified: true });
    } catch (err) {
      setErrorKey(
        err instanceof OnboardingPreviewServiceError
          ? err.code
          : 'onboarding.verify.errors.invalidCode',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyNationalId = async () => {
    setErrorKey(null);
    setSubmitting(true);
    try {
      const res = await service.verifyNationalId(nationalIdInput);
      updateVerification({
        nationalIdVerified: true,
        derivedFromId: res.derived,
      });
    } catch (err) {
      setErrorKey(
        err instanceof OnboardingPreviewServiceError
          ? err.code
          : 'onboarding.verify.errors.invalidNationalId',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveNewEmail = async () => {
    if (!validateEmailAddress(newEmail)) {
      setEmailDialogError(t('onboarding.verify.errors.invalidEmail'));
      return;
    }
    setEmailDialogError(null);
    const { maskedEmail } = await service.sendEmailOtp(newEmail);
    updateVerification({ emailMasked: maskedEmail, emailVerified: false });
    setEmailDigits(Array(OTP_LENGTH).fill(''));
    setTimerSeconds(RESEND_SECONDS);
    setChangeEmailOpen(false);
    setNewEmail('');
  };

  const handleSaveNewPhone = async () => {
    if (!validatePhoneNumber(newPhone)) {
      setPhoneDialogError(t('onboarding.verify.errors.invalidPhone'));
      return;
    }
    setPhoneDialogError(null);
    const { maskedPhone } = await service.sendPhoneOtp(newPhone);
    updateVerification({ phoneMasked: maskedPhone, phoneVerified: false });
    setPhoneDigits(Array(OTP_LENGTH).fill(''));
    setTimerSeconds(RESEND_SECONDS);
    setChangePhoneOpen(false);
    setNewPhone('');
  };

  const fillDemoCode = (setter: (val: string[]) => void) => {
    setter(['1', '2', '3', '4', '5', '6']);
    setErrorKey(null);
  };

  const fillDemoNationalId = () => {
    setNationalIdInput('30405122101428');
    setErrorKey(null);
  };

  const dashOffset = completedCount === 3 ? 0 : completedCount === 2 ? 55 : completedCount === 1 ? 110 : 163;
  const formattedTimer = `00:${String(timerSeconds).padStart(2, '0')}`;

  return (
    <OnboardingFrame>
      {gates.verificationComplete ? (
        <>
          <StepChip>{t('onboarding.verify.doneChip')}</StepChip>
          <OnboardingHeading
            lead={t('onboarding.verify.doneTitleLead')}
            accent={t('onboarding.verify.doneTitleAccent')}
          />
          <OnboardingSubheading>{t('onboarding.verify.doneSubtitle')}</OnboardingSubheading>
        </>
      ) : (
        <>
          <StepChip>{t('onboarding.verify.stepChip')}</StepChip>
          <OnboardingHeading
            lead={t('onboarding.verify.titleLead')}
            accent={t('onboarding.verify.titleAccent')}
          />
          <OnboardingSubheading>{t('onboarding.verify.subtitle')}</OnboardingSubheading>
        </>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
        {/* Left Progress Summary Card */}
        <OnboardingCard className="h-fit p-6">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start">
            <div className="relative grid size-24 place-items-center rounded-full bg-[var(--ob-chip-blue)]/55">
              <span className="text-[20px] font-bold text-[var(--ob-navy)]">
                {gates.verificationComplete ? (
                  <Check className="size-8 text-[var(--ob-green-600)]" aria-hidden="true" />
                ) : (
                  `${completedCount}/3`
                )}
              </span>
              <svg viewBox="0 0 96 96" className="absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="48" cy="48" r="42" fill="none" stroke="#E2E8F0" strokeWidth="8" />
                <circle
                  cx="48"
                  cy="48"
                  r="42"
                  fill="none"
                  stroke={gates.verificationComplete ? '#16A34A' : '#1B47A0'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="264"
                  strokeDashoffset={Math.round((dashOffset / 163) * 264)}
                />
              </svg>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[var(--ob-navy)]">
                {t(
                  gates.verificationComplete
                    ? 'onboarding.verify.summaryDoneTitle'
                    : 'onboarding.verify.summaryPendingTitle',
                )}
              </p>
              <p className="mt-1.5 text-[12px] leading-[1.5] text-[var(--ob-slate-500)]">
                {t(
                  gates.verificationComplete
                    ? 'onboarding.verify.summaryDoneBody'
                    : 'onboarding.verify.summaryPendingBody',
                )}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--ob-border)] bg-[var(--ob-amber-50)] px-3 py-2.5 text-[11px] leading-4 text-[var(--ob-amber-800)]">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span>{t('onboarding.verify.previewNotice')}</span>
          </div>
        </OnboardingCard>

        {/* Right Verification Sequence Card */}
        <OnboardingCard className="p-5 sm:p-6">
          {/* Row 1: Email Verification */}
          <div className="flex gap-4">
            <div
              className={cn(
                'grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-bold',
                verification.emailVerified
                  ? 'bg-[var(--ob-green-100)] text-[var(--ob-green-700)]'
                  : 'bg-[var(--ob-blue-700)] text-white',
              )}
            >
              {verification.emailVerified ? <Check className="size-4" aria-hidden="true" /> : '1'}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[14px] font-bold text-[var(--ob-navy)]">
                    {t('onboarding.verify.email.title')}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--ob-slate-400)]" dir="ltr">
                    {verification.emailMasked}
                  </p>
                </div>
                <OnboardingChip tone={verification.emailVerified ? 'green' : 'blue'}>
                  {verification.emailVerified
                    ? t('onboarding.verify.chips.verified')
                    : t('onboarding.verify.chips.pending')}
                </OnboardingChip>
              </div>

              <p className="mt-2 text-[12px] leading-5 text-[var(--ob-slate-500)]">
                {t(
                  verification.emailVerified
                    ? 'onboarding.verify.email.verifiedBody'
                    : 'onboarding.verify.email.pendingBody',
                )}{' '}
                {!verification.emailVerified && (
                  <button
                    type="button"
                    onClick={() => setChangeEmailOpen(true)}
                    className="font-semibold text-[var(--ob-blue-700)] hover:underline"
                  >
                    {t('onboarding.verify.email.wrongEmail')}
                  </button>
                )}
              </p>

              {activeMethod === 'email' && (
                <div className="mt-2">
                  <p className="text-[12px] text-[var(--ob-slate-500)]">
                    {t('onboarding.verify.email.helper')}
                  </p>
                  <OtpDigitsGroup
                    legend={t('onboarding.verify.email.codeLegend')}
                    digits={emailDigits}
                    onChange={(next) => {
                      setEmailDigits(next);
                      setErrorKey(null);
                    }}
                    hasError={Boolean(errorKey)}
                  />
                  {errorKey && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[var(--ob-red-700)]">
                      {t(errorKey)}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => void handleVerifyEmail()}
                      className="h-10 flex-1 rounded-[8px] bg-[var(--ob-navy)] px-4 text-[13px] font-semibold text-white transition hover:bg-[var(--ob-navy-800)] disabled:opacity-60"
                    >
                      {submitting
                        ? t('onboarding.verify.verifying')
                        : t('onboarding.verify.email.cta')}
                    </button>
                    <button
                      type="button"
                      onClick={() => fillDemoCode(setEmailDigits)}
                      className="h-10 rounded-[8px] border border-[var(--ob-border)] bg-white px-3 text-xs font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
                    >
                      {t('onboarding.verify.fillPreviewCode')}
                    </button>
                  </div>
                  <p className="mt-2 text-[11px] text-[var(--ob-slate-400)]">
                    {t('onboarding.verify.resendCountdown', { time: formattedTimer })} ·{' '}
                    <button
                      type="button"
                      disabled={timerSeconds > 0}
                      onClick={() => void handleResend()}
                      className="font-semibold text-[var(--ob-blue-700)] hover:underline disabled:text-[var(--ob-slate-400)] disabled:no-underline"
                    >
                      {t('onboarding.verify.resend')}
                    </button>
                    {resendMessage && (
                      <span className="ms-2 text-[var(--ob-green-700)]">{resendMessage}</span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Row 2: Phone Verification */}
          <div className="mt-5 flex gap-4 border-t border-[var(--ob-hairline)] pt-5">
            <div
              className={cn(
                'grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-bold',
                verification.phoneVerified
                  ? 'bg-[var(--ob-green-100)] text-[var(--ob-green-700)]'
                  : activeMethod === 'phone'
                    ? 'bg-[var(--ob-blue-700)] text-white'
                    : 'bg-[#F1F5F9] text-[var(--ob-slate-400)]',
              )}
            >
              {verification.phoneVerified ? <Check className="size-4" aria-hidden="true" /> : '2'}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p
                    className={cn(
                      'text-[14px] font-bold',
                      activeMethod === 'email'
                        ? 'text-[var(--ob-slate-400)]'
                        : 'text-[var(--ob-navy)]',
                    )}
                  >
                    {t('onboarding.verify.phone.title')}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--ob-slate-400)]" dir="ltr">
                    {verification.phoneVerified
                      ? verification.phoneMasked
                      : t('onboarding.verify.phone.metaPending', {
                          phone: verification.phoneMasked,
                        })}
                  </p>
                </div>
                <OnboardingChip
                  tone={
                    verification.phoneVerified
                      ? 'green'
                      : activeMethod === 'phone'
                        ? 'blue'
                        : 'grey'
                  }
                >
                  {verification.phoneVerified
                    ? t('onboarding.verify.chips.verified')
                    : activeMethod === 'phone'
                      ? t('onboarding.verify.chips.pending')
                      : t('onboarding.verify.chips.locked')}
                </OnboardingChip>
              </div>

              <p className="mt-2 text-[12px] leading-5 text-[var(--ob-slate-500)]">
                {t(
                  verification.phoneVerified
                    ? 'onboarding.verify.phone.verifiedBody'
                    : 'onboarding.verify.phone.pendingBody',
                )}{' '}
                {!verification.phoneVerified && activeMethod === 'phone' && (
                  <button
                    type="button"
                    onClick={() => setChangePhoneOpen(true)}
                    className="font-semibold text-[var(--ob-blue-700)] hover:underline"
                  >
                    {t('onboarding.verify.phone.wrongNumber')}
                  </button>
                )}
              </p>

              {activeMethod === 'phone' && (
                <div className="mt-2">
                  <OtpDigitsGroup
                    legend={t('onboarding.verify.phone.codeLegend')}
                    digits={phoneDigits}
                    onChange={(next) => {
                      setPhoneDigits(next);
                      setErrorKey(null);
                    }}
                    hasError={Boolean(errorKey)}
                  />
                  {errorKey && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[var(--ob-red-700)]">
                      {t(errorKey)}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => void handleVerifyPhone()}
                      className="h-10 flex-1 rounded-[8px] bg-[var(--ob-navy)] px-4 text-[13px] font-semibold text-white transition hover:bg-[var(--ob-navy-800)] disabled:opacity-60"
                    >
                      {submitting
                        ? t('onboarding.verify.verifying')
                        : t('onboarding.verify.phone.cta')}
                    </button>
                    <button
                      type="button"
                      onClick={() => fillDemoCode(setPhoneDigits)}
                      className="h-10 rounded-[8px] border border-[var(--ob-border)] bg-white px-3 text-xs font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
                    >
                      {t('onboarding.verify.fillPreviewCode')}
                    </button>
                  </div>
                  <p className="mt-2 text-[11px] text-[var(--ob-slate-400)]">
                    {t('onboarding.verify.resendCountdown', { time: formattedTimer })} ·{' '}
                    <button
                      type="button"
                      disabled={timerSeconds > 0}
                      onClick={() => void handleResend()}
                      className="font-semibold text-[var(--ob-blue-700)] hover:underline disabled:text-[var(--ob-slate-400)] disabled:no-underline"
                    >
                      {t('onboarding.verify.resend')}
                    </button>
                    {resendMessage && (
                      <span className="ms-2 text-[var(--ob-green-700)]">{resendMessage}</span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Row 3: National ID Verification */}
          <div className="mt-5 flex gap-4 border-t border-[var(--ob-hairline)] pt-5">
            <div
              className={cn(
                'grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-bold',
                verification.nationalIdVerified
                  ? 'bg-[var(--ob-green-100)] text-[var(--ob-green-700)]'
                  : activeMethod === 'nationalId'
                    ? 'bg-[var(--ob-blue-700)] text-white'
                    : 'bg-[#F1F5F9] text-[var(--ob-slate-400)]',
              )}
            >
              {verification.nationalIdVerified ? (
                <Check className="size-4" aria-hidden="true" />
              ) : (
                '3'
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p
                    className={cn(
                      'text-[14px] font-bold',
                      activeMethod === 'nationalId' || verification.nationalIdVerified
                        ? 'text-[var(--ob-navy)]'
                        : 'text-[var(--ob-slate-400)]',
                    )}
                  >
                    {t('onboarding.verify.nid.title')}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--ob-slate-400)]">
                    {t('onboarding.verify.nid.meta')}
                  </p>
                </div>
                <OnboardingChip
                  tone={
                    verification.nationalIdVerified
                      ? 'green'
                      : activeMethod === 'nationalId'
                        ? 'blue'
                        : 'grey'
                  }
                >
                  {verification.nationalIdVerified
                    ? t('onboarding.verify.chips.verified')
                    : activeMethod === 'nationalId'
                      ? t('onboarding.verify.chips.pending')
                      : t('onboarding.verify.chips.locked')}
                </OnboardingChip>
              </div>

              <p className="mt-2 text-[12px] leading-5 text-[var(--ob-slate-500)]">
                {t(
                  verification.nationalIdVerified
                    ? 'onboarding.verify.nid.verifiedBody'
                    : activeMethod === 'nationalId'
                      ? 'onboarding.verify.nid.activeBody'
                      : 'onboarding.verify.nid.lockedBody',
                )}
              </p>

              {activeMethod === 'nationalId' && (
                <div className="mt-3">
                  <label htmlFor="onboarding-nid-input" className="sr-only">
                    {t('onboarding.verify.nid.placeholder')}
                  </label>
                  <input
                    id="onboarding-nid-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={14}
                    dir="ltr"
                    value={nationalIdInput}
                    onChange={(e) => {
                      setNationalIdInput(e.target.value.replace(/\D/g, '').slice(0, 14));
                      setErrorKey(null);
                    }}
                    placeholder={t('onboarding.verify.nid.placeholder')}
                    className={cn(
                      'h-11 w-full rounded-[8px] border bg-white px-3 text-[13px] text-[var(--ob-navy)] outline-none placeholder:text-[var(--ob-slate-400)] focus:ring-2 focus:ring-[var(--ob-blue-700)]',
                      errorKey ? 'border-[var(--ob-red-500)]' : 'border-[var(--ob-blue-700)]',
                    )}
                  />
                  <p className="mt-1.5 text-[11px] text-[var(--ob-slate-400)]">
                    {t('onboarding.verify.nid.helper')}
                  </p>
                  {errorKey && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[var(--ob-red-700)]">
                      {t(errorKey)}
                    </p>
                  )}
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => void handleVerifyNationalId()}
                      className="h-10 flex-1 rounded-[8px] bg-[var(--ob-navy)] px-4 text-[13px] font-semibold text-white transition hover:bg-[var(--ob-navy-800)] disabled:opacity-60"
                    >
                      {submitting
                        ? t('onboarding.verify.verifying')
                        : t('onboarding.verify.nid.cta')}
                    </button>
                    <button
                      type="button"
                      onClick={fillDemoNationalId}
                      className="h-10 rounded-[8px] border border-[var(--ob-border)] bg-white px-3 text-xs font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
                    >
                      {t('onboarding.verify.fillPreviewNid')}
                    </button>
                  </div>
                  <p className="mt-2 text-[11px] text-[var(--ob-slate-400)]">
                    {t('onboarding.verify.previewDisclaimer')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </OnboardingCard>
      </div>

      <OnboardingActions
        onBack={() => navigate(ROUTES.home)}
        nextLabel={t('onboarding.verify.continueToProfile')}
        onNext={() => {
          goToScreen('upload-cv');
        }}
        nextDisabled={!gates.verificationComplete}
        caption={
          gates.verificationComplete
            ? undefined
            : t('onboarding.verify.captionRequired')
        }
      />

      {/* Change Email Dialog */}
      <Modal
        open={changeEmailOpen}
        onOpenChange={setChangeEmailOpen}
        title={t('onboarding.verify.emailDialog.title')}
        closeLabel={t('onboarding.common.close')}
        className="max-w-[420px]"
        footer={
          <>
            <button
              type="button"
              onClick={() => setChangeEmailOpen(false)}
              className="h-10 rounded-[10px] border border-[var(--ob-border)] bg-white px-4 text-xs font-semibold text-[var(--ob-navy)]"
            >
              {t('onboarding.common.cancel')}
            </button>
            <button
              type="button"
              onClick={() => void handleSaveNewEmail()}
              className="h-10 rounded-[10px] bg-[var(--ob-blue-700)] px-4 text-xs font-semibold text-white"
            >
              {t('onboarding.verify.emailDialog.save')}
            </button>
          </>
        }
      >
        <label htmlFor="change-email-input" className="block text-xs font-semibold text-[#334155]">
          {t('onboarding.verify.emailDialog.label')}
        </label>
        <input
          id="change-email-input"
          type="email"
          dir="ltr"
          value={newEmail}
          onChange={(e) => {
            setNewEmail(e.target.value);
            setEmailDialogError(null);
          }}
          placeholder={t('onboarding.verify.emailDialog.placeholder')}
          className="mt-1.5 h-10 w-full rounded-[8px] border border-[var(--ob-border)] px-3 text-sm text-[var(--ob-navy)] outline-none focus:border-[var(--ob-blue-700)] focus:ring-2 focus:ring-[var(--ob-blue-700)]/20"
        />
        {emailDialogError && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--ob-red-700)]">
            {emailDialogError}
          </p>
        )}
      </Modal>

      {/* Change Phone Dialog */}
      <Modal
        open={changePhoneOpen}
        onOpenChange={setChangePhoneOpen}
        title={t('onboarding.verify.phoneDialog.title')}
        description={t('onboarding.verify.phoneDialog.body')}
        closeLabel={t('onboarding.common.close')}
        className="max-w-[420px]"
        footer={
          <>
            <button
              type="button"
              onClick={() => setChangePhoneOpen(false)}
              className="h-10 rounded-[10px] border border-[var(--ob-border)] bg-white px-4 text-xs font-semibold text-[var(--ob-navy)]"
            >
              {t('onboarding.common.cancel')}
            </button>
            <button
              type="button"
              onClick={() => void handleSaveNewPhone()}
              className="h-10 rounded-[10px] bg-[var(--ob-blue-700)] px-4 text-xs font-semibold text-white"
            >
              {t('onboarding.verify.phoneDialog.save')}
            </button>
          </>
        }
      >
        <label htmlFor="change-phone-input" className="block text-xs font-semibold text-[#334155]">
          {t('onboarding.verify.phoneDialog.label')}
        </label>
        <input
          id="change-phone-input"
          type="tel"
          dir="ltr"
          value={newPhone}
          onChange={(e) => {
            setNewPhone(e.target.value);
            setPhoneDialogError(null);
          }}
          placeholder={t('onboarding.verify.phoneDialog.placeholder')}
          className="mt-1.5 h-10 w-full rounded-[8px] border border-[var(--ob-border)] px-3 text-sm text-[var(--ob-navy)] outline-none focus:border-[var(--ob-blue-700)] focus:ring-2 focus:ring-[var(--ob-blue-700)]/20"
        />
        {phoneDialogError && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--ob-red-700)]">
            {phoneDialogError}
          </p>
        )}
      </Modal>
    </OnboardingFrame>
  );
}
