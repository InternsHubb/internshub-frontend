import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, FileUp, Upload } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import {
  OnboardingActions,
  OnboardingCard,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { OnboardingPreviewServiceError } from '@/features/onboarding/services/onboarding.mock.service';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';

export function UploadCVScreen() {
  const { t } = useTranslation();
  const {
    state,
    service,
    goToScreen,
    setCvConsentAgreed,
    setCvUploaded,
    startReadingCv,
    startManualProfileEntry,
  } = useOnboarding();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file || uploading) return;
    setErrorKey(null);
    setUploading(true);
    try {
      const metadata = await service.simulateCvUpload(file);
      setCvUploaded(metadata);
    } catch (err) {
      setErrorKey(
        err instanceof OnboardingPreviewServiceError
          ? err.code
          : 'onboarding.uploadCv.errors.type',
      );
    } finally {
      setUploading(false);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    void handleFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    void handleFile(file);
  };

  const useSamplePreviewCv = async () => {
    const sampleBlob = new Blob(['Preview CV Document'], { type: 'application/pdf' });
    const sampleFile = new File([sampleBlob], 'sama_kassem_CV.pdf', {
      type: 'application/pdf',
    });
    await handleFile(sampleFile);
  };

  const canContinue = Boolean(state.cvMeta) && state.cvConsentAgreed;

  return (
    <OnboardingFrame>
      <StepChip>{t('onboarding.uploadCv.stepChip')}</StepChip>
      <OnboardingHeading
        lead={t('onboarding.uploadCv.titleLead')}
        accent={t('onboarding.uploadCv.titleAccent')}
      />
      <OnboardingSubheading>{t('onboarding.uploadCv.subtitle')}</OnboardingSubheading>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="sr-only"
        aria-label={t('onboarding.uploadCv.inputLabel')}
        onChange={handleFileInput}
      />

      <OnboardingCard
        className={cn(
          'mt-8 border-[1.5px] border-dashed px-6 py-10 text-center shadow-none transition-colors',
          isDragging
            ? 'border-[var(--ob-blue-700)] bg-[#EEF6FF]'
            : 'border-[#CBD5E1] bg-white/70',
        )}
      >
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          {state.cvMeta ? (
            <div className="mx-auto flex max-w-[640px] flex-wrap items-center gap-3 rounded-xl border border-[var(--ob-hairline)] bg-white p-4 text-start">
              <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-[var(--ob-red-100)] text-[10px] font-bold uppercase text-[var(--ob-red-700)]">
                {state.cvMeta.fileType}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-[var(--ob-navy)]" dir="ltr">
                  {state.cvMeta.fileName}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--ob-green-600)]">
                  ✓ {t('onboarding.uploadCv.readReady', { size: state.cvMeta.fileSizeLabel })}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCvUploaded(null);
                  setErrorKey(null);
                }}
                className="rounded-full border border-[#FCA5A5] px-3 py-1.5 text-[11px] font-semibold text-[var(--ob-red-700)] transition hover:bg-[var(--ob-red-100)]/40"
              >
                {t('onboarding.uploadCv.removeCv')}
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="grid size-12 place-items-center rounded-xl bg-[var(--ob-chip-blue)] text-[var(--ob-blue-700)]">
                <FileUp className="size-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-[16px] font-bold text-[var(--ob-navy)]">
                {t('onboarding.uploadCv.dropTitle')}
              </p>
              <p className="mt-1 text-[12px] text-[var(--ob-slate-400)]">
                {t('onboarding.uploadCv.dropHint')}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--ob-blue-700)] px-5 text-[13px] font-semibold text-white transition hover:bg-[#173B85] disabled:opacity-60"
                >
                  <span>
                    {uploading
                      ? t('onboarding.uploadCv.uploading')
                      : t('onboarding.uploadCv.uploadBtn')}
                  </span>
                  <Upload className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => void useSamplePreviewCv()}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--ob-border)] bg-white px-4 text-xs font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
                >
                  {t('onboarding.uploadCv.useSampleCv')}
                </button>
              </div>
            </div>
          )}
        </div>
      </OnboardingCard>

      {errorKey && (
        <p role="alert" className="mt-2.5 text-center text-xs font-semibold text-[var(--ob-red-700)]">
          {t(errorKey)}
        </p>
      )}

      {/* Consent Row */}
      <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-xl border border-[#DCE7FA] bg-white px-4 py-3">
        <input
          type="checkbox"
          checked={state.cvConsentAgreed}
          onChange={(e) => setCvConsentAgreed(e.target.checked)}
          className="sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            'grid size-5 shrink-0 place-items-center rounded transition-colors',
            state.cvConsentAgreed
              ? 'bg-[var(--ob-blue-700)] text-white'
              : 'border border-[#CBD5E1] bg-white',
          )}
        >
          {state.cvConsentAgreed && <Check className="size-3.5 stroke-[2.8]" />}
        </span>
        <span className="text-[13px] text-[#334155]">
          {t('onboarding.uploadCv.consentText')}
        </span>
      </label>

      {!state.cvConsentAgreed && (
        <p className="mt-1.5 text-xs font-medium text-[var(--ob-amber-800)]">
          {t('onboarding.uploadCv.consentRequired')}
        </p>
      )}

      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={startManualProfileEntry}
          className="text-[13px] font-semibold text-[var(--ob-blue-700)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ob-blue-700)] rounded px-2 py-1"
        >
          {t('onboarding.uploadCv.manualAlternative')}
        </button>
      </div>

      <OnboardingActions
        onBack={() => goToScreen('verify-account')}
        nextLabel={t('onboarding.common.continue')}
        onNext={startReadingCv}
        nextDisabled={!canContinue}
      />
    </OnboardingFrame>
  );
}
