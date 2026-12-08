import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AuthTransitionDirection } from '@/shared/layouts/AuthLayout';

const EXIT_DURATION_MS = 165;

const preloadCache = {
  login: false,
  register: false,
};

export function preloadAuthPage(target: 'login' | 'register'): void {
  if (preloadCache[target]) return;
  preloadCache[target] = true;
  if (target === 'register') {
    void import('@/features/authentication/pages/RegisterPage');
  } else {
    void import('@/features/authentication/pages/LoginPage');
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Coordinates smooth directional exit + enter transitions when switching between
 * Sign In and Sign Up, while preloading the sibling route chunk to prevent Suspense flashes.
 */
export function useAuthPageTransition(sibling: 'login' | 'register') {
  const navigate = useNavigate();
  const [exitDirection, setExitDirection] = useState<AuthTransitionDirection | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // Warm up the sibling auth bundle shortly after mount so navigation is instantaneous.
    const idleTimer = window.setTimeout(() => preloadAuthPage(sibling), 250);
    return () => {
      window.clearTimeout(idleTimer);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [sibling]);

  const handleSwitch = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, to: string, direction: AuthTransitionDirection) => {
      // Preserve standard browser behavior for modified/non-primary clicks.
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.altKey ||
        event.ctrlKey ||
        event.shiftKey
      ) {
        return;
      }

      event.preventDefault();
      preloadAuthPage(sibling);

      if (prefersReducedMotion()) {
        navigate(to, { state: { authTransition: direction } });
        return;
      }

      setExitDirection(direction);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        navigate(to, { state: { authTransition: direction } });
      }, EXIT_DURATION_MS);
    },
    [navigate, sibling],
  );

  const preloadSibling = useCallback(() => {
    preloadAuthPage(sibling);
  }, [sibling]);

  return { exitDirection, handleSwitch, preloadSibling };
}
