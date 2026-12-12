import { useMemo, useState } from 'react';
import {
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronRight,
  Eye,
  FileBadge2,
  Star,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import {
  useRecruitment,
  type NotificationCategory,
} from '@/features/recruitment/context/RecruitmentContext';
import { PageHeader } from '@/features/recruitment/components/student/PageHeader';
import {
  RECRUITMENT_NAVY_BUTTON,
  RECRUITMENT_SHELL_CARD,
  RECRUITMENT_WHITE_BUTTON,
} from '@/features/recruitment/components/student/ui';

type CategoryFilter = 'All' | NotificationCategory;

const CATEGORIES: ReadonlyArray<CategoryFilter> = [
  'All',
  'Opportunity',
  'Interview',
  'Profile',
  'Certificate',
  'Score',
];

const CATEGORY_TONES: Record<NotificationCategory, { badge: string; action: string }> = {
  Opportunity: { badge: 'bg-[#E0EAFF] text-[#1B47A0]', action: 'text-[#1B47A0]' },
  Interview: { badge: 'bg-[#E0FAFD] text-[#0B7F8E]', action: 'text-[#0B7F8E]' },
  Profile: { badge: 'bg-[#DCFCE7] text-[#15803D]', action: 'text-[#15803D]' },
  Certificate: { badge: 'bg-[#FEF3C7] text-[#B45309]', action: 'text-[#B45309]' },
  Score: { badge: 'bg-[#EEF3FC] text-[#0D2455]', action: 'text-[#0D2455]' },
};

const NOTIFICATION_COPY: Record<
  'opportunity' | 'interview' | 'profile' | 'certificate' | 'score',
  { title: string; body: string; detail: string; action: string; time: string }
> = {
  opportunity: {
    title: 'newOpportunity',
    body: 'opportunityBody',
    detail: 'opportunityDetail',
    action: 'viewOpportunity',
    time: 'twoHours',
  },
  interview: {
    title: 'scheduled',
    body: 'interviewBody',
    detail: 'interviewDetail',
    action: 'viewInterview',
    time: 'fiveHours',
  },
  profile: {
    title: 'profileViewed',
    body: 'profileBody',
    detail: 'profileDetail',
    action: 'viewProfile',
    time: 'yesterday',
  },
  certificate: {
    title: 'certificateAdded',
    body: 'certificateBody',
    detail: 'certificateDetail',
    action: 'viewProfile',
    time: 'threeDays',
  },
  score: {
    title: 'eligibilityUnlocked',
    body: 'eligibilityBody',
    detail: 'eligibilityDetail',
    action: 'viewEligibility',
    time: 'oneWeek',
  },
};

export function StudentRecruitmentNotifications() {
  const { t } = useTranslation();
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    searchQuery,
    setSearchQuery,
  } = useRecruitment();
  const [category, setCategory] = useState<CategoryFilter>('All');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visible = useMemo(
    () =>
      notifications.filter((item) => {
        const matchesCategory = category === 'All' || item.category === category;
        const matchesQuery =
          !normalizedQuery ||
          `${item.title} ${item.body} ${item.detail}`.toLowerCase().includes(normalizedQuery);
        return matchesCategory && matchesQuery;
      }),
    [notifications, category, normalizedQuery],
  );

  const categoryLabel = (item: CategoryFilter) => {
    const keyMap: Record<CategoryFilter, string> = {
      All: 'recruitment.studentScreens.common.all',
      Opportunity: 'recruitment.studentScreens.notifications.newOpportunity',
      Interview: 'recruitment.studentScreens.applications.interview',
      Profile: 'recruitment.studentScreens.notifications.profileViewed',
      Certificate: 'recruitment.studentScreens.notifications.certificateAdded',
      Score: 'recruitment.studentScreens.notifications.eligibilityUnlocked',
    };
    return t(keyMap[item]);
  };

  return (
    <div>
      <PageHeader
        title={t('recruitment.studentScreens.notifications.title')}
        subtitle={t('recruitment.studentScreens.notifications.subtitle', {
          unread: unreadCount,
          total: notifications.length,
        })}
        action={
          <button
            type="button"
            disabled={unreadCount === 0}
            onClick={markAllNotificationsRead}
            className={`${RECRUITMENT_WHITE_BUTTON} disabled:opacity-55`}
          >
            <Check className="size-3.5 text-[#1B47A0]" aria-hidden="true" />
            {t('recruitment.studentScreens.notifications.markAllRead')}
          </button>
        }
      />

      {/* Category Filter Pills on Blue Background */}
      <div
        role="group"
        aria-label={t('recruitment.studentScreens.notifications.title')}
        className="mb-4 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6] ${
                active
                  ? 'border border-white/25 bg-[#0D2455] text-white shadow-sm'
                  : 'bg-white text-[#111B33] hover:bg-[#EEF3FC]'
              }`}
            >
              {categoryLabel(item)}
            </button>
          );
        })}
      </div>

      {/* Main White Container */}
      <div className={`${RECRUITMENT_SHELL_CARD} min-h-[420px]`}>
        {visible.length > 0 ? (
          <div className="space-y-3">
            {visible.map((item) => {
              const copy = NOTIFICATION_COPY[item.translationKey];
              const tone = CATEGORY_TONES[item.category];

              return (
                <article
                  key={item.id}
                  className={`overflow-hidden rounded-[20px] border transition ${
                    item.unread
                      ? 'border-[#B9CDEE] bg-white shadow-[0_6px_18px_-12px_rgba(27,71,160,0.35)]'
                      : 'border-[#EDF0F5] bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3.5 p-4 sm:p-5">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tone.badge}`}
                    >
                      {item.category === 'Opportunity' ? (
                        <BriefcaseBusiness className="size-4" aria-hidden="true" />
                      ) : item.category === 'Interview' ? (
                        <CalendarDays className="size-4" aria-hidden="true" />
                      ) : item.category === 'Profile' ? (
                        <Eye className="size-4" aria-hidden="true" />
                      ) : item.category === 'Certificate' ? (
                        <FileBadge2 className="size-4" aria-hidden="true" />
                      ) : (
                        <Star className="size-4" aria-hidden="true" />
                      )}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tone.badge}`}>
                          {t(`recruitment.studentScreens.notifications.${copy.title}`)}
                        </span>
                        {item.unread ? (
                          <span
                            className="size-2 rounded-full bg-[#1B47A0]"
                            aria-label={t('recruitment.studentScreens.notifications.unread')}
                          />
                        ) : null}
                      </div>

                      <h2 className="mt-1.5 text-sm font-bold text-[#111B33]">
                        {t(`recruitment.studentScreens.notifications.${copy.title}`)}
                      </h2>
                      <p className="mt-0.5 text-xs leading-5 text-[#46536B]">
                        {t(`recruitment.studentScreens.notifications.${copy.body}`)}
                      </p>
                      <p className="mt-1 text-[11px] text-[#6B7A94]">
                        {t(`recruitment.studentScreens.notifications.${copy.detail}`)}
                      </p>
                    </div>

                    <span className="shrink-0 text-[11px] text-[#7C8AA3]">
                      {t(`recruitment.studentScreens.notifications.${copy.time}`)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 bg-[#F4F7FC] px-4 py-2.5 sm:px-5">
                    <Link
                      to={item.href}
                      onClick={() => markNotificationRead(item.id)}
                      className={`inline-flex items-center gap-1 text-xs font-bold hover:underline ${tone.action}`}
                    >
                      {t(`recruitment.studentScreens.notifications.${copy.action}`)}
                      <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                    </Link>

                    {item.unread ? (
                      <button
                        type="button"
                        onClick={() => markNotificationRead(item.id)}
                        className="text-[11px] font-semibold text-[#46536B] hover:text-[#111B33] hover:underline"
                      >
                        {t('recruitment.studentScreens.common.markRead')}
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#7C8AA3]">
                        {t('recruitment.studentScreens.common.read')}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <section className="flex min-h-[280px] flex-col items-center justify-center rounded-[20px] border border-[#EDF0F5] bg-white p-8 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-[#EEF3FC] text-[#1B47A0]">
              <Bell className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 text-sm font-bold text-[#111B33]">
              {t('recruitment.studentScreens.notifications.emptyTitle')}
            </h2>
            <p className="mt-1 text-xs text-[#6B7A94]">
              {t('recruitment.studentScreens.notifications.emptyBody')}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearchQuery('');
              }}
              className={`${RECRUITMENT_NAVY_BUTTON} mt-4`}
            >
              {t('recruitment.studentScreens.common.clearFilters')}
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
