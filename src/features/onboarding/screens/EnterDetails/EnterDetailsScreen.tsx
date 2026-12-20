import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ProfileEditorForm } from '@/features/onboarding/components/ProfileEditorForm';
import {
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { OnboardingPreviewServiceError } from '@/features/onboarding/services/onboarding.mock.service';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';

export function EnterDetailsScreen() {
  const { t } = useTranslation();
  const { state, service, updateProfile, goToScreen } = useOnboarding();
  const [saving, setSaving] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  const handleContinue = async () => {
    setErrorKey(null);
    setSaving(true);
    try {
      await service.saveManualProfile(state.profile);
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
      {/* Consistent step wording (resolved Appendix C wording inconsistency) */}
      <StepChip>{t('onboarding.enterDetails.stepChip')}</StepChip>
      <OnboardingHeading
        lead={t('onboarding.enterDetails.titleLead')}
        accent={t('onboarding.enterDetails.titleAccent')}
      />
      <OnboardingSubheading>{t('onboarding.enterDetails.subtitle')}</OnboardingSubheading>

      <div className="mt-2 text-center">
        <button
          type="button"
          onClick={() => goToScreen('upload-cv')}
          className="text-[13px] font-semibold text-[var(--ob-blue-700)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ob-blue-700)] rounded px-2 py-1"
        >
          {t('onboarding.enterDetails.uploadInstead')}
        </button>
      </div>

      <ProfileEditorForm
        mode="manual"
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
