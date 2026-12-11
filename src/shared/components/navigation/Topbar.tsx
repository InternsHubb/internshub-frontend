import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { ROUTES } from '@/app/routes';
import bellIcon from '@/assets/dashboard/topbar/bell.svg';
import mailIcon from '@/assets/dashboard/topbar/mail.svg';
import searchIcon from '@/assets/dashboard/topbar/search.svg';
import moonIcon from '@/assets/dashboard/topnav-moon.svg';
import { LanguageSwitcher } from '@/shared/components/navigation/LanguageSwitcher';
import { NotificationsMenu, type NotificationItem } from '@/shared/components/navigation/NotificationsMenu';
import { UserMenu } from '@/shared/components/navigation/UserMenu';
import { SidebarTrigger } from '@/shared/components/navigation/Sidebar/SidebarTrigger';
import { cn } from '@/shared/utils/cn';

// Dashboard top bar (Figma "Top Bar", 66:36365): search, then the "Actions" group (bell with
// the unread badge, mail, profile with "Welcome, <name>"). Kept from the old bar at the owner's
// request and restyled to match: the sidebar toggle, the EN/AR switch and the dark-mode button
// (there is no dark theme yet, so it stays marked unavailable). The Figma logo sits at the top
// of the sidebar column, so it is drawn by the Sidebar header in the same spot.

export const TOP_NAV_SEARCH_BOX =
  'flex h-12 w-full items-center gap-2.5 overflow-hidden rounded-full border border-[rgba(185,205,238,0.14)] bg-[rgba(13,36,85,0.72)] px-[18px]';

// Default search box. There is no search API yet, so it only holds the typed text.
export function TopNavSearch() {
  const { t } = useTranslation();
  return (
    <label className={`${TOP_NAV_SEARCH_BOX} focus-within:ring-2 focus-within:ring-highlight`}>
      <img src={searchIcon} alt="" aria-hidden="true" width={18} height={18} className="shrink-0" />
      <span className="sr-only">{t('dashboard.topNav.search')}</span>
      <input
        type="search"
        placeholder={t('dashboard.topNav.searchPlaceholder')}
        className="min-w-0 flex-1 bg-transparent text-sm text-input outline-none placeholder:text-[#c4d1ea]"
      />
    </label>
  );
}

// 44px icon buttons of "Actions" (Bell 66:36379, Mail 66:36385).
const ICON_ACTION =
  'flex size-11 shrink-0 items-center justify-center rounded-full outline-none transition-colors hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-highlight';
// Dark-mode pill kept next to them: same surface as the search box (display set by the caller).
const PILL_ACTION =
  'h-11 shrink-0 items-center gap-2 rounded-full border border-[rgba(185,205,238,0.14)] bg-[rgba(13,36,85,0.72)] px-4 text-sm font-semibold text-input outline-none';

function ThemeToggleButton() {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      aria-disabled="true"
      aria-label={t('dashboard.topNav.darkModeLabel')}
      title={t('dashboard.topNav.darkModeUnavailable')}
      // Hidden on phones, where the bar has no room for a control that does nothing yet.
      className={cn(PILL_ACTION, 'hidden cursor-default focus-visible:ring-2 focus-visible:ring-highlight sm:flex')}
    >
      {/* The moon icon is dark; invert it for the navy bar. */}
      <img src={moonIcon} alt="" aria-hidden="true" width={16} height={16} className="invert" />
      <span aria-hidden="true" className="hidden xl:inline">{t('dashboard.topNav.darkMode')}</span>
    </button>
  );
}

type TopNavProps = {
  search?: ReactNode;
  // True when the route draws its own navy page background (internship routes). Elsewhere the
  // bar brings its own navy panel so the light Figma text stays readable on the lilac page.
  isTransparent?: boolean;
  notifications?: ReadonlyArray<NotificationItem>;
  unreadCount?: number;
  onMarkNotificationRead?: (id: string) => void;
  onMarkAllNotificationsRead?: () => void;
};

export function TopNav({
  search,
  isTransparent = false,
  notifications,
  unreadCount,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
}: TopNavProps) {
  const { t } = useTranslation();
  return (
    // Below sm the search drops to its own full-width row under the toggle and actions.
    <header
      className={cn(
        'flex flex-wrap items-center gap-3 py-4 sm:h-20 sm:flex-nowrap sm:gap-6 sm:py-0',
        isTransparent
          ? 'lg:px-6'
          : 'mt-3 rounded-[28px] bg-[linear-gradient(90deg,#0c234c_0%,var(--color-primary)_100%)] px-3 sm:px-5 lg:mt-6',
      )}
    >
      <SidebarTrigger isOnDark />
      <div className="order-last min-w-0 basis-full sm:order-none sm:flex-1 sm:basis-auto md:max-w-[460px]">{search ?? <TopNavSearch />}</div>
      <div className="ms-auto flex shrink-0 items-center gap-2 sm:gap-3.5">
        <LanguageSwitcher variant="dark" />
        <ThemeToggleButton />
        <NotificationsMenu
          buttonClassName={ICON_ACTION}
          badgeClassName="absolute end-0 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-[9px] bg-highlight px-1 text-[11px] font-bold leading-none text-primary-darker"
          icon={<img src={bellIcon} alt="" aria-hidden="true" width={24} height={24} />}
          items={notifications}
          unreadCount={unreadCount}
          onMarkRead={onMarkNotificationRead}
          onMarkAllRead={onMarkAllNotificationsRead}
        />
        <Link to={ROUTES.chat} aria-label={t('dashboard.topNav.messages')} title={t('dashboard.topNav.messages')} className={ICON_ACTION}>
          <img src={mailIcon} alt="" aria-hidden="true" width={24} height={24} />
        </Link>
        {/* Below lg only the avatar is shown, so the search box keeps a usable width. */}
        <UserMenu isOnDark avatarClassName="size-[46px]" />
      </div>
    </header>
  );
}

export default TopNav;
