import { ArrowLeft, CalendarDays, Check, CircleAlert, Info } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/app/routes';
import {
  useRecruitment,
  type ApplicationOutcomePreview,
} from '@/features/recruitment/context/RecruitmentContext';
import { PageHeader } from '@/features/recruitment/components/student/PageHeader';
import { SpotlightIllustrationCard } from '@/features/recruitment/components/student/RecruitmentVisuals';
import {
  RECRUITMENT_NAVY_BUTTON,
  RECRUITMENT_PRIMARY_BUTTON,
  RECRUITMENT_SECONDARY_BUTTON,
  RECRUITMENT_SHELL_CARD,
} from '@/features/recruitment/components/student/ui';

const STAGES = [
  { id: 'applied', labelKey: 'recruitment.application.stages.applied' },
  { id: 'profile-viewed', labelKey: 'recruitment.application.stages.profile-viewed' },
  { id: 'interview', labelKey: 'recruitment.application.stages.interview' },
  { id: 'employer-decision', labelKey: 'recruitment.application.stages.employer-decision' },
  { id: 'agreement', labelKey: 'recruitment.application.stages.agreement' },
  { id: 'completed', labelKey: 'recruitment.application.stages.completed' },
] as const;

export function StudentRecruitmentApplicationDetails() {
  const { t } = useTranslation();
  const { applicationId } = useParams();
  const { applications, setApplicationOutcome, agreementSigned } = useRecruitment();

  const application =
    applications.find((app) => app.id === applicationId || app.opportunityId === applicationId) ??
    applications[0];

  if (!application) {
    return (
      <div className={`${RECRUITMENT_SHELL_CARD} mt-4 py-14 text-center`}>
        <h1 className="text-lg font-bold text-[#111B33]">
          {t('recruitment.common.notFoundTitle')}
        </h1>
        <Link to={ROUTES.recruitmentApplications} className={`${RECRUITMENT_SECONDARY_BUTTON} mt-4`}>
          {t('recruitment.application.actions.applications')}
        </Link>
      </div>
    );
  }

  const effectiveOutcome: ApplicationOutcomePreview =
    application.status === 'Declined'
      ? 'declined'
      : application.outcome;
  const isDecisionOutcome = effectiveOutcome !== 'interview';

  const outcomeConfig = {
    interview: {
      badge: t('recruitment.studentScreens.applicationDetails.interview'),
      badgeClass: 'bg-[#E0EAFF] text-[#1B47A0]',
      heading: application.title,
      calloutBg: 'border-[#B9CDEE] bg-[#EEF4FF]',
      calloutIconBg: 'bg-[#1B47A0] text-white',
      calloutIcon: <CalendarDays className="size-4" aria-hidden="true" />,
      calloutTitle: t('recruitment.studentScreens.applicationDetails.currentStatus'),
      calloutBody: t('recruitment.studentScreens.applicationDetails.interviewConfirmed'),
      nextText: t('recruitment.studentScreens.interview.confirmedBody'),
      actionLabel: t('recruitment.studentScreens.applicationDetails.interviewDetails'),
      actionTo: ROUTES.recruitmentInterview,
      completedStages: application.completedStages,
    },
    selected: {
      badge: t('recruitment.application.badge.selected'),
      badgeClass: 'bg-[#DCFCE7] text-[#15803D]',
      heading: t('recruitment.application.title.selected'),
      calloutBg: 'border-[#BBF7D0] bg-[#F0FDF4]',
      calloutIconBg: 'bg-[#16A34A] text-white',
      calloutIcon: <Check className="size-4" aria-hidden="true" />,
      calloutTitle: t('recruitment.application.title.selected'),
      calloutBody: t('recruitment.application.message.selected', { company: application.company }),
      nextText: agreementSigned
        ? t('recruitment.studentScreens.completion.body')
        : t('recruitment.application.next.selected'),
      actionLabel: agreementSigned
        ? t('recruitment.studentScreens.agreementScreen.continue')
        : t('recruitment.application.actions.agreement'),
      actionTo: agreementSigned
        ? ROUTES.recruitmentCompletion
        : `${ROUTES.recruitmentAgreements}?status=waiting-employer`,
      completedStages: agreementSigned ? 6 : 4,
    },
    declined: {
      badge: t('recruitment.application.badge.declined'),
      badgeClass: 'bg-[#FEE2E2] text-[#DC2626]',
      heading: t('recruitment.application.title.declined'),
      calloutBg: 'border-[#FECACA] bg-[#FEF2F2]',
      calloutIconBg: 'bg-[#DC2626] text-white',
      calloutIcon: <CircleAlert className="size-4" aria-hidden="true" />,
      calloutTitle: t('recruitment.application.title.declined'),
      calloutBody: t('recruitment.application.message.declined', { company: application.company }),
      nextText: t('recruitment.application.next.declined'),
      actionLabel: t('recruitment.application.actions.applications'),
      actionTo: ROUTES.recruitmentApplications,
      completedStages: 4,
    },
    not_selected: {
      badge: t('recruitment.application.badge.not-selected'),
      badgeClass: 'bg-[#F1F5F9] text-[#46536B]',
      heading: t('recruitment.application.title.not-selected'),
      calloutBg: 'border-[#DCE3F0] bg-[#F8FAFC]',
      calloutIconBg: 'bg-[#6B7A94] text-white',
      calloutIcon: <Info className="size-4" aria-hidden="true" />,
      calloutTitle: t('recruitment.application.title.not-selected'),
      calloutBody: t('recruitment.application.message.not-selected'),
      nextText: t('recruitment.application.next.not-selected'),
      actionLabel: t('recruitment.application.actions.opportunities'),
      actionTo: ROUTES.recruitmentOpportunities,
      completedStages: 4,
    },
  }[effectiveOutcome];

  const previewStates: ReadonlyArray<{ id: ApplicationOutcomePreview; label: string }> = [
    { id: 'interview', label: t('recruitment.studentScreens.applicationDetails.interview') },
    { id: 'selected', label: t('recruitment.application.badge.selected') },
    { id: 'declined', label: t('recruitment.application.badge.declined') },
    { id: 'not_selected', label: t('recruitment.application.badge.not-selected') },
  ];

  return (
    <div className="space-y-4">
      <Link
        to={ROUTES.recruitmentApplications}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6]"
      >
        <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden="true" />
        {t('recruitment.studentScreens.applicationDetails.back')}
      </Link>

      <PageHeader
        eyebrow={isDecisionOutcome ? t('recruitment.eligibility.sectionLabel') : undefined}
        title={outcomeConfig.heading}
        subtitle={t('recruitment.application.subtitle')}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Preview application state"
              className="flex flex-wrap items-center rounded-full border border-white/20 bg-white/10 p-1 text-[11px] font-semibold"
            >
              {previewStates.map((st) => {
                const active = effectiveOutcome === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setApplicationOutcome(application.id, st.id)}
                    className={`rounded-full px-3 py-1 transition ${
                      active
                        ? 'bg-white text-[#0D2455] shadow-xs'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
            <span
              className={`inline-flex min-h-[28px] items-center justify-center rounded-full px-3.5 text-xs font-bold ${outcomeConfig.badgeClass}`}
            >
              {outcomeConfig.badge}
            </span>
          </div>
        }
      />

      <div
        className={`${RECRUITMENT_SHELL_CARD} ${
          isDecisionOutcome ? 'space-y-4' : 'grid grid-cols-1 gap-4 lg:grid-cols-2'
        }`}
      >
        <div className={isDecisionOutcome ? 'contents' : 'space-y-4'}>
        {/* Opportunity Summary Card */}
        <section className="flex flex-col gap-4 rounded-[20px] border border-[#EDF0F5] bg-white p-5 sm:flex-row sm:items-center">
          <div
            className="flex size-12 shrink-0 items-center justify-center rounded-xl text-base font-bold text-white shadow-sm"
            style={{ backgroundColor: application.color }}
          >
            {application.initials}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold text-[#111B33]">{application.title}</h2>
            <p className="mt-0.5 text-xs text-[#6B7A94]">
              {application.company} · {application.location}
            </p>
            <p className="mt-1 text-xs text-[#6B7A94]">
              {application.employmentType} · {application.workMode} · {application.duration} · starts{' '}
              {application.startDate}
            </p>
          </div>
        </section>

        {/* Outcome Callout */}
        <section
          className={`flex items-start gap-3.5 rounded-[20px] border p-5 ${outcomeConfig.calloutBg}`}
        >
          <span
            className={`flex size-8 shrink-0 items-center justify-center rounded-full ${outcomeConfig.calloutIconBg}`}
          >
            {outcomeConfig.calloutIcon}
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-[#111B33]">{outcomeConfig.calloutTitle}</h2>
            <p className="mt-1 text-xs leading-5 text-[#46536B]">{outcomeConfig.calloutBody}</p>
          </div>
        </section>

        {!isDecisionOutcome ? (
          <SpotlightIllustrationCard icon="calendar" className="min-h-[210px]" />
        ) : null}
        </div>

        {/* 6-Stage Application Timeline */}
        <section className={`flex flex-col rounded-[20px] border border-[#EDF0F5] bg-white p-5 sm:p-6 ${isDecisionOutcome ? '' : 'lg:row-span-2'}`}>
          <h2 className="text-[15px] font-bold text-[#111B33]">
            {t('recruitment.application.timelineTitle')}
          </h2>

          {isDecisionOutcome ? (
            <div className="mt-6 overflow-x-auto pb-2">
              <div className="flex min-w-[620px] items-center justify-between">
                {STAGES.map((stage, index) => {
                  const stepNumber = index + 1;
                  const isCompleted = stepNumber < outcomeConfig.completedStages;
                  const isCurrent = stepNumber === outcomeConfig.completedStages;
                  return (
                    <div key={stage.id} className="contents">
                      <div className="flex flex-col items-center text-center">
                        <span className={`flex size-8 items-center justify-center rounded-full text-xs font-bold ${isCompleted || isCurrent ? 'bg-[#1B47A0] text-white' : 'border border-[#DCE3F0] bg-white text-[#8A9BB8]'}`}>
                          {isCompleted ? <Check className="size-3.5" aria-hidden="true" /> : stepNumber}
                        </span>
                        <span className={`mt-2 text-[10px] font-medium ${isCompleted || isCurrent ? 'text-[#1B47A0]' : 'text-[#8A9BB8]'}`}>
                          {t(stage.labelKey)}
                        </span>
                      </div>
                      {index < STAGES.length - 1 ? (
                        <div className={`mx-1 h-0.5 flex-1 ${stepNumber < outcomeConfig.completedStages ? 'bg-[#1B47A0]' : 'bg-[#E2E8F0]'}`} />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
          <div className="mt-5 flex-1 space-y-0.5">
              {STAGES.map((stage, index) => {
                const stepNumber = index + 1;
                const isCompleted = stepNumber < outcomeConfig.completedStages;
                const isCurrent = stepNumber === outcomeConfig.completedStages;
                return (
                  <div key={stage.id} className="flex min-h-[67px] items-start gap-4">
                    <div className="flex w-8 shrink-0 flex-col items-center">
                      <span
                        className={`flex size-8 items-center justify-center rounded-full text-xs font-bold shadow-xs ${
                          isCompleted
                            ? 'bg-[#1B47A0] text-white'
                            : isCurrent
                              ? 'bg-[#0D2455] text-white ring-4 ring-[#E0EAFF]'
                              : 'border border-[#CBD5E1] bg-white text-[#94A3B8]'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="size-3.5 stroke-[2.5]" aria-hidden="true" />
                        ) : (
                          stepNumber
                        )}
                      </span>
                      {index < STAGES.length - 1 ? <span className="my-1 min-h-7 w-0.5 flex-1 bg-[#DCE6F6]" /> : null}
                    </div>
                    <div className="min-w-0 pt-0.5">
                      <p className={`text-xs font-bold ${isCompleted || isCurrent ? 'text-[#111B33]' : 'text-[#6B7A94]'}`}>
                        {t(stage.labelKey)}
                        {isCurrent ? <span className="ms-2 rounded-full bg-[#EEF3FC] px-2 py-0.5 text-[10px] text-[#1B47A0]">Current</span> : null}
                      </p>
                      {isCurrent ? <p className="mt-1 text-[11px] text-[#46536B]">{outcomeConfig.calloutBody}</p> : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        {/* Next Steps Card */}
          <div className={`mt-4 flex flex-col gap-4 border-t border-[#EDF0F5] pt-4 sm:flex-row sm:items-center sm:justify-between ${isDecisionOutcome ? '' : ''}`}>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-bold text-[#111B33]">{t('recruitment.application.nextTitle')}</h3>
              <p className="mt-1 text-xs text-[#6B7A94]">{outcomeConfig.nextText}</p>
            </div>
            {effectiveOutcome === 'selected' ? (
              <Link to={outcomeConfig.actionTo} className={RECRUITMENT_PRIMARY_BUTTON}>
                {outcomeConfig.actionLabel}
              </Link>
            ) : (
              <Link to={outcomeConfig.actionTo} className={RECRUITMENT_NAVY_BUTTON}>
                {outcomeConfig.actionLabel}
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
