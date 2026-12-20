import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertCircle, RotateCcw } from 'lucide-react';
import {
  OnboardingActions,
  OnboardingCard,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingProgressBar,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';

export function ReadingCVScreen() {
  const { t } = useTranslation();
  const { state, service, goToScreen, setCvUploaded, applyParsedCvProfile } = useOnboarding();

  const [progress, setProgress] = useState(12);
  const [parseError, setParseError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const cvMeta = state.cvMeta;

  useEffect(() => {
    if (!cvMeta) {
      goToScreen('upload-cv');
      return;
    }

    setParseError(null);
    setProgress(12);
    let cancelled = false;

    const timer = window.setInterval(() => {
      setProgress((prev) => Math.min(92, prev + 16));
    }, 380);

    void service
      .simulateCvParse(cvMeta)
      .then((parsed) => {
        if (cancelled) return;
        window.clearInterval(timer);
        setProgress(100);
        window.setTimeout(() => {
          if (!cancelled) {
            applyParsedCvProfile(parsed);
          }
        }, 550);
      })
      .catch(() => {
        if (cancelled) return;
        window.clearInterval(timer);
        setParseError(t('onboarding.readingCv.parseFailed'));
      });

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [attempt, applyParsedCvProfile, cvMeta, goToScreen, service, t]);

  return (
    <OnboardingFrame>
      <StepChip>{t('onboarding.readingCv.stepChip')}</StepChip>
      <OnboardingHeading
        lead={t('onboarding.readingCv.titleLead')}
        accent={t('onboarding.readingCv.titleAccent')}
      />
      <OnboardingSubheading>{t('onboarding.readingCv.subtitle')}</OnboardingSubheading>

      <OnboardingCard className="mt-8 px-6 py-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-[var(--ob-red-100)] text-[10px] font-bold uppercase text-[var(--ob-red-700)]">
            {cvMeta?.fileType ?? 'PDF'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold text-[var(--ob-navy)]" dir="ltr">
              {cvMeta?.fileName ?? 'curriculum_vitae.pdf'}
            </p>
            <p className="text-[11px] text-[var(--ob-slate-400)]">
              {cvMeta?.fileSizeLabel ?? '1.2 MB'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCvUploaded(null);
              goToScreen('upload-cv');
            }}
            className="rounded-full border border-[#FCA5A5] px-3 py-1.5 text-[11px] font-semibold text-[var(--ob-red-700)] transition hover:bg-[var(--ob-red-100)]/40"
          >
            {t('onboarding.uploadCv.removeCv')}
          </button>
        </div>

        <div className="mt-5 border-t border-[var(--ob-hairline)] pt-5">
          <OnboardingProgressBar
            value={progress}
            label={t('onboarding.readingCv.readingLabel')}
          />

          <div className="mt-2.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--ob-navy)]">
              {t('onboarding.readingCv.readingLabel')}
            </span>
            <span className="font-semibold text-[var(--ob-slate-400)]">{progress}%</span>
          </div>

          <p className="mt-1.5 text-[11px] text-[var(--ob-slate-400)]">
            {t('onboarding.readingCv.previewNotice')}
          </p>

          {parseError ? (
            <div
              role="alert"
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#FCA5A5] bg-[var(--ob-red-100)]/40 p-4 text-xs text-[var(--ob-red-700)]"
            >
              <span className="flex items-center gap-2 font-semibold">
                <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                {parseError}
              </span>
              <button
                type="button"
                onClick={() => setAttempt((a) => a + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-semibold text-[var(--ob-navy)] border border-[var(--ob-border)]"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                {t('onboarding.common.retry')}
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5" aria-hidden="true">
              <div className="h-2.5 w-full animate-pulse rounded-full bg-[var(--ob-border)]" />
              <div className="h-2.5 w-[83%] animate-pulse rounded-full bg-[var(--ob-border)]" />
              <div className="h-2.5 w-[56%] animate-pulse rounded-full bg-[var(--ob-border)]" />
            </div>
          )}
        </div>
      </OnboardingCard>

      <OnboardingActions
        onBack={() => goToScreen('upload-cv')}
        nextLabel={t('onboarding.common.continue')}
        onNext={() => goToScreen('review-details')}
        nextDisabled
      />
    </OnboardingFrame>
  );
}
