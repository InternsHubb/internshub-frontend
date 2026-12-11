import { useId, useState, type ReactNode } from 'react';
import { Dialog } from 'radix-ui';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, matchPath, useLocation } from 'react-router-dom';
import { ChevronDown, X } from 'lucide-react';

import logoCap from '@/assets/dashboard/topbar/cap.svg';
import { ROUTES } from '@/app/routes';
import { cn } from '@/shared/utils/cn';

import { useSidebar } from '@/shared/components/navigation/Sidebar/SidebarContext';
import { SIDEBAR_NAV_ITEMS, type SidebarNavItem, type SidebarSubItem } from '@/shared/components/navigation/Sidebar/sidebarNav';

const INTERNSHIP_PLAN_ROUTES = [ROUTES.dashboardInternship3Months, ROUTES.dashboardInternship6Months, ROUTES.dashboardInternship12Months];

// Internship links keep the plan being viewed: under /dashboard/internship/<plan>/... they point
// into that plan; elsewhere they use /dashboard/internship, which redirects to the default plan.
function resolveTarget(to: string, pathname: string): string {
  if (!to.startsWith(ROUTES.dashboardInternship)) return to;
  const plan = INTERNSHIP_PLAN_ROUTES.find((base) => pathname === base || pathname.startsWith(`${base}/`));
  return plan ? plan + to.slice(ROUTES.dashboardInternship.length) : to;
}

// Shared sidebar of the student dashboard, mentorship and the student recruitment flow, after
// the Figma "Sidebar" of the new dashboard design (66:36396): 42px rows, cyan icons, a white pill
// for the active row. On routes with their own page background (StudentLayout `pageBackground`)
// it sits straight on the page as in Figma (`isTransparent`); elsewhere, and in the mobile
// drawer, it keeps a navy panel so the light labels stay readable. The icon-only rail (118px)
// and the drawer (Radix Dialog, below lg) work as before. `items` defaults to SIDEBAR_NAV_ITEMS;
// an item with `children` expands into a nested menu. `footer` is an optional slot set per
// layout or route (the Composite Score card, the internship rocket); hidden while collapsed.
//
// Both states render the same elements: only sizes, paddings and opacity change, on the
// same curve and duration as the <aside> width, so the panel and the page beside it move
// together instead of the panel content snapping to the new state on the first frame.

type SidebarProps = { footer?: ReactNode; items?: ReadonlyArray<SidebarNavItem>; isTransparent?: boolean };

const SIDEBAR_MOTION = 'duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none';
// Figma "Nav/Internship" (active): white pill, primary-blue label and icon.
const ACTIVE_ITEM = 'bg-panel font-medium text-primary shadow-sm';
const IDLE_ITEM = 'font-medium text-input hover:bg-white/[0.08] hover:text-white';
const UNAVAILABLE_ITEM = 'cursor-default font-medium text-input/45';
const FOCUS_RING = 'outline-none focus-visible:ring-2 focus-visible:ring-white/70';

const MASK = { maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' } as const;

// Monochrome SVG drawn as a mask so it takes the row's colour: cyan when idle, blue when active.
function NavIcon({ src, isActive, className }: { src: string; isActive: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('shrink-0 bg-current transition-[width,height,opacity]', SIDEBAR_MOTION, isActive ? 'text-primary' : 'text-highlight', className)}
      style={{ ...MASK, maskImage: `url("${src}")` }}
    />
  );
}

function NavItem({ item, isCollapsed, onNavigate }: { item: SidebarNavItem; isCollapsed: boolean; onNavigate?: () => void }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const target = item.to && resolveTarget(item.to, pathname);
  const label = t(item.labelKey);
  const shape = cn(
    'relative flex items-center rounded-[14px] transition-[width,height,padding,gap,background-color,color]',
    SIDEBAR_MOTION,
    // Collapsed: 28px icon centred in a 44px square; expanded: 18px icon + label, full width.
    isCollapsed ? 'h-11 w-11 gap-0 ps-2' : 'h-[var(--sb-row)] w-full gap-[14px] px-[14px]',
  );
  const renderContent = (isActive: boolean) => (
    <>
      <NavIcon src={item.icon} isActive={isActive} className={cn(isCollapsed ? 'size-7' : 'size-[18px]', !item.to && 'opacity-50')} />
      <span
        className={cn(
          'truncate text-sm leading-none transition-[opacity,max-width]',
          SIDEBAR_MOTION,
          isCollapsed ? 'max-w-0 opacity-0' : 'max-w-[180px] opacity-100',
        )}
      >
        {label}
      </span>
    </>
  );

  if (!item.to) {
    // No screen behind this section yet: shown as in Figma, dimmed and not navigable.
    return (
      <li>
        <span aria-disabled="true" title={isCollapsed ? label : undefined} className={cn(shape, UNAVAILABLE_ITEM)}>
          {renderContent(false)}
        </span>
      </li>
    );
  }

  return (
    <li>
      <NavLink
        to={target!}
        end={item.end}
        onClick={onNavigate}
        title={isCollapsed ? label : undefined}
        className={({ isActive }) => cn(shape, FOCUS_RING, isActive && !item.hideActiveHighlight ? ACTIVE_ITEM : IDLE_ITEM)}
      >
        {({ isActive }) => renderContent(isActive && !item.hideActiveHighlight)}
      </NavLink>
    </li>
  );
}

