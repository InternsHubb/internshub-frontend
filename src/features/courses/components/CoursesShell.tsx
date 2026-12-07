import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Award,
  Bell,
  BookOpen,
  Briefcase,
  ChevronDown,
  GraduationCap,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  Rocket,
  Search,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react';

import logoCap from '@/assets/dashboard/sb-logo-cap.svg';
import { ROUTES } from '@/app/routes';
import { useAuth, identityOf } from '@/shared/auth';
import { cn } from '@/shared/utils/cn';

import { PROFILE } from '@/features/courses/data/coursesScreensData';

// Shared shell for the "UI After Updates" course screens (Figma 300:64807 and siblings):
// navy gradient canvas, translucent top bar, light sidebar with the composite-score card,
// a rounded content surface and an optional 340px rail (profile or course-learning panel).

type NavItem = {
  id: string;
  labelKey: string;
  icon: typeof GraduationCap;
  to?: string;
};

const NAV_ITEMS: NavItem[] = [
  { id: 'internship', labelKey: 'courses.shell.nav.internship', icon: GraduationCap, to: ROUTES.dashboardInternship },
  { id: 'squad', labelKey: 'courses.shell.nav.squad', icon: Users },
  { id: 'courses', labelKey: 'courses.shell.nav.courses', icon: BookOpen, to: ROUTES.dashboardCourses },
  { id: 'sprints', labelKey: 'courses.shell.nav.sprints', icon: Zap },
  { id: 'recruitment', labelKey: 'courses.shell.nav.recruitment', icon: Briefcase, to: ROUTES.recruitment },
  { id: 'progress', labelKey: 'courses.shell.nav.progress', icon: TrendingUp },
  { id: 'chat', labelKey: 'courses.shell.nav.chat', icon: MessageCircle, to: ROUTES.chat },
  { id: 'certificate', labelKey: 'courses.shell.nav.certificate', icon: Award },
];

function Brand() {
  return (
    <Link
      to={ROUTES.dashboardCourses}
      className="flex shrink-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-secondary"
    >
      <span className="flex size-9 items-center justify-center rounded-[11px] bg-linear-to-br from-secondary to-primary-light">
        <img src={logoCap} alt="" aria-hidden="true" className="h-[18px] w-[24px]" />
      </span>
      <span className="whitespace-nowrap font-display text-[22px] font-bold leading-none text-text-on-dark">
        Interns <span className="text-secondary">HUB</span>
      </span>
    </Link>
  );
}

