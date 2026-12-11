import { useMemo, useState } from 'react';
import { ArrowRight, Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES, recruitmentApplicationPath } from '@/app/routes';
import {
  useRecruitment,
  type ApplicationStatus,
} from '@/features/recruitment/context/RecruitmentContext';
import { PageHeader } from '@/features/recruitment/components/student/PageHeader';
import { SpotlightIllustrationCard } from '@/features/recruitment/components/student/RecruitmentVisuals';
import {
  RECRUITMENT_NAVY_BUTTON,
  RECRUITMENT_SHELL_CARD,
} from '@/features/recruitment/components/student/ui';

type ApplicationFilter = 'All' | 'Active' | 'Interview' | 'Completed' | 'Declined';

const FILTERS: ReadonlyArray<ApplicationFilter> = [
  'All',
  'Active',
  'Interview',
  'Completed',
  'Declined',
];

const STATUS_BADGE_STYLES: Record<ApplicationStatus, string> = {
  'Interview Scheduled': 'bg-[#E0EAFF] text-[#1B47A0]',
  'Profile Viewed': 'bg-[#FEF3C7] text-[#B45309]',
  Applied: 'bg-[#EEF3FC] text-[#46536B]',
  Completed: 'bg-[#DCFCE7] text-[#15803D]',
  Declined: 'bg-[#FEE2E2] text-[#DC2626]',
};

const STATUS_TRANSLATION_KEY: Record<ApplicationStatus, string> = {
  'Interview Scheduled': 'recruitment.studentScreens.applications.statusInterviewScheduled',
  'Profile Viewed': 'recruitment.studentScreens.applications.statusProfileViewed',
  Applied: 'recruitment.studentScreens.applications.statusApplied',
  Completed: 'recruitment.studentScreens.applications.completed',
  Declined: 'recruitment.studentScreens.applications.declined',
};

export function StudentRecruitmentApplications() {
  const { t } = useTranslation();
  const { applications, searchQuery, setSearchQuery } = useRecruitment();
  const [filter, setFilter] = useState<ApplicationFilter>('All');

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const visible = useMemo(
    () =>
      applications.filter((app) => {
        const matchesFilter =
          filter === 'All' ||
          (filter === 'Active' && app.status !== 'Declined' && app.status !== 'Completed') ||
          (filter === 'Interview' && app.status === 'Interview Scheduled') ||
          (filter === 'Completed' && app.status === 'Completed') ||
          (filter === 'Declined' && app.status === 'Declined');
        const matchesSearch =
          !normalizedSearch ||
          `${app.title} ${app.company} ${app.status}`.toLowerCase().includes(normalizedSearch);
        return matchesFilter && matchesSearch;
      }),
    [applications, filter, normalizedSearch],
  );

  const filterLabel = (item: ApplicationFilter) => {
    const keyMap: Record<ApplicationFilter, string> = {
      All: 'recruitment.studentScreens.common.all',
      Active: 'recruitment.studentScreens.applications.active',
      Interview: 'recruitment.studentScreens.applications.interview',
      Completed: 'recruitment.studentScreens.applications.completed',
      Declined: 'recruitment.studentScreens.applications.declined',
    };
    return t(keyMap[item]);
  };

  return (
    <div>
      <PageHeader
        title={t('recruitment.studentScreens.applications.title')}
        subtitle={t('recruitment.studentScreens.applications.subtitle')}
      />

      {/* Filter Pills directly on the blue background */}
      <div
        role="group"
        aria-label={t('recruitment.studentScreens.applications.title')}
        className="mb-4 flex flex-wrap gap-2"
      >
        {FILTERS.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6] ${
                active
                  ? 'border border-white/25 bg-[#0D2455] text-white shadow-sm'
                  : 'bg-white text-[#111B33] hover:bg-[#EEF3FC]'
              }`}
            >
              {filterLabel(item)}
            </button>
          );
        })}
      </div>

      {/* Main White Container */}
      <div className={`${RECRUITMENT_SHELL_CARD} min-h-[480px]`}>
        {visible.length > 0 ? (
          <div
            className={`grid grid-cols-1 gap-4 ${
              visible.length === 1 ? 'lg:grid-cols-[2fr_1fr]' : 'lg:grid-cols-2'
            }`}
          >
            {visible.map((application) => (
              <article
                key={application.id}
                className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#EDF0F5] bg-white p-5 transition hover:border-[#D4E1F7] hover:shadow-[0_10px_24px_-16px_rgba(17,27,51,0.2)] sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                    style={{ backgroundColor: application.color }}
                  >
                    {application.initials}
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate text-[15px] font-bold text-[#111B33]">
                      {application.title}
                    </h2>
                    <p className="mt-0.5 truncate text-xs text-[#6B7A94]">
                      {application.company}
                    </p>
                    <p className="mt-3 text-[11px] text-[#7C8AA3]">
                      {t('recruitment.studentScreens.applications.applied', {
                        date: application.appliedDate,
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${STATUS_BADGE_STYLES[application.status]}`}
                  >
                    {t(STATUS_TRANSLATION_KEY[application.status], {
                      defaultValue: application.status,
                    })}
                  </span>

                  <Link
                    to={recruitmentApplicationPath(application.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#111B33] transition hover:text-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                  >
                    {t('recruitment.studentScreens.applications.viewApplication')}
                    <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}

            {visible.length === 1 ? (
              <SpotlightIllustrationCard
                icon={filter === 'Interview' ? 'calendar' : 'briefcase'}
                className="hidden lg:flex"
              />
            ) : null}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2.2fr_1fr]">
            <section className="flex min-h-[240px] flex-col items-center justify-center rounded-[20px] border border-[#EDF0F5] bg-white p-8 text-center">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-[#EEF3FC] text-[#1B47A0]">
                <Inbox className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-3 text-base font-bold text-[#111B33]">
                {normalizedSearch
                  ? t('recruitment.studentScreens.applications.noMatches')
                  : t('recruitment.studentScreens.applications.noneYet')}
              </h2>
              <p className="mt-1 max-w-[340px] text-xs text-[#6B7A94]">
                {normalizedSearch
                  ? t('recruitment.studentScreens.applications.searchHint')
                  : t('recruitment.studentScreens.applications.emptyHint')}
              </p>
              {normalizedSearch ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={`${RECRUITMENT_NAVY_BUTTON} mt-4`}
                >
                  {t('recruitment.studentScreens.common.clearFilters')}
                </button>
              ) : (
                <Link to={ROUTES.recruitmentOpportunities} className={`${RECRUITMENT_NAVY_BUTTON} mt-4`}>
                  {t('recruitment.studentScreens.dashboard.browseOpportunities')}
                </Link>
              )}
            </section>
            <SpotlightIllustrationCard icon="briefcase" className="hidden lg:flex" />
          </div>
        )}
      </div>
    </div>
  );
}