const matchesPrefixes = (pathname: string, prefixes?: ReadonlyArray<string>) =>
  !!prefixes?.some((prefix) => matchPath({ path: prefix, end: false }, pathname) !== null);

// Row of a nested menu (Figma "Dashboard", "Eligibility", ... under Recruitment/Mentorship): 16px
// outline icon, 14px label and an optional count pill.
function NavSubItem({ item, onNavigate }: { item: SidebarSubItem; onNavigate?: () => void }) {
  const { t } = useTranslation();
  const location = useLocation();
  const Icon = item.icon;
  const label = t(item.labelKey);
  const to = item.to && resolveTarget(item.to, location.pathname);

  if (item.disabled || !to) {
    return (
      <li>
        <span
          aria-disabled="true"
          className="flex h-8 w-full cursor-default select-none items-center gap-2.5 rounded-[12px] ps-3 pe-2 text-sm font-medium text-input/45"
        >
          <Icon className="size-4 shrink-0 opacity-50" aria-hidden={true} />
          <span className="truncate leading-none">{label}</span>
          {item.badge && (
            <span className="ms-auto flex size-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[11px] font-semibold text-white/50">
              {item.badge}
            </span>
          )}
        </span>
      </li>
    );
  }

  const isHashItem = to.includes('#');
  const [targetPath, targetHash] = to.split('#');
  const isQueryItem = to.includes('?');
  const [pathWithoutQuery, searchPart] = to.split('?');
  const targetParams = new URLSearchParams(searchPart || '');

  return (
    <li>
      <NavLink
        to={to}
        end={item.end}
        onClick={() => {
          onNavigate?.();
          if (isHashItem && targetHash) {
            const el = document.getElementById(targetHash);
            if (el) {
              setTimeout(() => {
                el.scrollIntoView({ behavior: 'smooth' });
              }, 50);
            }
          }
        }}
        className={({ isActive }) => {
          let active = isActive || matchesPrefixes(location.pathname, item.activePrefixes);
          if (isHashItem) {
            active = location.pathname === targetPath && location.hash === `#${targetHash}`;
          } else if (isQueryItem) {
            const currentParams = new URLSearchParams(location.search);
            const isPathMatch = location.pathname === pathWithoutQuery;
            let matchesParams = isPathMatch;
            if (isPathMatch) {
              targetParams.forEach((val, key) => {
                if (currentParams.get(key) !== val) {
                  matchesParams = false;
                }
              });
            }
            active = matchesParams;
          }
          return cn(
            'flex h-8 w-full items-center gap-2.5 rounded-[12px] ps-3 pe-2 transition-colors',
            FOCUS_RING,
            active ? ACTIVE_ITEM : IDLE_ITEM,
          );
        }}
      >
        <Icon className="size-4 shrink-0" aria-hidden={true} />
        <span className="truncate text-sm leading-none">{label}</span>
        {item.badge && (
          <span className="ms-auto flex size-5 shrink-0 items-center justify-center rounded-full bg-[#06b6d4] text-[11px] font-bold text-white">
            {item.badge}
          </span>
        )}
      </NavLink>
    </li>
  );
}

