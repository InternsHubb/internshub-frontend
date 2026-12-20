import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check, Info, RotateCcw } from 'lucide-react';
import reviewIllustrationImg from '@/assets/dashboard/illus-interview-review.png';
import { ROUTES } from '@/app/routes';
import { Modal } from '@/shared/components/ui';
import { cn } from '@/shared/utils/cn';
import {
  OnboardingCard,
  OnboardingChip,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { getCurriculumForPackage, getPackageById } from '@/features/onboarding/data/packages.mock';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';
import type { InterviewResultVariant } from '@/features/onboarding/types/onboarding.types';

const PREVIEW_VARIANTS: ReadonlyArray<{ id: InterviewResultVariant; labelKey: string }> = [
  { id: '612', labelKey: 'onboarding.result.variants.612' },
  { id: '3', labelKey: 'onboarding.result.variants.3' },
  { id: 'review', labelKey: 'onboarding.result.variants.review' },
  { id: 'failed', labelKey: 'onboarding.result.variants.failed' },
];

export function InterviewResultScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    state,
    tracks,
    isPreviewMode,
    setResultVariantPreview,
    confirmResultTrack,
    submitResultAppealLocal,
    retakeInterview,
  } = useOnboarding();

  const [appealOpen, setAppealOpen] = useState(false);
  const [appealText, setAppealText] = useState('');
  const [supportOpen, setSupportOpen] = useState(false);

  const result = state.resultData;
  if (!result) return null;

  const pkg = getPackageById(result.packageId);
  const primaryTrack = tracks.find((tr) => tr.id === result.selectedTrackId) ?? tracks[0];
  const suggestedTrack = tracks.find((tr) => tr.id === result.aiSuggestedTrackId) ?? tracks[1];

  // Respect strict 3m (no courses) vs 6m curriculum vs 12m curriculum business rule
  const resolvedVariant: InterviewResultVariant =
    !pkg.includesCourses && result.variant === '612' ? '3' : result.variant;

  const showCurriculum = resolvedVariant === '612' && pkg.includesCourses;
  const activeCurriculum = showCurriculum
    ? getCurriculumForPackage(pkg.id, result.confirmedTrackId)
    : [];

  return (
    <OnboardingFrame>
      <StepChip>{t('onboarding.result.stepChip')}</StepChip>
      <OnboardingHeading
        lead={t('onboarding.result.titleLead')}
        accent={t('onboarding.result.titleAccent')}
      />
      <OnboardingSubheading>{t('onboarding.result.subtitle')}</OnboardingSubheading>

      {/* Preview Variant Switcher Bar (Dev Preview Only) */}
      {isPreviewMode && (
        <div className="mx-auto mt-5 flex max-w-[900px] flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--ob-border)] bg-white px-4 py-2.5 text-xs">
          <span className="flex items-center gap-1.5 font-semibold text-[var(--ob-slate-500)]">
            <Info className="size-3.5 text-[var(--ob-blue-700)]" aria-hidden="true" />
            <span>{t('onboarding.result.previewSwitcherLabel')}</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {PREVIEW_VARIANTS.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={result.variant === v.id}
                onClick={() => setResultVariantPreview(v.id)}
                className={cn(
                  'rounded-full px-3 py-1 font-semibold transition',
                  result.variant === v.id
                    ? 'bg-[var(--ob-blue-700)] text-white'
                    : 'bg-[var(--ob-input-fill)] text-[var(--ob-navy)] hover:bg-[var(--ob-chip-blue)]',
                )}
              >
                {t(v.labelKey)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* VARIANT: IN REVIEW */}
      {resolvedVariant === 'review' && (
        <OnboardingCard className="mx-auto mt-6 max-w-[900px] px-7 py-8 text-center">
          <img
            src={reviewIllustrationImg}
            alt={t('onboarding.result.reviewAlt')}
            className="mx-auto h-[240px] w-auto object-contain"
          />
          <h2 className="mt-4 text-[22px] font-extrabold text-[var(--ob-navy)]">
            {t('onboarding.result.reviewTitle')}
          </h2>
          <p className="mx-auto mt-2 max-w-[540px] text-[13px] leading-6 text-[var(--ob-slate-500)]">
            {t('onboarding.result.reviewBody')}
          </p>
          <p className="mt-2 text-xs text-[var(--ob-slate-400)]">
            {t('onboarding.result.previewDisclaimer')}
          </p>
          <button
            type="button"
            onClick={() => navigate(ROUTES.dashboard)}
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-[12px] bg-[var(--ob-btn-result)] px-6 text-[13px] font-semibold text-white hover:bg-[#163473]"
          >
            <span>{t('onboarding.result.goToAccount')}</span>
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </OnboardingCard>
      )}

      {/* VARIANT: FAILED / ATTEMPTS EXHAUSTED */}
      {resolvedVariant === 'failed' && (
        <div className="mx-auto mt-6 max-w-[900px]">
          <div className="rounded-xl border border-[#FDE68A] bg-[var(--ob-amber-50)] px-4 py-3 text-[12px] text-[var(--ob-amber-800)]">
            <p className="font-bold">{t('onboarding.result.failedBannerTitle')}</p>
            <p className="mt-0.5 text-[11.5px]">{t('onboarding.result.failedBannerBody')}</p>
          </div>

          <OnboardingCard className="mt-4 px-7 py-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[15px] font-bold text-[var(--ob-navy)]">
                  {t('onboarding.result.cardHeader')}
                </p>
                <p className="text-[11px] text-[var(--ob-slate-400)]">
                  {t(primaryTrack.nameKey)}
                </p>
              </div>
              <OnboardingChip tone="green">● {t('onboarding.result.confirmed')}</OnboardingChip>
            </div>

            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--ob-slate-400)]">
              {t('onboarding.result.finalLevelLabel')}
            </p>
            <div className="mt-1.5 rounded-lg bg-[var(--ob-red-100)] px-4 py-3 text-[18px] font-extrabold text-[var(--ob-red-700)] sm:text-[20px]">
              {t('onboarding.result.notDetermined')}
            </div>

            <div className="mt-4 rounded-xl border border-[var(--ob-border)] bg-[#F8FAFC] px-4 py-3">
              <p className="text-[12px] font-bold text-[var(--ob-navy)]">
                {t('onboarding.result.reasonLabel')}
              </p>
              <p className="mt-1 text-[12px] leading-5 text-[#475569]">
                {t(result.reasonKey, result.defaultReason)}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {state.attemptsUsed < state.maxAttempts && (
                <button
                  type="button"
                  onClick={retakeInterview}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[12px] border border-[var(--ob-blue-700)] bg-white text-[13px] font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  <span>{t('onboarding.result.retakeInterview')}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSupportOpen(true)}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[12px] bg-[var(--ob-btn-result)] text-[13px] font-semibold text-white hover:bg-[#163473]"
              >
                <span>{t('onboarding.result.contactSupport')}</span>
                <span className="grid size-5 place-items-center rounded-full bg-[var(--ob-mint-300)] text-[10px] text-[var(--ob-navy)]">
                  <ArrowRight className="size-3 rtl:rotate-180" aria-hidden="true" />
                </span>
              </button>
            </div>
          </OnboardingCard>
        </div>
      )}

      {/* VARIANT: 6/12 MONTHS OR 3 MONTHS */}
      {(resolvedVariant === '612' || resolvedVariant === '3') && (
        <div className="mx-auto mt-6 max-w-[900px]">
          {showCurriculum && (
            <div className="mb-5 rounded-xl border border-[#FDE68A] bg-[var(--ob-amber-50)] px-4 py-3 text-[12px] font-semibold text-[var(--ob-amber-800)]">
              {t('onboarding.result.aiSuggestionNote', {
                suggested: t(suggestedTrack.nameKey),
              })}
            </div>
          )}

          <OnboardingCard className="px-7 py-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ob-slate-400)]">
                  {t('onboarding.result.cardHeader')}
                </p>
                <p className="mt-0.5 text-[16px] font-bold text-[var(--ob-navy)]">
                  {t(primaryTrack.nameKey)} · {t(pkg.titleKey)}
                </p>
              </div>
              <OnboardingChip tone="green">● {t('onboarding.result.confirmed')}</OnboardingChip>
            </div>

            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--ob-slate-400)]">
              {t('onboarding.result.finalLevelLabel')}
            </p>
            <div className="mt-1.5 rounded-xl bg-[var(--ob-row-blue)] px-5 py-3.5 text-[26px] font-extrabold text-[var(--ob-navy)]">
              {t(`onboarding.result.levels.${result.levelKey}`, result.defaultLevelLabel)}
            </div>
            <p className="mt-2 text-[12px] text-[var(--ob-slate-500)]">
              {t('onboarding.result.levelUsedNote')}
            </p>

            {showCurriculum ? (
              <>
                <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--ob-slate-400)]">
                  {t('onboarding.result.yourTrackLabel')}
                </p>
                <div className="mt-1.5 rounded-xl bg-[var(--ob-row-blue)] px-5 py-3 text-[18px] font-bold text-[var(--ob-navy)]">
                  {t(
                    (tracks.find((tr) => tr.id === result.confirmedTrackId) ?? primaryTrack)
                      .nameKey,
                  )}
                </div>
                <p className="mt-2 text-[12px] text-[var(--ob-slate-500)]">
                  {t('onboarding.result.coursesIntro', { months: pkg.durationMonths })}
                </p>

                <div className="mt-3 divide-y divide-[var(--ob-hairline)] rounded-xl border border-[var(--ob-hairline)] px-4">
                  {activeCurriculum.map((course, idx) => (
                    <div key={course.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="flex items-center gap-3">
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--ob-chip-blue)] text-[11px] font-bold text-[var(--ob-blue-700)]">
                          {idx + 1}
                        </span>
                        <span className="text-[13px] font-semibold text-[var(--ob-navy)]">
                          {t(course.titleKey, course.defaultTitle)}
                        </span>
                      </div>
                      <OnboardingChip tone="grey">
                        {t('onboarding.result.courseNotStarted')}
                      </OnboardingChip>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-4 rounded-xl border border-[var(--ob-border)] bg-[var(--ob-input-fill)]/55 px-4 py-3 text-xs text-[var(--ob-slate-500)]">
                {t('onboarding.result.threeMonthNoCoursesNote')}
              </p>
            )}

            <button
              type="button"
              onClick={() => navigate(ROUTES.dashboard)}
              className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-[var(--ob-btn-result)] text-[13.5px] font-semibold text-white transition hover:bg-[#163473]"
            >
              <span>{t('onboarding.result.goToAccount')}</span>
              <span className="grid size-5 place-items-center rounded-full bg-[var(--ob-mint-300)] text-[10px] text-[var(--ob-navy)]">
                <ArrowRight className="size-3 rtl:rotate-180" aria-hidden="true" />
              </span>
            </button>

            <div className="mt-3 text-center">
              {result.appealSubmitted ? (
                <p className="text-xs font-semibold text-[var(--ob-green-700)]">
                  {t('onboarding.result.appealSubmittedNote')}
                </p>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setAppealOpen(true)}
                    className="text-[13px] font-bold text-[var(--ob-blue-700)] hover:underline"
                  >
                    {t('onboarding.result.appealResult')}
                  </button>
                  <p className="mx-auto mt-1 max-w-[520px] text-[11px] text-[var(--ob-slate-400)]">
                    {t('onboarding.result.appealCaption')}
                  </p>
                </>
              )}
            </div>
          </OnboardingCard>

          {/* Confirm Track Section (for 6m/12m) */}
          {showCurriculum && (
            <div className="mt-6">
              <h3 className="text-center text-[16px] font-bold text-[var(--ob-navy)]">
                {t('onboarding.result.confirmTrackTitle')}
              </h3>
              <p className="mt-1 text-center text-[12px] text-[var(--ob-slate-500)]">
                {t('onboarding.result.confirmTrackSubtitle')}
              </p>

              <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[primaryTrack, suggestedTrack].map((option) => {
                  const selected = result.confirmedTrackId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => confirmResultTrack(option.id)}
                      className={cn(
                        'rounded-[12px] border p-4 text-start transition',
                        selected
                          ? 'border-[var(--ob-blue-700)] bg-[#EEF6FF]'
                          : 'border-[var(--ob-border)] bg-white hover:border-[var(--ob-blue-700)]/45',
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[13px] font-bold text-[var(--ob-navy)]">
                            {t(option.nameKey)}
                          </p>
                          <p className="text-[10.5px] text-[var(--ob-slate-400)]">
                            {option.stackLabel}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'grid size-5 shrink-0 place-items-center rounded-full border',
                            selected
                              ? 'border-[var(--ob-blue-700)] bg-[var(--ob-blue-700)] text-white'
                              : 'border-[#CBD5E1] bg-white',
                          )}
                        >
                          {selected && <Check className="size-3 stroke-[3]" />}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11.5px] leading-4 text-[var(--ob-slate-500)]">
                        {t(option.descriptionKey)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Appeal Result Modal */}
      <Modal
        open={appealOpen}
        onOpenChange={setAppealOpen}
        title={t('onboarding.result.appealModal.title')}
        description={t('onboarding.result.appealModal.subtitle')}
        closeLabel={t('onboarding.common.close')}
        footer={
          <>
            <button
              type="button"
              onClick={() => setAppealOpen(false)}
              className="h-10 rounded-[10px] border border-[var(--ob-border)] bg-white px-4 text-xs font-semibold text-[var(--ob-navy)]"
            >
              {t('onboarding.common.cancel')}
            </button>
            <button
              type="button"
              disabled={appealText.trim().length < 10}
              onClick={() => {
                submitResultAppealLocal(appealText.trim());
                setAppealOpen(false);
                setAppealText('');
              }}
              className="h-10 rounded-[10px] bg-[var(--ob-blue-700)] px-4 text-xs font-semibold text-white disabled:opacity-50"
            >
              {t('onboarding.result.appealModal.submit')}
            </button>
          </>
        }
      >
        <label htmlFor="appeal-reason" className="block text-xs font-semibold text-[#334155]">
          {t('onboarding.result.appealModal.label')}
        </label>
        <textarea
          id="appeal-reason"
          rows={4}
          value={appealText}
          onChange={(e) => setAppealText(e.target.value)}
          placeholder={t('onboarding.result.appealModal.placeholder')}
          className="mt-1.5 w-full rounded-[8px] border border-[var(--ob-border)] p-3 text-sm text-[var(--ob-navy)] outline-none focus:border-[var(--ob-blue-700)]"
        />
      </Modal>

      {/* Support Modal */}
      <Modal
        open={supportOpen}
        onOpenChange={setSupportOpen}
        title={t('onboarding.result.supportModal.title')}
        description={t('onboarding.result.supportModal.body')}
        closeLabel={t('onboarding.common.close')}
      >
        <p className="rounded-xl border border-[var(--ob-border)] bg-[var(--ob-amber-50)] px-4 py-3 text-xs text-[var(--ob-amber-800)]">
          {t('onboarding.result.supportModal.previewNote')}
        </p>
      </Modal>
    </OnboardingFrame>
  );
}
