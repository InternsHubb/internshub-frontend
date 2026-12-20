import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check, CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import {
  OnboardingCard,
  OnboardingChip,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { getPackageById } from '@/features/onboarding/data/packages.mock';
import { OnboardingPreviewServiceError } from '@/features/onboarding/services/onboarding.mock.service';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';
import {
  formatCardNumberGroups,
  formatExpirySlash,
  validatePaymentPreviewForm,
  type PaymentValidationErrors,
} from '@/features/onboarding/utils/validation';

export function CompletePaymentScreen() {
  const { t, i18n } = useTranslation();
  const { state, service, tracks, selectPackage, setPaymentCompleted, goToScreen } = useOnboarding();

  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [saveCardPreview, setSaveCardPreview] = useState(false);

  const [errors, setErrors] = useState<PaymentValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitErrorKey, setSubmitErrorKey] = useState<string | null>(null);

  const pkg = getPackageById(state.selectedPackageId);
  const totalAmount = pkg.pricePerMonthEgp * pkg.installmentMonths;
  const fmt = (n: number) => new Intl.NumberFormat(i18n.language).format(n);

  const primaryTrack = tracks.find((tr) => tr.id === state.selectedTrackIds[0]) ?? tracks[0];
  const upgradeTargetPkg =
    pkg.id === '3m' ? getPackageById('6m') : pkg.id === '6m' ? getPackageById('12m') : null;

  const fillPreviewDemoFields = () => {
    setCardholderName('Sama Kassem (Preview)');
    setCardNumber('4242 4242 4242 4242');
    setExpiryDate('12 / 29');
    setCvv('123');
    setErrors({});
    setSubmitErrorKey(null);
  };

  const handlePaySubmit = async (e: FormEvent, simulateError = false) => {
    e.preventDefault();
    const validation = validatePaymentPreviewForm({
      cardholderName,
      cardNumber,
      expiryDate,
      cvv,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitErrorKey(null);
    setSubmitting(true);

    try {
      const cleanDigits = cardNumber.replace(/\D/g, '');
      const summary = await service.simulatePaymentCheckout({
        packageId: pkg.id,
        trackIds: state.selectedTrackIds,
        cardLast4: cleanDigits.slice(-4),
        simulateError,
      });
      // Do not keep simulated card inputs in memory/state beyond transaction completion
      setCardholderName('');
      setCardNumber('');
      setExpiryDate('');
      setCvv('');
      setPaymentCompleted(summary);
    } catch (err) {
      setSubmitErrorKey(
        err instanceof OnboardingPreviewServiceError
          ? err.code
          : 'onboarding.payment.errors.simulatedDecline',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <OnboardingFrame showFooter={false}>
      <StepChip>{t('onboarding.payment.stepChip')}</StepChip>
      <OnboardingHeading
        lead={t('onboarding.payment.titleLead')}
        accent={t('onboarding.payment.titleAccent')}
      />
      <OnboardingSubheading>{t('onboarding.payment.subtitle')}</OnboardingSubheading>

      {/* Preview Safety Notice */}
      <div className="mx-auto mt-5 flex max-w-[780px] items-center justify-center gap-2 rounded-xl border border-[#FDE68A] bg-[var(--ob-amber-50)] px-4 py-2.5 text-center text-xs font-medium text-[var(--ob-amber-800)]">
        <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
        <span>{t('onboarding.payment.previewBanner')}</span>
      </div>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_400px]">
        {/* Left: Payment Preview Form */}
        <OnboardingCard className="p-6">
          <form onSubmit={(e) => void handlePaySubmit(e)} noValidate>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[16px] font-bold text-[var(--ob-navy)]">
                  {t('onboarding.payment.detailsTitle')}
                </h2>
                <p className="mt-0.5 text-[12px] text-[var(--ob-slate-400)]">
                  {t('onboarding.payment.detailsSubtitle')}
                </p>
              </div>
              <button
                type="button"
                onClick={fillPreviewDemoFields}
                className="rounded-lg border border-[var(--ob-border)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
              >
                {t('onboarding.payment.fillDemoCard')}
              </button>
            </div>

            <div className="mt-4 flex h-11 items-center gap-2.5 rounded-lg border border-[var(--ob-blue-700)] bg-[#EEF6FF] px-3">
              <span
                dir="ltr"
                className="rounded border border-[var(--ob-border)] bg-white px-2 py-0.5 text-[10px] font-extrabold italic text-[#1A1F71]"
              >
                VISA
              </span>
              <span className="text-[13px] font-semibold text-[var(--ob-navy)]">
                {t('onboarding.payment.cardOption')}
              </span>
            </div>

            {/* Cardholder Name */}
            <div className="mt-4">
              <label
                htmlFor="pay-cardholder"
                className="block text-[12px] font-semibold text-[#334155]"
              >
                {t('onboarding.payment.cardholderLabel')}
              </label>
              <input
                id="pay-cardholder"
                type="text"
                autoComplete="off"
                value={cardholderName}
                onChange={(e) => {
                  setCardholderName(e.target.value);
                  setErrors((p) => ({ ...p, cardholderName: undefined }));
                }}
                placeholder={t('onboarding.payment.cardholderPlaceholder')}
                className={cn(
                  'mt-1.5 h-10 w-full rounded-[8px] border px-3 text-[13px] text-[var(--ob-navy)] outline-none placeholder:text-[var(--ob-slate-400)] focus:border-[var(--ob-blue-700)]',
                  errors.cardholderName ? 'border-[var(--ob-red-500)]' : 'border-[var(--ob-border)]',
                )}
              />
              {errors.cardholderName && (
                <p role="alert" className="mt-1 text-xs text-[var(--ob-red-700)]">
                  {t(errors.cardholderName)}
                </p>
              )}
            </div>

            {/* Card Number */}
            <div className="mt-4">
              <label
                htmlFor="pay-cardnumber"
                className="block text-[12px] font-semibold text-[#334155]"
              >
                {t('onboarding.payment.cardNumberLabel')}
              </label>
              <div className="relative mt-1.5">
                <input
                  id="pay-cardnumber"
                  type="text"
                  inputMode="numeric"
                  dir="ltr"
                  autoComplete="off"
                  value={cardNumber}
                  onChange={(e) => {
                    setCardNumber(formatCardNumberGroups(e.target.value));
                    setErrors((p) => ({ ...p, cardNumber: undefined }));
                  }}
                  placeholder="4242 4242 4242 4242"
                  className={cn(
                    'h-10 w-full rounded-[8px] border pe-10 ps-3 text-[13px] text-[var(--ob-navy)] outline-none placeholder:text-[var(--ob-slate-400)] focus:border-[var(--ob-blue-700)]',
                    errors.cardNumber ? 'border-[var(--ob-red-500)]' : 'border-[var(--ob-blue-700)]',
                  )}
                />
                <CreditCard
                  className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-[var(--ob-slate-400)]"
                  aria-hidden="true"
                />
              </div>
              {errors.cardNumber && (
                <p role="alert" className="mt-1 text-xs text-[var(--ob-red-700)]">
                  {t(errors.cardNumber)}
                </p>
              )}
            </div>

            {/* Expiry + CVV */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="pay-expiry"
                  className="block text-[12px] font-semibold text-[#334155]"
                >
                  {t('onboarding.payment.expiryLabel')}
                </label>
                <input
                  id="pay-expiry"
                  type="text"
                  inputMode="numeric"
                  dir="ltr"
                  autoComplete="off"
                  value={expiryDate}
                  onChange={(e) => {
                    setExpiryDate(formatExpirySlash(e.target.value));
                    setErrors((p) => ({ ...p, expiryDate: undefined }));
                  }}
                  placeholder="MM / YY"
                  className={cn(
                    'mt-1.5 h-10 w-full rounded-[8px] border px-3 text-[13px] text-[var(--ob-navy)] outline-none placeholder:text-[var(--ob-slate-400)] focus:border-[var(--ob-blue-700)]',
                    errors.expiryDate ? 'border-[var(--ob-red-500)]' : 'border-[var(--ob-border)]',
                  )}
                />
                {errors.expiryDate && (
                  <p role="alert" className="mt-1 text-xs text-[var(--ob-red-700)]">
                    {t(errors.expiryDate)}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="pay-cvv" className="block text-[12px] font-semibold text-[#334155]">
                  {t('onboarding.payment.cvvLabel')}
                </label>
                <input
                  id="pay-cvv"
                  type="password"
                  inputMode="numeric"
                  dir="ltr"
                  autoComplete="off"
                  maxLength={4}
                  value={cvv}
                  onChange={(e) => {
                    setCvv(e.target.value.replace(/\D/g, '').slice(0, 4));
                    setErrors((p) => ({ ...p, cvv: undefined }));
                  }}
                  placeholder="123"
                  className={cn(
                    'mt-1.5 h-10 w-full rounded-[8px] border px-3 text-[13px] text-[var(--ob-navy)] outline-none placeholder:text-[var(--ob-slate-400)] focus:border-[var(--ob-blue-700)]',
                    errors.cvv ? 'border-[var(--ob-red-500)]' : 'border-[var(--ob-border)]',
                  )}
                />
                {errors.cvv && (
                  <p role="alert" className="mt-1 text-xs text-[var(--ob-red-700)]">
                    {t(errors.cvv)}
                  </p>
                )}
              </div>
            </div>

            <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-[12px] text-[#334155]">
              <input
                type="checkbox"
                checked={saveCardPreview}
                onChange={(e) => setSaveCardPreview(e.target.checked)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'grid size-4.5 place-items-center rounded border',
                  saveCardPreview
                    ? 'border-[var(--ob-blue-700)] bg-[var(--ob-blue-700)] text-white'
                    : 'border-[#CBD5E1] bg-white',
                )}
              >
                {saveCardPreview && <Check className="size-3 stroke-[3]" />}
              </span>
              <span>{t('onboarding.payment.saveCardPreview')}</span>
            </label>

            {submitErrorKey && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-[#FCA5A5] bg-[var(--ob-red-100)]/45 p-3 text-xs font-semibold text-[var(--ob-red-700)]"
              >
                {t(submitErrorKey)}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--ob-blue-700)] text-[14px] font-semibold text-white transition hover:bg-[#173B85] disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <span
                    aria-hidden="true"
                    className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                  />
                  <span>{t('onboarding.payment.processing')}</span>
                </>
              ) : (
                <>
                  <Lock className="size-4" aria-hidden="true" />
                  <span>
                    {t('onboarding.payment.payButton', {
                      amount: `${fmt(totalAmount)} EGP`,
                    })}
                  </span>
                </>
              )}
            </button>

            <p className="mt-2.5 text-center text-[11px] text-[var(--ob-slate-400)]">
              {t('onboarding.payment.encryptedDemoNote')}
            </p>
          </form>
        </OnboardingCard>

        {/* Right: Order Summary + Upgrade Card */}
        <div className="space-y-5">
          <OnboardingCard className="p-6">
            <h2 className="text-[16px] font-bold text-[var(--ob-navy)]">
              {t('onboarding.payment.summaryTitle')}
            </h2>

            <dl className="mt-4 space-y-3 text-[12.5px]">
              <div className="flex items-start justify-between gap-2">
                <dt className="text-[var(--ob-slate-500)]">{t('onboarding.payment.planLabel')}</dt>
                <dd className="flex items-center gap-2 font-semibold text-[var(--ob-navy)]">
                  <span>{t(pkg.titleKey)}</span>
                  <button
                    type="button"
                    onClick={() => goToScreen('choose-plan')}
                    className="text-[11px] font-semibold text-[var(--ob-blue-700)] hover:underline"
                  >
                    {t('onboarding.payment.changePlan')}
                  </button>
                </dd>
              </div>

              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ob-slate-500)]">
                  {t('onboarding.payment.trackLabel')}
                </dt>
                <dd className="font-semibold text-[var(--ob-navy)]">
                  {t(primaryTrack.nameKey)}
                </dd>
              </div>

              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ob-slate-500)]">
                  {t('onboarding.payment.coursesIncludedLabel')}
                </dt>
                <dd className="font-semibold text-[var(--ob-navy)]">
                  {pkg.includesCourses
                    ? t('onboarding.payment.coursesIncludedYes', { months: pkg.durationMonths })
                    : t('onboarding.payment.coursesIncludedNo')}
                </dd>
              </div>

              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ob-slate-500)]">
                  {t('onboarding.payment.sessionsLabel')}
                </dt>
                <dd className="font-semibold text-[var(--ob-navy)]">
                  {pkg.mentorshipSessions}
                </dd>
              </div>

              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ob-slate-500)]">
                  {t('onboarding.payment.priceLabel')}
                </dt>
                <dd className="font-semibold text-[var(--ob-navy)]">
                  {fmt(pkg.pricePerMonthEgp)} {t('onboarding.payment.perMonthLabel')}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--ob-hairline)] pt-4">
              <span className="text-[13px] font-bold text-[var(--ob-navy)]">
                {t('onboarding.payment.totalToday')}
              </span>
              <span className="text-[22px] font-extrabold text-[var(--ob-blue-700)]">
                {fmt(totalAmount)} EGP
              </span>
            </div>
          </OnboardingCard>

          {upgradeTargetPkg && (
            <div className="rounded-[16px] bg-[var(--ob-navy-800)] p-5 text-white shadow-[var(--ob-shadow-card)]">
              <OnboardingChip tone="mint">{t('onboarding.payment.betterValue')}</OnboardingChip>
              <p className="mt-3 text-[15px] font-bold">
                {t('onboarding.payment.upgradeTitle', {
                  months: upgradeTargetPkg.durationMonths,
                })}
              </p>
              <p className="mt-1 text-[12px] leading-4 text-white/75">
                {t('onboarding.payment.upgradeSubtitle')}
              </p>
              <ul className="mt-3 space-y-2">
                {upgradeTargetPkg.featureKeys.map((key) => (
                  <li key={key} className="flex items-start gap-2 text-[11.5px] text-white/90">
                    <Check
                      className="mt-0.5 size-3 shrink-0 text-[var(--ob-mint-300)]"
                      aria-hidden="true"
                    />
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => selectPackage(upgradeTargetPkg.id)}
                className="mt-4 h-10 w-full rounded-[8px] bg-white px-4 text-[12.5px] font-bold text-[var(--ob-navy)] transition hover:bg-white/90"
              >
                {t('onboarding.payment.switchCta', {
                  months: upgradeTargetPkg.durationMonths,
                  price: `${fmt(upgradeTargetPkg.pricePerMonthEgp)} ${t('onboarding.payment.perMonthLabel')}`,
                })}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => goToScreen('choose-plan')}
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--ob-border)] bg-white px-6 text-[14px] font-semibold text-[var(--ob-navy)] hover:bg-[#F8FAFC]"
        >
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t('onboarding.common.back')}</span>
        </button>
      </div>
    </OnboardingFrame>
  );
}
