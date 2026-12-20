import { useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { Modal } from '@/shared/components/ui';
import { cn } from '@/shared/utils/cn';
import {
  INTERVIEW_DURATION_LABEL,
  INTERVIEW_WINDOW_DAYS,
} from '@/features/onboarding/data/interview.mock';
import {
  OnboardingActions,
  OnboardingCard,
  OnboardingChip,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';

export function InterviewPreparationScreen() {
  const { t } = useTranslation();
  const { state, tracks, setInterviewConsents, goToScreen } = useOnboarding();

  const [policyDialog, setPolicyDialog] = useState<'privacy' | 'terms' | null>(null);

  const primaryTrack = tracks.find((tr) => tr.id === state.selectedTrackIds[0]) ?? tracks[0];
  const { recordingAccepted, policyAccepted, soloAccepted } = state.interviewConsents;
  const acceptedCount =
    Number(recordingAccepted) + Number(policyAccepted) + Number(soloAccepted);
  const allAccepted = acceptedCount === 3;

  const attemptsRemaining = Math.max(0, state.maxAttempts - state.attemptsUsed);

  return (
    <OnboardingFrame>
      <StepChip>{t('onboarding.interviewPrep.stepChip')}</StepChip>
      <OnboardingHeading
        lead={t('onboarding.interviewPrep.titleLead')}
        accent={t('onboarding.interviewPrep.titleAccent')}
      />
      <OnboardingSubheading>
        {t('onboarding.interviewPrep.subtitle', { track: t(primaryTrack.nameKey) })}
      </OnboardingSubheading>

      {/* Top 3 Stat Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-[16px] bg-gradient-to-br from-[#14377D] to-[#0B1B4D] px-5 py-4 text-white shadow-[var(--ob-shadow-card)]">
          <p className="text-[11px] uppercase tracking-wide text-white/70">
            {t('onboarding.interviewPrep.stats.timeLeftLabel')}
          </p>
          <p className="mt-1.5 text-[28px] font-extrabold leading-none">
            {INTERVIEW_WINDOW_DAYS}{' '}
            <span className="text-[15px] font-semibold">
              {t('onboarding.interviewPrep.stats.daysUnit')}
            </span>
          </p>
          <p className="mt-2 text-[11px] leading-4 text-white/70">
            {t('onboarding.interviewPrep.stats.timeLeftNote')}
          </p>
        </div>

        <OnboardingCard className="px-5 py-4">
          <p className="text-[11px] uppercase tracking-wide text-[var(--ob-slate-400)]">
            {t('onboarding.interviewPrep.stats.attemptsLabel')}
          </p>
          <p className="mt-1.5 text-[28px] font-extrabold leading-none text-[var(--ob-navy)]">
            {attemptsRemaining}{' '}
            <span className="text-[15px] font-semibold text-[var(--ob-slate-500)]">
              {t('onboarding.interviewPrep.stats.ofTotalLeft', { total: state.maxAttempts })}
            </span>
          </p>
          <p className="mt-2 text-[11px] leading-4 text-[var(--ob-slate-400)]">
            {t('onboarding.interviewPrep.stats.attemptRule')}
          </p>
        </OnboardingCard>

        <OnboardingCard className="px-5 py-4">
          <p className="text-[11px] uppercase tracking-wide text-[var(--ob-slate-400)]">
            {t('onboarding.interviewPrep.stats.durationLabel')}
          </p>
          <p className="mt-1.5 text-[28px] font-extrabold leading-none text-[var(--ob-navy)]">
            {INTERVIEW_DURATION_LABEL}{' '}
            <span className="text-[15px] font-semibold text-[var(--ob-slate-500)]">
              {t('onboarding.interviewPrep.stats.minutesUnit')}
            </span>
          </p>
          <p className="mt-2 text-[11px] leading-4 text-[var(--ob-slate-400)]">
            {t('onboarding.interviewPrep.stats.durationNote')}
          </p>
        </OnboardingCard>
      </div>

      {/* Checklist + How it works */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <OnboardingCard className="px-5 py-5">
          <h2 className="text-[15px] font-bold text-[var(--ob-navy)]">
            {t('onboarding.interviewPrep.beforeTitle')}
          </h2>
          <ul className="mt-3.5 space-y-2.5">
            {(['b1', 'b2', 'b3', 'b4'] as const).map((k) => (
              <li key={k} className="flex items-center gap-2.5 text-[12.5px] text-[#475569]">
                <Check
                  className="size-3.5 shrink-0 stroke-[2.6] text-[var(--ob-green-600)]"
                  aria-hidden="true"
                />
                <span>
                  {t(`onboarding.interviewPrep.before.${k}`, {
                    track: t(primaryTrack.nameKey),
                  })}
                </span>
              </li>
            ))}
          </ul>
        </OnboardingCard>

        <OnboardingCard className="px-5 py-5">
          <h2 className="text-[15px] font-bold text-[var(--ob-navy)]">
            {t('onboarding.interviewPrep.howTitle')}
          </h2>
          <ol className="mt-3.5 space-y-3">
            {(['h1', 'h2', 'h3'] as const).map((k, idx) => (
              <li key={k} className="flex items-start gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--ob-chip-blue)] text-[11px] font-bold text-[var(--ob-blue-700)]">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-[13px] font-bold text-[var(--ob-navy)]">
                    {t(`onboarding.interviewPrep.how.${k}.title`)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--ob-slate-500)]">
                    {t(`onboarding.interviewPrep.how.${k}.desc`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </OnboardingCard>
      </div>

      {/* Three Mandatory Consent Checkboxes (Never pre-checked) */}
      <OnboardingCard className="mt-5 px-5 py-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[15px] font-bold text-[var(--ob-navy)]">
            {t('onboarding.interviewPrep.confirmTitle')}
          </h2>
          <OnboardingChip tone={allAccepted ? 'green' : 'blue'}>
            {t('onboarding.interviewPrep.acceptedCount', { count: acceptedCount })}
          </OnboardingChip>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {/* Consent 1 */}
          <label
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 transition-colors',
              recordingAccepted
                ? 'border-[var(--ob-blue-700)] bg-[#EEF6FF]'
                : 'border-[var(--ob-border)] bg-white hover:border-[var(--ob-blue-700)]/40',
            )}
          >
            <input
              type="checkbox"
              checked={recordingAccepted}
              onChange={(e) => setInterviewConsents({ recordingAccepted: e.target.checked })}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={cn(
                'grid size-5 shrink-0 place-items-center rounded border',
                recordingAccepted
                  ? 'border-[var(--ob-blue-700)] bg-[var(--ob-blue-700)] text-white'
                  : 'border-[#CBD5E1] bg-white',
              )}
            >
              {recordingAccepted && <Check className="size-3.5 stroke-[3]" />}
            </span>
            <span className="text-[12.5px] leading-5 text-[#334155]">
              {t('onboarding.interviewPrep.consents.recording')}
            </span>
          </label>

          {/* Consent 2 */}
          <label
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 transition-colors',
              policyAccepted
                ? 'border-[var(--ob-blue-700)] bg-[#EEF6FF]'
                : 'border-[var(--ob-border)] bg-white hover:border-[var(--ob-blue-700)]/40',
            )}
          >
            <input
              type="checkbox"
              checked={policyAccepted}
              onChange={(e) => setInterviewConsents({ policyAccepted: e.target.checked })}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={cn(
                'grid size-5 shrink-0 place-items-center rounded border',
                policyAccepted
                  ? 'border-[var(--ob-blue-700)] bg-[var(--ob-blue-700)] text-white'
                  : 'border-[#CBD5E1] bg-white',
              )}
            >
              {policyAccepted && <Check className="size-3.5 stroke-[3]" />}
            </span>
            <span className="text-[12.5px] leading-5 text-[#334155]">
              <Trans
                i18nKey="onboarding.interviewPrep.consents.policyRich"
                components={{
                  privacy: (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setPolicyDialog('privacy');
                      }}
                      className="font-semibold text-[var(--ob-blue-700)] hover:underline"
                    />
                  ),
                  terms: (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setPolicyDialog('terms');
                      }}
                      className="font-semibold text-[var(--ob-blue-700)] hover:underline"
                    />
                  ),
                }}
              />
            </span>
          </label>

          {/* Consent 3 */}
          <label
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 transition-colors',
              soloAccepted
                ? 'border-[var(--ob-blue-700)] bg-[#EEF6FF]'
                : 'border-[var(--ob-border)] bg-white hover:border-[var(--ob-blue-700)]/40',
            )}
          >
            <input
              type="checkbox"
              checked={soloAccepted}
              onChange={(e) => setInterviewConsents({ soloAccepted: e.target.checked })}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={cn(
                'grid size-5 shrink-0 place-items-center rounded border',
                soloAccepted
                  ? 'border-[var(--ob-blue-700)] bg-[var(--ob-blue-700)] text-white'
                  : 'border-[#CBD5E1] bg-white',
              )}
            >
              {soloAccepted && <Check className="size-3.5 stroke-[3]" />}
            </span>
            <span className="text-[12.5px] leading-5 text-[#334155]">
              {t('onboarding.interviewPrep.consents.solo')}
            </span>
          </label>
        </div>
      </OnboardingCard>

      {/* Amber Connection Policy Banner */}
      <div className="mt-4 rounded-xl border border-[#FDE68A] bg-[var(--ob-amber-50)] px-4 py-3 text-[12px] leading-5 text-[var(--ob-amber-800)]">
        {t('onboarding.interviewPrep.connectionBanner')}
      </div>

      <OnboardingActions
        onBack={() => goToScreen('device-check')}
        nextLabel={t('onboarding.interviewPrep.agreeAndContinue')}
        onNext={() => goToScreen('ai-interview')}
        nextDisabled={!allAccepted}
        caption={allAccepted ? undefined : t('onboarding.interviewPrep.acceptAllCaption')}
      />

      {/* Policy Preview Dialog */}
      <Modal
        open={policyDialog !== null}
        onOpenChange={(open) => {
          if (!open) setPolicyDialog(null);
        }}
        title={t(
          policyDialog === 'privacy'
            ? 'onboarding.interviewPrep.policyModal.privacyTitle'
            : 'onboarding.interviewPrep.policyModal.termsTitle',
        )}
        closeLabel={t('onboarding.common.close')}
      >
        <p className="text-sm leading-6 text-[var(--ob-slate-500)]">
          {t(
            policyDialog === 'privacy'
              ? 'onboarding.interviewPrep.policyModal.privacyBody'
              : 'onboarding.interviewPrep.policyModal.termsBody',
          )}
        </p>
      </Modal>
    </OnboardingFrame>
  );
}
