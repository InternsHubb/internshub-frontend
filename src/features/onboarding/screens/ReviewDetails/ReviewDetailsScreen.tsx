import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ProfileEditorForm } from '@/features/onboarding/components/ProfileEditorForm';
import {
  OnboardingCard,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { OnboardingPreviewServiceError } from '@/features/onboarding/services/onboarding.mock.service';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';

export function ReviewDetailsScreen() {
  const { t } = useTranslation();
  const {
    state,
    service,
    updateProfile,
    setCvUploaded,
    startManualProfileEntry,
    goToScreen,
  } = useOnboarding();

  const [saving, setSaving] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  const handleContinue = async () => {
    setErrorKey(null);
    setSaving(true);
    try {
      await service.saveReviewedProfile(state.profile);
      goToScreen('choose-plan');
    } catch (err) {
      setErrorKey(
        err instanceof OnboardingPreviewServiceError
          ? err.code
          : 'onboarding.profileForm.errors.incomplete',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <OnboardingFrame>
      <StepChip>{t('onboarding.reviewDetails.stepChip')}</StepChip>
      <OnboardingHeading
        lead={t('onboarding.reviewDetails.titleLead')}
        accent={t('onboarding.reviewDetails.titleAccent')}
      />
      <OnboardingSubheading>{t('onboarding.reviewDetails.subtitle')}</OnboardingSubheading>

      {/* CV Row Summary Card */}
      {state.cvMeta && (
        <OnboardingCard className="mt-6 flex flex-wrap items-center gap-3 px-4 py-3">
          <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-[var(--ob-red-100)] text-[10px] font-bold uppercase text-[var(--ob-red-700)]">
            {state.cvMeta.fileType}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold text-[var(--ob-navy)]" dir="ltr">
              {state.cvMeta.fileName}
            </p>
            <p className="text-[11px] font-medium text-[var(--ob-green-600)]">
              ✓ {t('onboarding.uploadCv.readReady', { size: state.cvMeta.fileSizeLabel })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={startManualProfileEntry}
              className="rounded-full border border-[var(--ob-border)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
            >
              {t('onboarding.reviewDetails.switchToManual')}
            </button>
            <button
              type="button"
              onClick={() => {
                setCvUploaded(null);
                goToScreen('upload-cv');
              }}
              className="rounded-full border border-[#FCA5A5] px-3 py-1.5 text-[11px] font-semibold text-[var(--ob-red-700)] hover:bg-[var(--ob-red-100)]/40"
            >
              {t('onboarding.uploadCv.removeCv')}
            </button>
          </div>
        </OnboardingCard>
      )}

      <ProfileEditorForm
        mode="cv"
        profile={state.profile}
        onChange={updateProfile}
        onBack={() => goToScreen('upload-cv')}
        onContinue={() => void handleContinue()}
        isSaving={saving}
        errorKey={errorKey}
      />
    </OnboardingFrame>
  );
}
