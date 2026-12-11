import { useMemo, useState } from 'react';
import { BriefcaseBusiness } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/app/routes';
import type { OpportunityType, WorkMode } from '@/features/recruitment/data/student/opportunities';
import { useRecruitment } from '@/features/recruitment/context/RecruitmentContext';
import { PageHeader } from '@/features/recruitment/components/student/PageHeader';
import {
  SpotlightIllustrationCard,
  useLocalizedOpportunity,
} from '@/features/recruitment/components/student/RecruitmentVisuals';
import {
  RECRUITMENT_NAVY_BUTTON,
  RECRUITMENT_SHELL_CARD,
} from '@/features/recruitment/components/student/ui';

const WORK_MODES: ReadonlyArray<'All' | WorkMode> = ['All', 'Remote', 'Hybrid', 'On-site'];
const OPPORTUNITY_TYPES: ReadonlyArray<'All' | OpportunityType> = [
  'All',
  'Full-time',
  'Internship',
  'Part-time',
];

export function StudentRecruitmentOpportunities() {
  const { t } = useTranslation();
  const { opportunitiesList, searchQuery, setSearchQuery } = useRecruitment();
  const { getField, getModeLabel, getTypeLabel } = useLocalizedOpportunity();

  const [mode, setMode] = useState<'All' | WorkMode>('All');
  const [type, setType] = useState<'All' | OpportunityType>('All');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      opportunitiesList.filter((item) => {
        const matchesMode = mode === 'All' || item.mode === mode;
        const matchesType = type === 'All' || item.type === type;
        const matchesSearch =
          !normalizedQuery ||
          `${item.title} ${item.company} ${item.location} ${item.skills.join(' ')}`
            .toLowerCase()
            .includes(normalizedQuery);
        return matchesMode && matchesType && matchesSearch;
      }),
    [opportunitiesList, mode, type, normalizedQuery],
  );

  const hasActiveFilters = mode !== 'All' || type !== 'All' || normalizedQuery.length > 0;

  const clearFilters = () => {
    setMode('All');
    setType('All');
    setSearchQuery('');
  };

  return (
    <div>
      <PageHeader
        title={t('recruitment.studentScreens.opportunities.title')}
        subtitle={t('recruitment.studentScreens.opportunities.subtitle')}
      />

      <div className={`${RECRUITMENT_SHELL_CARD} min-h-[540px]`}>
        {/* Filter Bar */}
        <div className="mb-4 rounded-[18px] border border-[#EDF0F5] bg-white px-5 py-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <div>
              <p className="mb-2 text-[11px] font-semibold text-[#46536B]">
                {t('recruitment.studentScreens.opportunities.workMode')}
              </p>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('recruitment.studentScreens.opportunities.workMode')}>
                {WORK_MODES.map((item) => {
                  const active = mode === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMode(item)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0] ${
                        active
                          ? 'bg-[#0D2455] text-white'
                          : 'bg-[#EEF3FC] text-[#46536B] hover:bg-[#E1EAF9] hover:text-[#111B33]'
                      }`}
                    >
                      {item === 'All' ? t('recruitment.studentScreens.common.all') : getModeLabel(item)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-semibold text-[#46536B]">
                {t('recruitment.studentScreens.opportunities.type')}
              </p>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('recruitment.studentScreens.opportunities.type')}>
                {OPPORTUNITY_TYPES.map((item) => {
                  const active = type === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setType(item)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0] ${
                        active
                          ? 'bg-[#0D2455] text-white'
                          : 'bg-[#EEF3FC] text-[#46536B] hover:bg-[#E1EAF9] hover:text-[#111B33]'
                      }`}
                    >
                      {item === 'All' ? t('recruitment.studentScreens.common.all') : getTypeLabel(item)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Count Row */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#46536B]">
            {t('recruitment.studentScreens.opportunities.count', { count: filtered.length })}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-semibold text-[#1B47A0] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
            >
              {t('recruitment.studentScreens.common.clearFilters')}
            </button>
          ) : null}
        </div>

        {/* Opportunities Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[20px] border border-[#EDF0F5] bg-white p-5 transition hover:border-[#D4E1F7] hover:shadow-[0_10px_24px_-16px_rgba(17,27,51,0.2)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                        style={{
                          backgroundColor:
                            item.id === 'novatech-frontend' ? '#0D2455' : item.color,
                        }}
                      >
                        {item.company[0]}
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-[15px] font-bold text-[#111B33]">
                          {item.title}
                        </h2>
                        <p className="mt-0.5 text-xs text-[#6B7A94]">
                          {item.company} · {getField(item.id, 'location', item.location)}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
                      <span className="rounded-full bg-[#EEF3FC] px-2.5 py-1 text-[11px] font-semibold text-[#1B47A0]">
                        {getTypeLabel(item.type)}
                      </span>
                      <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-medium text-[#46536B]">
                        {getModeLabel(item.mode)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 ps-[52px] text-xs leading-5 text-[#46536B]">
                    {getField(item.id, 'description', item.description)}
                  </p>
                </div>

                <div className="mt-3 space-y-3 ps-[52px]">
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-[#EEF3FC] px-2.5 py-1 text-[11px] font-medium text-[#46536B]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-[11px] text-[#7C8AA3]">
                      {t('recruitment.studentScreens.common.posted', { time: item.posted })}
                    </span>
                    <Link
                      to={`${ROUTES.recruitmentOpportunities}/${item.id}`}
                      className="inline-flex min-h-[34px] shrink-0 items-center justify-center rounded-full bg-[#0D2455] px-4 text-xs font-semibold text-white transition hover:bg-[#143578] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6]"
                    >
                      {t('recruitment.studentScreens.opportunities.viewOpportunity')}
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {filtered.length === 1 ? (
              <SpotlightIllustrationCard icon="briefcase" className="hidden lg:flex" />
            ) : null}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
            <section className="flex min-h-[260px] flex-col items-center justify-center rounded-[20px] border border-[#EDF0F5] bg-white p-8 text-center">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-[#EEF3FC] text-[#1B47A0]">
                <BriefcaseBusiness className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-3 text-sm font-bold text-[#111B33]">
                {t('recruitment.studentScreens.opportunities.emptyTitle')}
              </h2>
              <p className="mt-1 text-xs text-[#6B7A94]">
                {t('recruitment.studentScreens.opportunities.emptyBody')}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className={`${RECRUITMENT_NAVY_BUTTON} mt-4`}
              >
                {t('recruitment.studentScreens.common.clearFilters')}
              </button>
            </section>
            <SpotlightIllustrationCard icon="briefcase" className="hidden lg:flex" />
          </div>
        )}
      </div>
    </div>
  );
}
