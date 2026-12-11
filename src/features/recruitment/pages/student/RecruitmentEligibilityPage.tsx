import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/app/routes';
import { useRecruitment } from '@/features/recruitment/context/RecruitmentContext';
import { PageHeader } from '@/features/recruitment/components/student/PageHeader';
import { ScoreRing } from '@/features/recruitment/components/student/RecruitmentVisuals';
import {
  RECRUITMENT_NAVY_BUTTON,
  RECRUITMENT_SECONDARY_BUTTON,
  RECRUITMENT_SHELL_CARD,
} from '@/features/recruitment/components/student/ui';

const CATEGORY_ICONS = [
  <Code2 className="size-3.5" aria-hidden="true" />,
  <BookOpen className="size-3.5" aria-hidden="true" />,
  <BookOpen className="size-3.5" aria-hidden="true" />,
  <Users className="size-3.5" aria-hidden="true" />,
];

const INELIGIBLE_SAMPLE_SCORES = [78, 72, 74, 72];

export function StudentRecruitmentEligibility() {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage?.startsWith('ar') ? 'ar' : 'en';
  const { studentProfile, scoreBreakdown } = useRecruitment();
  const [previewIneligible, setPreviewIneligible] = useState(false);

  const threshold = 80;
  const activeScore = previewIneligible ? 74 : studentProfile.score;
  const isEligible = activeScore >= threshold;
  const delta = Math.abs(activeScore - threshold);

  if (previewIneligible) {
    return (
      <div className="space-y-4">
        <PageHeader
          eyebrow={t('recruitment.eligibility.sectionLabel')}
          title={t('recruitment.eligibility.title')}
          subtitle={t('recruitment.eligibility.subtitle')}
          action={(
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => setPreviewIneligible(false)} className="rounded-full border border-white/30 bg-white/10 px-3 py-2 text-[11px] font-semibold text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6]">
                {t('recruitment.studentScreens.eligibility.previewEligible')}
              </button>
              <span className="rounded-full bg-[#FEE2E2] px-3 py-1.5 text-[11px] font-bold text-[#B42318]">
                {t('recruitment.eligibility.statusNotEligible')}
              </span>
            </div>
          )}
        />

        <section className="rounded-[18px] border border-[#E4EAF4] bg-white p-5 shadow-[0_12px_30px_-22px_rgba(9,25,62,0.4)] sm:p-7">
          <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
            <ScoreRing score={74} label={t('recruitment.eligibility.sampleScore')} size={142} tone="warning" />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B47A0]">
                {t('recruitment.eligibility.eyebrow', { name: studentProfile.name })}
              </p>
              <h2 className="mt-2 text-lg font-bold leading-snug text-[#111B33] sm:text-[20px]">
                {t('recruitment.eligibility.belowTitle', { points: 6 })}
              </h2>
              <p className="mt-2 text-xs leading-5 text-[#6B7A94]">{t('recruitment.eligibility.body', { threshold })}</p>
              <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#E7ECF5]">
                <div className="h-full rounded-full bg-[linear-gradient(90deg,#5385D4_0%,#D84C69_100%)]" style={{ width: '74%' }} />
              </div>
              <div className="mt-2 flex justify-between gap-3 text-[10px] text-[#7B8CA8]">
                <span>{t('recruitment.eligibility.sampleValue', { score: 74 })}</span>
                <span>{t('recruitment.eligibility.thresholdValue', { threshold })}</span>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            { num: '01', key: 'courses' },
            { num: '02', key: 'performance' },
            { num: '03', key: 'mentor' },
          ].map((item) => (
            <section key={item.key} className="rounded-[18px] border border-[#E4EAF4] bg-white p-5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#EEF3FC] text-[11px] font-bold text-[#1B47A0]">{item.num}</span>
              <h3 className="mt-3 text-sm font-bold text-[#111B33]">{t(`recruitment.eligibility.reasons.${item.key}.title`)}</h3>
              <p className="mt-1.5 text-xs leading-5 text-[#6B7A94]">{t(`recruitment.eligibility.reasons.${item.key}.body`)}</p>
            </section>
          ))}
        </div>

        <section className="flex flex-col gap-4 rounded-[18px] border border-[#E4EAF4] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-[#111B33]">{t('recruitment.eligibility.nextTitle')}</h2>
            <p className="mt-1 text-xs leading-5 text-[#6B7A94]">{t('recruitment.eligibility.nextBody')}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link to={ROUTES.recruitmentTalentDirectory} className={RECRUITMENT_NAVY_BUTTON}>{t('recruitment.eligibility.actions.consent')}</Link>
            <Link to={ROUTES.recruitment} className={RECRUITMENT_SECONDARY_BUTTON}>{t('recruitment.eligibility.actions.dashboard')}</Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={t('recruitment.eligibility.title')}
        subtitle={t('recruitment.eligibility.subtitle')}
        action={
          <button
            type="button"
            onClick={() => setPreviewIneligible((prev) => !prev)}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-[#111B33] shadow-sm transition hover:bg-[#EEF3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6]"
          >
            {previewIneligible
              ? t('recruitment.studentScreens.eligibility.previewEligible')
              : t('recruitment.studentScreens.eligibility.previewIneligible')}
            <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          </button>
        }
      />

      <div className={`${RECRUITMENT_SHELL_CARD} space-y-5`}>
        {/* Hero Status Card */}
        <section className="relative overflow-hidden rounded-[20px] border border-[#EDF0F5] bg-white p-5 sm:p-7">
          {/* Decorative concentric arcs on the right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-16 top-1/2 hidden size-[280px] -translate-y-1/2 rounded-full bg-[#EEF4FF]/70 lg:block"
          >
            <div className="absolute inset-8 rounded-full border border-[#D4E1F7]" />
            <div className="absolute inset-16 rounded-full border border-[#D4E1F7]" />
            <span className="absolute start-16 top-10 size-1.5 rounded-full bg-[#10B981]" />
            <span className="absolute start-1/2 top-1/2 size-2.5 rounded-full bg-[#06B6D4]" />
            <span className="absolute bottom-14 start-10 size-1.5 rounded-full bg-[#94A3B8]" />
          </div>

          <div className="relative z-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-8">
            <ScoreRing
              score={activeScore}
              label={
                previewIneligible
                  ? t('recruitment.eligibility.sampleScore')
                  : t('recruitment.studentScreens.eligibility.compositeScore')
              }
              size={112}
              variant="light-card"
              tone={isEligible ? 'blue' : 'warning'}
            />

            <div className="min-w-0 flex-1">
              {isEligible ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-semibold text-[#15803D]">
                  <Check className="size-3" aria-hidden="true" />
                  {t('recruitment.studentScreens.eligibility.eligible')}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEE2E2] px-3 py-1 text-[11px] font-semibold text-[#DC2626]">
                  {t('recruitment.studentScreens.eligibility.notEligible')}
                </span>
              )}

              <h2 className="mt-3 text-[20px] font-bold leading-snug text-[#111B33] sm:text-[22px]">
                {isEligible
                  ? t('recruitment.studentScreens.eligibility.visibleTitle')
                  : t('recruitment.studentScreens.eligibility.needsProgress')}
              </h2>

              <p className="mt-1.5 text-xs font-medium text-[#46536B]">
                {t('recruitment.studentScreens.eligibility.score')}:{' '}
                <strong className="font-bold text-[#111B33]">{activeScore}%</strong> ·{' '}
                {t('recruitment.studentScreens.eligibility.required')}:{' '}
                <strong className="font-bold text-[#111B33]">{threshold}%</strong> ·{' '}
                <span className={`font-bold ${isEligible ? 'text-[#15803D]' : 'text-[#D97706]'}`}>
                  {isEligible
                    ? t('recruitment.studentScreens.eligibility.exceededBy', { points: delta })
                    : t('recruitment.studentScreens.eligibility.pointsToGo', { points: delta })}
                </span>
              </p>

              <p className="mt-2.5 max-w-[480px] text-xs leading-5 text-[#6B7A94]">
                {isEligible
                  ? t('recruitment.studentScreens.eligibility.eligibleBody')
                  : t('recruitment.studentScreens.eligibility.ineligibleBody')}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {isEligible ? (
                  <>
                    <Link to={ROUTES.recruitmentProfile} className={RECRUITMENT_NAVY_BUTTON}>
                      {t('recruitment.studentScreens.eligibility.viewProfile')}
                    </Link>
                    <Link
                      to={ROUTES.recruitmentOpportunities}
                      className={RECRUITMENT_SECONDARY_BUTTON}
                    >
                      {t('recruitment.studentScreens.eligibility.browseOpportunities')}
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to={ROUTES.recruitmentTalentDirectory} className={RECRUITMENT_NAVY_BUTTON}>
                      {t('recruitment.eligibility.actions.consent')}
                    </Link>
                    <Link to={ROUTES.recruitment} className={RECRUITMENT_SECONDARY_BUTTON}>
                      {t('recruitment.eligibility.actions.dashboard')}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Actionable recommendations shown in the not-eligible preview */}
        {!isEligible ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { num: '01', key: 'courses' },
              { num: '02', key: 'performance' },
              { num: '03', key: 'mentor' },
            ].map((item) => (
              <div
                key={item.key}
                className="rounded-[18px] border border-[#EDF0F5] bg-[#F8FAFF] p-5"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#E0EAFF] text-xs font-bold text-[#1B47A0]">
                  {item.num}
                </span>
                <h3 className="mt-3 text-sm font-bold text-[#111B33]">
                  {t(`recruitment.eligibility.reasons.${item.key}.title`)}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-[#6B7A94]">
                  {t(`recruitment.eligibility.reasons.${item.key}.body`)}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {/* Score Breakdown + Summary Side Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.8fr_1fr]">
          <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5 sm:p-6">
            <h2 className="mb-5 text-[15px] font-bold text-[#111B33]">
              {t('recruitment.studentScreens.eligibility.scoreBreakdown')}
            </h2>

            <div className="space-y-4">
              {scoreBreakdown.map((category, index) => {
                const value = previewIneligible
                  ? (INELIGIBLE_SAMPLE_SCORES[index] ?? 74)
                  : category.score;
                return (
                  <div key={category.label.en}>
                    <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-2.5 font-semibold text-[#111B33]">
                        <span className="flex size-6 items-center justify-center rounded-md bg-[#EEF3FC] text-[#46536B]">
                          {CATEGORY_ICONS[index]}
                        </span>
                        {category.label[locale]}
                      </span>
                      <span className="font-bold text-[#111B33]">{value}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#E9F0FB]">
                      <div
                        className={`h-full rounded-full transition-[width] duration-300 ${
                          isEligible
                            ? 'bg-[linear-gradient(90deg,#1B47A0_0%,#5C86CF_100%)]'
                            : 'bg-[linear-gradient(90deg,#D97706_0%,#F59E0B_100%)]'
                        }`}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EDF0F5] pt-4">
              <span className="text-xs font-bold text-[#111B33]">
                {t('recruitment.studentScreens.eligibility.compositeScore')}
              </span>
              <span className="text-base font-bold text-[#111B33]">{activeScore}%</span>
            </div>
          </section>

          <div className="flex flex-col gap-4">
            <section className="flex flex-1 flex-col items-center justify-center rounded-[20px] border border-[#EDF0F5] bg-white p-5 text-center">
              <p className="text-xs font-medium text-[#6B7A94]">
                {t('recruitment.studentScreens.eligibility.yourScore')}
              </p>
              <p className="mt-1.5 text-[30px] font-bold leading-none text-[#0D2455]">
                {activeScore}%
              </p>
              <p
                className={`mt-2 inline-flex items-center gap-1 text-[11px] font-semibold ${
                  isEligible ? 'text-[#15803D]' : 'text-[#D97706]'
                }`}
              >
                <TrendingUp className="size-3.5" aria-hidden="true" />
                {isEligible
                  ? t('recruitment.studentScreens.eligibility.monthlyIncrease')
                  : t('recruitment.eligibility.sampleScore')}
              </p>
            </section>

            <section className="flex flex-1 flex-col items-center justify-center rounded-[20px] border border-[#EDF0F5] bg-white p-5 text-center">
              <p className="text-xs font-medium text-[#6B7A94]">
                {t('recruitment.studentScreens.eligibility.requiredScore')}
              </p>
              <p className="mt-1.5 text-[30px] font-bold leading-none text-[#0D2455]">
                {threshold}%
              </p>
              <p
                className={`mt-2 text-[11px] font-semibold ${
                  isEligible ? 'text-[#15803D]' : 'text-[#D97706]'
                }`}
              >
                {isEligible
                  ? t('recruitment.studentScreens.eligibility.exceeded')
                  : t('recruitment.studentScreens.eligibility.remaining', { points: delta })}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
