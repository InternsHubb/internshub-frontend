import { useId, useState, type ReactNode } from 'react';
import { Dialog } from 'radix-ui';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, matchPath, useLocation } from 'react-router-dom';
import { ChevronDown, GraduationCap, X } from 'lucide-react';

import sbRocket from '@/assets/dashboard/sb-rocket.png';
import { ROUTES } from '@/app/routes';
import { cn } from '@/shared/utils/cn';

import { useSidebar } from '@/shared/components/navigation/Sidebar/SidebarContext';
import {
  SIDEBAR_NAV_ITEMS,
  type SidebarIcon,
  type SidebarNavItem,
  type SidebarSubItem,
} from '@/shared/components/navigation/Sidebar/sidebarNav';

function readInternshipPlanQuery(search: string): string | null {
  const plan = new URLSearchParams(search).get('plan');
  return plan === '3m' || plan === '6m' || plan === '12m' ? plan : null;
}

type SidebarProps = { footer?: ReactNode; items?: ReadonlyArray<SidebarNavItem> };

const SIDEBAR_MOTION = 'duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none';
const ACTIVE_ITEM = 'bg-white font-semibold text-[#153c96] shadow-[0_6px_16px_rgba(3,10,30,0.24)]';
const IDLE_ITEM = 'font-medium text-white/85 hover:bg-white/[0.08] hover:text-white';
const UNAVAILABLE_ITEM = 'cursor-default font-medium text-white/55 hover:bg-white/[0.04]';
const FOCUS_RING = 'outline-none focus-visible:ring-2 focus-visible:ring-white/80';

function matchesPrefixes(pathname: string, prefixes?: ReadonlyArray<string>): boolean {
  if (!prefixes?.length) return false;
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

function renderSidebarIcon(icon: SidebarIcon, className: string) {
  if (typeof icon === 'string') {
    return <img src={icon} alt="" aria-hidden="true" className={cn('object-contain', className)} />;
  }
  const Icon = icon;
  return <Icon className={className} aria-hidden={true} />;
}

function CountPill({ badge }: { badge: string }) {
  return (
    <span className="ms-auto flex size-5 shrink-0 items-center justify-center rounded-full bg-[#14c8d8] text-[11px] font-bold leading-none text-[#051838]">
      {badge}
    </span>
  );
}

/**
 * Launch rocket illustration pinned beneath the sidebar card.
 */
function SidebarRocket() {
  return (
    <div aria-hidden="true" className="pointer-events-none flex justify-center pb-2 pt-1 select-none">
      <img
        src={sbRocket}
        alt=""
        className="h-[92px] w-auto object-contain drop-shadow-[0_10px_18px_rgba(3,10,30,0.35)] rtl:-scale-x-100"
      />
    </div>
  );
}

function NavItem({ item, isCollapsed, onNavigate }: { item: SidebarNavItem; isCollapsed: boolean; onNavigate?: () => void }) {
  const { t } = useTranslation();
  const location = useLocation();
  const activePlan = readInternshipPlanQuery(location.search);
  const target =
    item.id === 'internship' && location.pathname.startsWith(ROUTES.dashboardInternship) && activePlan
      ? `${item.to}?plan=${activePlan}`
      : item.to;
  const label = t(item.labelKey);

  const shape = cn(
    'relative flex items-center rounded-xl transition-[width,height,padding,gap,background-color,color]',
    SIDEBAR_MOTION,
    isCollapsed ? 'mx-auto size-11 justify-center px-0' : 'h-10 w-full gap-3 px-3',
  );

  const renderContent = (isActive: boolean) => {
    const iconTone = isActive
      ? 'text-[#153c96]'
      : item.id === 'notifications'
        ? 'text-white/80'
        : 'text-[#22d3ee]';

    return (
      <>
        {renderSidebarIcon(
          item.icon,
          cn(
            'shrink-0 transition-[width,height,color,opacity]',
            SIDEBAR_MOTION,
            isCollapsed ? 'size-5' : 'size-[17px]',
            iconTone,
          ),
        )}
        <span
          className={cn(
            'truncate text-[13.5px] leading-none transition-[opacity,max-width]',
            SIDEBAR_MOTION,
            isCollapsed ? 'max-w-0 opacity-0' : 'max-w-[160px] opacity-100',
          )}
        >
          {label}
        </span>
        {!isCollapsed && item.badge && <CountPill badge={item.badge} />}
      </>
    );
  };

  if (!target) {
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
        to={target}
        end={item.end}
        onClick={onNavigate}
        title={isCollapsed ? label : undefined}
        className={({ isActive }) => {
          const effectiveActive = !item.hideActiveHighlight && (isActive || matchesPrefixes(location.pathname, item.activePrefixes));
          return cn(shape, FOCUS_RING, effectiveActive ? ACTIVE_ITEM : IDLE_ITEM);
        }}
      >
        {({ isActive }) => {
          const effectiveActive = !item.hideActiveHighlight && (isActive || matchesPrefixes(location.pathname, item.activePrefixes));
          return renderContent(effectiveActive);
        }}
      </NavLink>
    </li>
  );
}

function NavSubItem({ item, onNavigate }: { item: SidebarSubItem; onNavigate?: () => void }) {
  const { t } = useTranslation();
  const location = useLocation();
  const Icon = item.icon;
  const label = t(item.labelKey);

  if (item.disabled || !item.to) {
    return (
      <li>
        <span
          aria-disabled="true"
          className="flex h-9 w-full cursor-default select-none items-center gap-2.5 rounded-xl px-3 text-[13px] font-medium text-white/45"
        >
          <Icon className="size-4 shrink-0 opacity-60" aria-hidden={true} />
          <span className="truncate leading-none">{label}</span>
          {item.badge && <CountPill badge={item.badge} />}
        </span>
      </li>
    );
  }

  const isHashItem = item.to.includes('#');
  const [targetPath, targetHash] = item.to.split('#');
  const isQueryItem = item.to.includes('?');
  const [pathWithoutQuery, searchPart] = item.to.split('?');
  const targetParams = new URLSearchParams(searchPart || '');

  return (
    <li>
      <NavLink
        to={item.to}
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
              if (!currentParams.get('step') && targetParams.get('step') === 'technicalInterview') {
                matchesParams = true;
              }
            }
            active = matchesParams;
          }
          return cn(
            'flex h-9 w-full items-center gap-2.5 rounded-xl px-3 text-[13px] transition-colors',
            FOCUS_RING,
            active ? ACTIVE_ITEM : IDLE_ITEM,
          );
        }}
      >
        {({ isActive }) => {
          const active = isActive || matchesPrefixes(location.pathname, item.activePrefixes);
          return (
            <>
              <Icon
                className={cn('size-4 shrink-0', active ? 'text-[#153c96]' : 'text-white/85')}
                aria-hidden={true}
              />
              <span className="truncate leading-none">{label}</span>
              {item.badge && <CountPill badge={item.badge} />}
            </>
          );
        }}
      </NavLink>
    </li>
  );
}

