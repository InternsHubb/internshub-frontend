import { useEffect, useRef, useState } from 'react';
import { BriefcaseBusiness, Bell, FileText, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { ROUTES, recruitmentApplicationPath } from '@/app/routes';
import searchIcon from '@/assets/dashboard/topbar/search.svg';
import { TOP_NAV_SEARCH_BOX } from '@/shared/components/navigation/Topbar';
import { useRecruitment } from '@/features/recruitment/context/RecruitmentContext';

export function RecruitmentTopSearch() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    searchQuery,
    setSearchQuery,
    opportunitiesList,
    applications,
    notifications,
    markNotificationRead,
  } = useRecruitment();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const normalized = searchQuery.trim().toLowerCase();
  const matchingOpportunities = normalized
    ? opportunitiesList
        .filter((item) =>
          `${item.title} ${item.company} ${item.location} ${item.skills.join(' ')}`
            .toLowerCase()
            .includes(normalized),
        )
        .slice(0, 3)
    : [];
  const matchingApplications = normalized
    ? applications
        .filter((item) =>
          `${item.title} ${item.company} ${item.status}`.toLowerCase().includes(normalized),
        )
        .slice(0, 3)
    : [];
  const matchingNotifications = normalized
    ? notifications
        .filter((item) =>
          `${item.title} ${item.body} ${item.detail}`.toLowerCase().includes(normalized),
        )
        .slice(0, 2)
    : [];

  const hasResults =
    matchingOpportunities.length > 0 ||
    matchingApplications.length > 0 ||
    matchingNotifications.length > 0;

  return (
    <div ref={containerRef} className="relative w-full">
      <label className={`${TOP_NAV_SEARCH_BOX} focus-within:ring-2 focus-within:ring-highlight`}>
        <img src={searchIcon} alt="" aria-hidden="true" width={18} height={18} className="shrink-0" />
        <span className="sr-only">{t('dashboard.topNav.search')}</span>
        <input
          type="search"
          value={searchQuery}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setSearchQuery(event.target.value);
            setIsOpen(true);
          }}
          placeholder={t('dashboard.topNav.searchPlaceholder')}
          className="min-w-0 flex-1 bg-transparent text-sm text-input outline-none placeholder:text-[#c4d1ea]"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label={t('recruitment.studentScreens.common.clearFilters', 'Clear search')}
            className="flex size-6 shrink-0 items-center justify-center rounded-full text-[#c4d1ea] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </label>

      {isOpen && normalized ? (
        <div
          role="region"
          aria-label={t('dashboard.topNav.search')}
          className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#e3e9f4] bg-white p-2 shadow-[0_16px_40px_rgba(10,28,70,0.28)]"
        >
          {hasResults ? (
            <div className="max-h-[320px] space-y-1 overflow-y-auto">
              {matchingOpportunities.map((item) => (
                <button
                  key={`opp-${item.id}`}
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    navigate(`${ROUTES.recruitmentOpportunities}/${item.id}`);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-start transition hover:bg-[#eef3fc]"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#eef3fc] text-[#1b47a0]">
                    <BriefcaseBusiness className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-[#111b33]">
                      {item.title}
                    </span>
                    <span className="block truncate text-[11px] text-[#6b7a94]">
                      {item.company} · {item.mode}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-[#eef3fc] px-2 py-0.5 text-[10px] font-semibold text-[#1b47a0]">
                    {t('recruitment.nav.opportunities')}
                  </span>
                </button>
              ))}

              {matchingApplications.map((item) => (
                <button
                  key={`app-${item.id}`}
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    navigate(recruitmentApplicationPath(item.id));
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-start transition hover:bg-[#eef3fc]"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#e6f7ef] text-[#15803d]">
                    <FileText className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-[#111b33]">
                      {item.title}
                    </span>
                    <span className="block truncate text-[11px] text-[#6b7a94]">
                      {item.company} · {item.status}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-[#e6f7ef] px-2 py-0.5 text-[10px] font-semibold text-[#15803d]">
                    {t('recruitment.nav.applications')}
                  </span>
                </button>
              ))}

              {matchingNotifications.map((item) => (
                <button
                  key={`notif-${item.id}`}
                  type="button"
                  onClick={() => {
                    markNotificationRead(item.id);
                    setIsOpen(false);
                    navigate(item.href);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-start transition hover:bg-[#eef3fc]"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#fef3c7] text-[#b45309]">
                    <Bell className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-[#111b33]">
                      {item.title}
                    </span>
                    <span className="block truncate text-[11px] text-[#6b7a94]">
                      {item.detail}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-[#fef3c7] px-2 py-0.5 text-[10px] font-semibold text-[#b45309]">
                    {t('recruitment.nav.notifications')}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="px-3 py-4 text-center text-xs text-[#6b7a94]">
              {t('recruitment.studentScreens.opportunities.emptyTitle')}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