// Item with a nested menu (Recruitment or Internship). Expanded, the row toggles the menu, which opens by
// itself on any page under the group's route and stays as the user leaves it while on those
// pages. In the icon-only rail there is no room for the menu, so the icon links to the group's
// first page instead.
function NavGroup({
  item,
  isCollapsed,
  isTransparent = false,
  onNavigate,
}: {
  item: SidebarNavItem;
  isCollapsed: boolean;
  isTransparent?: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const menuId = useId();
  const isInGroup =
    (item.to ? matchPath({ path: item.to, end: false }, pathname) !== null : false) ||
    matchesPrefixes(pathname, item.activePrefixes);
  const [isOpen, setOpen] = useState(isInGroup);
  // Entering the group from another page opens the menu (state adjusted during render).
  const [wasInGroup, setWasInGroup] = useState(isInGroup);
  if (isInGroup !== wasInGroup) {
    setWasInGroup(isInGroup);
    if (isInGroup) setOpen(true);
  }

  if (isCollapsed) {
    return <NavItem item={{ ...item, children: undefined }} isCollapsed onNavigate={onNavigate} />;
  }

  const useGlassGroup = isTransparent && isOpen;

  return (
    <li
      className={cn(
        'transition-colors',
        SIDEBAR_MOTION,
        useGlassGroup && 'rounded-[20px] border border-white/15 bg-[rgba(13,36,85,0.38)] p-1.5',
      )}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setOpen((open) => !open)}
        className={cn(
          'relative flex h-[var(--sb-row)] w-full items-center gap-[14px] rounded-[14px] px-[14px] text-start transition-colors',
          FOCUS_RING,
          useGlassGroup
            ? isInGroup
              ? 'bg-white/[0.12] font-medium text-white hover:bg-white/[0.16]'
              : IDLE_ITEM
            : isInGroup
              ? ACTIVE_ITEM
              : IDLE_ITEM,
        )}
      >
        <NavIcon src={item.icon} isActive={!useGlassGroup && isInGroup} className="size-[18px]" />
        <span className="truncate text-sm leading-none">{t(item.labelKey)}</span>
        <span
          aria-hidden="true"
          className={cn(
            'ms-auto flex size-5 shrink-0 items-center justify-center rounded-full transition-colors',
            useGlassGroup && 'bg-white/15',
          )}
        >
          <ChevronDown
            className={cn('size-3.5 opacity-80 transition-transform', SIDEBAR_MOTION, isOpen && 'rotate-180')}
          />
        </span>
      </button>
      {/* Folds open/closed (height + fade); `inert` keeps hidden links out of the tab order. */}
      <div
        id={menuId}
        inert={!isOpen}
        className={cn(
          'grid transition-[grid-template-rows,opacity]',
          SIDEBAR_MOTION,
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <ul className={cn('flex min-h-0 flex-col gap-1 overflow-hidden pt-1.5', useGlassGroup ? 'ps-0' : 'ps-4')}>
          {item.children?.map((child) => (
            <NavSubItem key={child.id} item={child} onNavigate={onNavigate} />
          ))}
        </ul>
      </div>
    </li>
  );
}

type SidebarPanelProps = {
  isCollapsed: boolean;
  isTransparent?: boolean;
  items: ReadonlyArray<SidebarNavItem>;
  footer?: ReactNode;
  onNavigate?: () => void;
};

function SidebarPanel({ isCollapsed, isTransparent = false, items, footer, onNavigate }: SidebarPanelProps) {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        // db-sidebar: row/gap/card sizes that compact on short screens (base.css).
        'db-sidebar relative flex h-full flex-col',
        isTransparent ? 'overflow-visible' : 'overflow-hidden rounded-[36px] bg-[linear-gradient(180deg,#0c234c_0%,var(--color-primary)_100%)]',
      )}
    >

      {/* Header: Figma "Logo" of the Top Bar (66:36366), drawn here so it stays over the sidebar
          column, level with the top bar. Links to the dashboard home. Collapsed, the 36px mark is
          centred in the rail: (118 - 36) / 2. */}
      <Link
        to={ROUTES.dashboard}
        onClick={onNavigate}
        className={cn(
          // Vertically centred on the top bar: the bare 80px bar on the internship background,
          // or the 80px navy panel that starts 24px down elsewhere.
          'relative flex items-center self-start rounded-lg transition-[margin,gap]',
          isTransparent ? 'mt-0' : 'mt-[22px]',
          FOCUS_RING,
          SIDEBAR_MOTION,
          isCollapsed ? 'ms-[41px] gap-0' : 'ms-4 gap-2.5',
        )}
      >
        <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-[linear-gradient(90deg,var(--color-highlight)_0%,var(--color-primary-light)_100%)]">
          <img src={logoCap} alt="" width={22} height={22} />
        </span>
        <span
          dir="ltr"
          className={cn(
            'overflow-hidden whitespace-nowrap text-[22px] font-bold text-white transition-[opacity,max-width]',
            SIDEBAR_MOTION,
            isCollapsed ? 'max-w-0 opacity-0' : 'max-w-[180px] opacity-100',
          )}
        >
          Interns <span className="text-highlight">HUB</span>
        </span>
      </Link>

      {/* Content: navigation. Collapsed, the 44px items are centred: (118 - 44) / 2 = 37px. */}
      <nav
        aria-label={t('dashboard.sidebar.navLabel')}
        className={cn(
          // Sized to its items (it only shrinks and scrolls when the screen is too short), so the
          // footer card follows the menu as in Figma's sidebar "Spacer" (66:36433).
          'no-scrollbar relative min-h-0 flex-initial overflow-y-auto overflow-x-hidden transition-[margin,padding]',
          SIDEBAR_MOTION,
          isCollapsed ? 'mt-[72px] px-[37px]' : 'mt-[var(--sb-nav-top)] px-3',
        )}
      >
        <ul className={cn('flex flex-col transition-[gap]', SIDEBAR_MOTION, isCollapsed ? 'gap-5' : 'gap-[var(--sb-gap)]')}>
          {items.map((item) =>
            item.children ? (
              <NavGroup key={item.id} item={item} isCollapsed={isCollapsed} isTransparent={isTransparent} onNavigate={onNavigate} />
            ) : (
              <NavItem key={item.id} item={item} isCollapsed={isCollapsed} onNavigate={onNavigate} />
            ),
          )}
        </ul>
      </nav>

      {/* Footer slot: folds away (height + fade) while collapsed. Fixed width so the card does
          not reflow as the rail narrows; `inert` keeps it out of the tab order when hidden. */}
      {footer && (
        <div
          inert={isCollapsed}
          className={cn(
            'relative grid transition-[grid-template-rows,opacity]',
            SIDEBAR_MOTION,
            isCollapsed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100',
          )}
        >
          <div className={cn('min-h-0', isTransparent ? 'overflow-visible' : 'overflow-hidden')}>
            {/* 24px + the card's own 24px top margin = Figma's 48px between the last item and the
                card (less on short screens, see .db-sidebar in base.css). */}
            <div className="w-[256px] max-w-[calc(100vw-24px)] px-3 pb-4 pt-[var(--sb-footer-top)]">{footer}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Sidebar({ footer, items = SIDEBAR_NAV_ITEMS, isTransparent = false }: SidebarProps) {
  const { t } = useTranslation();
  const { isCollapsed, isMobileOpen, setMobileOpen } = useSidebar();

  return (
    <>
      {/* Desktop: docked, collapsible to icons. */}
      <aside
        data-state={isCollapsed ? 'collapsed' : 'expanded'}
        className={cn(
          'sticky top-6 hidden h-[calc(100dvh-48px)] min-h-[560px] shrink-0 transition-[width] lg:block',
          SIDEBAR_MOTION,
          isCollapsed ? 'w-[118px]' : 'w-[256px]',
        )}
      >
        <SidebarPanel isCollapsed={isCollapsed} isTransparent={isTransparent} items={items} footer={footer} />
      </aside>

      {/* Mobile / tablet: drawer from the inline-start edge. */}
      <Dialog.Root open={isMobileOpen} onOpenChange={setMobileOpen}>
        <Dialog.Portal>
          {/* db-overlay / db-drawer (index.css): fade and slide on open and close. */}
          <Dialog.Overlay className="db-overlay fixed inset-0 z-50 bg-primary-darker/40 backdrop-blur-[2px] lg:hidden" />
          <Dialog.Content className="db-drawer fixed inset-y-3 start-3 z-50 w-[256px] max-w-[calc(100vw-24px)] outline-none lg:hidden">
            <Dialog.Title className="sr-only">{t('dashboard.sidebar.navLabel')}</Dialog.Title>
            <Dialog.Description className="sr-only">{t('dashboard.sidebar.drawerDescription')}</Dialog.Description>
            <SidebarPanel isCollapsed={false} items={items} footer={footer} onNavigate={() => setMobileOpen(false)} />
            <Dialog.Close
              aria-label={t('dashboard.sidebar.close')}
              className="absolute end-3 top-3 flex size-9 items-center justify-center rounded-full text-white/80 outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

export default Sidebar;
