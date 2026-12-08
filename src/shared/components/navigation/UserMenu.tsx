import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { LogOut, UserRound } from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { identityOf, useAuth } from '@/shared/auth';
import { isDevAuthBypassEnabled } from '@/shared/routing';

type NameBreakpoint = 'sm' | 'lg';

const NAME_VISIBLE: Record<NameBreakpoint, string> = { sm: 'hidden sm:flex', lg: 'hidden lg:flex' };

type UserMenuProps = {
  avatarClassName?: string;
  showNameFrom?: NameBreakpoint;
};

/**
 * Shared account trigger and popover menu rendered in the workspace top bar.
 */
export function UserMenu({ avatarClassName = 'size-10 text-xs', showNameFrom = 'sm' }: UserMenuProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { status, user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const isPreviewBypass = isDevAuthBypassEnabled();

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  if (status === 'anonymous' && !isPreviewBypass) return null;

  const isLoading = status === 'loading';
  const identity =
    identityOf(user) ??
    (status === 'anonymous' && isPreviewBypass
      ? {
          primary: 'Enjy',
          secondary: 'Local preview mode',
          initials: 'MA',
        }
      : null);

  const primary = identity?.primary ?? (isLoading ? t('account.loading') : t('account.fallbackName'));
  const firstName = primary.split(/\s+/)[0] || primary;

  const handleSignOut = () => {
    setIsOpen(false);
    signOut();
    navigate(ROUTES.home, { replace: true });
  };

  const avatar = (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#153c96] font-bold leading-none text-white ${avatarClassName} ${isLoading ? 'animate-pulse opacity-60' : ''}`}
    >
      {identity ? identity.initials : !isLoading && <UserRound className="size-4" />}
    </span>
  );

  return (
    <div ref={container} className="relative min-w-0">
      <button
        ref={button}
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={t('account.menuLabel', { name: primary })}
        onClick={() => setIsOpen((open) => !open)}
        className="flex min-w-0 items-center gap-2.5 rounded-full text-start outline-none focus-visible:ring-2 focus-visible:ring-[#173d94] focus-visible:ring-offset-2"
      >
        {avatar}
        <span className={`${NAME_VISIBLE[showNameFrom]} min-w-0 max-w-[160px] flex-col`}>
          {isLoading && !identity ? (
            <>
              <span className="h-3 w-14 animate-pulse rounded bg-[#dbe3f3]" />
              <span className="mt-1 h-3.5 w-20 animate-pulse rounded bg-[#e8eef8]" />
            </>
          ) : (
            <>
              <span className="text-[11px] font-medium leading-3.5 text-[#64748b]">
                {t('account.welcome', 'Welcome,')}
              </span>
              <span className="truncate text-[13px] font-bold leading-4 text-[#0f172a]">
                <bdi>{firstName}</bdi>
              </span>
            </>
          )}
        </span>
      </button>

      {isOpen && (
        <div
          id={menuId}
          className="absolute end-0 top-full z-50 mt-2 w-[min(260px,calc(100vw-2rem))] rounded-2xl border border-[#dce4f2] bg-white p-2 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.22)]"
        >
          <div className="px-3 py-2.5">
            <p className="truncate text-sm font-semibold text-[#0f172a]"><bdi>{primary}</bdi></p>
            {identity?.secondary && (
              <p className="mt-0.5 truncate text-xs text-[#64748b]"><bdi>{identity.secondary}</bdi></p>
            )}
          </div>
          <div className="my-1 h-px bg-[#e7edf8]" />
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-start text-sm font-semibold text-rose-600 outline-none hover:bg-rose-50 focus-visible:bg-rose-50"
          >
            <LogOut aria-hidden="true" className="size-4 rtl:rotate-180" />
            {t('account.signOut')}
          </button>
        </div>
      )}
    </div>
  );
}