function TopBar({ showYourCourses }: { showYourCourses: boolean }) {
  const { t } = useTranslation();
  const { status, user } = useAuth();
  const identity = identityOf(user);
  const name = identity?.primary ?? (status === 'loading' ? '' : PROFILE.name);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const container = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { signOut } = useAuth();

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [menuOpen]);

  return (
    <header className="flex flex-wrap items-center gap-3 py-4 lg:h-12 lg:flex-nowrap lg:gap-6 lg:py-0">
      <Brand />

      <label className="order-last flex h-12 w-full min-w-0 items-center gap-2.5 rounded-pill border border-primary-lighter/15 bg-primary-darker/70 px-4.5 text-text-on-dark-secondary outline-none focus-within:border-secondary/60 sm:order-none sm:h-12 sm:flex-1 sm:basis-auto lg:max-w-[460px] lg:px-4.5">
        <Search className="size-[18px] shrink-0" aria-hidden="true" />
        <span className="sr-only">{t('courses.shell.searchPlaceholder')}</span>
        <input
          type="search"
          placeholder={t('courses.shell.searchPlaceholder')}
          className="min-w-0 flex-1 bg-transparent font-display text-sm leading-[21px] text-text-on-dark outline-none placeholder:text-text-on-dark-secondary"
        />
      </label>

      <div className="ms-auto flex shrink-0 items-center gap-2.5">
        {showYourCourses && (
          <NavLink
            to={ROUTES.dashboardCourses}
            end
            className="hidden h-12 items-center gap-2 rounded-[20px] bg-gray-lightest px-5 font-display text-base font-semibold text-text-on-light shadow-[0_4px_4px_rgba(0,0,0,0.25)] outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-secondary sm:flex"
          >
            <BookOpen className="size-5" aria-hidden="true" />
            {t('courses.shell.yourCourses')}
          </NavLink>
        )}

        <button
          type="button"
          aria-label={t('courses.shell.notifications')}
          className="relative flex size-11 items-center justify-center rounded-full text-text-on-dark outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <Bell className="size-[22px]" aria-hidden="true" />
          <span className="absolute end-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-secondary font-display text-[10px] font-semibold leading-none text-primary-darker">
            2
          </span>
        </button>

        <button
          type="button"
          aria-label={t('courses.shell.messages')}
          className="flex size-11 items-center justify-center rounded-full text-text-on-dark outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <Mail className="size-[22px]" aria-hidden="true" />
        </button>

        <div ref={container} className="relative min-w-0">
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex min-w-0 items-center gap-2.5 rounded-full text-start outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary-light to-primary text-sm font-semibold text-white ring-2 ring-white/70"
            >
              {identity ? identity.initials : PROFILE.initials}
            </span>
            <span className="hidden min-w-0 flex-col text-start xl:flex">
              <span className="font-display text-[11px] leading-3 text-text-on-dark-secondary">
                {t('courses.shell.welcome')}
              </span>
              <bdi className="truncate font-display text-sm font-semibold leading-5 text-text-on-dark">
                {name || PROFILE.name}
              </bdi>
            </span>
            <ChevronDown className="hidden size-3.5 text-text-on-dark-secondary xl:block" aria-hidden="true" />
          </button>

          {menuOpen && (
            <div
              id={menuId}
              className="absolute end-0 top-full z-50 mt-2 w-[min(240px,calc(100vw-2rem))] rounded-2xl border border-border-default bg-background-card p-2 shadow-elevated"
            >
              <div className="px-3 py-2">
                <p className="truncate font-display text-sm font-semibold text-text-on-light">
                  <bdi>{name || PROFILE.name}</bdi>
                </p>
                {identity?.secondary && (
                  <p className="mt-0.5 truncate font-display text-xs text-text-on-light-secondary">
                    <bdi>{identity.secondary}</bdi>
                  </p>
                )}
              </div>
              <div className="my-1 h-px bg-gray-hairline" />
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  signOut();
                  navigate(ROUTES.home, { replace: true });
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-start font-display text-sm font-semibold text-status-error-dark outline-none hover:bg-status-error-bg focus-visible:bg-status-error-bg"
              >
                <LogOut className="size-4 rtl:rotate-180" aria-hidden="true" />
                {t('account.signOut')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function SidebarContent({ activeNav, onNavigate }: { activeNav: string; onNavigate?: () => void }) {
  const { t } = useTranslation();

  return (
    <div className="flex h-full flex-col">
      <nav aria-label={t('courses.shell.navLabel')} className="flex flex-col gap-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeNav;
          const content = (
            <>
              <Icon className="size-[22px] shrink-0" aria-hidden="true" />
              <span className="truncate font-display text-[15px] leading-none">{t(item.labelKey)}</span>
            </>
          );

          if (!item.to) {
            return (
              <span
                key={item.id}
                aria-disabled="true"
                className="flex h-11 w-full cursor-default items-center gap-3 rounded-[10px] px-3 text-text-on-dark-secondary/70"
              >
                {content}
              </span>
            );
          }

          return (
            <NavLink
              key={item.id}
              to={item.to}
              onClick={item.id === 'courses' ? onNavigate : undefined}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex h-11 w-full items-center gap-3 rounded-[10px] px-3 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-secondary',
                isActive
                  ? 'bg-white font-semibold text-text-on-light shadow-[0_2px_8px_rgba(10,28,70,0.18)]'
                  : 'text-text-on-dark-secondary hover:bg-white/10 hover:text-text-on-dark',
              )}
            >
              {content}
            </NavLink>
          );
        })}
      </nav>

      {/* Placeholder decoration for the Figma "Composite Score" card + 3D rocket. */}
      <div className="mt-auto pt-8">
        <div className="relative overflow-hidden rounded-[22px] bg-linear-to-br from-secondary to-primary p-5 text-white">
          <span className="flex size-7 items-center justify-center rounded-full bg-white/20">
            <Award className="size-4" aria-hidden="true" />
          </span>
          <p className="mt-4 font-display text-sm leading-5 text-white/90">{t('courses.shell.compositeScore')}</p>
          <p className="font-display text-[26px] font-bold leading-8">{PROFILE.compositeScore}%</p>
          <span
            aria-hidden="true"
            className="absolute -end-3 -bottom-4 size-20 rounded-full bg-white/10 blur-[1px]"
          />
        </div>
        <Rocket
          aria-hidden="true"
          className="mx-auto mt-6 size-20 -rotate-12 text-secondary-light drop-shadow-[0_10px_18px_rgba(10,28,70,0.35)]"
        />
      </div>
    </div>
  );
}

type CoursesShellProps = {
  children: ReactNode;
  rightRail?: ReactNode;
  activeNav?: string;
  showYourCourses?: boolean;
  showSidebar?: boolean;
};

export function CoursesShell({
  children,
  rightRail,
  activeNav = 'courses',
  showYourCourses = false,
  showSidebar = true,
}: CoursesShellProps) {
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-linear-to-br from-primary-deep via-primary-dark to-primary font-display text-text-on-light">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-4 pb-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {showSidebar && (
            <button
              type="button"
              aria-label={t('courses.shell.openNav')}
              onClick={() => setDrawerOpen(true)}
              className="flex size-11 shrink-0 items-center justify-center rounded-full text-text-on-dark outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-secondary lg:hidden"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <TopBar showYourCourses={showYourCourses} />
          </div>
        </div>

        <div className="flex min-h-0 flex-1 gap-6 pt-5 lg:pt-4">
          {showSidebar && (
            <aside className="sticky top-6 hidden h-[calc(100dvh-80px)] w-[250px] shrink-0 overflow-y-auto pb-6 lg:block">
              <SidebarContent activeNav={activeNav} />
            </aside>
          )}

          <div className="min-w-0 flex-1">
            <div
              className={cn(
                'grid min-w-0 gap-6',
                rightRail
                  ? 'xl:grid-cols-[minmax(0,1fr)_340px]'
                  : 'grid-cols-1',
              )}
            >
              <main className="min-w-0 rounded-[36px] bg-background-card p-5 shadow-[0_10px_30px_rgba(10,28,70,0.18)] sm:p-7 lg:p-8">
                {children}
              </main>
              {rightRail && (
                <aside className="min-w-0 xl:sticky xl:top-6 xl:self-start">{rightRail}</aside>
              )}
            </div>
          </div>
        </div>
      </div>

      {showSidebar && drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-primary-deep/60 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t('courses.shell.navLabel')}
            className="absolute inset-y-0 start-0 flex w-[280px] max-w-[calc(100vw-40px)] flex-col overflow-y-auto bg-primary-darker p-5 shadow-popover"
          >
            <div className="mb-6 flex items-center justify-between">
              <Brand />
              <button
                type="button"
                aria-label={t('courses.shell.closeNav')}
                onClick={() => setDrawerOpen(false)}
                className="flex size-10 items-center justify-center rounded-full text-text-on-dark outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <SidebarContent activeNav={activeNav} onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default CoursesShell;
