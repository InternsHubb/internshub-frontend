import { useEffect, useState, type ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { RecruitmentPageBackground } from '@/features/recruitment/components/student/RecruitmentPageBackground';

export interface EmployerLayoutProps {
  renderSidebar?: (props: { mobileOpen: boolean; onClose: () => void }) => ReactNode;
  renderTopbar?: (props: { onOpenMobileMenu: () => void }) => ReactNode;
  children?: ReactNode;
}

/**
 * Reusable structural shell for employer-facing pages.
 * Keeps layout structure in `shared/layouts/` while allowing the `recruitment` feature
 * to supply its employer sidebar and topbar without creating reverse imports.
 */
export function EmployerLayout({ renderSidebar, renderTopbar, children }: EmployerLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#155CA4] p-4 lg:px-8 lg:py-6">
      <RecruitmentPageBackground />

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col items-stretch gap-5 lg:flex-row lg:gap-10">
        {renderSidebar?.({ mobileOpen, onClose: () => setMobileOpen(false) })}
        <div className="min-w-0 flex-1">
          {renderTopbar?.({ onOpenMobileMenu: () => setMobileOpen(true) })}
          <main className="mt-4 w-full max-w-none pb-12 sm:mt-6">
            {children ?? <Outlet />}
          </main>
        </div>
      </div>
    </div>
  );
}

export default EmployerLayout;