function NavGroup({ item, isCollapsed, onNavigate }: { item: SidebarNavItem; isCollapsed: boolean; onNavigate?: () => void }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const menuId = useId();
  const isInGroup = Boolean(
    (item.to && matchPath({ path: item.to, end: false }, pathname) !== null) ||
      matchesPrefixes(pathname, item.activePrefixes),
  );
  const [isOpen, setOpen] = useState(isInGroup);
  const [wasInGroup, setWasInGroup] = useState(isInGroup);
  if (isInGroup !== wasInGroup) {
    setWasInGroup(isInGroup);
    if (isInGroup) setOpen(true);
  }

  if (isCollapsed) {
    return <NavItem item={{ ...item, children: undefined }} isCollapsed onNavigate={onNavigate} />;
  }

  const expandedCard = isOpen;

  return (
    <li
      className={cn(
        'transition-colors',
        expandedCard && 'my-1 rounded-2xl border border-white/15 bg-white/[0.08] p-2 shadow-[0_8px_24px_rgba(3,10,30,0.28)]',
      )}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setOpen((open) => !open)}
        className={cn(
          'relative flex w-full items-center gap-3 rounded-xl text-start transition-colors',
          FOCUS_RING,
          expandedCard
            ? 'h-10 border border-[#38bdf8]/25 bg-[#102e75]/85 px-2.5 font-semibold text-white'
            : isInGroup
              ? cn('h-10 px-3', ACTIVE_ITEM)
              : cn('h-10 px-3', IDLE_ITEM),
        )}
      >
        {expandedCard ? (
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-[#38bdf8]/40 bg-[#0ea5e9]/20 text-[#38bdf8]">
            {renderSidebarIcon(item.icon, 'size-4')}
          </span>
        ) : (
          renderSidebarIcon(
            item.icon,
            cn('size-[17px] shrink-0', isInGroup ? 'text-[#153c96]' : 'text-[#22d3ee]'),
          )
        )}

        <span className="truncate text-[13.5px] leading-none">{t(item.labelKey)}</span>

        <span
          className={cn(
            'ms-auto flex size-5 shrink-0 items-center justify-center rounded-full transition-colors',
            expandedCard ? 'bg-white/15 text-white' : 'text-white/70',
          )}
        >
          <ChevronDown
            aria-hidden="true"
            className={cn('size-3.5 transition-transform', SIDEBAR_MOTION, isOpen && 'rotate-180')}
          />
        </span>
      </button>

      <div
        id={menuId}
        inert={!isOpen}
        className={cn(
          'grid transition-[grid-template-rows,opacity]',
          SIDEBAR_MOTION,
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <ul className="flex min-h-0 flex-col gap-1 overflow-hidden pt-2">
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
  items: ReadonlyArray<SidebarNavItem>;
  footer?: ReactNode;
  onNavigate?: () => void;
  isDrawer?: boolean;
};

function SidebarPanel({ isCollapsed, items, footer, onNavigate, isDrawer = false }: SidebarPanelProps) {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        'relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#061330_0%,#0b2256_55%,#1b479e_100%)] text-white shadow-[4px_0_24px_rgba(4,12,38,0.18)]',
        isDrawer && 'rounded-2xl',
      )}
    >
      {/* Subtle bottom glow behind rocket */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-[radial-gradient(circle_at_50%_95%,rgba(56,189,248,0.2),transparent_65%)]"
      />

      {/* Brand lockup: cyan/blue gradient badge + white "Interns" + cyan "HUB" */}
      <Link
        to={ROUTES.dashboard}
        onClick={onNavigate}
        className={cn(
          'relative flex items-center gap-2.5 px-4 pt-5 pb-3 outline-none focus-visible:ring-2 focus-visible:ring-white/80',
          isCollapsed && 'justify-center px-0',
        )}
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#2563eb_0%,#22d3ee_100%)] text-white shadow-[0_4px_12px_rgba(34,211,238,0.28)]">
          <GraduationCap className="size-[18px]" aria-hidden="true" />
        </span>
        <span
          dir="ltr"
          className={cn(
            'overflow-hidden whitespace-nowrap text-[17px] leading-none tracking-tight transition-[opacity,max-width]',
            SIDEBAR_MOTION,
            isCollapsed ? 'max-w-0 opacity-0' : 'max-w-[160px] opacity-100',
          )}
        >
          <span className="font-extrabold text-white">Interns</span>{' '}
          <span className="font-bold text-[#22d3ee]">HUB</span>
        </span>
      </Link>

      {/* Primary navigation */}
      <nav
        aria-label={t('dashboard.sidebar.navLabel')}
        className={cn(
          'no-scrollbar relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden py-2 transition-[padding]',
          SIDEBAR_MOTION,
          isCollapsed ? 'px-2.5' : 'px-3',
        )}
      >
        <ul className="flex flex-col gap-1">
          {items.map((item) =>
            item.children ? (
              <NavGroup key={item.id} item={item} isCollapsed={isCollapsed} onNavigate={onNavigate} />
            ) : (
              <NavItem key={item.id} item={item} isCollapsed={isCollapsed} onNavigate={onNavigate} />
            ),
          )}
        </ul>
      </nav>

      {/* Bottom footer card + 3D rocket launch artwork */}
      <div
        inert={isCollapsed}
        className={cn(
          'relative grid transition-[grid-template-rows,opacity]',
          SIDEBAR_MOTION,
          isCollapsed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100',
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {footer && <div className="px-3.5 pt-2">{footer}</div>}
          <SidebarRocket />
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ footer, items = SIDEBAR_NAV_ITEMS }: SidebarProps) {
  const { t } = useTranslation();
  const { isCollapsed, isMobileOpen, setMobileOpen } = useSidebar();

  return (
    <>
      <aside
        data-state={isCollapsed ? 'collapsed' : 'expanded'}
        className={cn(
          'sticky top-0 hidden h-dvh min-h-[560px] shrink-0 transition-[width] lg:block',
          SIDEBAR_MOTION,
          isCollapsed ? 'w-[84px]' : 'w-[228px]',
        )}
      >
        <SidebarPanel isCollapsed={isCollapsed} items={items} footer={footer} />
      </aside>

      <Dialog.Root open={isMobileOpen} onOpenChange={setMobileOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="db-overlay fixed inset-0 z-50 bg-[#061330]/55 backdrop-blur-[2px] lg:hidden" />
          <Dialog.Content className="db-drawer fixed inset-y-3 start-3 z-50 w-[248px] max-w-[calc(100vw-24px)] outline-none lg:hidden">
            <Dialog.Title className="sr-only">{t('dashboard.sidebar.navLabel')}</Dialog.Title>
            <Dialog.Description className="sr-only">{t('dashboard.sidebar.drawerDescription')}</Dialog.Description>
            <SidebarPanel
              isCollapsed={false}
              items={items}
              footer={footer}
              onNavigate={() => setMobileOpen(false)}
              isDrawer
            />
            <Dialog.Close
              aria-label={t('dashboard.sidebar.close')}
              className="absolute end-3 top-3.5 flex size-8 items-center justify-center rounded-full text-white/80 outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <X className="size-4.5" aria-hidden="true" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

export default Sidebar;
