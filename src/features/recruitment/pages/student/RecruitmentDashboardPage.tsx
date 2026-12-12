import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronRight,
  Eye,
  Sparkles,
  Star,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/app/routes';
import { useRecruitment } from '@/features/recruitment/context/RecruitmentContext';
import { PageHeader } from '@/features/recruitment/components/student/PageHeader';
import {
  ScoreRing,
  useLocalizedOpportunity,
} from '@/features/recruitment/components/student/RecruitmentVisuals';

const MATCH_PERCENT: Record<string, number> = {
  'novatech-frontend': 94,
  'designcraft-uiux': 98,
  'startupflow-product': 87,
  'cloudbase-react': 85,
};

const SHORT_POSTED: Record<string, string> = {
  'novatech-frontend': '2d ago',
  'designcraft-uiux': '3d ago',
  'startupflow-product': '1w ago',
  'cloudbase-react': '4d ago',
};

export function StudentRecruitmentDashboard() {
  const { t } = useTranslation();
  const { studentProfile, opportunitiesList } = useRecruitment();
  const { getField, getModeLabel, getTypeLabel } = useLocalizedOpportunity();

  const recommended = opportunitiesList.slice(0, 3);
  const journeySteps = [
    t('recruitment.studentScreens.dashboard.courses'),
    t('recruitment.studentScreens.dashboard.internship'),
    t('recruitment.studentScreens.dashboard.mentorship'),
    t('recruitment.studentScreens.dashboard.certification'),
    t('recruitment.studentScreens.dashboard.recruitment'),
  ];

  const recentActivity = [
    {
      id: 'activity-profile',
      title: t('recruitment.studentScreens.dashboard.activityProfileViewed'),
      time: t('recruitment.studentScreens.dashboard.twoHoursAgo'),
      to: ROUTES.recruitmentProfile,
      icon: <Eye className="size-4" aria-hidden="true" />,
      tone: 'bg-[#EEF3FC] text-[#1B47A0]',
    },
    {
      id: 'activity-opportunity',
      title: t('recruitment.studentScreens.dashboard.activityNewOpportunity'),
      time: t('recruitment.studentScreens.dashboard.fiveHoursAgo'),
      to: `${ROUTES.recruitmentOpportunities}/startupflow-product`,
      icon: <BriefcaseBusiness className="size-4" aria-hidden="true" />,
      tone: 'bg-[#E4F7FB] text-[#0891B2]',
    },
    {
      id: 'activity-interview',
      title: t('recruitment.studentScreens.dashboard.activityInterview'),
      time: t('recruitment.studentScreens.common.yesterday'),
      to: ROUTES.recruitmentInterview,
      icon: <CalendarDays className="size-4" aria-hidden="true" />,
      tone: 'bg-[#E6F7EF] text-[#15803D]',
    },
    {
      id: 'activity-certificate',
      title: t('recruitment.studentScreens.dashboard.activityCertificate'),
      time: t('recruitment.studentScreens.dashboard.threeDaysAgo'),
      to: ROUTES.recruitmentProfile,
      icon: <Award className="size-4" aria-hidden="true" />,
      tone: 'bg-[#FEF5E4] text-[#D97706]',
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title={t('recruitment.studentScreens.dashboard.title')}
        subtitle={t('recruitment.studentScreens.dashboard.subtitle')}
      />

      {/* Hero Visibility Banner */}
      <section
        aria-labelledby="recruitment-hero-heading"
        className="relative overflow-hidden rounded-[22px] border border-white/15 bg-[linear-gradient(125deg,rgba(14,42,102,0.92)_0%,rgba(28,74,168,0.84)_60%,rgba(44,104,214,0.78)_100%)] px-6 py-7 text-white shadow-[0_20px_44px_-20px_rgba(7,18,48,0.6)] sm:px-8 sm:py-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 overflow-hidden"
        >
          <div className="absolute -bottom-8 start-[-4%] h-14 w-[108%] rotate-[-1.2deg] rounded-[50%] bg-white/[0.06]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute end-[18%] top-1/2 hidden size-[240px] -translate-y-1/2 rounded-full border border-white/10 lg:block"
        >
          <div className="absolute inset-6 rounded-full border border-white/10" />
        </div>
        <Sparkles
          aria-hidden="true"
          className="pointer-events-none absolute end-[34%] top-6 size-5 text-[#FDE68A]/80"
        />
        <Sparkles
          aria-hidden="true"
          className="pointer-events-none absolute end-[26%] bottom-8 size-3.5 text-white/60"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1">
            <h2
              id="recruitment-hero-heading"
              className="max-w-[460px] text-[22px] font-bold leading-[1.25] tracking-[-0.01em] sm:text-[26px]"
            >
              {t('recruitment.studentScreens.dashboard.heroTitle')}
            </h2>
            <p className="mt-2.5 max-w-[480px] text-[13px] leading-5 text-[#C4D1EA]">
              {t('recruitment.studentScreens.dashboard.heroBody')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <ScoreRing
              score={studentProfile.score}
              label={t('recruitment.studentScreens.eligibility.score')}
              size={98}
              variant="hero"
            />
            <div className="flex min-w-[205px] flex-col gap-2.5">
              <Link
                to={ROUTES.recruitmentProfile}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-white px-5 text-center text-xs font-bold text-[#111B33] shadow-sm transition hover:bg-[#F3F6FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6]"
              >
                {t('recruitment.studentScreens.dashboard.viewProfile')}
              </Link>
              <Link
                to={ROUTES.recruitmentOpportunities}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-white/25 bg-white/12 px-5 text-center text-xs font-semibold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6]"
              >
                {t('recruitment.studentScreens.dashboard.browseOpportunities')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<Star className="size-4" aria-hidden="true" />}
          iconTone="bg-[#EEF3FC] text-[#1B47A0]"
          value={`${studentProfile.score}%`}
          title={t('recruitment.studentScreens.dashboard.compositeScore')}
          foot={t('recruitment.studentScreens.dashboard.monthlyIncrease')}
          footTone="text-[#111B33]"
        />
        <StatCard
          icon={<Eye className="size-4" aria-hidden="true" />}
          iconTone="bg-[#E6F7EF] text-[#15803D]"
          value={t('recruitment.studentScreens.dashboard.visible')}
          title={t('recruitment.studentScreens.dashboard.talentDirectory')}
          foot={t('recruitment.studentScreens.dashboard.activeSince')}
          footTone="text-[#109368]"
        />
        <StatCard
          icon={<Award className="size-4" aria-hidden="true" />}
          iconTone="bg-[#FEF5E4] text-[#D97706]"
          value={t('recruitment.studentScreens.dashboard.certificatesEarned')}
          title={t('recruitment.studentScreens.dashboard.certificates')}
          foot={t('recruitment.studentScreens.dashboard.certificateNames')}
          footTone="text-[#D97706]"
        />
        <StatCard
          icon={<BriefcaseBusiness className="size-4" aria-hidden="true" />}
          iconTone="bg-[#E4F7FB] text-[#0891B2]"
          value={t('recruitment.studentScreens.dashboard.openOpportunities')}
          title={t('recruitment.studentScreens.dashboard.opportunities')}
          foot={t('recruitment.studentScreens.dashboard.newThisWeek')}
          footTone="text-[#0891B2]"
        />
      </div>

      {/* Journey Stepper */}
      <section className="rounded-[20px] bg-white p-5 shadow-[0_12px_30px_-16px_rgba(10,28,70,0.3)] sm:px-7 sm:py-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[15px] font-bold text-[#111B33]">
            {t('recruitment.studentScreens.dashboard.journey')}
          </h2>
          <span className="rounded-full border border-[#E3E9F4] bg-[#F8FAFF] px-3 py-1 text-[11px] font-semibold text-[#111B33]">
            {t('recruitment.studentScreens.dashboard.stepCounter', {
              current: 5,
              total: 5,
              defaultValue: 'Step 5 of 5',
            })}
          </span>
        </div>

        <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-5">
          <div
            aria-hidden="true"
            className="absolute start-[10%] end-[10%] top-[18px] hidden h-[2.5px] bg-[#16367A] sm:block"
          />
          {journeySteps.map((step, index) => {
            const isCurrent = index === journeySteps.length - 1;
            return (
              <div
                key={step}
                className="relative z-10 flex flex-col items-center gap-2 text-center"
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-full text-xs font-bold text-white ring-4 ring-white ${
                    isCurrent ? 'bg-[#0D2455]' : 'bg-[#254F9E]'
                  }`}
                >
                  {isCurrent ? '5' : <Check className="size-4 stroke-[2.5]" aria-hidden="true" />}
                </span>
                <span className="text-[11px] font-semibold text-[#111B33]">{step}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom 2-Column Area */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.65fr_1fr]">
        {/* Recommended Opportunities */}
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-bold text-white">
              {t('recruitment.studentScreens.dashboard.recommended')}
            </h2>
            <Link
              to={ROUTES.recruitmentOpportunities}
              className="text-xs font-semibold text-white/90 transition hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6]"
            >
              {t('recruitment.studentScreens.dashboard.viewAll')}
            </Link>
          </div>

          <div className="space-y-3">
            {recommended.map((item) => {
              const match = MATCH_PERCENT[item.id] ?? 90;
              const postedShort = SHORT_POSTED[item.id] ?? item.posted;
              const location = getField(item.id, 'location', item.location);
              const shortLocation = location.split(',')[0] ?? location;

              return (
                <article
                  key={item.id}
                  className="rounded-[20px] bg-white p-5 shadow-[0_12px_30px_-16px_rgba(10,28,70,0.28)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3.5">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                        style={{ backgroundColor: item.id === 'novatech-frontend' ? '#0D2455' : item.color }}
                      >
                        {item.company[0]}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[15px] font-bold text-[#111B33]">{item.title}</h3>
                        <p className="mt-0.5 text-xs text-[#6B7A94]">
                          {item.company} · {item.mode === 'Remote' ? getModeLabel(item.mode) : shortLocation}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[11px] font-semibold text-[#15803D]">
                      {t('recruitment.studentScreens.dashboard.matchPercent', {
                        percent: match,
                        defaultValue: '{{percent}}% match',
                      })}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 ps-[54px]">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-md bg-[#EEF3FC] px-2.5 py-1 text-[11px] font-semibold text-[#111B33]">
                        {getTypeLabel(item.type)}
                      </span>
                      <span className="rounded-md bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-medium text-[#46536B]">
                        {getModeLabel(item.mode)}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#7C8AA3]">{postedShort}</span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 ps-[54px]">
                    <div className="flex flex-wrap gap-1.5">
                      {item.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-[#EEF3FC] px-2.5 py-1 text-[11px] font-medium text-[#46536B]"
                        >
                          {skill === 'Tailwind CSS' ? 'Tailwind' : skill}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={`${ROUTES.recruitmentOpportunities}/${item.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#111B33] transition hover:text-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                    >
                      {t('recruitment.studentScreens.opportunities.viewOpportunity')}
                      <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Recent Activity + Quick Actions */}
        <div className="space-y-4">
          <div>
            <h2 className="mb-3 text-[15px] font-bold text-white">
              {t('recruitment.studentScreens.dashboard.recentActivity')}
            </h2>
            <div className="divide-y divide-[#EDF0F5] rounded-[20px] bg-white p-4 shadow-[0_12px_30px_-16px_rgba(10,28,70,0.28)]">
              {recentActivity.map((entry) => (
                <Link
                  key={entry.id}
                  to={entry.to}
                  className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 transition hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${entry.tone}`}
                  >
                    {entry.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold leading-4 text-[#111B33]">{entry.title}</p>
                    <p className="mt-1 text-[11px] text-[#7C8AA3]">{entry.time}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <section className="rounded-[20px] bg-white p-4 shadow-[0_12px_30px_-16px_rgba(10,28,70,0.28)]">
            <h2 className="mb-3 text-[15px] font-bold text-[#111B33]">
              {t('recruitment.studentScreens.dashboard.quickActions')}
            </h2>
            <div className="space-y-2">
              <QuickActionRow
                to={ROUTES.recruitmentEligibility}
                icon={<Star className="size-3.5" aria-hidden="true" />}
                label={t('recruitment.studentScreens.dashboard.checkEligibility')}
              />
              <QuickActionRow
                to={ROUTES.recruitmentApplications}
                icon={<BriefcaseBusiness className="size-3.5" aria-hidden="true" />}
                label={t('recruitment.studentScreens.dashboard.viewApplications')}
              />
              <QuickActionRow
                to={ROUTES.recruitmentProfile}
                icon={<Eye className="size-3.5" aria-hidden="true" />}
                label={t('recruitment.studentScreens.dashboard.updateProfile')}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  iconTone,
  value,
  title,
  foot,
  footTone,
}: {
  icon: React.ReactNode;
  iconTone: string;
  value: string;
  title: string;
  foot: string;
  footTone: string;
}) {
  return (
    <div className="rounded-[20px] bg-white p-5 shadow-[0_12px_30px_-16px_rgba(10,28,70,0.28)]">
      <span className={`flex size-9 items-center justify-center rounded-xl ${iconTone}`}>
        {icon}
      </span>
      <p className="mt-4 text-[22px] font-bold leading-tight text-[#111B33]">{value}</p>
      <p className="mt-0.5 text-xs font-medium text-[#6B7A94]">{title}</p>
      <p className={`mt-2 text-[11px] font-semibold ${footTone}`}>{foot}</p>
    </div>
  );
}

function QuickActionRow({
  to,
  icon,
  label,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      to={to}
      className="flex min-h-[38px] items-center justify-between gap-2 rounded-xl bg-[#EEF3FC] px-3 text-xs font-semibold text-[#111B33] transition hover:bg-[#E1EAF9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
    >
      <span className="flex items-center gap-2.5 truncate">
        <span className="text-[#46536B]">{icon}</span>
        <span className="truncate">{label}</span>
      </span>
      <ChevronRight className="size-3.5 shrink-0 text-[#6B7A94] rtl:rotate-180" aria-hidden="true" />
    </Link>
  );
}
