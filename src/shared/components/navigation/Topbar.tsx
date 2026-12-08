import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Bell, Mail, Search } from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { LanguageSwitcher } from '@/shared/components/navigation/LanguageSwitcher';
import { NotificationsMenu } from '@/shared/components/navigation/NotificationsMenu';
import { UserMenu } from '@/shared/components/navigation/UserMenu';
import { SidebarTrigger } from '@/shared/components/navigation/Sidebar/SidebarTrigger';
import { isDevAuthBypassEnabled } from '@/shared/routing';

export const TOP_NAV_SEARCH_BOX =
  'flex h-10 w-full items-center gap-2.5 overflow-hidden rounded-full border border-[#dce3f2] bg-[#eaedf8] px-4 transition-colors focus-within:border-[#173d94]/40 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#173d94]/25 sm:h-11';

/**
 * Default search input rendered inside the shared workspace top bar.
 */
export function TopNavSearch() {
  const { t } = useTranslation();
  return (
    <label className={TOP_NAV_SEARCH_BOX}>
      <Search className="size-4 shrink-0 text-[#64748b]" aria-hidden="true" />
      <span className="sr-only">{t('dashboard.topNav.search')}</span>
      <input
        type="search"
        placeholder={t(
          'dashboard.topNav.searchPlaceholder',
          'Search opportunities, mentors, courses...',
        )}
        className="min-w-0 flex-1 bg-transparent text-[13px] leading-4 text-[#0f172a] outline-none placeholder:text-[#64748b]"
      />
    </label>
  );
}

const ACTION_SURFACE =
  'flex size-10 shrink-0 items-center justify-center rounded-full text-[#475569] outline-none transition-colors hover:bg-[#e7ecf8] hover:text-[#0f172a] focus-visible:ring-2 focus-visible:ring-[#173d94]';

function NotificationsButton({ unreadCount }: { unreadCount: number }) {
  return (
    <NotificationsMenu
      buttonClassName={ACTION_SURFACE}
      badgeClassName="bg-[#ef4444]"
      unreadCount={unreadCount}
      icon={<Bell aria-hidden="true" className="size-[19px]" />}
    />
  );
}

type TopNavProps = {
  search?: ReactNode;
  unreadNotificationsCount?: number;
};

/**
 * Shared top navigation bar across all student workspace routes:
 * sidebar trigger, lavender pill search field, language switcher, notifications bell,
 * direct messages mail button, and user avatar + greeting menu.
 */
export function TopNav({ search, unreadNotificationsCount }: TopNavProps) {
  const { t } = useTranslation();
  const resolvedUnread =
    unreadNotificationsCount ?? (isDevAuthBypassEnabled() ? 2 : 0);

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center gap-3 border-b border-[#e4eaf5] bg-white/80 px-4 py-3 backdrop-blur-md sm:h-[68px] sm:flex-nowrap sm:gap-5 sm:px-6 sm:py-0">
      <SidebarTrigger />
      <div className="order-last min-w-0 basis-full sm:order-none sm:flex-1 sm:basis-auto sm:max-w-[440px]">
        {search ?? <TopNavSearch />}
      </div>
      <div className="ms-auto flex shrink-0 items-center gap-2 sm:gap-3">
        <LanguageSwitcher variant="subtle" />
        <NotificationsButton unreadCount={resolvedUnread} />
        <Link
          to={ROUTES.chat}
          aria-label={t('dashboard.sidebar.chat', 'Messages')}
          className={ACTION_SURFACE}
        >
          <Mail aria-hidden="true" className="size-[19px]" />
        </Link>
        <UserMenu avatarClassName="size-10 text-xs" showNameFrom="sm" />
      </div>
    </header>
  );
}

export default TopNav;
