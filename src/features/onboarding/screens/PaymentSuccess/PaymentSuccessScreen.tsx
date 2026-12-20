import { useTranslation } from 'react-i18next';
import { Check, Info, Lock } from 'lucide-react';
import {
  OnboardingCard,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { getPackageById } from '@/features/onboarding/data/packages.mock';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';

export function PaymentSuccessScreen() {
  const { t, i18n } = useTranslation();
  const { state, tracks, goToScreen } = useOnboarding();

  const pkg = getPackageById(state.paymentSummary?.packageId ?? state.selectedPackageId);
  const totalAmount =
    state.paymentSummary?.totalDueEgp ?? pkg.pricePerMonthEgp * pkg.installmentMonths;
  const formattedTotal = `${new Intl.NumberFormat(i18n.language).format(totalAmount)} EGP`;
  const primaryTrack = tracks.find((tr) => tr.id === state.selectedTrackIds[0]) ?? tracks[0];

  return (
    <OnboardingFrame>
      <div className="mt-10 flex justify-center">
        <div className="grid size-14 place-items-center rounded-full bg-[var(--ob-green-600)] text-white shadow-[0_12px_24px_-8px_rgba(22,163,74,0.45)]">
          <Check className="size-6 stroke-[2.8]" aria-hidden="true" />
        </div>
      </div>

      <OnboardingHeading
        lead={t('onboarding.paymentSuccess.titleLead')}
        accent={t('onboarding.paymentSuccess.titleAccent')}
        solid
      />
      <OnboardingSubheading>{t('onboarding.paymentSuccess.subtitle')}</OnboardingSubheading>

      {/* Preview clarity note */}
      <div className="mx-auto mt-4 flex max-w-[720px] items-center justify-center gap-2 rounded-xl border border-[#FDE68A] bg-[var(--ob-amber-50)] px-4 py-2 text-xs font-medium text-[var(--ob-amber-800)]">
        <Info className="size-4 shrink-0" aria-hidden="true" />
        <span>{t('onboarding.paymentSuccess.previewDisclaimer')}</span>
      </div>

      <OnboardingCard className="mx-auto mt-6 max-w-[720px] px-7 py-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ob-slate-400)]">
              {t('onboarding.paymentSuccess.yourTrack')}
            </p>
            <p className="mt-1 text-[18px] font-bold text-[var(--ob-navy)]">
              {t(primaryTrack.nameKey)}
            </p>
          </div>
          <div className="text-end">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ob-slate-400)]">
              {t('onboarding.paymentSuccess.yourPlan')}
            </p>
            <p className="mt-1 text-[18px] font-bold text-[var(--ob-navy)]">
              {t(pkg.titleKey)}
            </p>
          </div>
        </div>

        <ul className="mt-5 space-y-2.5">
          {pkg.featureKeys.map((key, idx) => {
            const isNoCourses = !pkg.includesCourses && idx === pkg.featureKeys.length - 1;
            return (
              <li key={key} className="flex items-center gap-2 text-[13px] text-[#475569]">
                {isNoCourses ? (
                  <Lock className="size-3.5 shrink-0 text-[var(--ob-amber-800)]" aria-hidden="true" />
                ) : (
                  <Check
                    className="size-3.5 shrink-0 stroke-[2.6] text-[var(--ob-green-600)]"
                    aria-hidden="true"
                  />
                )}
                <span>{t(key)}</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-[var(--ob-hairline)] pt-4">
          <span className="text-[13px] font-semibold text-[var(--ob-slate-500)]">
            {t('onboarding.paymentSuccess.totalPayment')}
          </span>
          <span className="text-[22px] font-extrabold text-[var(--ob-navy)]">
            {formattedTotal}
          </span>
        </div>

        <button
          type="button"
          onClick={() => goToScreen('device-check')}
          className="mt-5 h-11 w-full rounded-[12px] bg-[var(--ob-blue-700)] text-[14px] font-semibold text-white transition hover:bg-[#173B85]"
        >
          {t('onboarding.paymentSuccess.continueToSetup')}
        </button>
      </OnboardingCard>
    </OnboardingFrame>
  );
}
